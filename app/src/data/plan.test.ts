import { describe, expect, it } from 'vitest'
import { EXERCISES, EXERCISE_MAP } from './exercises'
import { MOBILITY_SESSIONS } from './mobility'
import { BLOCKS, WEEKS, findSession } from './plan'
import type { Session } from './planTypes'
import { accumulatorBurpees } from './accumulator'
import { sessionExerciseIds } from '../lib/planEngine'
import { buildSteps } from '../lib/steps'

const SESSIONS: Session[] = [...WEEKS.flatMap((w) => w.sessions), ...MOBILITY_SESSIONS]
// Vorhandene Bilddateien (Vite löst das Muster zur Build-Zeit auf, ohne die Dateien zu laden)
const IMAGES = new Set(Object.keys(import.meta.glob('../../public/img/**/*.webp')).map((p) => p.replace('../../public/', '')))

describe('Plan-Daten', () => {
  it('jede Woche gehört zu genau einem Block, Wochen sind lückenlos nummeriert', () => {
    WEEKS.forEach((w, i) => expect(w.number).toBe(i + 1))
    for (const w of WEEKS) expect(BLOCKS.filter((b) => b.weeks.includes(w.number)).length).toBe(1)
  })

  it('Einheiten haben eindeutige Schlüssel und je Woche eindeutige Wochentage', () => {
    const keys = SESSIONS.map((s) => s.key)
    expect(new Set(keys).size).toBe(keys.length)
    for (const w of WEEKS) {
      const days = w.sessions.map((s) => s.weekday)
      expect(new Set(days).size, `Woche ${w.number}`).toBe(days.length)
    }
    for (const s of SESSIONS) expect(findSession(s.key)?.session).toBe(s)
  })

  it('alle Übungen im Plan gibt es in der Bibliothek', () => {
    for (const s of SESSIONS) {
      for (const id of sessionExerciseIds(s)) expect(EXERCISE_MAP[id], `${s.key}: ${id}`).toBeDefined()
      for (const seg of s.segments) if (seg.type === 'timed') for (const it of seg.items) if (it.exerciseId) expect(EXERCISE_MAP[it.exerciseId], `${s.key}: ${it.exerciseId}`).toBeDefined()
    }
  })

  it('kein Satz teilt sich den Speicherplatz mit einem anderen (Übung + Abschnitt + Satznummer)', () => {
    // Fehler vom 17.09.2026: Max-Test und erster Folgesatz hatten denselben Schlüssel, der Folgesatz überschrieb den Test
    for (const s of SESSIONS) {
      const keys = buildSteps(s).flatMap((st) => (st.kind === 'set' ? [`${st.exerciseId}|${st.segKey}|${st.setIndex}`] : []))
      expect(new Set(keys).size, s.key).toBe(keys.length)
    }
  })

  it('Supersätze mischen nie Übungen mit und ohne Sitz', () => {
    for (const s of SESSIONS) for (const seg of s.segments) {
      if (seg.type !== 'block' || seg.kind !== 'superset') continue
      const seats = new Set(seg.exercises.map((p) => EXERCISE_MAP[p.exerciseId].seat).filter(Boolean))
      expect(seats.size, `${s.key} Supersatz ${seg.label}`).toBeLessThanOrEqual(1)
    }
  })

  it('Lastgrenzen und Wiederholungsbereiche sind plausibel', () => {
    for (const s of SESSIONS) for (const seg of s.segments) {
      if (seg.type !== 'block') continue
      for (const p of seg.exercises) {
        expect(p.sets, `${s.key} ${p.exerciseId}`).toBeGreaterThan(0)
        if (p.repsMin !== undefined && p.repsMax !== undefined) expect(p.repsMin).toBeLessThanOrEqual(p.repsMax)
        if (p.maxLb !== undefined) {
          expect(EXERCISE_MAP[p.exerciseId].loadType, `${s.key} ${p.exerciseId}: maxLb nur an der Bio Force`).toBe('bioforce')
          expect(p.maxLb).toBeGreaterThanOrEqual(5)
          expect(p.maxLb).toBeLessThanOrEqual(125)
        }
      }
    }
  })
})

describe('Übungsbibliothek', () => {
  it('eindeutige Kennungen; eine Sitz-Angabe gibt es nur an der Bio Force', () => {
    const ids = EXERCISES.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
    // Übungen, die mit und ohne Sitz gehen (Wadenheben), tragen bewusst keine Angabe
    for (const e of EXERCISES) if (e.seat) expect(e.loadType, e.id).toBe('bioforce')
  })

  it('zu jedem Bildverweis liegt die Datei im Projekt', () => {
    expect(IMAGES.size).toBeGreaterThan(100)
    for (const e of EXERCISES) {
      if (e.genImage) {
        expect(IMAGES.has(`img/gen/${e.genImage}_start.webp`), `${e.id}: Startbild`).toBe(true)
        if (!e.noEndPhoto) expect(IMAGES.has(`img/gen/${e.genImage}_end.webp`), `${e.id}: Endbild`).toBe(true)
      } else if (e.bioforceNo) {
        expect(IMAGES.has(`img/bioforce/bf${String(e.bioforceNo).padStart(3, '0')}_start.webp`), `${e.id}: Nr. ${e.bioforceNo}`).toBe(true)
      }
    }
  })
})

const prescriptions = (s: Session) => s.segments.flatMap((seg) => (seg.type === 'block' ? seg.exercises : []))
const capOf = (week: number, exerciseId: string) => Math.max(...WEEKS[week - 1].sessions.flatMap(prescriptions).filter((e) => e.exerciseId === exerciseId).map((e) => e.maxLb!))

describe('Block 3 (Wochen 10, 13 und 14)', () => {
  const weeks = WEEKS.filter((w) => [10, 13, 14].includes(w.number))

  it('fünf Einheiten Mo–Fr je Woche', () => {
    expect(weeks.length).toBe(3)
    for (const w of weeks) expect(w.sessions.map((s) => s.weekday), `Woche ${w.number}`).toEqual([1, 2, 3, 4, 5])
  })

  it('Schulter-Regeln: Schrägdrücken gedeckelt, nichts über Kopf, Dips erst nach Woche 10, Latzug einarmig', () => {
    for (const w of weeks) {
      const all = w.sessions.flatMap(prescriptions)
      const ids = all.map((e) => e.exerciseId)
      expect(ids, `Woche ${w.number}`).not.toContain('schulterdruecken')
      expect(ids, `Woche ${w.number}`).not.toContain('trizeps-ueberkopf')
      expect(ids, `Woche ${w.number}`).not.toContain('latzug')
      expect(ids, `Woche ${w.number}`).toContain('latzug-einarmig')
      expect(ids.includes('dips'), `Woche ${w.number}`).toBe(w.number > 10)
      const press = all.filter((e) => e.exerciseId === 'schraegdruecken')
      expect(press.length).toBe(2)
      for (const e of press) expect(e.maxLb, `Woche ${w.number}`).toBeLessThanOrEqual(47.5)
    }
    expect(weeks.map((w) => capOf(w.number, 'schraegdruecken'))).toEqual([40, 42.5, 45])
  })
})

describe('Wiedereinstieg nach dem Infekt (Wochen 11 und 12)', () => {
  const [w11, w12] = [WEEKS[10], WEEKS[11]]

  it('der Plan hat 19 Wochen, ab Woche 15 noch ohne Einheiten', () => {
    expect(WEEKS.length).toBe(19)
    expect(WEEKS.filter((w) => w.sessions.length === 0).map((w) => w.number)).toEqual([15, 16, 17, 18, 19])
    for (const w of [w11, w12]) expect(w.sessions.map((s) => s.weekday), `Woche ${w.number}`).toEqual([1, 2, 3, 4, 5])
  })

  it('Woche 11: höchstens 2 Sätze, Lasten gehalten, keine Intervalle, Tests oder Finisher, zwei Läufe', () => {
    for (const s of w11.sessions) {
      expect(s.segments.some((seg) => ['interval', 'amrap', 'test', 'challenge'].includes(seg.type)), s.key).toBe(false)
      for (const e of prescriptions(s)) {
        expect(e.sets, `${s.key} ${e.exerciseId}`).toBeLessThanOrEqual(2)
        if (EXERCISE_MAP[e.exerciseId].loadType === 'bioforce') expect(e.hold, `${s.key} ${e.exerciseId}`).toBe(true)
      }
    }
    const runs = w11.sessions.flatMap((s) => s.segments).filter((seg) => seg.type === 'cardio')
    expect(runs.map((seg) => seg.type === 'cardio' && seg.exerciseId)).toEqual(['laufen-z2', 'laufen-z2'])
  })

  it('Obergrenzen steigen von Woche 11 über 12 bis zum Stand von vor der Pause (Woche 13)', () => {
    for (const id of ['kabel-kniebeuge', 'rudern-stehend', 'schraegdruecken']) {
      expect(capOf(11, id), id).toBeLessThan(capOf(12, id))
      expect(capOf(12, id), id).toBeLessThan(capOf(13, id))
    }
    expect([capOf(11, 'kabel-kniebeuge'), capOf(12, 'kabel-kniebeuge'), capOf(13, 'kabel-kniebeuge')]).toEqual([62.5, 67.5, 72.5])
  })

  it('Schulter-Regeln gelten weiter: keine Dips, nichts über Kopf', () => {
    for (const w of [w11, w12]) {
      const ids = w.sessions.flatMap(prescriptions).map((e) => e.exerciseId)
      for (const id of ['dips', 'schulterdruecken', 'trizeps-ueberkopf', 'latzug']) expect(ids, `Woche ${w.number}`).not.toContain(id)
    }
  })
})

describe('Accumulator', () => {
  it('nur 16–65, ganzzahlig, Burpees steigen mit der Zahl', () => {
    expect(accumulatorBurpees(15)).toBeUndefined()
    expect(accumulatorBurpees(66)).toBeUndefined()
    expect(accumulatorBurpees(44.5)).toBeUndefined()
    expect(accumulatorBurpees(16)).toBe(1)
    expect(accumulatorBurpees(65)).toBe(120)
    for (let n = 17; n <= 65; n++) expect(accumulatorBurpees(n)!).toBeGreaterThan(accumulatorBurpees(n - 1)!)
  })
})
