import { meshes, floorHeight, floorUp, visibleSurface } from './geometry'
import { dieCaption, faceLabel, type PhysicalDie } from './roll'

import type { DiePose } from './throw-motion'

export function drawTray(ctx: CanvasRenderingContext2D, width: number, height: number, radius: number,
  dice: readonly PhysicalDie[], poses: readonly DiePose[], settled: boolean, captionWidth: number) {
  ctx.clearRect(0, 0, width, height)
  for (const { index, x, y, lift, spin, yaw } of [...poses].sort((a,b) => a.y-b.y)) {
    const die = dice[index]
    const surface = visibleSurface(die, spin, yaw)
    // Raise the lowest vertex to the felt at each impact, even mid-tumble.
    const heights = surface.vertices.map(floorHeight)
    const restingHeight = -Math.min(...heights)
    const centerHeight = restingHeight + lift/radius
    const centerY = y - radius * centerHeight * floorUp[1]
    const shadow = surface.vertices.map(([px,py], n) => {
      const aboveFloor = centerHeight + heights[n]
      return [x + radius*(px + .24*aboveFloor), centerY - radius*(py - (floorUp[1]+.12)*aboveFloor)]
    })
    // Fill the projected mesh once, so overlapping faces cast one shadow.
    ctx.fillStyle = 'rgba(0,12,15,' + (.33 / (1 + lift/radius)) + ')'
    ctx.beginPath()
    for (const face of meshes[die.sides].faces) {
      const points = face.indices.map(index => shadow[index])
      const [a,b,c] = points
      if ((b[0]-a[0])*(c[1]-a[1]) <= (b[1]-a[1])*(c[0]-a[0])) continue
      points.forEach(([px,py], n) => n ? ctx.lineTo(px,py) : ctx.moveTo(px,py))
      ctx.closePath()
    }
    ctx.fill()
    ctx.save()
    ctx.translate(x, centerY)
    ctx.scale(radius, -radius)
    ctx.lineJoin = 'round'
    ctx.lineWidth = 1.25/radius
    for (const { points, fill } of surface.faces) {
      ctx.beginPath()
      points.forEach(([px,py], n) => n ? ctx.lineTo(px,py) : ctx.moveTo(px,py))
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
      ctx.strokeStyle = 'rgba(11,30,35,.50)'
      ctx.stroke()
    }
    ctx.fillStyle = '#162528'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (const { at, right, up, size, text, primary } of surface.labels) {
      ctx.save()
      ctx.fillStyle = primary ? '#0e2020' : 'rgba(18,39,40,.66)'
      ctx.transform(right[0], right[1], -up[0], -up[1], at[0], at[1])
      ctx.scale(.01,.01)
      ctx.font = 'bold ' + size*100 + 'px "Atkinson Hyperlegible Next", sans-serif'
      ctx.fillText(text, 0, size*4)
      ctx.restore()
    }
    ctx.restore()
    if (settled) {
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = 'bold ' + Math.min(15, Math.max(11, radius*.28)) + 'px "Atkinson Hyperlegible Next", sans-serif'
      ctx.fillStyle = '#e1f4e9'
      ctx.fillText(dieCaption(die) + ' · ' + faceLabel(die), x, y + radius + 8, captionWidth)
    }
  }
}
