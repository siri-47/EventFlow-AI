export type Participant = {
  id: string
  name: string
  participantId: string
  registered: boolean
  checkedIn: boolean
  team?: string
  submission?: {
    submitted: boolean
    deadline?: string
  }
  progress?: number
}

export type EventItem = {
  id: string
  title: string
  start: string
  location?: string
}

export type Announcement = {
  id: string
  title: string
  body: string
  urgent?: boolean
  datetime: string
  read?: boolean
}