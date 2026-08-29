import { useState } from 'react'
import {
loadParticipants,
saveParticipants
} from '../services/dataService'
import type { Participant } from '../types'

export default function Participants() {
const [participants, setParticipants] = useState<Participant[]>(
loadParticipants()
)

const toggleCheckIn = (id: string) => {
const updatedParticipants = participants.map(participant =>
participant.id === id
? { ...participant, checkedIn: !participant.checkedIn }
: participant
)

```
setParticipants(updatedParticipants)
saveParticipants(updatedParticipants)
```

}

const checkedInCount = participants.filter(
participant => participant.checkedIn
).length

return ( <div className="max-w-6xl"> <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"> <div> <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
Community hub </p> <h2 className="mt-1 text-3xl font-black text-slate-900">
Participants 👥 </h2> <p className="mt-2 text-slate-500">
Manage registrations and live check-ins. </p> </div>

```
    <div className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3 text-white shadow-lg">
      <p className="text-xs text-white/75">LIVE CHECK-IN</p>
      <p className="text-xl font-bold">
        {checkedInCount} / {participants.length} arrived ✓
      </p>
    </div>
  </div>

  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
    {participants.map((participant, index) => (
      <div
        key={participant.id}
        className="group rounded-3xl border border-slate-100 bg-white p-5 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-lg font-bold text-white shadow-lg">
            {participant.name
              .split(' ')
              .map(word => word[0])
              .join('')
              .slice(0, 2)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  {participant.name}
                </h3>
                <p className="text-sm text-slate-400">
                  {participant.participantId}
                </p>
              </div>

              <span
                className={
                  participant.checkedIn
                    ? 'rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700'
                    : 'rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500'
                }
              >
                {participant.checkedIn ? '● LIVE' : '○ PENDING'}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Team
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {participant.team || 'Unassigned'}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Progress
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {participant.progress || 0}%
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>Event progress</span>
                <span>{participant.progress || 0}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"
                  style={{ width: `${participant.progress || 0}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => toggleCheckIn(participant.id)}
              className={
                participant.checkedIn
                  ? 'mt-5 w-full rounded-xl bg-emerald-500 py-2.5 font-semibold text-white transition hover:bg-emerald-600'
                  : 'mt-5 w-full rounded-xl bg-slate-900 py-2.5 font-semibold text-white transition hover:bg-indigo-600'
              }
            >
              {participant.checkedIn
                ? '✓ Check Out Participant'
                : 'Check In Participant →'}
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
)
}