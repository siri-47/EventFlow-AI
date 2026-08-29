import { loadEvents } from '../services/dataService'

export default function Schedule() {
const events = loadEvents().sort(
(a, b) =>
new Date(a.start).getTime() -
new Date(b.start).getTime()
)

const nextEvent = events.find(
event => new Date(event.start) > new Date()
)

return ( <div className="max-w-5xl"> <div className="mb-8"> <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
Event journey </p> <h2 className="mt-1 text-3xl font-black text-slate-900">
Event Timeline 📅 </h2> <p className="mt-2 text-slate-500">
Follow every important moment of your EventFlow experience. </p> </div>

```
  <div className="relative ml-4 border-l-2 border-indigo-200 pl-8">
    {events.map((event, index) => {
      const isNext = nextEvent?.id === event.id

      return (
        <div
          key={event.id}
          className="relative pb-8 last:pb-0"
        >
          <div
            className={
              isNext
                ? 'absolute -left-[45px] top-5 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs text-white ring-8 ring-indigo-100'
                : 'absolute -left-[42px] top-5 h-5 w-5 rounded-full border-4 border-indigo-400 bg-white'
            }
          >
            {isNext ? '✦' : ''}
          </div>

          <div
            className={
              isNext
                ? 'overflow-hidden rounded-3xl border border-indigo-200 bg-white shadow-xl'
                : 'overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg'
            }
          >
            {isNext && (
              <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white">
                ✦ Next event
              </div>
            )}

            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">
                  {index === 0 ? '🎉' : index === 1 ? '🧠' : '🎤'}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {event.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    📍 {event.location || 'TBA'}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-left sm:text-right">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">
                  Date & time
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {new Date(event.start).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    })}
  </div>
</div>
)
}
