import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import ParticipantsPage from './pages/Participants'
import AnnouncementsPage from './pages/Announcements'
import SchedulePage from './pages/Schedule'
import OrganizerPage from './pages/Organizer'
import Chatbot from './components/Chatbot'

const navItems = [
{ path: '/', label: 'Dashboard', icon: '⌂' },
{ path: '/participants', label: 'Participants', icon: '👥' },
{ path: '/announcements', label: 'Announcements', icon: '🔔' },
{ path: '/schedule', label: 'Schedule', icon: '📅' },
{ path: '/organizer', label: 'Organizer', icon: '⚙' }
]

function Layout() {
const location = useLocation()

return ( <div className="min-h-screen bg-slate-950 text-slate-100"> <div className="flex min-h-screen"> <aside className="w-64 bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 border-r border-white/10 p-5 flex flex-col"> <div className="mb-10"> <div className="flex items-center gap-3"> <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-xl shadow-lg">
✦ </div> <div> <h2 className="font-bold text-xl tracking-tight">
EventFlow </h2> <p className="text-xs text-cyan-300">
AI EVENT HUB </p> </div> </div> </div>

```
      <nav className="space-y-2">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-3 px-3">
          Main Menu
        </p>

        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={
              location.pathname === item.path
                ? 'flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg'
                : 'flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition'
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl bg-white/5 border border-white/10 p-4">
        <p className="text-sm font-semibold">✨ EventFlow AI</p>
        <p className="text-xs text-slate-400 mt-1">
          Smart events. Better experiences.
        </p>
      </div>
    </aside>

    <main className="flex-1 min-w-0 bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 text-slate-800 p-6 md:p-8 overflow-auto">
      <header className="flex flex-col xl:flex-row justify-between xl:items-start gap-6 mb-8">
        <div>
          <p className="text-sm font-semibold text-indigo-600 mb-1">
            EVENT MANAGEMENT PLATFORM
          </p>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight">
            Welcome to Siris Event Hub ✨
          </h1>
          <p className="text-slate-500 mt-2">
            Manage participants, schedules and announcements from one smart dashboard.
          </p>
        </div>

        <div className="w-full xl:w-96">
          <Chatbot />
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/participants" element={<ParticipantsPage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/organizer" element={<OrganizerPage />} />
      </Routes>
    </main>
  </div>
</div>
)
}

export default function App() {
return <Layout />
}
