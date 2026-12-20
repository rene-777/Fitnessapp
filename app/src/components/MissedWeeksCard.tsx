import { saveProfile } from '../hooks/useProfile'
import { addDays, fmtDate } from '../lib/dates'
import { withPausesUntil, type Missed } from '../lib/planShift'
import type { Profile } from '../db/types'

const fmtShort = (d: string) => fmtDate(d, { day: '2-digit', month: '2-digit' })

/** Ausgefallene Wochen (z. B. nach Krankheit) mit einem Tipp als Pause eintragen: der Plan läuft dann in der laufenden Kalenderwoche weiter. */
export default function MissedWeeksCard({ profile, missed }: { profile: Profile; missed: Missed }) {
  const { week, from, until, count } = missed
  const span = `${fmtShort(from)}–${fmtShort(addDays(until, -1))}`
  const apply = () => {
    if (confirm(`Ausgefallene Wochen als Pause eintragen?

${count === 1 ? 'Die Kalenderwoche' : `Die ${count} Kalenderwochen`} ${span} ${count === 1 ? 'wird' : 'werden'} zur Pause. Woche ${week} beginnt dann am ${fmtShort(until)}, alle folgenden Wochen und das Plan-Ende rücken entsprechend nach hinten. Die Pausen lassen sich einzeln wieder aufheben.`)) void saveProfile(withPausesUntil(profile, from, until))
  }
  return (
    <div className="card space-y-2 !border-accent/60">
      <div>
        <div className="label text-accent">Plan anpassen</div>
        <div className="font-semibold">Seit Woche {week - 1} keine Plan-Einheit</div>
        <div className="text-sm text-muted">{count === 1 ? 'Eine Woche ist' : `${count} Wochen sind`} ausgefallen ({span}). Als Pause eingetragen, geht es am {fmtShort(until)} mit Woche {week} weiter.</div>
      </div>
      <button className="btn-primary w-full text-sm" onClick={apply}>Ausgefallene Wochen pausieren</button>
    </div>
  )
}
