import participantsData from '../data/participants.json'
import eventsData from '../data/events.json'
import announcementsData from '../data/announcements.json'

import type { Participant, EventItem, Announcement } from '../types'

const PARTICIPANTS_KEY = 'eventflow_participants'
const ANNOUNCEMENTS_KEY = 'eventflow_announcements'

export function loadParticipants(): Participant[] {
  const saved = localStorage.getItem(PARTICIPANTS_KEY)

  if (saved) {
    return JSON.parse(saved)
  }

  localStorage.setItem(
    PARTICIPANTS_KEY,
    JSON.stringify(participantsData)
  )

  return participantsData as Participant[]
}

export function saveParticipants(items: Participant[]) {
  localStorage.setItem(
    PARTICIPANTS_KEY,
    JSON.stringify(items)
  )
}

export function loadEvents(): EventItem[] {
  return eventsData as EventItem[]
}

export function loadAnnouncements(): Announcement[] {
  const saved = localStorage.getItem(ANNOUNCEMENTS_KEY)

  if (saved) {
    return JSON.parse(saved)
  }

  localStorage.setItem(
    ANNOUNCEMENTS_KEY,
    JSON.stringify(announcementsData)
  )

  return announcementsData as Announcement[]
}

export function saveAnnouncements(items: Announcement[]) {
  localStorage.setItem(
    ANNOUNCEMENTS_KEY,
    JSON.stringify(items)
  )
}