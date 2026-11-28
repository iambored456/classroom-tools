import type { Vec } from './geometry'

const step = 1/120
const tumbleTime = 1.55
export const throwDuration = 1950

function variation(seed: number) {
  const n = Math.sin(seed * 79.31 + 17.83) * 43758.5453
  return n - Math.floor(n)
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
const mix = (a: number, b: number, t: number) => a + (b-a)*t

export interface DiePose {
  index: number
  x: number
  y: number
  lift: number
  spin: Vec
  yaw: number
}

interface Body extends DiePose {
  vx: number
  vy: number
  vz: number
  angular: Vec
  delay: number
  inside: boolean
  grounded: boolean
}

export interface Impact {
  strength: number
  surface: 'felt' | 'wall' | 'die'
}

export function arrange(width: number, height: number, count: number) {
  const spaceX = Math.max(1, width - 24), spaceY = Math.max(1, height - 26)
  let columns = 1, radius = 0
  for (let cols = 1; cols <= count; cols++) {
    const rows = Math.ceil(count / cols)
    const fit = Math.min(spaceX / cols / 2.55, (spaceY / rows - 20) / 2.55)
    if (fit > radius) { columns = cols; radius = fit }
  }
  const rows = Math.ceil(count / columns)
  return { columns, rows, radius: Math.min(radius, width < 480 ? 66 : 87), width, height, count }
}

type Layout = ReturnType<typeof arrange>

export function restingPoses({ width, height, columns, rows, radius, count }: Layout, rollId: number): DiePose[] {
  const cellW = (width-24)/columns, cellH = (height-26)/rows
  return Array.from({ length: count }, (_, index) => {
    const seed = rollId * 67 + index * 5
    const row = Math.floor(index / columns)
    const inRow = Math.min(columns, count - row*columns)
    const x = width/2 + (index % columns - (inRow-1)/2)*cellW
    const y = 5 + (row+.5)*cellH
    return { index, x, y,
      lift: 0, spin: [0,0,0], yaw: (variation(seed+3)-.5)*.27 }
  })
}

function landingPoses(bodies: Body[], layout: Layout, rollId: number) {
  const { columns } = layout
  const poses = restingPoses(layout, rollId)
  const nearby: DiePose[] = []
  // Assign nearby rows and columns in order to minimize crossing during the final slide.
  const byDepth = [...bodies].sort((a,b) => a.y-b.y)
  for (let row = 0; row < byDepth.length; row += columns) {
    const lane = byDepth.slice(row,row+columns).sort((a,b) => a.x-b.x)
    lane.forEach((body, i) => {
      nearby[body.index] = { ...poses[row+i], index: body.index, yaw: body.yaw }
    })
  }
  return nearby
}

export function jumblePoses(layout: Layout, seed: number, seconds: number): DiePose[] {
  const { count, radius, width, height } = layout
  const spread = Math.min(Math.sqrt(count)*radius*.76, width*.29)
  return Array.from({length: count}, (_,index) => {
    const phase = index*2.4 + variation(seed+index)*.5
    const angle = phase + seconds*(1.7 + .45*Math.sin(phase))
    const orbit = Math.sqrt((index+.5)/count)
    return { index, x: width/2 + Math.cos(angle)*spread*orbit,
      y: height/2 + Math.sin(angle)*Math.min(spread*.7,height*.22)*orbit,
      lift: radius*(1.15+.38*Math.sin(phase+seconds*4)),
      spin: [phase+seconds*3.6, angle*1.9, seconds*Math.cos(phase)],
      yaw: (variation(seed*67+index*5+3)-.5)*.27 }
  })
}

export function createThrow(layout: Layout, rollId: number, heldSeconds?: number) {
  const { width, height, radius, count } = layout
  const gravity = 30*radius
  const edge = Math.floor(variation(rollId*151)*4)
  const horizontal = edge < 2
  const direction = edge % 2 ? 1 : -1
  const length = horizontal ? width : height
  const breadth = horizontal ? height : width
  const force = 1.25 + 1.12*variation(rollId*193)
  const laneSpan = Math.max(0, breadth-2*radius-16)
  const lanes = 1 + Math.floor(laneSpan/(1.65*radius))
  const bodies = Array.from({ length: count }, (_, index): Body => {
    const random = (offset: number) => variation(rollId*1217 + index*53 + offset)
    const lane = lanes > 1 ? (index % lanes)/(lanes-1) : .5
    const across = radius+8 + laneSpan*clamp(lane+(random(0)-.5)*.5,0,1)
    const along = direction > 0 ? -radius : length+radius
    const forward = direction * (length+2*radius) * force * (.79+.43*random(1))
    const sideways = (breadth/2-across)*.95 + (random(2)-.5)*breadth*1.45
    return {
      index, x: horizontal ? along : across, y: horizontal ? across : along,
      vx: horizontal ? forward : sideways, vy: horizontal ? sideways : forward,
      lift: radius*(.62+1.15*random(3)), vz: radius*(.6+3.5*random(4)),
      spin: [0,0,0], yaw: (variation(rollId*67+index*5+3)-.5)*.27,
      angular: [(random(8)-.5)*18, direction*(10+13*random(9)), (random(10)-.5)*20],
      delay: Math.min(.38,Math.floor(index/lanes)*.13)+.065*random(11),
      inside: false,
      grounded: false,
    }
  })
  const gathered = heldSeconds === undefined ? undefined : jumblePoses(layout,rollId,heldSeconds)
  if (gathered) {
    for (const body of bodies) {
      const pose = gathered[body.index]
      const angle = Math.atan2(pose.y-height/2,pose.x-width/2) + .45*(variation(rollId+body.index)-.5)
      Object.assign(body, { x: pose.x, y: pose.y, lift: pose.lift, delay: 0, inside: true,
        vx: Math.cos(angle)*width*force*.72, vy: Math.sin(angle)*height*force*.91 })
    }
  }
  let elapsed = 0
  let landing: DiePose[] | undefined
  let impact: Impact | undefined

  function report(speed: number, surface: Impact['surface']) {
    const strength = Math.min(1, speed/(9*radius))
    if (strength >= .11 && (!impact || strength > impact.strength)) impact = { strength, surface }
  }

  function bounceOnFelt(body: Body) {
    report(-body.vz, 'felt')
    body.lift = 0
    body.vz *= -.44
    body.grounded = body.vz < 1.15*radius
    if (body.grounded) body.vz = 0
    // Each felt impact absorbs some angular momentum as the bounces get smaller.
    for (let axis = 0; axis < 3; axis++) body.angular[axis] *= .57
  }

  function move(body: Body) {
    if (elapsed < body.delay) return
    body.x += body.vx*step
    body.y += body.vy*step
    const along = horizontal ? body.x : body.y
    if (direction > 0 ? along >= radius+5 : along <= length-radius-5) body.inside = true
    if (body.inside) {
      if (body.x < radius+4 || body.x > width-radius-4) {
        body.x = clamp(body.x,radius+4,width-radius-4)
        if ((body.x === radius+4) === (body.vx < 0)) {
          report(Math.abs(body.vx), 'wall')
          body.vx *= -.68
          body.angular[1] *= -.73
        }
      }
      if (body.y < radius+5 || body.y > height-radius-5) {
        body.y = clamp(body.y,radius+5,height-radius-5)
        if ((body.y === radius+5) === (body.vy < 0)) {
          report(Math.abs(body.vy), 'wall')
          body.vy *= -.68
          body.angular[0] *= -.73
        }
      }
    }
    if (body.lift > 0 || body.vz > 0) {
      body.vz -= gravity*step
      body.lift += body.vz*step
      if (body.lift <= 0) bounceOnFelt(body)
    }
    const drag = Math.exp(-(body.lift ? .55 : 3.3)*step)
    body.vx *= drag
    body.vy *= drag
    if (!body.grounded) {
      for (let axis = 0; axis < 3; axis++) {
        body.spin[axis] += body.angular[axis]*step
        body.angular[axis] *= drag
      }
    }
  }

  function collide(a: Body, b: Body) {
    const gap = 1.58*radius
    const dx = b.x-a.x, dy = b.y-a.y
    const squaredDistance = dx*dx + dy*dy
    if (!a.inside || !b.inside || squaredDistance >= gap*gap || Math.abs(a.lift-b.lift) > radius) return
    const distance = Math.sqrt(squaredDistance)
    const nx = distance ? dx/distance : 1, ny = distance ? dy/distance : 0
    const correction = (gap-distance)/2
    a.x -= nx*correction; b.x += nx*correction
    a.y -= ny*correction; b.y += ny*correction
    const closingSpeed = (a.vx-b.vx)*nx + (a.vy-b.vy)*ny
    if (closingSpeed <= 0) return
    report(closingSpeed, 'die')
    const impulse = .81*closingSpeed
    a.vx -= nx*impulse; b.vx += nx*impulse
    a.vy -= ny*impulse; b.vy += ny*impulse
    const kick = Math.min(10,impulse/radius)
    a.angular[0] -= ny*kick; b.angular[0] += ny*kick
    a.angular[1] -= nx*kick; b.angular[1] += nx*kick
  }

  function advance(target: number) {
    while (elapsed + step/2 < target) {
      elapsed += step
      for (const body of bodies) move(body)
      for (let i = 1; i < bodies.length; i++) {
        for (let j = 0; j < i; j++) collide(bodies[i],bodies[j])
      }
    }
  }

  // Contacts depend on position and lift, not on face orientation. Measure the
  // natural rotation once, then launch with its inverse as the starting angles.
  // The identical impulses consume that offset by touchdown, with no corrective turn.
  const launch = bodies.map(body => ({ ...body, angular: [...body.angular] as Vec }))
  advance(tumbleTime)
  for (const body of bodies) {
    const [x,y,z] = body.spin
    Object.assign(body, launch[body.index], { spin: [-x,-y,-z] })
  }
  elapsed = 0
  // Blend the held orientation into the fast airborne spin at release.
  const offsets = gathered?.map((pose,i) => pose.spin.map((angle,axis) => {
    const delta = angle-bodies[i].spin[axis]
    return Math.atan2(Math.sin(delta),Math.cos(delta))
  }))

  return function sample(milliseconds: number): { poses: DiePose[]; impact: Impact | undefined } {
    impact = undefined
    const seconds = milliseconds/1000
    advance(Math.min(seconds,tumbleTime))
    for (const body of bodies) {
      if (body.grounded) body.spin = [0,0,0]
    }
    if (seconds < tumbleTime) {
      const poses = bodies.filter(body => elapsed >= body.delay)
      if (offsets && seconds < .18) {
        const weight = (1-seconds/.18)**2
        return { poses: poses.map(body => ({ ...body,
          spin: body.spin.map((angle,axis) => angle+offsets[body.index][axis]*weight) as Vec })), impact }
      }
      return { poses, impact }
    }

    landing ??= landingPoses(bodies,layout,rollId)
    // Give the settled dice and their captions room without moving off the landed face.
    const t = clamp((milliseconds-tumbleTime*1000)/(throwDuration-tumbleTime*1000),0,1)
    if (t === 1) return { poses: landing, impact }
    const ease = 1-(1-t)**2
    const poses = landing.map((pose,i): DiePose => {
      const body = bodies[i]
      return { ...pose, x: mix(body.x,pose.x,ease), y: mix(body.y,pose.y,ease) }
    })
    return { poses, impact }
  }
}
