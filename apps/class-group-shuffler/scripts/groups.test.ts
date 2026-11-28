import assert from 'node:assert/strict'
import { test } from 'node:test'
import { describeCapacities, groupCapacities, makeGroups } from '../src/groups.ts'
import type { PairingRule } from '../src/classes.ts'

test('places every present student once in balanced groups while honoring transitive pairing rules', () => {
  const present = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
  const result = makeGroups(present, 3, [
    { kind: 'together', students: ['a', 'b'] },
    { kind: 'together', students: ['b', 'c'] },
    { kind: 'apart', students: ['c', 'd'] },
    { kind: 'together', students: ['d', 'absent'] },
    { kind: 'apart', students: ['a', 'absent'] },
  ])
  assert.ok('groups' in result)
  const { groups } = result
  assert.deepEqual(groups.map(group => group.length).sort(), [2, 3, 3])
  assert.deepEqual(groups.flat().sort(), present)
  const paired = groups.find(group => group.includes('a'))
  assert.ok(paired?.includes('b') && paired.includes('c') && !paired.includes('d'))
})

test('distinguishes a contradictory rule from a grouping that needs more room', () => {
  const present = ['a', 'b', 'c', 'd']
  const linked: PairingRule[] = [
    { kind: 'together', students: ['a', 'b'] },
    { kind: 'together', students: ['b', 'c'] },
  ]
  assert.deepEqual(makeGroups(present, 2, linked), { reason: 'impossible' })
  assert.deepEqual(makeGroups(present, 1, [
    ...linked,
    { kind: 'apart', students: ['a', 'c'] },
  ]), { reason: 'contradictory' })
})

test('reduces the group count to the number of students present', () => {
  assert.deepEqual(makeGroups([], 4, []), { groups: [] })
  assert.deepEqual(makeGroups(['a'], 4, []), { groups: [['a']] })
})

test('previews even groups by count or a final smaller group by size', () => {
  const byCount = groupCapacities(17, 4, 'count')
  assert.deepEqual(byCount, [5, 4, 4, 4])
  assert.equal(describeCapacities(byCount), '1 group of 5 · 3 groups of 4')
  const bySize = groupCapacities(17, 5, 'size')
  assert.deepEqual(bySize, [5, 5, 5, 2])
  assert.equal(describeCapacities(bySize), '3 groups of 5 · 1 group of 2')
  assert.deepEqual(groupCapacities(3, 5, 'size'), [3])
  assert.equal(describeCapacities(groupCapacities(0, 5, 'size')), 'No students present')
})

test('uses exact sizes and a remainder while still honoring rules', () => {
  const students = Array.from({ length: 9 }, (_, index) => String(index))
  const result = makeGroups(students, 4, [
    { kind: 'together', students: ['0', '1'] },
    { kind: 'apart', students: ['1', '2'] },
  ], undefined, 'size')
  assert.ok('groups' in result)
  assert.deepEqual(result.groups.map(group => group.length).sort(), [1, 4, 4])
  assert.deepEqual(result.groups.flat().sort(), students)
  const linked = result.groups.find(group => group.includes('0'))
  assert.ok(linked?.includes('1') && !linked.includes('2'))
})

test('spreads a size-based remainder across the same number of groups', () => {
  const students = Array.from({ length: 26 }, (_, index) => String(index))
  assert.equal(describeCapacities(groupCapacities(26, 4, 'size', true)), '5 groups of 4 · 2 groups of 3')
  assert.deepEqual(groupCapacities(24, 4, 'size', true), [4, 4, 4, 4, 4, 4])
  assert.deepEqual(groupCapacities(26, 7, 'count', true), groupCapacities(26, 7, 'count'))

  const result = makeGroups(students, 4, [
    { kind: 'together', students: ['0', '1'] },
    { kind: 'apart', students: ['1', '2'] },
  ], undefined, 'size', true)
  assert.ok('groups' in result)
  assert.deepEqual(result.groups.map(group => group.length).sort(), [3, 3, 4, 4, 4, 4, 4])
  assert.deepEqual(result.groups.flat().sort(), students.sort())
  const linked = result.groups.find(group => group.includes('0'))
  assert.ok(linked?.includes('1') && !linked.includes('2'))
})

test('distributes high, middle, and low marks across groups and ignores an absent grade', () => {
  const grades = new Map([
    ['h1', 98], ['h2', 95], ['h3', 94],
    ['m1', 79], ['m2', 76], ['m3', 72],
    ['l1', 57], ['l2', 55], ['l3', 48],
    ['absent', 100],
  ])
  const present = [...grades.keys()].filter(id => id !== 'absent')
  const result = makeGroups(present, 3, [], grades)
  assert.ok('groups' in result)
  assert.deepEqual(result.groups.flat().sort(), present.sort())
  for (const group of result.groups) assert.deepEqual(group.map(id => id[0]).sort(), ['h', 'l', 'm'])
})

test('mixes grades within pairing rules and keeps students with missing marks eligible', () => {
  const result = makeGroups(['h1', 'h2', 'h3', 'l1', 'l2', 'l3', 'unknown'], 3, [
    { kind: 'together', students: ['h1', 'l1'] },
    { kind: 'apart', students: ['h2', 'l1'] },
  ], new Map([['h1', 98], ['h2', 95], ['h3', 91], ['l1', 60], ['l2', 56], ['l3', 50]]))
  assert.ok('groups' in result)
  assert.deepEqual(result.groups.map(group => group.length).sort(), [2, 2, 3])
  assert.ok(result.groups.flat().includes('unknown'))
  const linked = result.groups.find(group => group.includes('h1'))
  assert.ok(linked?.includes('l1') && !linked.includes('h2'))
  for (const group of result.groups) assert.equal(group.filter(id => id.startsWith('h')).length, 1)
})
