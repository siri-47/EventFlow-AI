import { useState } from 'react'
import {
loadParticipants,
saveParticipants,
loadAnnouncements,
saveAnnouncements
} from '../services/dataService'
import type { Announcement, Participant } from '../types'

export default function Organizer() {
const [participants, setParticipants] = useState<Participant[]>(
loadParticipants()
)

const [announcements, setAnnouncements] = useState<Announcement[]>(
loadAnnouncements()
)

const [title, setTitle] = useState('')
const [body, setBody] = useState('')
const [urgent, setUrgent] = useState(false)

const addAnnouncement = () => {
if (!title.trim() || !body.trim()) {
alert('Please enter both a title and a message.')
return
}

```
const newAnnouncement: Announcement = {
  id: Date.now().toString(),
  title,
  body,
  urgent,
  datetime: new Date().toISOString(),
  read: false
}

const updatedAnnouncements = [
  newAnnouncement,
  ...announcements
]

setAnnouncements(updatedAnnouncements)
saveAnnouncements(updatedAnnouncements)

setTitle('')
setBody('')
setUrgent(false)
```

}

const updateProgress = (id: string, progress: number) => {
const updatedParticipants = participants.map(participant =>
participant.id === id
? { ...participant, progress }
: participant
)

```
setParticipants(updatedParticipants)
saveParticipants(updatedParticipants)
```

}

return ( <div className="max-w-6xl"> <div className="mb-8"> <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
Command center </p> <h2 className="mt-1 text-3xl font-black text-slate-900">
Organizer Hub ⚙️ </h2> <p className="mt-2 text-slate-500">
Control announcements and track participant progress in real time. </p> </div>

```
  <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

    <section className="overflow-hidden rounded-3xl bg-white shadow-xl">
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 p-6 text-white">
        <p className="text-sm text-white/75">
          COMMUNICATION CENTER
        </p>
        <h3 className="mt-1 text-2xl font-bold">
          Create Announcement 📢
        </h3>
      </div>

      <div className="p-6">
        <label className="mb-2 block text-sm font-bold text-slate-700">
          Announcement title
        </label>

        <input
          value={title}
          onChange={event => setTitle(event.target.value)}
          placeholder="Enter a clear title..."
          className="mb-4 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        <label className="mb-2 block text-sm font-bold text-slate-700">
          Message
        </label>

        <textarea
          value={body}
          onChange={event => setBody(event.target.value)}
          placeholder="Write your event update..."
          className="mb-4 h-32 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        <label className="mb-5 flex cursor-pointer items-center gap-3 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">
          <input
            type="checkbox"
            checked={urgent}
            onChange={event => setUrgent(event.target.checked)}
            className="h-4 w-4"
          />
          🚨 Mark this as an urgent announcement
        </label>

        <button
          onClick={addAnnouncement}
          className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 py-3 font-bold text-white shadow-lg transition hover:scale-[1.02]"
        >
          Publish Announcement ✦
        </button>
      </div>
    </section>

    <section className="rounded-3xl bg-white p-6 shadow-xl">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-xl">
          📈
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Live tracking
          </p>
          <h3 className="text-xl font-bold text-slate-800">
            Participant Progress
          </h3>
        </div>
      </div>

      <div className="space-y-5">
        {participants.map(participant => (
          <div
            key={participant.id}
            className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800">
                  {participant.name}
                </p>
                <p className="text-xs text-slate-400">
                  {participant.team || 'Event participant'}
                </p>
              </div>

              <div className="rounded-full bg-white px-3 py-1 text-sm font-bold text-indigo-600 shadow-sm">
                {participant.progress || 0}%
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={participant.progress || 0}
              onChange={event =>
                updateProgress(
                  participant.id,
                  Number(event.target.value)
                )
              }
              className="w-full accent-indigo-600"
            />

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all"
                style={{
                  width: `${participant.progress || 0}%`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>

  </div>
</div>
)
}
