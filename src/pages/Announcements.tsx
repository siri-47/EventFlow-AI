import { useState } from 'react'
import {
loadAnnouncements,
saveAnnouncements
} from '../services/dataService'

import type { Announcement } from '../types'

export default function Announcements() {
const [announcements, setAnnouncements] = useState<Announcement[]>(
loadAnnouncements()
)

const markAsRead = (id: string) => {
const updatedAnnouncements = announcements.map(item =>
item.id === id
? { ...item, read: true }
: item
)

```
setAnnouncements(updatedAnnouncements)
saveAnnouncements(updatedAnnouncements)
```

}

const unreadCount = announcements.filter(item => !item.read).length

return ( <div className="max-w-5xl"> <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"> <div> <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
Event updates </p> <h2 className="mt-1 text-3xl font-black text-slate-900">
Announcements 🔔 </h2> <p className="mt-2 text-slate-500">
Stay informed with the latest event updates. </p> </div>

```
    <div className="rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 px-5 py-3 text-white shadow-lg">
      <p className="text-xs text-white/75">UNREAD UPDATES</p>
      <p className="text-xl font-bold">
        {unreadCount} new 🔔
      </p>
    </div>
  </div>

  <div className="space-y-4">
    {announcements.map((item, index) => (
      <div
        key={item.id}
        className={
          item.urgent
            ? 'relative overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-r from-rose-50 to-white p-6 shadow-md'
            : item.read
              ? 'rounded-3xl border border-slate-100 bg-white p-6 opacity-75 shadow-sm'
              : 'rounded-3xl border border-indigo-100 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl'
        }
      >
        {item.urgent && (
          <div className="absolute right-0 top-0 rounded-bl-2xl bg-rose-500 px-4 py-2 text-xs font-bold text-white">
            🚨 URGENT
          </div>
        )}

        <div className="flex gap-4">
          <div
            className={
              item.urgent
                ? 'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-xl'
                : 'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-xl'
            }
          >
            {item.urgent ? '⚠️' : '📢'}
          </div>

          <div className="flex-1 pr-12">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-bold text-slate-800">
                {item.title}
              </h3>

              {!item.read && !item.urgent && (
                <span className="rounded-full bg-indigo-100 px-2 py-1 text-[10px] font-bold text-indigo-600">
                  NEW
                </span>
              )}

              {item.read && (
                <span className="text-xs font-medium text-slate-400">
                  ✓ Read
                </span>
              )}
            </div>

            <p className="mt-3 leading-relaxed text-slate-600">
              {item.body}
            </p>

            <p className="mt-4 text-xs text-slate-400">
              🕒 {new Date(item.datetime).toLocaleString()}
            </p>

            {!item.read && (
              <button
                onClick={() => markAsRead(item.id)}
                className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
              >
                Mark as Read ✓
              </button>
            )}
          </div>
        </div>
      </div>
    ))}
  </div>
</div>


)
}
