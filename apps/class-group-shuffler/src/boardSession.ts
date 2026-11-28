import type { Classroom } from './classes'

type BoardState = {
  absent: string[]
  groups?: string[][]
}
type SavedBoard = BoardState & { groupingKey?: string }

const inMemory = new Map<string, SavedBoard>()
const storageKey = (id: string) => `class-group-shuffler:board:v1:${id}`

function groupingKey(classroom: Classroom): string {
  const bySize = classroom.groupBy === 'size'
  const amount = bySize
    ? classroom.groupSize ?? Math.ceil(classroom.students.length / classroom.groupCount)
    : classroom.groupCount
  return JSON.stringify([bySize, amount, bySize && classroom.spreadRemainder === true, classroom.rules])
}

function readSavedBoard(id: string): SavedBoard | undefined {
  const current = inMemory.get(id)
  if (current) return current
  try {
    return JSON.parse(sessionStorage.getItem(storageKey(id)) ?? 'null') ?? undefined
  } catch {
    return undefined
  }
}

export function restoreBoard(classroom: Classroom): BoardState {
  const saved = readSavedBoard(classroom.id)
  const ids = classroom.students.map(student => student.id)
  const absent = Array.isArray(saved?.absent) ? ids.filter(id => saved.absent.includes(id)) : []
  const groups = saved?.groups
  if (saved?.groupingKey !== groupingKey(classroom) ||
      !Array.isArray(groups) || !groups.length ||
      groups.some(group => !Array.isArray(group) || !group.length)) return { absent }

  const present = ids.filter(id => !absent.includes(id))
  const assigned = groups.flat()
  const assignedIds = new Set(assigned)
  if (assigned.length !== present.length || present.some(id => !assignedIds.has(id))) return { absent }

  return { absent, groups }
}

export function saveBoard(classroom: Classroom, { absent, groups }: BoardState) {
  const saved = { absent, groups, groupingKey: groups ? groupingKey(classroom) : undefined }
  inMemory.set(classroom.id, saved)
  try {
    sessionStorage.setItem(storageKey(classroom.id), JSON.stringify(saved))
  } catch {
    // The in-memory copy still works when navigating between classes.
  }
}
