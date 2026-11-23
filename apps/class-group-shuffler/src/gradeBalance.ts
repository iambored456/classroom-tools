export type GroupingUnit = { id: string; members: string[]; apart: Set<string> }

type Score = [missingHigh: number, missingMiddleOrLow: number, concentration: number, meanError: number]

function lowerScore(candidate: Score, current: Score): boolean {
  for (const [index, value] of candidate.entries()) {
    if (Math.abs(value - current[index]) > 1e-8) return value < current[index]
  }
  return false
}

/** Improve a valid grouping by swapping equal-size units that can work with their new groups. */
export function balanceGradeMix(groups: GroupingUnit[][], grades: ReadonlyMap<string, number>) {
  const marked = groups.flatMap(group => group.flatMap(unit => unit.members))
    .filter(id => grades.has(id))
    .sort((a, b) => grades.get(b)! - grades.get(a)!)
  if (groups.length < 2 || marked.length < 2 || grades.get(marked[0]) === grades.get(marked.at(-1)!)) return

  // Use relative bands. In small groups, prioritize spreading the strongest available marks.
  const outerBandSize = Math.min(Math.floor(marked.length / 2), Math.max(groups.length, Math.floor(marked.length / 3)))
  const band = new Map(marked.map((id, index) => [id,
    index < outerBandSize ? 0 : index < marked.length - outerBandSize ? 1 : 2,
  ]))
  const mean = marked.reduce((sum, id) => sum + grades.get(id)!, 0) / marked.length

  function score(group: GroupingUnit[], replaceIndex = -1, incoming?: GroupingUnit): Score {
    const counts = [0, 0, 0, 0]
    let total = 0
    let graded = 0
    let size = 0
    for (const [index, unit] of group.entries()) {
      for (const id of (index === replaceIndex ? incoming! : unit).members) {
        counts[band.get(id) ?? 3] += 1
        size += 1
        const grade = grades.get(id)
        if (grade === undefined) continue
        graded += 1
        total += grade
      }
    }
    return [
      Number(counts[0] === 0),
      Number(counts[1] === 0) + Number(counts[2] === 0),
      counts.reduce((sum, count) => sum + count ** 2, 0) / size,
      graded ? (total / graded - mean) ** 2 : 0,
    ]
  }

  function canReplace(group: GroupingUnit[], index: number, incoming: GroupingUnit): boolean {
    return group.every((unit, i) => i === index || !incoming.apart.has(unit.id))
  }

  // Bound the number of improvement passes. Equal scores keep the original random placement.
  for (let pass = 0; pass < 20; pass += 1) {
    const current = groups.map(group => score(group))
    let bestChange: Score = [0, 0, 0, 0]
    let best: { left: GroupingUnit[]; right: GroupingUnit[]; a: number; b: number } | undefined

    for (const [i, left] of groups.entries()) {
      for (let j = i + 1; j < groups.length; j += 1) {
        const right = groups[j]
        for (const [a, first] of left.entries()) {
          for (const [b, second] of right.entries()) {
            if (first.members.length !== second.members.length) continue
            if (!canReplace(left, a, second) || !canReplace(right, b, first)) continue
            const afterLeft = score(left, a, second)
            const afterRight = score(right, b, first)
            const change: Score = [
              afterLeft[0] + afterRight[0] - current[i][0] - current[j][0],
              afterLeft[1] + afterRight[1] - current[i][1] - current[j][1],
              afterLeft[2] + afterRight[2] - current[i][2] - current[j][2],
              afterLeft[3] + afterRight[3] - current[i][3] - current[j][3],
            ]
            if (lowerScore(change, bestChange)) {
              bestChange = change
              best = { left, right, a, b }
            }
          }
        }
      }
    }
    if (!best) return
    const { left, right, a, b } = best
    const first = left[a]
    left[a] = right[b]
    right[b] = first
  }
}
