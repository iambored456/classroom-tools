type Point = { x: number; y: number }

const edgePadding = 12
const nodeGap = 7
const minimumDiameter = 64
const maximumDiameter = 172
const segments = 360

function pointsOnRing(count: number, cx: number, cy: number, rx: number, ry: number): Point[] {
  if (count === 1) return [{ x: cx, y: cy }]

  // Equal arc lengths keep nodes spaced at the ends of a wide or tall ring.
  const start = count === 2 && rx > ry ? 0 : -Math.PI / 2
  const angle = (step: number) => start + (step * 2 * Math.PI) / segments
  const point = (step: number) => ({
    x: cx + rx * Math.cos(angle(step)),
    y: cy + ry * Math.sin(angle(step)),
  })
  const lengths = [0]
  let previous = point(0)
  for (let step = 1; step <= segments; step += 1) {
    const next = point(step)
    lengths.push(lengths[step - 1] + Math.hypot(next.x - previous.x, next.y - previous.y))
    previous = next
  }

  let step = 1
  return Array.from({ length: count }, (_, index) => {
    const distance = (lengths[segments] * index) / count
    while (lengths[step] < distance) step += 1
    const fraction = (distance - lengths[step - 1]) / (lengths[step] - lengths[step - 1])
    return point(step - 1 + fraction)
  })
}

function separated(points: Point[], diameter: number): boolean {
  const minimum = (diameter + nodeGap) ** 2
  return points.every((point, index) => {
    for (let other = 0; other < index; other += 1) {
      if ((point.x - points[other].x) ** 2 + (point.y - points[other].y) ** 2 < minimum) return false
    }
    return true
  })
}

export function fitNetwork(count: number, viewportWidth: number, viewportHeight: number) {
  let width = Math.max(220, viewportWidth)
  let height = Math.max(220, viewportHeight)
  const wide = width >= height
  const layout = (diameter: number) => {
    const inset = edgePadding + diameter / 2
    const rx = width / 2 - inset
    const ry = height / 2 - inset
    return { rx, ry, points: pointsOnRing(count, width / 2, height / 2, rx, ry) }
  }

  // On a narrow screen, extend the ring along the scrollable axis to keep names legible.
  let best = layout(minimumDiameter)
  while (!separated(best.points, minimumDiameter)) {
    if (wide) {
      width += minimumDiameter
      if (width > height * 3) height += minimumDiameter
    } else {
      height += minimumDiameter
      if (height > width * 3) width += minimumDiameter
    }
    best = layout(minimumDiameter)
  }

  let diameter = minimumDiameter
  let upper = Math.min(maximumDiameter, Math.min(width, height) - edgePadding * 2 - 2) + 1
  while (upper - diameter > 1) {
    const candidate = Math.floor((diameter + upper) / 2)
    const ring = layout(candidate)
    if (separated(ring.points, candidate)) {
      diameter = candidate
      best = ring
    } else {
      upper = candidate
    }
  }

  return { width, height, diameter, ...best }
}
