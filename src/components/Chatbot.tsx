import { useState } from 'react'
import { answerQuery } from '../services/assistantEngine'
import { loadParticipants } from '../services/dataService'

type Message = {
from: 'user' | 'bot'
text: string
}

export default function Chatbot() {
const [input, setInput] = useState('')
const [messages, setMessages] = useState<Message[]>([])

const sendMessage = () => {
if (!input.trim()) return

```
const userMessage = input
const participants = loadParticipants()
const userId = participants[0]?.id || null

const reply = answerQuery(userId, userMessage)

setMessages(prev => [
  ...prev,
  { from: 'user', text: userMessage },
  { from: 'bot', text: reply }
])

setInput('')
```

}

return ( <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-xl shadow-indigo-200/40"> <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 p-4 text-white"> <div className="flex items-center gap-3"> <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-xl">
🤖 </div>

```
      <div>
        <h3 className="font-bold">Siri's AI Assistant</h3>
        <p className="text-xs text-white/75">
          ● Online • Ask me anything about your event
        </p>
      </div>
    </div>
  </div>

  <div className="h-44 overflow-y-auto bg-slate-50 p-3 text-sm">
    {messages.length === 0 ? (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <div className="mb-2 text-3xl">✨</div>
        <p className="font-medium text-slate-700">
          How can I help today?
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Ask about events, dates, announcements or submissions.
        </p>
      </div>
    ) : (
      <div className="space-y-3">
        {messages.map((message, index) => (
          <div
            key={index}
            className={
              message.from === 'user'
                ? 'ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-indigo-600 px-3 py-2 text-white'
                : 'max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-slate-700 shadow-sm'
            }
          >
            <pre className="whitespace-pre-wrap font-sans text-xs">
              {message.text}
            </pre>
          </div>
        ))}
      </div>
    )}
  </div>

  <div className="flex gap-2 border-t border-slate-100 bg-white p-3">
    <input
      value={input}
      onChange={event => setInput(event.target.value)}
      onKeyDown={event => {
        if (event.key === 'Enter') sendMessage()
      }}
      placeholder="Ask EventFlow AI..."
      className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-indigo-500"
    />

    <button
      onClick={sendMessage}
      className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-105"
    >
      Send ✦
    </button>
  </div>
</div>
)
}
