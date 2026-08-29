import { Link } from 'react-router-dom'
import {
loadParticipants,
loadEvents,
loadAnnouncements
} from '../services/dataService'

export default function Dashboard() {
const participants = loadParticipants()
const events = loadEvents()
const announcements = loadAnnouncements()

const nextEvent = events.find(
event => new Date(event.start) > new Date()
)

const checkedInCount = participants.filter(
participant => participant.checkedIn
).length

const submissionCount = participants.filter(
participant => participant.submission?.submitted
).length

const stats = [
{
label: 'Total Participants',
value: participants.length,
icon: '👥',
description: 'Registered for the event',
style: 'from-violet-600 to-indigo-600'
},
{
label: 'Checked In',
value: checkedInCount,
icon: '✓',
description: 'Participants arrived',
style: 'from-emerald-500 to-teal-600'
},
{
label: 'Submissions',
value: submissionCount,
icon: '📤',
description: 'Work submitted',
style: 'from-orange-500 to-rose-500'
}
]

return ( <div className="space-y-7"> <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
{stats.map(stat => (
<div
key={stat.label}
className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${stat.style} p-6 text-white shadow-xl transition duration-300 hover:-translate-y-1`}
> <div className="absolute -right-5 -top-5 w-28 h-28 rounded-full bg-white/10" /> <div className="flex items-start justify-between relative"> <div> <p className="text-white/75 text-sm">
{stat.label} </p> <h2 className="text-5xl font-black mt-2">
{stat.value} </h2> <p className="text-xs text-white/75 mt-3">
{stat.description} </p> </div>

```
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
            {stat.icon}
          </div>
        </div>
      </div>
    ))}
  </section>

  <section className="grid grid-cols-1 xl:grid-cols-5 gap-6">
    <div className="xl:col-span-3 relative overflow-hidden rounded-3xl bg-slate-900 text-white p-7 shadow-xl">
      <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-indigo-500/30 blur-3xl" />

      <div className="relative">
        <p className="text-cyan-300 text-sm font-semibold uppercase tracking-widest">
          Upcoming highlight
        </p>

        {nextEvent ? (
          <>
            <div className="mt-5 flex items-start gap-5">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-3xl shadow-lg">
                📅
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  {nextEvent.title}
                </h2>

                <p className="text-slate-300 mt-2">
                  {new Date(nextEvent.start).toLocaleString()}
                </p>

                <p className="text-cyan-300 mt-2">
                  📍 {nextEvent.location || 'TBA'}
                </p>
              </div>
            </div>

            <Link
              to="/schedule"
              className="inline-flex mt-7 px-5 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-cyan-100 transition"
            >
              View Full Schedule →
            </Link>
          </>
        ) : (
          <p className="mt-4 text-slate-400">
            No upcoming events.
          </p>
        )}
      </div>
    </div>

    <div className="xl:col-span-2 bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-sm text-slate-500">
            Live updates
          </p>
          <h2 className="text-xl font-bold">
            Announcements 🔔
          </h2>
        </div>

        <Link
          to="/announcements"
          className="text-indigo-600 text-sm font-semibold"
        >
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {announcements.slice(0, 3).map(item => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 transition"
          >
            <div className="flex justify-between gap-3">
              <p className="font-semibold text-slate-800">
                {item.title}
              </p>

              {item.urgent && (
                <span className="text-[10px] font-bold bg-rose-100 text-rose-600 px-2 py-1 rounded-full h-fit">
                  URGENT
                </span>
              )}
            </div>

            <p className="text-xs text-slate-400 mt-2">
              {new Date(item.datetime).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
</div>


)
}
