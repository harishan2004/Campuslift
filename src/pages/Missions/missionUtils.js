import { formatDate, formatDeadline } from '../../lib/format'

export const isPast = (deadline) => new Date(`${deadline}T23:59:59`) < new Date()
export const deadlineText = (deadline) => `${formatDate(deadline)} (${formatDeadline(deadline)})`
export const statusTone = { open: 'green', closed: 'neutral', pending: 'amber', rejected: 'neutral' }
