import { v4 as uuid } from 'uuid'
import { db, now } from '../db/db'
import type { Benchmark, SetLog, Workout } from '../db/types'
import type { Session } from '../data/planTypes'
import { isMobilityKey } from '../data/mobility'
import { ACCUMULATOR_BURPEES_KEY, ACCUMULATOR_EXERCISE_ID, ACCUMULATOR_KEY, ACCUMULATOR_SUM_LABEL, accumulatorBurpees } from '../data/accumulator'

export async function findWorkout(profileId: string, sessionKey: string, date?: string) {
  const list = await db.workouts.where('[profileId+sessionKey]').equals([profileId, sessionKey]).toArray()
  const alive = list.filter((w) => !w.deleted)
  if (date) {
    const exact = alive.find((w) => w.date === date)
    if (exact) return exact
  }
  return alive.sort((a, b) => (a.date < b.date ? 1 : -1))[0]
}

/** Hat das Training Inhalt? Sätze oder Testwerte; eine beendete Mobility-Routine zählt auch ohne Sätze (zeitgeführt). */
export async function hasWorkoutData(w: Workout): Promise<boolean> {
  if (isMobilityWorkout(w) && w.status === 'fertig') return true
  const sets = await db.sets.where('workoutId').equals(w.id).toArray()
  if (sets.some((s) => !s.deleted)) return true
  const benchmarks = await db.benchmarks.where('profileId').equals(w.profileId).toArray()
  return benchmarks.some((b) => b.workoutId === w.id && !b.deleted)
}

/**
 * Training zu einer Einheit holen oder anlegen. Reihenfolge nach Zustand, nicht nach Datum (18.10.2026):
 * 1. laufend mit Inhalt → fortsetzen (am Plan-Datum zuerst, sonst das jüngste);
 * 2. leer (nur geöffnet oder versehentlich beendet) → zurücksetzen und wiederverwenden, weitere leere weich löschen;
 * 3. fertig mit Inhalt → nur anschauen (Mobility-Routinen laufen jede Woche neu, außer am selben Tag);
 * 4. sonst neu. Vorher blockierte das jüngste Training der Einheit jeden weiteren Versuch an einem anderen Tag.
 */
export async function getOrCreateWorkout(profileId: string, date: string, week: number, session: Session): Promise<Workout> {
  const list = (await db.workouts.where('[profileId+sessionKey]').equals([profileId, session.key]).toArray())
    .filter((w) => !w.deleted && w.status !== 'abgebrochen')
    .sort((a, b) => (a.date < b.date ? 1 : -1))
  const info = await Promise.all(list.map(async (w) => ({ w, data: await hasWorkoutData(w) })))
  const running = info.filter((x) => x.w.status === 'laufend' && x.data).map((x) => x.w)
  const r = running.find((w) => w.date === date) ?? running[0]
  if (r) return r
  const empties = info.filter((x) => !x.data).map((x) => x.w)
  if (empties.length) {
    const [keep, ...rest] = empties
    const t = now()
    // Bewusst neu aufgebaut: finishedAt, durationMin, readiness und notes des leeren Trainings verfallen
    const reset: Workout = { id: keep.id, profileId: keep.profileId, date, week, sessionKey: keep.sessionKey, title: session.title, status: 'laufend', stepIndex: 0, startedAt: t, updatedAt: t }
    await db.workouts.put(reset)
    for (const w of rest) await db.workouts.put({ ...w, deleted: true, updatedAt: t })
    return reset
  }
  const finished = info.filter((x) => x.w.status === 'fertig' && x.data).map((x) => x.w)
  const f = finished.find((w) => w.date === date) ?? (session.kind === 'mobility' ? undefined : finished[0])
  if (f) return f
  const w: Workout = {
    id: uuid(), profileId, date, week, sessionKey: session.key, title: session.title, status: 'laufend', stepIndex: 0, startedAt: now(), updatedAt: now(),
  }
  await db.workouts.put(w)
  return w
}

/** Trainings mit mindestens einem Satz; Mobility-Routinen zählen immer. Für Einheiten-Zählung, Serie und Trainingszeit. */
export function idsWithSets(sets: SetLog[]): Set<string> {
  return new Set(sets.filter((s) => !s.deleted).map((s) => s.workoutId))
}
export const isEmptyPlanWorkout = (w: Workout, withSets: Set<string>) => !isMobilityWorkout(w) && !withSets.has(w.id)
export function withoutEmpty(workouts: Workout[], sets: SetLog[]): Workout[] {
  const ids = idsWithSets(sets)
  return workouts.filter((w) => !isEmptyPlanWorkout(w, ids))
}

export const FREE_SESSION_KEY = 'frei'
export const FREE_SEGMENT_LABEL = 'frei'
export const isFreeWorkout = (w: Workout) => w.sessionKey === FREE_SESSION_KEY
/** Mobility-Routinen und Mobility-Check: freiwillig, zählen nicht als Plan-Einheit (Frequenz, Serie, Summen). */
export const isMobilityWorkout = (w: Workout) => isMobilityKey(w.sessionKey)
/** Alles, was keine Plan-Einheit ist. */
export const isExtraWorkout = (w: Workout) => isFreeWorkout(w) || isMobilityWorkout(w)

/** Letzte Planwoche, in der eine Plan-Einheit eingetragen ist (0 = noch keine). */
export const lastTrainedWeek = (workouts: Workout[]) => workouts.reduce((a, w) => (!w.deleted && !isExtraWorkout(w) && w.week > a ? w.week : a), 0)

export async function getOrCreateFreeWorkout(profileId: string, date: string, week: number): Promise<Workout> {
  const existing = await findWorkout(profileId, FREE_SESSION_KEY, date)
  if (existing && existing.date === date) return existing
  const w: Workout = { id: uuid(), profileId, date, week, sessionKey: FREE_SESSION_KEY, title: 'Freies Training', status: 'fertig', backfilled: true, startedAt: now(), finishedAt: now(), updatedAt: now() }
  await db.workouts.put(w)
  return w
}

/** Einzelnen Satz löschen (als gelöscht markiert). Ein zugehöriger Testwert desselben Trainings wird mitgelöscht. */
export async function deleteSet(id: string) {
  const s = await db.sets.get(id)
  if (!s) return
  const t = now()
  await db.sets.put({ ...s, deleted: true, updatedAt: t })
  if (s.isTest) {
    const benchmarks = (await db.benchmarks.where('profileId').equals(s.profileId).toArray()).filter((b) => b.workoutId === s.workoutId && !b.deleted)
    await db.benchmarks.bulkPut(benchmarks.map((b) => ({ ...b, deleted: true, updatedAt: t })))
    // Accumulator: der abgeleitete Burpee-Satz desselben Trainings geht mit
    if (s.exerciseId === ACCUMULATOR_EXERCISE_ID) {
      const derived = (await db.sets.where('workoutId').equals(s.workoutId).toArray()).filter((x) => x.segmentLabel === ACCUMULATOR_SUM_LABEL && !x.deleted)
      await db.sets.bulkPut(derived.map((x) => ({ ...x, deleted: true, updatedAt: t })))
    }
  }
}

/** Übungen, deren Max-Test als Benchmark gespeichert werden kann (freier Eintrag mit Schalter „Max-Test“). */
export const EXERCISE_BENCHMARK: Record<string, { key: string; unit: 'reps' | 'seconds' }> = {
  pushup: { key: 'pushupsMax', unit: 'reps' },
  pullup: { key: 'pullupsMax', unit: 'reps' },
  dips: { key: 'dipsMax', unit: 'reps' },
  plank: { key: 'plankMax', unit: 'seconds' },
  bleep: { key: 'bleepVo2', unit: 'reps' },
  [ACCUMULATOR_EXERCISE_ID]: { key: ACCUMULATOR_KEY, unit: 'reps' },
}

export async function patchWorkout(id: string, patch: Partial<Workout>) {
  const w = await db.workouts.get(id)
  if (w) await db.workouts.put({ ...w, ...patch, updatedAt: now() })
}

/** Bemerkung zu einem gespeicherten Satz ändern (Feld in der Pause). update() statt get+put, damit schnelles Tippen sich nicht überholt. */
export async function saveSetNote(id: string, note: string) {
  await db.sets.update(id, { note: note.trim() || undefined, updatedAt: now() })
}

/** Bemerkung zur ganzen Einheit. */
export async function saveWorkoutNote(id: string, notes: string) {
  await db.workouts.update(id, { notes: notes.trim() || undefined, updatedAt: now() })
}

/** Länger dauert keine Einheit: darüber wurde das Beenden vergessen oder die App lag stundenlang offen. */
const MAX_DURATION_MIN = 180

export async function finishWorkout(id: string) {
  const w = await db.workouts.get(id)
  if (!w) return
  const started = w.startedAt ? new Date(w.startedAt).getTime() : Date.now()
  const minutesUntil = (t: number) => Math.max(1, Math.round((t - started) / 60000))
  let durationMin = w.backfilled ? w.durationMin : minutesUntil(Date.now())
  if (!w.backfilled && durationMin !== undefined && durationMin > MAX_DURATION_MIN) {
    // Unplausibel lang: bis zum letzten gespeicherten Satz rechnen, sonst lieber keine Dauer als eine falsche
    const sets = (await db.sets.where('workoutId').equals(id).toArray()).filter((s) => !s.deleted)
    const lastSet = Math.max(0, ...sets.map((s) => new Date(s.updatedAt).getTime()))
    durationMin = lastSet > started && minutesUntil(lastSet) <= MAX_DURATION_MIN ? minutesUntil(lastSet) : undefined
  }
  await db.workouts.put({ ...w, status: 'fertig', finishedAt: now(), durationMin, updatedAt: now() })
}

/** Training samt Sätzen und Testwerten löschen (als gelöscht markiert, damit ein späterer Sync es mitbekommt). */
export async function deleteWorkout(id: string) {
  await db.transaction('rw', [db.workouts, db.sets, db.benchmarks], async () => {
    const w = await db.workouts.get(id)
    if (!w) return
    const t = now()
    await db.workouts.put({ ...w, deleted: true, updatedAt: t })
    const sets = await db.sets.where('workoutId').equals(id).toArray()
    await db.sets.bulkPut(sets.map((s) => ({ ...s, deleted: true, updatedAt: t })))
    const benchmarks = (await db.benchmarks.where('profileId').equals(w.profileId).toArray()).filter((b) => b.workoutId === id)
    await db.benchmarks.bulkPut(benchmarks.map((b) => ({ ...b, deleted: true, updatedAt: t })))
  })
}

export type SetInput = Omit<SetLog, 'id' | 'updatedAt' | 'profileId' | 'workoutId' | 'date'>

export async function saveSet(w: Workout, s: SetInput): Promise<SetLog> {
  // Ein bestehender Satz derselben Stelle wird überschrieben (z. B. beim Zurückgehen)
  const existing = (await db.sets.where('workoutId').equals(w.id).toArray()).find(
    (x) => x.exerciseId === s.exerciseId && x.segmentLabel === s.segmentLabel && x.setIndex === s.setIndex && x.side === s.side && !x.deleted,
  )
  const row: SetLog = { ...(existing ?? { id: uuid() }), ...s, workoutId: w.id, profileId: w.profileId, date: w.date, updatedAt: now() }
  await db.sets.put(row)
  return row
}

export async function saveBenchmark(w: Workout, key: string, value: number, unit: string): Promise<Benchmark> {
  const existing = (await db.benchmarks.where('[profileId+key]').equals([w.profileId, key]).toArray()).find((b) => b.workoutId === w.id && !b.deleted)
  const row: Benchmark = { ...(existing ?? { id: uuid() }), profileId: w.profileId, date: w.date, key, value, unit, workoutId: w.id, updatedAt: now() }
  await db.benchmarks.put(row)
  // Accumulator: aus der angesagten Zahl die Burpees ableiten, als zweiten Benchmark und als Burpee-Satz (Wiederholungen gesamt)
  if (key === ACCUMULATOR_KEY) {
    const burpees = accumulatorBurpees(value)
    if (burpees !== undefined) {
      await saveBenchmark(w, ACCUMULATOR_BURPEES_KEY, burpees, 'reps')
      await saveSet(w, { exerciseId: 'burpee', segmentLabel: ACCUMULATOR_SUM_LABEL, setIndex: 1, reps: burpees })
    }
  }
  return row
}

export const BENCHMARK_LABELS: Record<string, string> = {
  pushupsMax: 'Push-Ups max',
  pullupsMax: 'Pull-Ups max',
  dipsMax: 'Dips max',
  plankMax: 'Plank max',
  burpees5min: 'Burpees in 5 min',
  pushups5min: 'Push-Ups in 5 min',
  squats1min: 'Kniebeugen in 1 min',
  cooper12: 'Cooper-Test (m)',
  bleepVo2: 'Bleep-Test (VO2max)',
  [ACCUMULATOR_KEY]: 'Accumulator (VO2max)',
  [ACCUMULATOR_BURPEES_KEY]: 'Accumulator (Burpees)',
  pullupLadder: 'Pull-Up-Leiter (gesamt)',
  amrap6: 'AMRAP 6 min (Runden)',
  amrap8: 'AMRAP 8 min (Runden)',
  amrap12: 'AMRAP 12 min (Runden)',
  // Mobility-Check (cm), je Seite mit _L/_R
  kneeWall_L: 'Knie zur Wand links (cm)',
  kneeWall_R: 'Knie zur Wand rechts (cm)',
  sitReach: 'Sit-and-Reach (cm)',
  overheadReach_L: 'Überkopf-Reach links (cm)',
  overheadReach_R: 'Überkopf-Reach rechts (cm)',
  hip9090_L: '90/90 Hüfte links (cm)',
  hip9090_R: '90/90 Hüfte rechts (cm)',
}

/** Benchmarks, bei denen ein kleinerer Wert besser ist (Abstand zum Boden). Alle anderen: größer ist besser. */
export const LOWER_IS_BETTER = new Set(['overheadReach_L', 'overheadReach_R', 'hip9090_L', 'hip9090_R'])
export const isBetterBenchmark = (key: string, value: number, than: number) => (LOWER_IS_BETTER.has(key) ? value < than : value > than)
/** Mobility-Check-Schlüssel erkennen (für die Gruppierung in der Auswertung). */
export const MOBILITY_BENCHMARK_PREFIXES = ['kneeWall', 'sitReach', 'overheadReach', 'hip9090']
export const isMobilityBenchmark = (key: string) => MOBILITY_BENCHMARK_PREFIXES.some((p) => key.startsWith(p))
