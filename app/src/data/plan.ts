import type { Block, ChallengeTarget, Prescription, Segment, Session, TimedItem, TimedRole, Week } from './planTypes'
import { MOBILITY_SESSIONS } from './mobility'
import { ACCUMULATOR_KEY } from './accumulator'

export const PLAN_NAME = 'Transformation 16'
export const DEFAULT_START = '2026-09-21'

export const BLOCKS: Block[] = [
  { number: 1, name: 'Fundament', weeks: [1, 2, 3, 4], focus: 'Technik an der Bio Force, Einstufung, Hypertrophie-Basis, Knie-Aufbau', repRange: '8–12 Wdh., 1–2 RIR' },
  { number: 2, name: 'Hypertrophie', weeks: [5, 6, 7, 8], focus: 'Muskelaufbau mit Schwerpunkt obere Brust, Schultern, Beine', repRange: '6–10 Wdh., 0–2 RIR' },
  { number: 3, name: 'Kraft & Power', weeks: [9, 10, 11, 12, 13, 14, 15], focus: 'Übergangswoche (9), Kraft (10, 13, 14), Wiedereinstieg nach dem Infekt (11, 12), Challenge (15)', repRange: '4–6 Wdh., 2–3 RIR + Power' },
  { number: 4, name: 'Transformation', weeks: [16, 17, 18, 19], focus: 'Kraft halten, Hypertrophie-Intensivierung, Fettabbau, HIIT ≥ 75 min/Woche', repRange: '6–10 Wdh., 0–1 RIR' },
]

// Wochenziele der Kraftausdauer-Challenge (Woche 4): Faktor × Benchmark
export const CHALLENGE_TARGETS: ChallengeTarget[] = [
  // Reihenfolge = Reihenfolge im Zirkel des Users (Pull-Ups zuerst, Wunsch 12.10.2026)
  { exerciseId: 'pullup', label: 'Pull-Ups', benchmarkKey: 'pullupsMax', factor: 12, fallback: 144 },
  { exerciseId: 'pushup', label: 'Push-Ups', benchmarkKey: 'pushupsMax', factor: 8, fallback: 520 },
  { exerciseId: 'kniebeuge-bw', label: 'Kniebeugen', benchmarkKey: 'squats1min', factor: 10, fallback: 500 },
  { exerciseId: 'burpee', label: 'Burpees', benchmarkKey: 'burpees5min', factor: 4, fallback: 272 },
]

// ---------- Bausteine ----------
const p = (exerciseId: string, sets: number, o: Partial<Prescription> = {}): Prescription => ({ exerciseId, sets, ...o })
const reps = (exerciseId: string, sets: number, repsMin: number, repsMax: number, o: Partial<Prescription> = {}): Prescription =>
  ({ exerciseId, sets, repsMin, repsMax, ...o })

// Zeitgeführte Abläufe: jeder Posten läuft mit Timer, danach geht es mit Signal von selbst weiter (Wunsch des Users, 23.09.2026).
// Warm-up etwa 8 min, Cool-down etwa 5 min: statisches Dehnen 30–45 s je Seite, nur nach dem Training (vorher kostet es Kraft).
const timed = (role: TimedRole, title: string, items: TimedItem[]): Segment => ({ type: 'timed', role, title, items })
const t = (exerciseId: string, seconds: number, o: Partial<TimedItem> = {}): TimedItem => ({ exerciseId, seconds, ...o })
const txt = (title: string, seconds: number, note?: string): TimedItem => ({ title, seconds, note })
const straight = (label: string, exercises: Prescription[], restSec: number, note?: string): Segment =>
  ({ type: 'block', label, kind: 'straight', exercises, restSec, note })
const superset = (label: string, exercises: Prescription[], restBetweenSec = 30, restSec = 90, note?: string): Segment =>
  ({ type: 'block', label, kind: 'superset', exercises, restSec, restBetweenSec, note })

// Umbau-Hinweise: Jede Einheit ist so sortiert, dass der Sitz höchstens einmal umgebaut wird.
// Innerhalb eines Supersatzes haben alle Bio-Force-Übungen denselben Sitz-Status (Exercise.seat).
const SEAT_OFF: Segment = { type: 'note', title: 'Umbau: Sitz abbauen', text: 'Alle folgenden Bio-Force-Übungen dieser Einheit laufen ohne Sitz.' }
const SEAT_ON: Segment = { type: 'note', title: 'Umbau: Sitz anbringen', text: 'Sitz und Beinmodul anbringen. Alle folgenden Bio-Force-Übungen dieser Einheit laufen mit Sitz.' }

const WARM_PUSH = timed('warmup', 'Warm-up', [
  t('seil', 120, { reps: 'locker' }),
  t('shoulder-circles', 30),
  t('cat-cow', 40, { reps: '10×' }),
  t('open-book', 30, { perSide: true, reps: '6× je Seite' }),
  t('wall-slides', 40, { reps: '10×' }),
  t('scapula-pushup', 30, { reps: '10×' }),
  t('schraegdruecken', 120, { reps: '2 × 10 leicht', note: 'Aufwärmsätze, etwa halbe Arbeitslast' }),
])
const WARM_LEGS = timed('warmup', 'Warm-up', [
  txt('Marschieren oder Seil leicht', 150),
  t('hip-cars', 30, { perSide: true, reps: '3 Kreise je Richtung' }),
  t('knee-wall-mob', 30, { perSide: true, reps: '10×' }),
  t('leg-swings', 30, { perSide: true, reps: '10× vor/zurück, 10× seitlich' }),
  t('ninety-ninety-switch', 45, { reps: '8 Wechsel' }),
  t('kniebeuge-bw', 30, { reps: '10 halbe Kniebeugen' }),
  t('wall-sit', 30, { note: 'Sehnenvorbereitung' }),
  txt('Pause', 20),
  t('wall-sit', 30, { note: 'Sehnenvorbereitung' }),
])
const WARM_PULL = timed('warmup', 'Warm-up', [
  t('seil', 120, { reps: 'locker' }),
  t('shoulder-circles', 30),
  t('open-book', 30, { perSide: true, reps: '6× je Seite' }),
  t('thread-needle', 30, { perSide: true, reps: '6× je Seite' }),
  t('scapula-pullup', 60, { reps: '2 × 8' }),
  t('dead-hang', 20),
  t('latzug', 90, { reps: '2 × 10 leicht', note: 'Aufwärmsätze, etwa halbe Arbeitslast' }),
])
const WARM_FULL = timed('warmup', 'Warm-up', [
  t('seil', 120, { reps: 'locker' }),
  t('hip-cars', 30, { perSide: true, reps: '3 Kreise je Richtung' }),
  t('shoulder-cars', 30, { perSide: true, reps: '3 Kreise' }),
  t('open-book', 30, { perSide: true, reps: '6× je Seite' }),
  t('deep-squat-hold', 30, { note: 'ohne Gewicht, leicht wiegen' }),
  t('pushup', 30, { reps: '10× leicht' }),
  t('kniebeuge-bw', 30, { reps: '10×' }),
])
const WARM_CARDIO = timed('warmup', 'Warm-up', [
  txt('Gehen und leichtes Laufen im Wechsel', 240),
  t('ankle-circles', 20, { perSide: true }),
  t('leg-swings', 30, { perSide: true, reps: '10× vor/zurück, 10× seitlich' }),
  t('calf-dyn', 60),
  t('knee-wall-mob', 30, { perSide: true, reps: '10×' }),
])
// Cool-downs: keine Schulterdehnung über Kreuz mehr (belastet das Schultereckgelenk, rechte Schulter des Users)
const COOL_PUSH = timed('cooldown', 'Cool-down', [
  t('chest-doorway', 40, { perSide: true }),
  t('triceps-stretch', 30, { perSide: true }),
  t('dead-hang', 30, { note: 'Zehen am Boden zum Dosieren' }),
  t('sleeper-stretch', 30, { perSide: true, note: 'sanft' }),
  t('puppy-pose', 40),
])
const COOL_LEGS = timed('cooldown', 'Cool-down', [
  t('couch-stretch', 45, { perSide: true }),
  t('hamstring-stretch', 40, { perSide: true }),
  t('adductor-rock', 30, { perSide: true }),
  t('calf-wall', 40, { perSide: true, note: 'je 20 s gestreckt und gebeugt' }),
])
const COOL_PULL = timed('cooldown', 'Cool-down', [
  t('dead-hang', 25),
  txt('Pause', 15),
  t('dead-hang', 25),
  t('puppy-pose', 40),
  t('biceps-wall', 30, { perSide: true }),
  t('forearm-stretch', 30),
  t('open-book', 30, { perSide: true, reps: '5× je Seite, langsam' }),
])
const COOL_FULL = timed('cooldown', 'Cool-down', [
  t('couch-stretch', 40, { perSide: true }),
  t('chest-doorway', 40, { perSide: true }),
  t('dead-hang', 30, { note: 'Zehen am Boden zum Dosieren' }),
  t('hamstring-stretch', 30, { perSide: true }),
])
const COOL_CARDIO = timed('cooldown', 'Cool-down', [
  txt('Gehen, bis der Puls unter 100 ist', 90),
  t('calf-wall', 30, { perSide: true, note: 'je 15 s gestreckt und gebeugt' }),
  t('quad-stretch', 30, { perSide: true }),
  t('couch-stretch', 40, { perSide: true }),
])

// ---------- Woche 1: Einstufung ----------
const w1: Week = {
  number: 1,
  title: 'Einstufung und Technik',
  note: 'Volumen reduziert. Bei Bio-Force-Übungen wird das 10RM gesucht: Satz 1 leicht, Satz 2 schwerer, Satz 3 die vermutete 10RM-Last. Last notieren.',
  sessions: [
    {
      key: 'w1-push', weekday: 1, title: 'Push + Core', kind: 'kraft', minutes: 60, focus: 'Einstufung Brust, Schultern, Trizeps',
      segments: [
        WARM_PUSH,
        { type: 'test', label: 'A', exerciseId: 'pushup', benchmarkKey: 'pushupsMax', unit: 'reps', description: 'Max-Test: so viele saubere Push-Ups am Stück wie möglich (Goliaz-Standard).', restSec: 180 },
        straight('B', [p('schraegdruecken', 3, { repsMin: 10, repsMax: 10, ramp: true, loadHint: '10RM finden: leicht → schwerer → 10RM' })], 150),
        straight('C', [reps('fliegende-oben', 3, 12, 12, { rir: '1–2', loadHint: 'leicht starten' })], 75),
        { type: 'test', label: 'D', exerciseId: 'dips', benchmarkKey: 'dipsMax', unit: 'reps', description: 'Max-Test Dips, strikt.', restSec: 120, followUp: reps('dips', 2, 8, 8, { loadHint: 'Arbeitssätze nach dem Test; wenn 8 nicht sauber gehen: ca. 60 % vom Max' }) },
        straight('E', [reps('trizeps-ueberkopf', 2, 12, 12, { rir: '1–2' })], 60),
        SEAT_OFF,
        straight('F', [reps('face-pull', 3, 15, 15, { rir: '1–2' })], 45),
        straight('G', [reps('seitheben', 3, 12, 12, { perSide: true, rir: '1–2' })], 45),
        { type: 'test', label: 'Core', exerciseId: 'plank', benchmarkKey: 'plankMax', unit: 'seconds', description: 'Elbow Plank so lange wie möglich mit sauberer Haltung.', restSec: 60 },
        straight('Core', [reps('pallof', 2, 10, 10, { perSide: true })], 45),
        COOL_PUSH,
      ],
    },
    {
      key: 'w1-beine', weekday: 2, title: 'Beine + Hüfte', kind: 'kraft', minutes: 55, focus: 'Einstufung Beine, kniefreundlich',
      segments: [
        WARM_LEGS,
        straight('A', [p('kabel-kniebeuge', 3, { repsMin: 10, repsMax: 10, ramp: true, tempo: '3-1-1', loadHint: '10RM finden' })], 150),
        straight('B', [p('rdl', 3, { repsMin: 10, repsMax: 10, ramp: true, loadHint: '10RM finden' })], 150),
        superset('C', [reps('split-squat', 3, 8, 8, { perSide: true, loadHint: 'Leicht starten, notfalls ohne Last' }), reps('hueftabduktion', 2, 15, 15, { perSide: true })], 30, 75),
        superset('D', [reps('wadenheben', 2, 15, 15), reps('superman', 2, 12, 12)], 20, 45),
        SEAT_ON,
        superset('E', [reps('beinbeuger', 3, 10, 10, { perSide: true, tempo: '3-1-3', rir: '2' }), reps('beinstrecker', 3, 12, 12, { tempo: '3-1-3', loadHint: 'leicht' })], 30, 75),
        straight('Core', [reps('dead-bug', 2, 10, 10, { perSide: true })], 45),
        COOL_LEGS,
      ],
    },
    {
      key: 'w1-pull', weekday: 3, title: 'Pull + hintere Schulter', kind: 'kraft', minutes: 60, focus: 'Einstufung Rücken, Bizeps',
      segments: [
        WARM_PULL,
        { type: 'test', label: 'A', exerciseId: 'pullup', benchmarkKey: 'pullupsMax', unit: 'reps', description: 'Max-Test: strikte Pull-Ups am Stück.', restSec: 180, followUp: reps('pullup', 2, 6, 8, { loadHint: 'ca. 60 % vom Max' }) },
        straight('B', [p('rudern-stehend', 3, { repsMin: 10, repsMax: 10, ramp: true, loadHint: '10RM finden' })], 150),
        straight('C', [reps('latzug', 3, 10, 12, { rir: '1–2' })], 75),
        superset('D', [reps('rudern-einarmig', 3, 10, 10, { perSide: true }), reps('australian-pullup', 3, 10, 12)]),
        SEAT_OFF,
        straight('E', [reps('reverse-fly', 3, 15, 15, { rir: '1–2' })], 45),
        superset('F', [reps('bizeps-curl', 2, 12, 12), reps('hammer-curl', 2, 12, 12)], 20, 45),
        superset('Core', [reps('hanging-knee-raise', 3, 10, 10), p('side-plank', 2, { seconds: 30, perSide: true })], 20, 45),
        COOL_PULL,
      ],
    },
    {
      key: 'w1-cardio', weekday: 4, title: 'Cardio: Burpee-Test + Zone 2', kind: 'cardio', minutes: 45, focus: 'Einstufung Ausdauer',
      segments: [
        WARM_CARDIO,
        { type: 'amrap', label: 'A', minutes: 5, exercises: [{ exerciseId: 'burpee', reps: 1 }], countLabel: 'Wiederholungen', benchmarkKey: 'burpees5min', description: '5-min-Burpee-Test: gleichmäßig anfangen, letzte Minute alles geben. Nur vollständige Wiederholungen zählen.' },
        { type: 'note', title: 'Pause', text: '4 min gehen.' },
        { type: 'cardio', label: 'B', minutes: 20, exerciseId: 'walk-run', description: 'Zone 2 als Walk-Run: 3 min laufen / 1 min gehen, 5 Runden.', hrZone: '116–128', alternative: 'Indoor: Seilspringen 40 s locker / 20 s gehen, 20 Runden. Bei Knieschmerz Marschieren mit Armzug.' },
        COOL_CARDIO,
      ],
    },
    {
      key: 'w1-full', weekday: 5, title: 'Ganzkörper Hypertrophie', kind: 'kraft', minutes: 60, focus: 'Schwachstellen: obere Brust, Schultern',
      segments: [
        WARM_FULL,
        superset('A', [reps('pushup-defizit', 3, 10, 15, { rir: '1–2' }), reps('latzug-eng', 3, 10, 12)]),
        superset('B', [reps('schraegdruecken', 3, 10, 10, { loadHint: '10RM vom Montag minus 5 lb (zwei Rasten)' }), reps('rudern-einarmig', 3, 10, 10, { perSide: true })]),
        superset('C', [reps('schulterdruecken', 3, 10, 10, { rir: '1–2' }), reps('step-up', 3, 10, 10, { perSide: true, loadHint: 'Kettlebell 8 kg' })]),
        SEAT_OFF,
        superset('D', [reps('pull-through', 3, 12, 12, { rir: '1–2' }), reps('seitheben', 2, 15, 15, { perSide: true })], 30, 60),
        { type: 'amrap', label: 'Finisher', minutes: 6, exercises: [{ exerciseId: 'burpee', reps: 5 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'kniebeuge-bw', reps: 15 }], countLabel: 'Runden', benchmarkKey: 'amrap6', description: 'So viele Runden wie möglich in 6 Minuten.' },
        COOL_FULL,
      ],
    },
  ],
}

// ---------- Woche 2 und 3 ----------
function buildWeek(n: 2 | 3): Week {
  const extra = n === 3 ? 1 : 0
  const fin = n === 3 ? 8 : 6
  return {
    number: n,
    title: n === 2 ? 'Volles Volumen' : 'Höchstes Volumen im Block',
    note: n === 2
      ? 'Startlasten = 10RM aus Woche 1 minus 5 lb pro Seite (zwei Rasten). Doppelte Progression: obere Wiederholungszahl in allen Sätzen bei ≤ 1 RIR erreicht → nächstes Mal +5 lb, bei kleinen Übungen (Seitheben, Face Pulls, Reverse Flys) nur eine Raste = +2,5 lb.'
      : 'A- und B-Übungen mit einem Satz mehr. Finisher 8 Minuten. Zone 2 erstmals durchgehend laufen, wenn die Knie ruhig waren.',
    sessions: [
      {
        key: `w${n}-push`, weekday: 1, title: 'Push + Core', kind: 'kraft', minutes: 60, focus: 'Obere Brust, Schultern, Trizeps',
        segments: [
          WARM_PUSH,
          straight('A', [reps('schraegdruecken', 4 + extra, 8, 10, { rir: '1–2' })], 120),
          straight('B', [reps('pushup', 3 + extra, 12, 15, { rir: '1–2', loadHint: 'Gehen 15 mit 3+ RIR: schwerere Variante statt mehr Wiederholungen. Stufen: Defizit auf Parallettes mit 1 s Pause unten → Füße auf der Box → beides oder Tempo 3-1-1' })], 90),
          straight('C', [reps('fliegende-oben', 3, 12, 12, { rir: '1–2' })], 75),
          straight('D', [reps('dips', 3, 8, 10, { rir: '1–2', loadHint: 'Gehen 10 mit 3+ RIR: langsame Negative (3 s) oder Tempo 3-1-1, nicht mehr Wiederholungen' })], 90),
          straight('E', [reps('trizeps-ueberkopf', 2, 12, 12, { rir: '1–2' })], 60),
          SEAT_OFF,
          straight('F', [reps('face-pull', 3, 15, 15, { rir: '1–2' })], 45),
          straight('G', [reps('seitheben', 3, 12, 12, { perSide: true, rir: '1–2' })], 45),
          superset('Core', [reps('pallof', 2, 10, 10, { perSide: true }), p('plank', 2, { seconds: 45 })], 20, 45),
          { type: 'amrap', label: 'Finisher', minutes: fin, exercises: [{ exerciseId: 'burpee', reps: 6 }, { exerciseId: 'dips', reps: 8 }, { exerciseId: 'mountain-climber', reps: 20 }], countLabel: 'Runden', description: 'Dips ersatzweise 12 Push-Ups.' },
          COOL_PUSH,
        ],
      },
      {
        key: `w${n}-beine`, weekday: 2, title: 'Beine + Hüfte', kind: 'kraft', minutes: 55, focus: 'Kniefreundlicher Aufbau',
        segments: [
          WARM_LEGS,
          straight('A', [reps('kabel-kniebeuge', 4 + extra, 8, 10, { rir: '1–2', tempo: '3-1-1' })], 120),
          straight('B', [reps('rdl', 4 + extra, 8, 10, { rir: '1–2' })], 120),
          superset('C', [reps('split-squat', 3, 10, 10, { perSide: true }), reps('hueftabduktion', 2, 15, 15, { perSide: true })], 30, 75),
          superset('D', [reps('wadenheben', 2, 15, 15), reps('superman', 2, 12, 12)], 20, 45),
          SEAT_ON,
          superset('E', [reps('beinbeuger', 3, 10, 10, { perSide: true, tempo: '3-1-3', rir: '1–2' }), reps('beinstrecker', 3, 12, 12, { tempo: '3-1-3', loadHint: 'leicht' })], 30, 75),
          straight('Core', [reps('dead-bug', 2, 10, 10, { perSide: true })], 45),
          COOL_LEGS,
        ],
      },
      {
        key: `w${n}-pull`, weekday: 3, title: 'Pull + hintere Schulter', kind: 'kraft', minutes: 60, focus: 'Rücken, hintere Schulter, Bizeps',
        segments: [
          WARM_PULL,
          straight('A', [reps('pullup', 4, 6, 9, { rir: '1–2', loadHint: 'ca. 60–70 % vom Max' })], 120),
          straight('B', [reps('rudern-stehend', 4 + extra, 8, 10, { rir: '1–2' })], 120),
          straight('C', [reps('latzug', 3, 10, 12, { rir: '1–2' })], 75),
          superset('D', [reps('rudern-einarmig', 3, 10, 10, { perSide: true }), reps('australian-pullup', 3, 10, 12)]),
          SEAT_OFF,
          straight('E', [reps('reverse-fly', 3, 15, 15, { rir: '1–2' })], 45),
          superset('F', [reps('bizeps-curl', 2, 12, 12), reps('hammer-curl', 2, 12, 12)], 20, 45),
          superset('Core', [reps('hanging-knee-raise', 3, 10, 10), p('side-plank', 2, { seconds: 30, perSide: true })], 20, 45),
          { type: 'amrap', label: 'Finisher', minutes: fin, exercises: [{ exerciseId: 'pullup', reps: 5 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'kniebeuge-bw', reps: 15 }], countLabel: 'Runden', description: 'Pull-Ups ersatzweise Australian Pull-Ups.' },
          COOL_PULL,
        ],
      },
      n === 2
        ? {
            key: 'w2-cardio', weekday: 4, title: 'Cardio: Cooper-Test + Zone 2', kind: 'cardio', minutes: 45, focus: 'Ausdauer-Einstufung',
            segments: [
              WARM_CARDIO,
              { type: 'cardio', label: 'A', minutes: 12, exerciseId: 'cooper', description: '12-min-Cooper-Test: so weit wie möglich laufen. Distanz und Durchschnittsherzfrequenz notieren.', benchmarkKey: 'cooper12', alternative: 'Indoor: 12 min Burpees und Seil im Wechsel (1 min / 1 min), Gesamtzahl Burpees als Wert eintragen.' },
              { type: 'note', title: 'Pause', text: '8 min gehen.' },
              { type: 'cardio', label: 'B', minutes: 12, exerciseId: 'walk-run', description: 'Walk-Run Zone 2: 3 min laufen / 1 min gehen.', hrZone: '116–128', alternative: 'Indoor: Seil 40 s / 20 s.' },
              COOL_CARDIO,
            ],
          }
        : {
            key: 'w3-cardio', weekday: 4, title: 'Cardio: Intervalle + Zone 2', kind: 'cardio', minutes: 50, focus: 'Burpee-Intervalle, erstmals durchgehend laufen',
            segments: [
              WARM_CARDIO,
              { type: 'interval', label: 'A', rounds: 8, workSec: 30, restSec: 60, exerciseId: 'burpee', description: '8 × 30 s Burpees zügig / 60 s gehen.', alternative: 'Bei Knieschmerz: Seil oder Mountain Climbers.' },
              { type: 'cardio', label: 'B', minutes: 20, exerciseId: 'laufen-z2', description: 'Zone 2, durchgehend laufen. Wenn die Knie unruhig sind: Walk-Run beibehalten.', hrZone: '116–128', alternative: 'Indoor: 20 min Seil 45 s / 15 s.', altWorkSec: 45, altRestSec: 15 },
              COOL_CARDIO,
            ],
          },
      {
        key: `w${n}-full`, weekday: 5, title: 'Ganzkörper Hypertrophie', kind: 'kraft', minutes: 60, focus: 'Schwachstellen, Beine leicht, Finisher',
        segments: [
          WARM_FULL,
          superset('A', [reps('pushup-defizit', 3, 10, 15, { rir: '1–2' }), reps('latzug-eng', 3, 10, 12, { rir: '1–2' })]),
          superset('B', [reps('schraegdruecken', 3, 10, 10, { rir: '1–2' }), reps('rudern-einarmig', 3, 10, 10, { perSide: true })]),
          superset('C', [reps('schulterdruecken', 3, 10, 10, { rir: '1–2' }), reps('step-up', 3, 10, 10, { perSide: true, loadHint: 'Kettlebell 8 kg' })]),
          SEAT_OFF,
          superset('D', [reps('hueftstrecken', 3, 12, 12, { rir: '1–2', perSide: true }), reps('seitheben', 3, 15, 15, { perSide: true })], 30, 60),
          // Core-Block am Freitag (Wunsch des Users nach Woche 1: Bauch kam zu kurz), ca. 4 min
          superset('Core', [reps('hanging-knee-raise', 2, 10, 12), p('plank', 2, { seconds: 45 })], 20, 45),
          { type: 'amrap', label: 'Finisher', minutes: 8, exercises: [{ exerciseId: 'burpee', reps: 5 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'kniebeuge-bw', reps: 15 }], countLabel: 'Runden', benchmarkKey: n === 3 ? 'amrap8' : undefined, description: 'So viele Runden wie möglich in 8 Minuten.' },
          COOL_FULL,
        ],
      },
    ],
  }
}

// ---------- Woche 4: Kraftausdauer-Challenge ----------
const CH_DESC = 'Tagesanteil der Wochenziele, frei aufgeteilt in so wenige Sätze wie möglich. Zeit läuft mit.'
const shareDay = (share: number): Segment => ({
  type: 'challenge', label: 'Challenge', description: CH_DESC,
  items: CHALLENGE_TARGETS.map((t) => ({ exerciseId: t.exerciseId, share })),
})
const w4: Week = {
  number: 4,
  title: 'Kraftausdauer-Challenge',
  note: 'Wochenziele: 8 × Push-Up-Max, 12 × Pull-Up-Max, 10 × Kniebeugen pro Minute, 4 × 5-min-Burpees. Kurzer Krafterhalt (2 schwere Übungen) plus Challenge-Block auf Zeit. Do zählen die Tests, Fr wird der Rest erledigt.',
  sessions: [
    {
      key: 'w4-mo', weekday: 1, title: 'Challenge Tag 1 + Push-Erhalt', kind: 'challenge', minutes: 55, focus: 'Krafterhalt Push, Challenge-Anteil 1/5',
      segments: [
        WARM_PUSH,
        straight('Erhalt', [reps('schraegdruecken', 2, 8, 8, { rir: '2' }), reps('dips', 2, 8, 8, { rir: '2' })], 120),
        shareDay(0.21),
        COOL_PUSH,
      ],
    },
    {
      key: 'w4-di', weekday: 2, title: 'Challenge Tag 2 + Beine-Erhalt', kind: 'challenge', minutes: 55, focus: 'Krafterhalt Beine, Challenge-Anteil',
      segments: [
        WARM_LEGS,
        straight('Erhalt', [reps('kabel-kniebeuge', 2, 8, 8, { rir: '2', tempo: '3-1-1' }), reps('rdl', 2, 8, 8, { rir: '2' })], 120),
        SEAT_ON,
        straight('Erhalt 2', [reps('beinstrecker', 2, 10, 10, { tempo: '3-1-3' })], 90),
        shareDay(0.21),
        COOL_LEGS,
      ],
    },
    {
      key: 'w4-mi', weekday: 3, title: 'Challenge Tag 3 + Pull-Erhalt', kind: 'challenge', minutes: 55, focus: 'Krafterhalt Pull, Challenge-Anteil',
      segments: [
        WARM_PULL,
        straight('Erhalt', [reps('rudern-stehend', 2, 8, 8, { rir: '2' }), reps('latzug', 2, 10, 10, { rir: '2' })], 120),
        shareDay(0.21),
        COOL_PULL,
      ],
    },
    {
      key: 'w4-do', weekday: 4, title: 'Test-Tag', kind: 'challenge', minutes: 45, focus: '5-min-Tests, zählen zum Wochenziel',
      segments: [
        WARM_CARDIO,
        { type: 'amrap', label: 'Test 1', minutes: 5, exercises: [{ exerciseId: 'pushup', reps: 1 }], countLabel: 'Wiederholungen', benchmarkKey: 'pushups5min', description: '5 min Push-Ups, so viele wie möglich. Pausen erlaubt.' },
        { type: 'note', title: 'Pause', text: '10 min gehen oder locker bewegen.' },
        { type: 'amrap', label: 'Test 2', minutes: 5, exercises: [{ exerciseId: 'burpee', reps: 1 }], countLabel: 'Wiederholungen', benchmarkKey: 'burpees5min', description: '5 min Burpees, so viele wie möglich. Vergleich mit Woche 1.' },
        { type: 'cardio', label: 'Zone 2', minutes: 15, exerciseId: 'laufen-z2', description: 'Locker auslaufen.', hrZone: '116–128', alternative: 'Indoor: 15 min Seil locker.' },
        COOL_CARDIO,
      ],
    },
    {
      key: 'w4-fr', weekday: 5, title: 'Challenge-Finale', kind: 'challenge', minutes: 60, focus: 'Restbestand auf Zeit + AMRAP 12',
      segments: [
        WARM_FULL,
        { type: 'challenge', label: 'Finale', description: 'Alles, was vom Wochenziel noch offen ist, auf Zeit.', items: CHALLENGE_TARGETS.map((t) => ({ exerciseId: t.exerciseId, share: -1 })) },
        { type: 'amrap', label: 'AMRAP', minutes: 12, exercises: [{ exerciseId: 'pullup', reps: 5 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'kniebeuge-bw', reps: 15 }, { exerciseId: 'burpee', reps: 5 }], countLabel: 'Runden', benchmarkKey: 'amrap12', description: 'Abschluss: 12 Minuten, so viele Runden wie möglich.' },
        COOL_FULL,
      ],
    },
  ],
}

// ---------- Block 2: Hypertrophie (Wochen 5–8) ----------
// Beschluss 11.10.2026 nach Auswertung der Wochen 1–3: Kraft-Einheiten dauerten 82–86 min, Ziel jetzt ca. 70 min
// inkl. Warm-up und Cool-down. Hauptübungen 6–8 Wdh., Nebenübungen 8–10, Isolation 10–15. Woche 5 mit einem Satz
// weniger bei den Hauptübungen (Deload zum Blockstart). Mittwoch ohne einarmiges Rudern und Australian Pull-Ups
// (Beschluss 18.09.), Freitag Kickback und Seitheben als getrennte Blöcke (kein Umbau im Supersatz).
const B2_HINT = 'Neuer Bereich 6–8: Die App rechnet die Last aus deinen 10er-Sätzen um (meist 2,5–5 lb mehr).'
function buildBlock2Week(n: 5 | 6 | 7): Week {
  const main = n === 5 ? 3 : 4 // Sätze der Hauptübungen
  const hint = n === 5 ? B2_HINT : undefined
  const squatHint = n === 5 ? `${B2_HINT} Griffe über je zwei Karabiner (Seilverlängerung) einhängen.` : undefined
  const intervals = n === 5 ? 8 : n === 6 ? 9 : 10
  const z2 = n === 5 ? 20 : 25
  // Woche 7 nach dem Infekt (Sa 31.10.–Mo 02.11.2026, Beschluss 02.11.): Einheiten Di–Sa statt Mo–Fr (Ganzkörper am Samstag),
  // Dienstag als Wiedereinstieg (3 Sätze, Lasten der Vorwoche, 3 RIR, kein Finisher), ab Mittwoch nach HRV normal.
  const reentry = n === 7
  const wd = (d: number): Session['weekday'] => (n === 7 ? d + 1 : d) as Session['weekday']
  const hold = reentry ? true : undefined
  return {
    number: n,
    title: n === 5 ? 'Block 2 Start (leichter)' : n === 6 ? 'Volles Volumen' : 'Wiedereinstieg, dann volles Volumen',
    note: n === 5
      ? 'Hauptübungen 6–8 Wdh. mit 3 Sätzen (Deload zum Blockstart). Progression: obere Wiederholungszahl in allen Sätzen bei RIR 2 → +2,5 lb, bei RIR ≤ 1 → +5 lb. Einheiten ca. 70 min.'
      : n === 6
        ? 'Hauptübungen mit 4 Sätzen. Isolationsübungen bis 0–1 RIR.'
        : 'Nach dem Infekt: Di Push reduziert (3 Sätze, Lasten der Vorwoche, 3 RIR, kein Finisher), ab Mi normal, wenn die Nacht-HRV wieder bei 45–50 liegt und nichts mehr zwickt. Einheiten Di–Sa, Ganzkörper am Samstag, Intervalle 10 Runden. Kraft-Challenge (Woche 8) nur, wenn ab Donnerstag alles normal ist; sonst wird diese Woche wiederholt.',
    sessions: [
      {
        key: `w${n}-push`, weekday: wd(1), title: 'Push + Core', kind: 'kraft', minutes: reentry ? 55 : 70, focus: reentry ? 'Wiedereinstieg: leicht, 3 RIR' : 'Obere Brust, Schultern, Trizeps',
        note: reentry ? 'Wiedereinstieg nach dem Infekt: 3 Sätze, Lasten der Vorwoche ohne Steigerung, überall 3 RIR, kein Finisher. Bei Schwäche oder Gliederschmerzen abbrechen.' : undefined,
        segments: [
          WARM_PUSH,
          straight('A', [reps('schraegdruecken', reentry ? 3 : main, 6, 8, { rir: reentry ? '3' : '1–2', loadHint: hint, hold })], 150),
          superset('B', [reps('dips', 3, 6, 10, { rir: reentry ? '3' : '1–2', hold, loadHint: reentry ? 'Wie letztes Mal (Tempo 3-1-1), aufhören bei 3 RIR' : 'Gehen 10 mit 3+ RIR: schwerere Variante (Negative 3 s, Tempo, Pause unten)' }), reps('fliegende-oben', 3, 10, 12, { rir: reentry ? '3' : '1', hold })], 30, 90),
          superset('C', [reps('trizeps-ueberkopf', 2, 10, 12, { rir: reentry ? '3' : '1', hold, maxLb: n === 7 ? 22.5 : undefined, loadHint: n === 7 ? '22,5 lb (25 lb war RIR 0)' : undefined }), p('plank', 2, { seconds: 60, note: 'Haltezeit wählbar (60/90/120 s oder offen bis Stopp): länger als letztes Mal, Hüfte bleibt oben' })], 20, 45),
          SEAT_OFF,
          straight('D', [reps('seitheben', 3, 12, 15, { perSide: true, rir: reentry ? '2–3' : '0–1', hold })], 45),
          ...(reentry ? [] : [{ type: 'amrap', label: 'Finisher', minutes: 6, exercises: [{ exerciseId: 'burpee', reps: 6 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'mountain-climber', reps: 20 }], countLabel: 'Runden', description: 'So viele Runden wie möglich in 6 Minuten.' } satisfies Segment]),
          COOL_PUSH,
        ],
      },
      {
        key: `w${n}-beine`, weekday: wd(2), title: 'Beine + Hüfte', kind: 'kraft', minutes: 70, focus: 'Kniefreundlich, schwerer',
        note: reentry ? 'Normal (4 Sätze, RIR 1–2), wenn die Nacht-HRV wieder bei 45–50 liegt und keine Gliederschmerzen da sind. Sonst wie am Dienstag: 3 Sätze, Lasten halten, 3 RIR.' : undefined,
        segments: [
          WARM_LEGS,
          straight('A', [reps('kabel-kniebeuge', main, 6, 8, { rir: '1–2', tempo: '3-1-1', loadHint: squatHint })], 120),
          straight('B', [reps('rdl', main, 6, 8, { rir: '1–2', loadHint: n === 7 ? 'Bei 110–115 lb bleiben (Standplatte hebt leicht ab), nicht 120. Mehr Reiz über 3 s ablassen oder Pause unten' : hint, maxLb: n === 7 ? 115 : undefined })], 120),
          superset('C', [reps('split-squat', 3, 8, 10, { perSide: true, rir: '1–2' }), reps('hueftabduktion', 2, 15, 15, { perSide: true })], 30, 75),
          superset('D', [reps('wadenheben', 3, 10, 12, { rir: '1' }), reps('dead-bug', 3, 10, 10, { perSide: true, note: 'Langsam (3 s je Seite), unterer Rücken am Boden. Zu leicht (RIR 4): Arm und Bein ganz strecken, Ferse knapp über dem Boden' })], 20, 45),
          SEAT_ON,
          superset('E', [reps('beinbeuger', 2, 8, 10, { perSide: true, tempo: '3-1-3', rir: '1–2' }), reps('beinstrecker', 2, 10, 12, { tempo: '3-1-3', rir: '2', loadHint: 'Nicht bis zum Versagen: Tempo 3-1-3, RIR 2 (Knieschonung)' })], 30, 75),
          COOL_LEGS,
        ],
      },
      {
        key: `w${n}-pull`, weekday: wd(3), title: 'Pull + hintere Schulter', kind: 'kraft', minutes: 65, focus: 'Rücken, hintere Schulter, Bizeps',
        segments: [
          WARM_PULL,
          straight('A', [reps('pullup', 4, 5, 7, { rir: '1–2', loadHint: 'Gehen 4 × 7 mit 2+ RIR: Variante (Negative, Pause oben) oder 8' })], 120),
          straight('B', [reps('rudern-stehend', main, 6, 8, { rir: '1–2', loadHint: hint })], 120),
          superset('C', [reps('latzug', 3, 8, 10, { rir: '1–2' }), reps('hanging-knee-raise', 3, 10, 12, { loadHint: 'Gehen 12 mit 3+ RIR: Beine gestreckter heben (Richtung Leg Raise), 3 s ablassen' })], 30, 75),
          SEAT_OFF,
          superset('D', [reps('reverse-fly', 3, 12, 15, { rir: '0–1' }), reps('face-pull', 3, 12, 15, { rir: '1' })], 20, 60, 'Beide am Karabiner auf Schulterhöhe, nur die Seile wechseln'),
          superset('E', [reps('bizeps-curl', 2, 10, 12, { rir: '1' }), reps('hammer-curl', 2, 10, 12, { rir: '1' })], 20, 45),
          COOL_PULL,
        ],
      },
      {
        key: `w${n}-cardio`, weekday: wd(4), title: 'Cardio: Intervalle + Zone 2', kind: 'cardio', minutes: 50, focus: `Burpee-Intervalle ${intervals} Runden, Zone 2 ${z2} min`,
        note: reentry ? 'Intervalle nur bei normaler HRV (45–50). Liegt sie noch darunter: Block A überspringen und nur 25–30 min Zone 2.' : undefined,
        segments: [
          WARM_CARDIO,
          { type: 'interval', label: 'A', rounds: intervals, workSec: 30, restSec: 60, exerciseId: 'burpee', description: `${intervals} × 30 s Burpees zügig / 60 s gehen. Puls am Ende der Runden 141–153.`, alternative: reentry ? 'Bei Knieschmerz: Seil oder Mountain Climbers. HRV noch unter 45: Block überspringen, nur Zone 2.' : 'Bei Knieschmerz: Seil oder Mountain Climbers.' },
          { type: 'cardio', label: 'B', minutes: z2, exerciseId: 'laufen-z2', description: 'Zone 2, durchgehend laufen.', hrZone: '116–128', alternative: `Indoor: ${z2} min Seil 45 s / 15 s.`, altWorkSec: 45, altRestSec: 15 },
          COOL_CARDIO,
        ],
      },
      {
        key: `w${n}-full`, weekday: wd(5), title: 'Ganzkörper Hypertrophie', kind: 'kraft', minutes: 70, focus: 'Obere Brust, Schultern, Rücken, Finisher',
        note: reentry ? 'Diese Woche am Samstag. Der Finisher AMRAP 6 ist der Vergleichstest zu Woche 1 (5 Runden).' : undefined,
        segments: [
          WARM_FULL,
          superset('A', [reps('pushup-defizit', 3, 8, 12, { rir: '1–2', loadHint: 'Variante „Füße auf der Box + Tempo 3-1-1“, so dass 8–12 bei RIR 1–2 liegen. Gehen 12 mit 3+ RIR: nächstes Mal 15; gehen 15 mit 2+ RIR: Zusatzlast (Rucksack oder Scheibe, ca. 5 kg) und zurück zu 8–12' }), reps('latzug-eng', 3, 8, 10, { rir: '1–2' })], 30, 75),
          superset('B', [reps('schraegdruecken', 3, 8, 10, { rir: '1–2' }), reps('rudern-einarmig', 3, 8, 10, { perSide: true, rir: '1–2' })], 30, 75),
          superset('C', [reps('schulterdruecken', 3, 8, 10, { rir: '1–2' }), reps('hanging-knee-raise', 3, 10, 12, { loadHint: 'Gehen 12 mit 3+ RIR: Beine gestreckter heben, 3 s ablassen' })], 30, 75),
          SEAT_OFF,
          straight('D', [reps('hueftstrecken', 2, 12, 12, { perSide: true, rir: '1–2' })], 45),
          straight('E', [reps('seitheben', 2, 12, 15, { perSide: true, rir: '0–1' })], 45),
          { type: 'amrap', label: 'Finisher', minutes: 6, exercises: [{ exerciseId: 'burpee', reps: 5 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'kniebeuge-bw', reps: 15 }], countLabel: 'Runden', benchmarkKey: n === 7 ? 'amrap6' : undefined, description: n === 7 ? 'Wie in Woche 1 (5 Runden): Vergleichstest.' : 'So viele Runden wie möglich in 6 Minuten.' },
          COOL_FULL,
        ],
      },
    ],
  }
}

// ---------- Woche 8: Kraft-Challenge ----------
const w8: Week = {
  number: 8,
  title: 'Kraft-Challenge',
  note: 'Max-Tests und Wiederholungsmaxima (5RM/8RM) als Grundlage für Block 3. Wenig Volumen, volle Pausen. Reihenfolge wegen des rechten Ellenbogens (Kabel-Kniebeuge, Ablassen der Last am 04.11.) umgestellt: Mo Beine, Di Pull, Mi Bleep-Test, Do Drücken, Fr Push-Ups + AMRAP. Zwickt der Ellenbogen in den Aufwärmsätzen: Test beim letzten schmerzfreien Satz beenden. Bleep-Test nur bei ruhigen Knien (Kurz-Check Knie ≤ 2), sonst 5-min-Burpees. Mobility-Check diese Woche.',
  sessions: [
    {
      // 08.11.2026: Drücken von Mo auf Do (rechter Ellenbogen bekommt vier Tage ohne Drücken), Beine Mo, Pull Di, Bleep Mi (Auto für die Sportanlage erst ab Mittwoch). Schlüssel bleiben.
      key: 'w8-di', weekday: 1, title: 'Test: RDL und Kniebeuge 8RM', kind: 'challenge', minutes: 50, focus: 'Beine',
      note: 'Ellenbogen schonen: Griffe bleiben während des ganzen Satzes an den Schultern. Aufnehmen und Ablassen nur in der tiefen Hocke, wenn der Gewichtsblock aufliegt und das Seil locker ist; nie im Stand mit den Armen hochziehen oder ablassen. Reicht das Seil in der Hocke nicht locker bis zur Schulter: einen Karabiner mehr. Lieber drei als vier Aufnahmen: Satz 1 gleich mit 60 lb.',
      segments: [
        WARM_LEGS,
        straight('A', [p('kabel-kniebeuge', 4, { repsMin: 8, repsMax: 8, ramp: true, tempo: '3-1-1', loadHint: '8RM finden: Satz 1 mit 60 lb (Arbeitslast), dann je 2,5–5 lb mehr; erwartet 65–67,5. Knie ruhig halten, kein Versagen erzwingen. Nach dem letzten Satz mit den Griffen an den Schultern in die Hocke, erst unten loslassen.' })], 150),
        straight('B', [p('rdl', 4, { repsMin: 8, repsMax: 8, ramp: true, maxLb: 125, loadHint: '8RM finden: Satz 1 mit 115, dann 120, 125. Bei 125 lb ist die Skala zu Ende; gehen 125 × 8 mit 1+ RIR, ist das Gerät für den RDL ausgereizt (Block 3: Tempo, Pause unten, einbeinig).' })], 150),
        superset('C', [reps('wadenheben', 2, 10, 12), reps('dead-bug', 2, 10, 10, { perSide: true })], 20, 45),
        COOL_LEGS,
      ],
    },
    {
      key: 'w8-mi', weekday: 2, title: 'Test: Pull-Ups + Rudern 5RM', kind: 'challenge', minutes: 55, focus: 'Ziehen, Pull-Up-Leiter',
      segments: [
        WARM_PULL,
        { type: 'test', label: 'A', exerciseId: 'pullup', benchmarkKey: 'pullupsMax', unit: 'reps', description: 'Max-Test: strikte Pull-Ups am Stück. Vergleich Woche 1: 11.', restSec: 240 },
        straight('B', [p('rudern-stehend', 4, { repsMin: 5, repsMax: 5, ramp: true, loadHint: '5RM finden: Satz 1 mit der 8er-Last, dann je 5 lb mehr' })], 180),
        { type: 'test', label: 'Leiter', exerciseId: 'pullup', benchmarkKey: 'pullupLadder', unit: 'reps', description: 'Die Leiter: 1 Pull-Up, kurz absetzen, 2, 3, 4 … bis eine Stufe nicht mehr sauber geht. Pause zwischen den Stufen so lang wie die Stufe gedauert hat. Eintragen: Summe aller sauberen Wiederholungen (z. B. bis Stufe 6 = 21).', restSec: 120 },
        SEAT_OFF,
        superset('C', [reps('reverse-fly', 2, 12, 15), reps('face-pull', 2, 12, 15)], 20, 60),
        COOL_PULL,
      ],
    },
    {
      key: 'w8-do', weekday: 3, title: 'Test: Bleep (VO2max)', kind: 'challenge', minutes: 45, focus: 'Ausdauer-Benchmark',
      note: 'Diese Woche am Mittwoch (Sportanlage). Bleep-Test in der Goliaz-App, 20 m exakt abmessen. Knie im Kurz-Check über 2: stattdessen 5-min-Burpees als freies Training.',
      segments: [
        WARM_CARDIO,
        { type: 'test', label: 'A', exerciseId: 'bleep', benchmarkKey: 'bleepVo2', unit: 'reps', description: 'Bleep-Test in der Goliaz-App starten (2 Marker, genau 20 m). Eintragen: die letzte Zahl vor dem Verpassen. Vergleich 11.08.2026: 44. Nur bei ruhigen Knien; sonst überspringen und stattdessen 5-min-Burpees als Freies Training (Max-Test).', restSec: 0 },
        { type: 'cardio', label: 'B', minutes: 15, exerciseId: 'laufen-z2', description: 'Locker auslaufen oder gehen.', hrZone: '116–128', alternative: 'Indoor: 15 min Seil locker 45 s / 15 s.', altWorkSec: 45, altRestSec: 15 },
        COOL_CARDIO,
      ],
    },
    {
      key: 'w8-mo', weekday: 4, title: 'Test: Schrägdrücken 5RM + Dips', kind: 'challenge', minutes: 50, focus: 'Oberkörper drücken',
      note: 'Diese Woche am Donnerstag. Rechter Ellenbogen: die Aufwärmsätze entscheiden. Zwickt es beim 5RM, beim letzten schmerzfreien Satz aufhören; Dips-Max nur bei ruhigem Ellenbogen, sonst in der ersten Woche von Block 3 nachholen.',
      segments: [
        WARM_PUSH,
        straight('A', [p('schraegdruecken', 4, { repsMin: 5, repsMax: 5, ramp: true, loadHint: '5RM finden: Satz 1 mit der 8er-Last, dann je 5 lb mehr, bis 5 gerade noch sauber gehen' })], 180),
        { type: 'test', label: 'B', exerciseId: 'dips', benchmarkKey: 'dipsMax', unit: 'reps', description: 'Max-Test Dips, strikt. Vergleich Woche 1: 18.', restSec: 120 },
        { type: 'test', label: 'Core', exerciseId: 'plank', benchmarkKey: 'plankMax', unit: 'seconds', description: 'Elbow Plank so lange wie möglich. Vergleich Woche 1: 2:31.', restSec: 60 },
        SEAT_OFF,
        straight('C', [reps('seitheben', 2, 12, 15, { perSide: true })], 45),
        COOL_PUSH,
      ],
    },
    {
      key: 'w8-fr', weekday: 5, title: 'Test: Push-Ups + AMRAP 12', kind: 'challenge', minutes: 50, focus: 'Vergleich mit Woche 1 und 4',
      segments: [
        WARM_FULL,
        { type: 'test', label: 'A', exerciseId: 'pushup', benchmarkKey: 'pushupsMax', unit: 'reps', description: 'Max-Test Push-Ups (Goliaz-Standard). Vergleich Woche 1: 63.', restSec: 300 },
        { type: 'amrap', label: 'AMRAP', minutes: 12, exercises: [{ exerciseId: 'pullup', reps: 5 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'kniebeuge-bw', reps: 15 }, { exerciseId: 'burpee', reps: 5 }], countLabel: 'Runden', benchmarkKey: 'amrap12', description: 'Wie am Freitag der Woche 4: 12 Minuten, so viele Runden wie möglich. Vergleich.' },
        COOL_FULL,
      ],
    },
  ],
}

// ---------- Woche 9: Übergangswoche (eingeschoben am 15.11.2026) ----------
// Rechte Schulter nach dem Drück-Test vom 11.11. gereizt (Schrägdrücken 52,5 lb × 5 bis zum Versagen, Griffe zu weit außen).
// Block 3 beginnt deshalb mit einer leichten Woche; der Plan hat damit 17 Wochen. Lasten über hold + maxLb auf dem Stand von Woche 7,
// Schrägdrücken als Technik-Einheit, keine Dips, kein Drücken über Kopf. Ausdauer-Test ist ab jetzt der Accumulator (drinnen) statt Bleep.
const SHOULDER_RULE = 'Schulter: Schmerz im Satz höchstens 2 von 10, und in der Nacht danach darf es nicht schlechter werden. Sonst Satz beenden und die Übung weglassen.'
const w9: Week = {
  number: 9,
  title: 'Übergangswoche (Schulter)',
  note: `Eingeschobene leichte Woche nach der Kraft-Challenge: rechte Schulter beruhigen, Technik beim Schrägdrücken, Ausdauer wieder aufnehmen. Lasten wie in Woche 7, 3 Sätze, RIR 3. Keine Dips, kein Schulterdrücken, keine Max-Tests außer dem Accumulator am Freitag. ${SHOULDER_RULE} Block 3 (4–6 Wdh.) startet in Woche 10, wenn die Nächte schmerzfrei sind und der Donnerstag ohne Nachwirkung bleibt. Fotos am Montag.`,
  sessions: [
    {
      key: 'w9-beine', weekday: 1, title: 'Beine + Hüfte (leicht)', kind: 'kraft', minutes: 60, focus: 'Lasten aus Woche 7, 3 Sätze',
      note: 'Kabel-Kniebeuge nur, wenn das Halten der Griffe an der rechten Schulter schmerzfrei ist; sonst Block A überspringen und beim Split Squat einen Satz mehr. Griffe weiter nur in der tiefen Hocke aufnehmen und ablassen.',
      segments: [
        WARM_LEGS,
        straight('A', [reps('kabel-kniebeuge', 3, 6, 8, { rir: '3', tempo: '3-1-1', hold: true, maxLb: 60, loadHint: '60 lb wie in Woche 7, nicht die Testlast (70)' })], 120),
        straight('B', [reps('rdl', 3, 6, 8, { rir: '3', hold: true, maxLb: 120, loadHint: '115–120 lb, 3 s ablassen' })], 120),
        superset('C', [reps('split-squat', 3, 8, 10, { perSide: true, rir: '2–3', hold: true }), reps('hueftabduktion', 2, 15, 15, { perSide: true, hold: true })], 30, 75),
        superset('D', [reps('wadenheben', 3, 10, 12, { rir: '2', hold: true }), reps('dead-bug', 3, 10, 10, { perSide: true, note: 'Langsam, Arm und Bein ganz strecken' })], 20, 45),
        SEAT_ON,
        superset('E', [reps('beinbeuger', 2, 8, 10, { perSide: true, tempo: '3-1-3', rir: '2', hold: true }), reps('beinstrecker', 2, 10, 12, { tempo: '3-1-3', rir: '2', hold: true, loadHint: 'RIR 2 einhalten, nicht bis zum Versagen' })], 30, 75),
        COOL_LEGS,
      ],
    },
    {
      key: 'w9-cardio', weekday: 2, title: 'Cardio drinnen: Intervalle + Zone 2', kind: 'cardio', minutes: 45, focus: 'Seil-Intervalle 8 Runden, Zone 2 20 min',
      note: 'Cardio läuft ab jetzt standardmäßig drinnen. Diese Woche Seil statt Burpees in den Intervallen (Schulter); draußen laufen bleibt möglich.',
      segments: [
        WARM_CARDIO,
        { type: 'interval', label: 'A', rounds: 8, workSec: 30, restSec: 60, exerciseId: 'seil', description: '8 × 30 s Seil schnell / 60 s gehen. Puls am Ende der Runden 141–153.', alternative: 'Schulter schmerzfrei: Burpees wie gewohnt. Bei Knieschmerz: Mountain Climbers.' },
        { type: 'cardio', label: 'B', minutes: 20, exerciseId: 'laufen-z2', description: 'Zone 2. Standard drinnen: Seil 45 s / 15 s. Draußen durchgehend laufen bleibt möglich.', hrZone: '116–128', alternative: 'Indoor: 20 min Seil 45 s / 15 s.', altWorkSec: 45, altRestSec: 15 },
        COOL_CARDIO,
      ],
    },
    {
      key: 'w9-pull', weekday: 3, title: 'Pull (leicht)', kind: 'kraft', minutes: 55, focus: 'Rücken, hintere Schulter, RIR 3',
      note: 'Pull-Ups nur, wenn das Hängen an der rechten Schulter nichts auslöst; sonst Block A überspringen und beim Latzug einen Satz mehr. Latzug nur im schmerzfreien Bereich. Neu: Latzug einarmig (Sitz unterste Stufe) statt Latzug zur Brust.',
      segments: [
        WARM_PULL,
        straight('A', [reps('pullup', 3, 5, 7, { rir: '3', hold: true, loadHint: 'Standard-Variante, 3 Wiederholungen in Reserve lassen' })], 120),
        straight('B', [reps('rudern-stehend', 3, 6, 8, { rir: '3', hold: true, maxLb: 40, loadHint: '40 lb (5RM war 50)' })], 120),
        superset('C', [reps('latzug-einarmig', 3, 8, 10, { perSide: true, rir: '3', loadHint: 'Erstes Mal einarmig: Sitz auf die unterste Stufe, freie Hand an Lehne oder Sitz. Mit deiner letzten Latzug-Last beginnen (Last je Arm ist dieselbe) und nur so weit steigern, dass 3 in Reserve bleiben' }), reps('dead-bug', 3, 10, 10, { perSide: true })], 30, 75),
        SEAT_OFF,
        superset('D', [reps('reverse-fly', 3, 12, 15, { rir: '1–2', hold: true }), reps('face-pull', 3, 12, 15, { rir: '1–2', hold: true, loadHint: 'Heute mit den zwei Handgriffen (kein Umstecken im Supersatz)' })], 20, 60, 'Beide am Karabiner auf Schulterhöhe, nur die Seile wechseln'),
        superset('E', [reps('bizeps-curl', 2, 10, 12, { rir: '2', hold: true }), reps('hammer-curl', 2, 10, 12, { rir: '2', hold: true })], 20, 45),
        COOL_PULL,
      ],
    },
    {
      key: 'w9-schulter', weekday: 4, title: 'Drücken: Technik + Schulter-Test', kind: 'kraft', minutes: 45, focus: 'Schrägdrücken leicht, enge Ellenbogen',
      note: `Technik-Einheit, kein Test. Schrägdrücken mit 25–30 lb: Ellenbogen etwa 45° am Körper (nicht abspreizen), Griffe eher auf Höhe der unteren Brust, nur so weit, wie es schmerzfrei bleibt. ${SHOULDER_RULE} Bleibt die Nacht ruhig, startet Block 3 mit 47,5–50 lb.`,
      segments: [
        WARM_PUSH,
        straight('A', [reps('schraegdruecken', 3, 12, 12, { rir: '4+', tempo: '3-1-1', hold: true, maxLb: 30, loadHint: '25–30 lb, Sitz höchste Position, Griffe zweite Position von außen, Ellenbogen 45° am Körper, 3 s ablassen' })], 90),
        straight('B', [reps('pushup', 3, 12, 15, { rir: '4+', loadHint: 'Standard-Push-Ups, locker, Ellenbogen nah am Körper' })], 60),
        SEAT_OFF,
        straight('C', [reps('seitheben', 2, 12, 15, { perSide: true, rir: '3', hold: true, maxLb: 12.5, loadHint: '12,5 lb, nur bis Schulterhöhe und leicht nach vorn versetzt. Zieht es: weglassen' })], 45),
        straight('D', [reps('face-pull', 2, 12, 15, { rir: '2', hold: true, loadHint: 'Mit dem Trizepsseil: beide Seile über einen Karabiner in die Öse' })], 45),
        straight('E', [p('plank', 2, { seconds: 60, note: 'Haltezeit wählbar, nicht bis zum Maximum' })], 45),
        COOL_PUSH,
      ],
    },
    {
      key: 'w9-acc', weekday: 5, title: 'Test: Accumulator (VO2max)', kind: 'challenge', minutes: 35, focus: 'Ausdauer-Benchmark drinnen',
      note: 'Ersetzt den Bleep-Test. Nur, wenn der Donnerstag ohne Nachwirkung an der Schulter geblieben ist; sonst 30 min Zone 2 (Seil 45/15) als freies Training und den Test in Woche 10 nachholen.',
      segments: [
        WARM_CARDIO,
        { type: 'test', label: 'A', exerciseId: 'accumulator', benchmarkKey: ACCUMULATOR_KEY, unit: 'reps', description: 'Accumulator in der Goliaz-App starten: ein GO, ein Burpee, der Takt wird schneller (10 s bis 2 s). Broken, wenn die Brust vor dem nächsten GO nicht am Boden ist. Eintragen: die letzte Zahl, die du davor gehört hast (16–65). Die App rechnet die Burpees dazu aus. Vergleich Bleep 11.08.2026: 44.', restSec: 0 },
        { type: 'cardio', label: 'B', minutes: 10, exerciseId: 'laufen-z2', description: 'Locker ausgehen oder Seil ganz leicht.', hrZone: '116–128', alternative: 'Indoor: 10 min Seil locker 45 s / 15 s.', altWorkSec: 45, altRestSec: 15 },
        COOL_CARDIO,
      ],
    },
  ],
}

// ---------- Block 3: Kraft & Power (Wochen 10, 13 und 14) ----------
// Seit dem 20.12.2026 liegen die Stufen 2 und 3 auf den Wochen 13 und 14: nach Woche 10 kamen gut drei Wochen Pause (Infekt),
// die Wochen 11 und 12 sind jetzt der Wiedereinstieg (siehe unten). Zone 2 läuft ab Woche 13 auf dem Laufband.
// Ausgearbeitet am 22.11.2026 nach der Übergangswoche (Export vom 22.11.). Rechte Schulter und rechter Ellenbogen sind in Ruhe
// noch leicht spürbar, in Bewegung besser. Deshalb: Beine und Ziehen starten schwer (4–6 Wdh., RIR 2–3), das Drücken wird über
// drei Wochen aufgebaut (Obergrenzen über maxLb), Dips erst ab Woche 11, kein Drücken über Kopf, keine explosiven Drück-Übungen.
// Power über Kettlebell-Swings. Wunsch des Users (22.11.): Pull-Ups ohne Zusatzlast (erst ab 20 am Stück), normale Push-Ups mit
// 25–30 je Satz statt Defizit-Push-Ups (Ziel 100 Goliaz-Push-Ups am Stück im 3-Sekunden-Takt). Reihenfolge Mo Beine, Di Push, Mi Pull, Do Cardio, Fr Ganzkörper. Einheiten auf rund 60 min
// gekürzt (Woche 9 lag bei 67–70 min). Latzug einarmig statt Latzug. Woche 13 (Challenge) folgt nach der Auswertung von Woche 11/12.
// Laufband (CardioStrong TX90, seit Dezember 2026): lockere Läufe dort statt Zone 2 mit dem Seil. Erster Lauf 18.12. (5 min 6 km/h,
// 25 min 8 km/h): Polar-Armgurt Ø 144 / max. 159. Der User hielt das für zu hoch; der Verlauf (Diagramme vom 20.12.: stetiger Anstieg,
// ab Minute 12 bei 150–158, kein Sprung, nicht auf der Schrittfrequenz 162–165) sieht aber nach echter Belastung aus. 8 km/h sind damit
// derzeit eher Schwelle als locker: Tempo runter, Pulsgrenze 140, Gegenprobe per Handzählung. Strenge Zone 2 (116–128) ginge nur im Gehen.
const TALK_TEST = 'Locker heißt: ganze Sätze ohne Luftholen und Pulsanzeige unter 140. Steigt sie darüber: 0,5 km/h langsamer. Gegenprobe für den Armgurt: direkt nach dem Stopp 15 s am Hals zählen (× 4) und beide Werte in die Bemerkung schreiben. Distanz und Ø Puls eintragen.'
const treadmill = (label: string, minutes: number, description: string): Segment =>
  ({ type: 'cardio', label, minutes, exerciseId: 'laufen-z2', description: `Laufband: ${description}`, hrZone: '120–140', alternative: `Ohne Laufband: ${minutes} min Seil 45 s / 15 s.`, altWorkSec: 45, altRestSec: 15 })

const ELBOW_RULE = 'Griffe nur in der tiefen Hocke aufnehmen und ablassen (rechter Ellenbogen).'
function buildBlock3Week(n: 10 | 13 | 14): Week {
  const first = n === 10
  const second = n === 13 // erste schwere Woche nach dem Wiedereinstieg
  const main = first ? 3 : 4 // Sätze der schweren Hauptübungen
  const intervals = n === 14 ? 9 : 8
  const z2 = first ? 20 : 25
  // Schrägdrücken: Aufbau in drei Stufen, nur weiter, wenn die Nächte ruhig bleiben
  const press = n === 10
    ? { sets: 3, min: 8, max: 10, cap: 40, light: 35, hint: '37,5–40 lb (letzte Woche 35 lb × 12)' }
    : second
      ? { sets: 3, min: 6, max: 8, cap: 42.5, light: 37.5, hint: '40–42,5 lb, wenn der Wiedereinstieg ohne Nachwirkung blieb; sonst die Last der Vorwoche' }
      : { sets: 4, min: 5, max: 6, cap: 45, light: 40, hint: '42,5–45 lb, wenn Woche 13 ohne Nachwirkung blieb; sonst die Last der Vorwoche. 52,5 lb war das 5RM, dort noch nicht hin' }
  const pressForm = 'Sitz höchste Position, Griffe zweite Position von außen, Ellenbogen 45° am Körper'
  return {
    number: n,
    title: first ? 'Block 3 Start: schwer ziehen und beugen, Drücken im Aufbau' : second ? 'Kraft: volle Sätze' : 'Kraft: letzte Stufe vor der Challenge',
    note: first
      ? `Hauptübungen 4–6 Wdh. bei RIR 2–3 mit langen Pausen, diese Woche 3 Sätze. Das Drücken bleibt im Aufbau (Schrägdrücken bis 40 lb, Push-Ups statt Dips, nichts über Kopf). ${SHOULDER_RULE} Power: Kettlebell-Swings am Montag und Freitag. Einheiten rund 60 min. Fotos am Montag vor dem Training.`
      : second
        ? `Block 3 geht weiter: Hauptübungen mit 4 Sätzen, 4–6 Wdh. bei RIR 2–3, höchstens die Lasten von vor der Pause (Kniebeuge 72,5 lb, Rudern 45 lb). Schrägdrücken bis 42,5 lb, Dips wieder dabei (ohne Tempo, 3 in Reserve). Zone 2 auf dem Laufband, Samstag optional 30 min locker laufen. ${SHOULDER_RULE}`
        : `Wie Woche 13, Lasten nach Vorschlag der App. Schrägdrücken bis 45 lb. ${SHOULDER_RULE} Danach Woche 15: Challenge und Mobility-Check.`,
    sessions: [
      {
        key: `w${n}-beine`, weekday: 1, title: 'Beine + Hüfte (Kraft)', kind: 'kraft', minutes: 60, focus: 'Kniebeuge schwer, RDL mit Pause, Power',
        note: `${ELBOW_RULE} Zwickt der Ellenbogen beim Halten der Griffe: Last der Vorwoche und einen Satz weniger.`,
        segments: [
          WARM_LEGS,
          straight('Power', [reps('kb-swing', 3, 10, 10, { loadHint: 'Kettlebell 8 kg, explosiv aus der Hüfte, jede Wiederholung so schnell wie die erste. Kein Ermüdungssatz' })], 60),
          straight('A', [reps('kabel-kniebeuge', main, 4, 6, { rir: '2–3', tempo: '3-1-1', maxLb: first || second ? 72.5 : undefined, loadHint: first ? '70–72,5 lb (letzte Woche 70 lb × 8 bei RIR 2)' : second ? '70–72,5 lb (vor der Pause 72,5 lb × 6 bei RIR 2)' : 'Gehen alle Sätze mit 6 bei RIR 2: eine Raste mehr' })], 150),
          straight('B', [reps('rdl', 3, 6, 8, { rir: '2', tempo: '3-2-1', maxLb: 125, loadHint: '125 lb (Ende der Skala): 3 s ablassen, unten 2 s halten. Gehen 3 × 8 mit 2+ RIR: Pause auf 3 s verlängern' })], 120),
          superset('C', [reps('split-squat', 3, 6, 8, { perSide: true, rir: '2' }), reps('hueftabduktion', 2, 15, 15, { perSide: true })], 30, 75),
          SEAT_ON,
          superset('D', [reps('beinbeuger', 2, 8, 10, { perSide: true, tempo: '3-1-3', rir: '1–2' }), reps('beinstrecker', 2, 10, 12, { tempo: '3-1-3', rir: '2', maxLb: 45, loadHint: '45 lb: mit 47,5 lb waren es zuletzt zweimal 0 in Reserve. RIR 2 einhalten (Knieschonung)' })], 30, 75),
          COOL_LEGS,
        ],
      },
      {
        key: `w${n}-push`, weekday: 2, title: 'Push (Aufbau)', kind: 'kraft', minutes: 50, focus: first ? 'Schrägdrücken bis 40 lb, Push-Ups' : `Schrägdrücken bis ${press.cap.toLocaleString('de-DE')} lb, Dips`,
        note: `${SHOULDER_RULE} War die Nacht nach der letzten Drück-Einheit schlechter: Last der Vorwoche, nicht steigern.`,
        segments: [
          WARM_PUSH,
          straight('A', [reps('schraegdruecken', press.sets, press.min, press.max, { rir: '2–3', tempo: '3-1-1', maxLb: press.cap, loadHint: `${press.hint}. ${pressForm}` })], 150),
          first
            ? straight('B', [reps('pushup', 3, 25, 30, { rir: '2–3', loadHint: 'Goliaz-Push-Ups im 3-Sekunden-Takt, Ellenbogen nah am Körper (Ziel: 100 am Stück). Dips kommen später zurück' })], 90)
            : straight('B', [reps('dips', 3, 8, 10, { rir: '3', loadHint: 'Ohne Tempo, Tiefe knapp unter 90°, 3 in Reserve lassen. Kein Satz bis zum Versagen' })], 120),
          SEAT_OFF,
          straight('C', [reps('seitheben', 2, 12, 15, { perSide: true, rir: '2', maxLb: 12.5, loadHint: '12,5 lb, nur bis Schulterhöhe und leicht nach vorn versetzt' })], 45),
          straight('D', [reps('trizepsdruecken', 2, 10, 12, { rir: '2', loadHint: 'Mit dem Trizepsseil am Lat-Tower. Statt Trizeps über Kopf, das schont Schulter und Ellenbogen' })], 60),
          straight('E', [reps('face-pull', 2, 12, 15, { rir: '2', loadHint: 'Trizepsseil auf die Karabiner auf Schulterhöhe umhängen' })], 45),
          straight('F', [p('plank', 2, { seconds: 90, note: 'Haltezeit wählbar, nicht bis zum Maximum' })], 45),
          COOL_PUSH,
        ],
      },
      {
        key: `w${n}-pull`, weekday: 3, title: 'Pull (Kraft)', kind: 'kraft', minutes: 60, focus: 'Pull-Ups 4 × 8, Rudern schwer',
        segments: [
          WARM_PULL,
          straight('A', [reps('pullup', 4, 7, 8, { rir: '1–2', loadHint: first ? 'Ohne Zusatzlast (die kommt erst, wenn 20 am Stück gehen). Ziel 4 × 8, bisher 8/7/8/7. Gehen 4 × 8: nächstes Mal 9 im ersten Satz' : 'Ohne Zusatzlast. Vor der Pause 4 × 8, der letzte Satz ohne Reserve. Gehen wieder 4 × 8 mit 1 in Reserve: nächstes Mal 9 im ersten Satz' })], 150),
          straight('B', [reps('rudern-stehend', main, 4, 6, { rir: '2–3', maxLb: first || second ? 45 : undefined, loadHint: first ? '45 lb (letzte Woche 40 lb × 8, 5RM war 50)' : second ? '45 lb wie vor der Pause (3 × 6 bei RIR 1)' : 'Gehen alle Sätze mit 6 bei RIR 2: eine Raste mehr' })], 150),
          superset('C', [reps('latzug-einarmig', 3, 6, 8, { perSide: true, rir: '2', loadHint: 'Sitz unterste Stufe, freie Hand an Lehne oder Sitz' }), reps('hanging-knee-raise', 3, 10, 12, { loadHint: 'Beine gestreckter heben, 3 s ablassen. Zieht es in der rechten Schulter: Dead Bug stattdessen' })], 30, 75),
          SEAT_OFF,
          superset('D', [reps('reverse-fly', 3, 12, 15, { rir: '1–2' }), reps('face-pull', 3, 12, 15, { rir: '1–2', loadHint: 'Mit den zwei Handgriffen (kein Umstecken im Supersatz)' })], 20, 60, 'Beide am Karabiner auf Schulterhöhe, nur die Seile wechseln'),
          superset('E', [reps('bizeps-curl', 2, 8, 10, { rir: '1–2' }), reps('hammer-curl', 2, 8, 10, { rir: '1–2', loadHint: first ? 'Letzte Woche 0 in Reserve: eine Wiederholung früher aufhören' : undefined })], 20, 45),
          COOL_PULL,
        ],
      },
      {
        key: `w${n}-cardio`, weekday: 4, title: first ? 'Cardio drinnen: Intervalle + Zone 2' : 'Cardio: Intervalle + Laufband', kind: 'cardio', minutes: first ? 45 : 50, focus: `Burpee-Intervalle ${intervals} Runden, Zone 2 ${z2} min`,
        note: 'Die Kondition hat nachgelassen (Accumulator 41). Diese Einheit nicht ausfallen lassen; wenn es eng wird, lieber eine Kraft-Einheit kürzen.',
        segments: [
          WARM_CARDIO,
          { type: 'interval', label: 'A', rounds: intervals, workSec: 30, restSec: 60, exerciseId: 'burpee', description: `${intervals} × 30 s Burpees zügig / 60 s gehen. Puls am Ende der Runden 141–153. Wiederholungen je Runde in der Pause eintragen.`, alternative: 'Meldet sich die Schulter: Seil schnell. Bei Knieschmerz: Mountain Climbers.' },
          first
            ? { type: 'cardio', label: 'B', minutes: z2, exerciseId: 'laufen-z2', description: 'Zone 2. Standard drinnen: Seil 45 s / 15 s. Draußen durchgehend laufen bleibt möglich.', hrZone: '116–128', alternative: `Indoor: ${z2} min Seil 45 s / 15 s.`, altWorkSec: 45, altRestSec: 15 }
            : treadmill('B', z2, `${z2} min locker laufen im Tempo der letzten Läufe, höchstens 0,5 km/h schneller. ${TALK_TEST}`),
          COOL_CARDIO,
        ],
      },
      {
        key: `w${n}-full`, weekday: 5, title: 'Ganzkörper + Power', kind: 'kraft', minutes: 55, focus: 'Zweite Runde Drücken und Ziehen, Swings, Finisher',
        note: `Zweite, leichtere Drück-Einheit der Woche. ${SHOULDER_RULE}`,
        segments: [
          WARM_FULL,
          superset('A', [reps('pushup', 3, 25, 30, { rir: '2', loadHint: 'Goliaz-Push-Ups im 3-Sekunden-Takt statt Defizit-Push-Ups (Schulter). Volumen aufbauen: erst 3 × 25, dann 3 × 30 (Ziel: 100 am Stück)' }), reps('latzug-eng', 3, 6, 8, { rir: '2' })], 30, 90),
          superset('B', [reps('schraegdruecken', 2, 10, 12, { rir: '3', tempo: '3-1-1', maxLb: press.light, loadHint: `Technik-Sätze mit ${press.light.toLocaleString('de-DE')} lb, leichter als am Dienstag. ${pressForm}` }), reps('rudern-einarmig', 3, 6, 8, { perSide: true, rir: '2' })], 30, 90),
          SEAT_OFF,
          straight('Power', [reps('kb-swing', 3, 12, 12, { loadHint: 'Kettlebell 8 kg, explosiv aus der Hüfte, Arme locker' })], 60),
          straight('C', [reps('hueftstrecken', 2, 12, 12, { perSide: true, rir: '1–2' })], 45),
          straight('D', [reps('pallof', 2, 10, 10, { perSide: true, loadHint: 'Erstes Mal: leicht beginnen, Arme langsam strecken und 2 s halten, Rumpf dreht nicht mit' })], 45),
          { type: 'amrap', label: 'Finisher', minutes: 6, exercises: [{ exerciseId: 'burpee', reps: 5 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'kniebeuge-bw', reps: 15 }], countLabel: 'Runden', description: 'So viele Runden wie möglich in 6 Minuten. Vergleich Woche 7.' },
          COOL_FULL,
        ],
      },
    ],
  }
}

// ---------- Wiedereinstieg nach dem Infekt (Wochen 11 und 12, eingeschoben am 20.12.2026) ----------
// Letztes Training Do 26.11. (Woche 10: Push, Beine, Pull), danach erst Zeitmangel, ab 30.11. Infekt (verschleimt, schlapp, kein Fieber,
// Nacht-HRV zeitweise in den 30ern). Gut drei Wochen ohne Training; die Kalenderwochen ab 30.11. trägt der User in der App als Pause ein,
// Woche 11 beginnt dann am Mo 21.12. Der Plan hat damit 19 Wochen. Woche 11: drei leichte Kraft-Einheiten (2 Sätze, rund 85 % der letzten
// Lasten über hold + maxLb, RIR 3–4) und zwei lockere Läufe auf dem Laufband, keine Intervalle. Woche 12: gewohnte Aufteilung mit 3 Sätzen
// bei RIR 2–3; die Lasten rechnet die App aus den Sätzen von Woche 11 um, maxLb hält sie unter dem Stand von vor der Pause.
const REENTRY_RULE = 'Nur trainieren, wenn du dich gesund fühlst. Bei Schwindel, Druck auf der Brust, ungewohnter Atemnot oder Gliederschmerzen abbrechen und einen Tag aussetzen.'
const PRESS_FORM = 'Sitz höchste Position, Griffe zweite Position von außen, Ellenbogen 45° am Körper'
const w11: Week = {
  number: 11,
  title: 'Wiedereinstieg 1: leicht anfangen',
  note: `Erste Woche nach gut drei Wochen Pause (Infekt). Drei leichte Kraft-Einheiten: 2 Sätze, rund 85 % der letzten Lasten, 3–4 Wiederholungen in Reserve. Dazu zwei lockere Läufe auf dem Laufband. Keine Intervalle, kein Finisher, keine Max-Versuche: Ziel ist, ohne starken Muskelkater durch die Woche zu kommen. ${REENTRY_RULE} Über Weihnachten Einheiten mit „Tag in dieser Woche“ verschieben; fällt eine aus, dann am ehesten der zweite Lauf.`,
  sessions: [
    {
      key: 'w11-beine', weekday: 1, title: 'Beine + Hüfte (leicht)', kind: 'kraft', minutes: 45, focus: '2 Sätze, rund 85 %, RIR 3–4',
      note: `Wiedereinstieg: die Obergrenzen an den Übungen einhalten, auch wenn es sich leicht anfühlt. Der Muskelkater nach einer Pause kommt vom Ablassen, nicht vom Gewicht. ${ELBOW_RULE}`,
      segments: [
        WARM_LEGS,
        straight('A', [reps('kabel-kniebeuge', 2, 8, 10, { rir: '3–4', tempo: '3-1-1', hold: true, maxLb: 62.5, loadHint: '60–62,5 lb (vor der Pause 72,5 lb × 6)' })], 120),
        straight('B', [reps('rdl', 2, 8, 10, { rir: '3–4', hold: true, maxLb: 110, loadHint: '105–110 lb (vor der Pause 125 lb × 8), 3 s ablassen, ohne Pause unten' })], 120),
        superset('C', [reps('split-squat', 2, 8, 8, { perSide: true, rir: '3–4', hold: true, maxLb: 27.5, loadHint: '25–27,5 lb (vor der Pause 32,5 lb)' }), reps('hueftabduktion', 2, 15, 15, { perSide: true, hold: true, maxLb: 15 })], 30, 75),
        superset('D', [reps('wadenheben', 2, 12, 12, { rir: '3', hold: true }), reps('dead-bug', 2, 10, 10, { perSide: true, note: 'Langsam, Arm und Bein ganz strecken' })], 20, 45),
        COOL_LEGS,
      ],
    },
    {
      key: 'w11-lauf1', weekday: 2, title: 'Laufband: locker laufen', kind: 'cardio', minutes: 40, focus: '5 min gehen, 20 min traben, Puls unter 140',
      note: 'Kürzer und langsamer als dein Test vom 18.12.: Der Pulsverlauf dort (stetig auf 150–158) sieht nach echter Belastung aus, 8 km/h waren eher Schwelle als locker. Heute 6,5–7 km/h und Puls unter 140. Knie im Kurz-Check über 2: nur zügig gehen (6 km/h, wenn möglich mit Steigung).',
      segments: [
        WARM_CARDIO,
        treadmill('A', 25, `5 min gehen mit 5,5–6 km/h, dann 20 min locker traben mit 6,5–7 km/h. ${TALK_TEST}`),
        COOL_CARDIO,
      ],
    },
    {
      key: 'w11-ok', weekday: 3, title: 'Oberkörper (leicht)', kind: 'kraft', minutes: 45, focus: 'Drücken und Ziehen, 2 Sätze, RIR 3–4',
      note: `Wiedereinstieg: Obergrenzen einhalten. ${SHOULDER_RULE}`,
      segments: [
        WARM_PUSH,
        straight('A', [reps('schraegdruecken', 2, 10, 12, { rir: '3–4', tempo: '3-1-1', hold: true, maxLb: 32.5, loadHint: `30–32,5 lb (vor der Pause 35 lb × 10). ${PRESS_FORM}` })], 90),
        straight('B', [reps('pullup', 2, 5, 6, { rir: '3–4', hold: true, loadHint: 'Vor der Pause 4 × 8. Heute 2 × 5–6 und deutlich vor dem Limit aufhören' })], 120),
        straight('C', [reps('rudern-stehend', 2, 8, 10, { rir: '3–4', hold: true, maxLb: 37.5, loadHint: '35–37,5 lb (vor der Pause 45 lb × 6)' })], 90),
        superset('D', [reps('latzug-einarmig', 2, 10, 10, { perSide: true, rir: '3–4', hold: true, maxLb: 45, loadHint: '42,5–45 lb (vor der Pause 50 lb × 10). Sitz unterste Stufe' }), reps('dead-bug', 2, 10, 10, { perSide: true })], 30, 75),
        SEAT_OFF,
        straight('E', [reps('face-pull', 2, 15, 15, { rir: '3', hold: true, maxLb: 15, loadHint: 'Mit dem Trizepsseil' })], 45),
        straight('F', [reps('seitheben', 2, 12, 15, { perSide: true, rir: '3', hold: true, maxLb: 12.5, loadHint: '10–12,5 lb, nur bis Schulterhöhe und leicht nach vorn versetzt' })], 45),
        straight('G', [p('plank', 2, { seconds: 60, note: 'Haltezeit wählbar, nicht bis zum Maximum' })], 45),
        COOL_PUSH,
      ],
    },
    {
      key: 'w11-lauf2', weekday: 4, title: 'Laufband: locker laufen', kind: 'cardio', minutes: 45, focus: '5 min gehen, 25 min traben, Puls unter 140',
      note: 'Wie am Dienstag, fünf Minuten länger, gleiches Tempo. Blieb der Puls am Dienstag klar unter 135: 0,5 km/h schneller. War der Dienstag anstrengend oder melden sich die Knie: bei 20 min bleiben.',
      segments: [
        WARM_CARDIO,
        treadmill('A', 30, `5 min gehen mit 5,5–6 km/h, dann 25 min locker traben mit 6,5–7 km/h. ${TALK_TEST}`),
        COOL_CARDIO,
      ],
    },
    {
      key: 'w11-full', weekday: 5, title: 'Ganzkörper (leicht)', kind: 'kraft', minutes: 45, focus: 'Zweite Runde für alles, 2 Sätze, kein Finisher',
      note: `Wiedereinstieg: Obergrenzen einhalten, kein Finisher. ${SHOULDER_RULE}`,
      segments: [
        WARM_FULL,
        superset('A', [reps('pushup', 2, 15, 20, { rir: '4+', loadHint: 'Goliaz-Push-Ups im 3-Sekunden-Takt, locker (vor der Pause 3 × 30)' }), reps('latzug-eng', 2, 10, 10, { rir: '3–4', hold: true, loadHint: 'Ein bis zwei Rasten unter der letzten Last' })], 30, 90),
        superset('B', [reps('schraegdruecken', 2, 10, 12, { rir: '3–4', tempo: '3-1-1', hold: true, maxLb: 32.5, loadHint: `Wie am Mittwoch. ${PRESS_FORM}` }), reps('rudern-einarmig', 2, 10, 10, { perSide: true, rir: '3–4', hold: true, loadHint: 'Ein bis zwei Rasten unter der letzten Last' })], 30, 90),
        SEAT_OFF,
        straight('C', [reps('kabel-kniebeuge', 2, 8, 10, { rir: '3–4', tempo: '3-1-1', hold: true, maxLb: 62.5, loadHint: 'Wie am Montag' })], 120),
        straight('D', [reps('hueftstrecken', 2, 12, 12, { perSide: true, rir: '3', hold: true })], 45),
        straight('E', [reps('pallof', 2, 10, 10, { perSide: true, hold: true, loadHint: 'Leicht beginnen, Arme langsam strecken und 2 s halten, Rumpf dreht nicht mit' })], 45),
        COOL_FULL,
      ],
    },
  ],
}

const w12: Week = {
  number: 12,
  title: 'Wiedereinstieg 2: zurück zur gewohnten Woche',
  note: `Gewohnte Aufteilung mit 3 Sätzen, 6–10 Wdh. bei RIR 2–3. Die App rechnet die Lasten aus den Sätzen der Vorwoche um; die Obergrenzen liegen eine bis zwei Rasten unter dem Stand von vor der Pause. Burpee-Intervalle kommen mit 6 Runden zurück, wenn die Nacht-HRV wieder im gewohnten Bereich (45–50) liegt. Samstag optional 30 min locker auf dem Laufband (Freies Training). ${REENTRY_RULE} Ab Woche 13 geht Block 3 mit 4–6 Wdh. weiter.`,
  sessions: [
    {
      key: 'w12-beine', weekday: 1, title: 'Beine + Hüfte (Aufbau)', kind: 'kraft', minutes: 55, focus: '3 Sätze, RIR 2–3, Swings wieder dabei',
      note: ELBOW_RULE,
      segments: [
        WARM_LEGS,
        straight('Power', [reps('kb-swing', 3, 10, 10, { loadHint: 'Kettlebell 8 kg, explosiv aus der Hüfte. Kein Ermüdungssatz' })], 60),
        straight('A', [reps('kabel-kniebeuge', 3, 6, 8, { rir: '2–3', tempo: '3-1-1', maxLb: 67.5, loadHint: '65–67,5 lb' })], 150),
        straight('B', [reps('rdl', 3, 6, 8, { rir: '2–3', tempo: '3-1-1', maxLb: 120, loadHint: '115–120 lb, 3 s ablassen. Die 2 s Pause unten kommt in Woche 13 zurück' })], 120),
        superset('C', [reps('split-squat', 3, 8, 8, { perSide: true, rir: '2–3', maxLb: 30 }), reps('hueftabduktion', 2, 15, 15, { perSide: true, maxLb: 17.5 })], 30, 75),
        SEAT_ON,
        superset('D', [reps('beinbeuger', 2, 8, 10, { perSide: true, tempo: '3-1-3', rir: '2', hold: true }), reps('beinstrecker', 2, 10, 12, { tempo: '3-1-3', rir: '2–3', hold: true, maxLb: 42.5, loadHint: '40–42,5 lb, RIR 2–3 einhalten (Knieschonung)' })], 30, 75),
        COOL_LEGS,
      ],
    },
    {
      key: 'w12-push', weekday: 2, title: 'Push (Aufbau)', kind: 'kraft', minutes: 50, focus: 'Schrägdrücken bis 35 lb, Push-Ups',
      note: `${SHOULDER_RULE} War die Nacht nach der letzten Drück-Einheit schlechter: Last der Vorwoche, nicht steigern.`,
      segments: [
        WARM_PUSH,
        straight('A', [reps('schraegdruecken', 3, 8, 10, { rir: '3', tempo: '3-1-1', maxLb: 35, loadHint: `35 lb wie vor der Pause. ${PRESS_FORM}` })], 120),
        straight('B', [reps('pushup', 3, 20, 25, { rir: '3', loadHint: 'Goliaz-Push-Ups im 3-Sekunden-Takt, Ellenbogen nah am Körper (vor der Pause 3 × 30)' })], 90),
        SEAT_OFF,
        straight('C', [reps('seitheben', 2, 12, 15, { perSide: true, rir: '2–3', maxLb: 12.5, loadHint: '12,5 lb, nur bis Schulterhöhe und leicht nach vorn versetzt' })], 45),
        straight('D', [reps('trizepsdruecken', 2, 10, 12, { rir: '2–3', hold: true, maxLb: 17.5, loadHint: '17,5 lb (20 lb war laut deiner Bemerkung zu viel). Mit dem Trizepsseil am Lat-Tower' })], 60),
        straight('E', [reps('face-pull', 2, 12, 15, { rir: '2', loadHint: 'Trizepsseil auf die Karabiner auf Schulterhöhe umhängen' })], 45),
        straight('F', [p('plank', 2, { seconds: 75, note: 'Haltezeit wählbar, nicht bis zum Maximum' })], 45),
        COOL_PUSH,
      ],
    },
    {
      key: 'w12-pull', weekday: 3, title: 'Pull (Aufbau)', kind: 'kraft', minutes: 55, focus: 'Pull-Ups 3 × 6–7, Rudern bis 42,5 lb',
      segments: [
        WARM_PULL,
        straight('A', [reps('pullup', 3, 6, 7, { rir: '2', loadHint: 'Ohne Zusatzlast, 2 in Reserve lassen. 4 × 8 kommt in Woche 13 zurück' })], 150),
        straight('B', [reps('rudern-stehend', 3, 6, 8, { rir: '2–3', maxLb: 42.5, loadHint: '40–42,5 lb' })], 120),
        superset('C', [reps('latzug-einarmig', 3, 8, 10, { perSide: true, rir: '2–3', maxLb: 47.5, loadHint: 'Sitz unterste Stufe, freie Hand an Lehne oder Sitz' }), reps('hanging-knee-raise', 2, 10, 10, { loadHint: 'Zieht es in der rechten Schulter: Dead Bug stattdessen' })], 30, 75),
        SEAT_OFF,
        superset('D', [reps('reverse-fly', 2, 12, 15, { rir: '2' }), reps('face-pull', 2, 12, 15, { rir: '2', loadHint: 'Mit den zwei Handgriffen (kein Umstecken im Supersatz)' })], 20, 60, 'Beide am Karabiner auf Schulterhöhe, nur die Seile wechseln'),
        superset('E', [reps('bizeps-curl', 2, 10, 12, { rir: '2', hold: true }), reps('hammer-curl', 2, 10, 12, { rir: '2', hold: true })], 20, 45),
        COOL_PULL,
      ],
    },
    {
      key: 'w12-cardio', weekday: 4, title: 'Cardio: Intervalle + Laufband', kind: 'cardio', minutes: 50, focus: 'Burpee-Intervalle 6 Runden, 25 min Laufband',
      note: 'Intervalle nur, wenn die Nacht-HRV wieder bei 45–50 liegt und du dich ganz gesund fühlst. Sonst Block A überspringen und 30 min locker laufen.',
      segments: [
        WARM_CARDIO,
        { type: 'interval', label: 'A', rounds: 6, workSec: 30, restSec: 60, exerciseId: 'burpee', description: '6 × 30 s Burpees kontrolliert / 60 s gehen, etwa 80 % deines gewohnten Tempos. Wiederholungen je Runde in der Pause eintragen.', alternative: 'Meldet sich die Schulter: Seil schnell. Bei Knieschmerz: Mountain Climbers.' },
        treadmill('B', 25, `25 min locker laufen im Tempo der Vorwoche, höchstens 0,5 km/h schneller. ${TALK_TEST}`),
        COOL_CARDIO,
      ],
    },
    {
      key: 'w12-full', weekday: 5, title: 'Ganzkörper + Power', kind: 'kraft', minutes: 55, focus: 'Zweite Runde Drücken und Ziehen, Swings, Finisher locker',
      note: `Zweite, leichtere Drück-Einheit der Woche. ${SHOULDER_RULE}`,
      segments: [
        WARM_FULL,
        superset('A', [reps('pushup', 3, 20, 25, { rir: '3', loadHint: 'Goliaz-Push-Ups im 3-Sekunden-Takt' }), reps('latzug-eng', 3, 8, 10, { rir: '2–3' })], 30, 90),
        superset('B', [reps('schraegdruecken', 2, 10, 12, { rir: '3', tempo: '3-1-1', maxLb: 32.5, loadHint: `Technik-Sätze mit 32,5 lb, leichter als am Dienstag. ${PRESS_FORM}` }), reps('rudern-einarmig', 3, 8, 10, { perSide: true, rir: '2–3' })], 30, 90),
        SEAT_OFF,
        straight('Power', [reps('kb-swing', 3, 10, 10, { loadHint: 'Kettlebell 8 kg, explosiv aus der Hüfte, Arme locker' })], 60),
        straight('C', [reps('hueftstrecken', 2, 12, 12, { perSide: true, rir: '2' })], 45),
        straight('D', [reps('pallof', 2, 10, 10, { perSide: true })], 45),
        { type: 'amrap', label: 'Finisher', minutes: 6, exercises: [{ exerciseId: 'burpee', reps: 5 }, { exerciseId: 'pushup', reps: 10 }, { exerciseId: 'kniebeuge-bw', reps: 15 }], countLabel: 'Runden', description: 'Gleichmäßig durcharbeiten, etwa 80 %. Kein Vergleichstest.' },
        COOL_FULL,
      ],
    },
  ],
}

const placeholder = (n: number, block: Block): Week => ({
  number: n,
  title: n === 15 ? 'Challenge-Woche' : `Block ${block.number} „${block.name}“`,
  note: n === 15 ? 'Wird nach den Wochen 12 und 13 ausgearbeitet: Accumulator, Pull-Ups, Rudern und Kniebeuge; Drück-Tests nur bei ruhiger Schulter. Mobility-Check in dieser Woche.' : 'Die Einheiten dieses Blocks werden noch ausgearbeitet.',
  sessions: [],
})

export const WEEKS: Week[] = [
  w1,
  buildWeek(2),
  buildWeek(3),
  w4,
  buildBlock2Week(5),
  buildBlock2Week(6),
  buildBlock2Week(7),
  w8,
  w9,
  buildBlock3Week(10),
  w11,
  w12,
  buildBlock3Week(13),
  buildBlock3Week(14),
  ...[15, 16, 17, 18, 19].map((n) => placeholder(n, BLOCKS.find((b) => b.weeks.includes(n))!)),
]

export const weekByNumber = (n: number) => WEEKS.find((w) => w.number === n)
export const blockOfWeek = (n: number) => BLOCKS.find((b) => b.weeks.includes(n))
/** Routinen außerhalb des Wochenplans (Mobility-Einheiten, Mobility-Check): Woche 0, die Planwoche kommt beim Start aus dem Datum. */
export const ROUTINE_WEEK: Week = { number: 0, title: 'Mobility', sessions: MOBILITY_SESSIONS }

export function findSession(key: string): { week: Week; session: Session } | undefined {
  for (const week of [...WEEKS, ROUTINE_WEEK]) {
    const session = week.sessions.find((s) => s.key === key)
    if (session) return { week, session }
  }
  return undefined
}
