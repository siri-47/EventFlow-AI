import { loadEvents, loadAnnouncements, loadParticipants } from './dataService'

export function answerQuery(userId: string | null, text: string): string {
  const query = text.toLowerCase()

  const events = loadEvents()
  const announcements = loadAnnouncements()
  const participants = loadParticipants()

  if (query.includes('important dates') || query.includes('dates')) {
    return events
      .map(event => `${event.title} - ${new Date(event.start).toLocaleString()}`)
      .join('\n')
  }

  if (
    query.includes('next event') ||
    query.includes('what is my next event')
  ) {
    const upcoming = events.find(
      event => new Date(event.start) > new Date()
    )

    return upcoming
      ? `${upcoming.title} at ${new Date(
          upcoming.start
        ).toLocaleString()} (${upcoming.location || 'TBA'})`
      : 'No upcoming events.'
  }

  if (
    query.includes('latest announcements') ||
    query.includes('announcements')
  ) {
    return announcements
      .map(
        item =>
          `${item.title}${item.urgent ? ' [URGENT]' : ''}`
      )
      .join('\n')
  }

  if (query.includes('submission') && userId) {
    const participant = participants.find(
      item => item.id === userId
    )

    if (!participant) {
      return "I couldn't find your participant record."
    }

    if (!participant.submission) {
      return 'No submission information is available.'
    }

    return `Submission deadline: ${
      participant.submission.deadline
        ? new Date(
            participant.submission.deadline
          ).toLocaleString()
        : 'Not available'
    }. Submitted: ${
      participant.submission.submitted ? 'Yes' : 'No'
    }`
  }

  if (query.includes('today') && query.includes('schedule')) {
    const today = new Date().toDateString()

    const todayEvents = events.filter(
      event =>
        new Date(event.start).toDateString() === today
    )

    return todayEvents.length
      ? todayEvents
          .map(
            event =>
              `${new Date(event.start).toLocaleTimeString()} - ${event.title}`
          )
          .join('\n')
      : 'No events scheduled for today.'
  }

  return "I can answer questions about important dates, the next event, announcements, submission deadlines, and today's schedule."
}