import assert from 'node:assert/strict'
import test from 'node:test'
import { expression, faceLabel, groupOrder, makeRoll, physicalDice, uniformValue } from './src/dice-roller/roll'
import { floorHeight, meshes, poseFor, visibleSurface } from './src/dice-roller/geometry'
import { arrange, createThrow, throwDuration } from './src/dice-roller/throw-motion'

test('one record owns the grouped outcomes, physical dice, and sum', () => {
  const pool = { 4:1, 6:1, 100:1 }
  const values = [85,5,1]
  const roll = makeRoll(pool, 1, () => values.shift()!, 123)
  pool[6]++
  assert.equal(roll.timestamp, 123)
  assert.equal(expression(roll.pool), '1d100 + 1d6 + 1d4')
  assert.deepEqual(roll.outcomes.map(d => d.value), [85,5,1])
  assert.equal(roll.total, 91)
  const dice = physicalDice(roll)
  assert.deepEqual(dice.map(d => faceLabel(d)), ['80','5','5','1'])
  assert.equal(dice[0].logicalId, dice[1].logicalId)
  assert.ok(Object.isFrozen(roll) && Object.isFrozen(roll.outcomes[0]))
})

test('all percentile values decode, and pairs retain independent identities', () => {
  for (let value = 1; value <= 100; value++) {
    const values = [value, 100]
    const roll = makeRoll({100:2}, 1, () => values.shift()!)
    const [tens, units, tens2, units2] = physicalDice(roll)
    assert.match(faceLabel(tens), /^\d0$/)
    assert.match(faceLabel(units), /^\d$/)
    assert.equal((Number(faceLabel(tens)) + Number(faceLabel(units))) || 100, value)
    assert.deepEqual([faceLabel(tens2),faceLabel(units2)], ['00','0'])
    assert.notEqual(tens.logicalId, tens2.logicalId)
    assert.deepEqual([tens.pair,units.pair,tens2.pair,units2.pair], [1,1,2,2])
    assert.equal(roll.total,value+100)
  }
})

test('every final orientation presents the committed face or the upper d4 tip', () => {
  for (const sides of groupOrder) {
    for (let value = 1; value <= sides; value++) {
      for (const die of physicalDice(makeRoll({[sides]:1}, 1, () => value))) {
        const mesh = meshes[die.sides]
        assert.equal(mesh.faces.length, die.sides)
        for (const yaw of [-.16, 0, .16]) {
          const pose = poseFor(die, undefined, yaw)
          const surface = visibleSurface(die, undefined, yaw)
          const heights = mesh.vertices.map(v => floorHeight(pose(v)))
          const floor = Math.min(...heights)
          assert.ok(mesh.faces.some(f => f.indices.every(i => Math.abs(heights[i]-floor) < 1e-8)))
          if (sides === 4) {
            assert.equal(heights[die.face-1], Math.max(...heights))
            const topLabel = surface.labels.find(label => label.primary)!
            assert.equal(topLabel.text, String(value))
          } else {
            const mostVisible = surface.faces.at(-1)!
            assert.equal(mostVisible.index+1, die.face, 'face for d' + sides + ' value ' + value)
            assert.equal(surface.labels.at(-1)!.text, faceLabel(die))
          }
        }
      }
    }
  }
})

test('sampling rejects the biased tail and permits independent repeated values', () => {
  const words = [0xffffffff, 0xfffffffe, 5, 5]
  const roll = makeRoll({6:2}, 1, sides => uniformValue(sides, () => words.shift()!))
  assert.equal(roll.total, 12)
  assert.deepEqual(words, [])
  for (const sides of groupOrder) {
    assert.equal(uniformValue(sides, () => 0), 1)
    assert.equal(uniformValue(sides, () => sides-1), sides)
  }
})

test('enforces valid groups, dice counts, and draws at the engine boundary', () => {
  for (const pool of [{}, {6:-1}, {6:.5}, {6:31}, {7:1}, {100:20, 4:11}]) {
    assert.throws(() => makeRoll(pool, 1), RangeError)
  }
  for (const bad of [0, 7, NaN, 2.5]) assert.throws(() => makeRoll({6:1}, 1, () => bad), RangeError)
  const full = makeRoll({100:30}, 1, () => 100)
  assert.equal(full.total, 3000)
  assert.equal(full.outcomes.length, 30)
  assert.equal(physicalDice(full).length, 60)
})

test('throws make contact with the felt, walls, and other dice before every piece settles', () => {
  for (const layout of [arrange(850,350,6), arrange(300,200,4), arrange(850,400,30)]) {
    const sample = createThrow(layout,1)
    const contacts = new Set<string>()
    for (let time = 0; time < throwDuration; time += 10) {
      const { poses, impact } = sample(time)
      if (impact) contacts.add(impact.surface)
      assert.ok(poses.every(({x,y,lift}) => Number.isFinite(x) && Number.isFinite(y) && lift >= 0))
    }
    assert.deepEqual(contacts, new Set(['wall','felt','die']))
    const { poses, impact } = sample(throwDuration)
    assert.equal(impact, undefined)
    assert.equal(new Set(poses.map(p => p.index)).size, layout.count)
    for (const [i, pose] of poses.entries()) {
      const { radius, width, height } = layout
      assert.ok(pose.x >= radius && pose.x <= width-radius)
      assert.ok(pose.y >= radius && pose.y <= height-radius-15)
      assert.equal(pose.lift, 0)
      assert.ok(pose.spin.every(angle => angle === 0))
      assert.ok(poses.slice(0,i).every(other => Math.abs(pose.x-other.x) >= 2*radius ||
        Math.abs(pose.y-other.y) >= 2*radius+10))
    }
  }
})

test('dice keep their landing face while sliding into readable positions', () => {
  const sample = createThrow(arrange(850,350,6),1)
  const touchdown = new Map<number, { x: number; y: number; yaw: number }>()
  let slidAfterTouchdown = false
  for (let time = 0; time <= throwDuration; time += 10) {
    for (const {index,x,y,lift,spin,yaw} of sample(time).poses) {
      const landed = lift === 0 && spin.every(angle => angle === 0)
      const contact = touchdown.get(index)
      if (contact) {
        assert.ok(landed, 'a die must stay flat after its final touchdown')
        assert.equal(yaw, contact.yaw)
        slidAfterTouchdown ||= Math.hypot(x-contact.x,y-contact.y) > 5
      } else if (landed && time <= throwDuration-400) {
        touchdown.set(index,{x,y,yaw})
      }
    }
  }
  assert.equal(touchdown.size,6,'all dice must land before they spread out')
  assert.ok(slidAfterTouchdown)
})

test('throws enter from all four edges and finish their rotation through diminishing bounces', () => {
  const layout = arrange(850,350,6)
  const edges = new Set<string>()
  const speeds = new Set<number>()
  for (let seed = 1; seed <= 24; seed++) {
    const sample = createThrow(layout, seed)
    const previous = new Map<number, { spin: number[]; lift: number; x: number; y: number }>()
    const landings = new Set<number>()
    let touches = 0
    for (let t = 0; t < 1550; t += 5) {
      for (const pose of sample(t).poses) {
        const last = previous.get(pose.index)
        if (!last && pose.index === 0) {
          if (pose.x < 0) edges.add('left')
          if (pose.x > layout.width) edges.add('right')
          if (pose.y < 0) edges.add('top')
          if (pose.y > layout.height) edges.add('bottom')
        }
        if (last && pose.index === 0 && t < 90) {
          const distance = Math.hypot(pose.x-last.x,pose.y-last.y)
          if (distance > 0) speeds.add(Math.round(distance))
        }
        if (last && last.lift > 0 && pose.lift === 0) {
          touches++
          if (pose.spin.every(angle => angle === 0)) {
            landings.add(pose.index)
            assert.ok(Math.hypot(...last.spin) < .14, 'no last-frame flip onto the result')
          }
        }
        previous.set(pose.index, { ...pose, spin: [...pose.spin] })
      }
    }
    assert.equal(landings.size,layout.count)
    assert.ok(touches >= 2*layout.count)
    const slots = sample(throwDuration).poses
    assert.equal(new Set(slots.map(p => p.y)).size,layout.rows)
    assert.equal(new Set(slots.map(p => p.x)).size,layout.columns)
  }
  assert.equal(edges.size,4)
  assert.ok(speeds.size > 3)
})

