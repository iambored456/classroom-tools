import assert from 'node:assert/strict'
import { test } from 'node:test'
import { hasGradeColumns, previewGradedRoster, previewGrades } from '../src/grades.ts'

const roster = [
  { id: 'a', name: 'Avery Park' },
  { id: 'b', name: 'Sam Park' },
  { id: 'c', name: 'Ivy van den Berg' },
  { id: 'd', name: 'Jordan O’Neil', grade: 84 },
  { id: 'e', name: 'Lee Doe, Jr.' },
]

test('imports CSV and pasted rows without guessing among shared surnames', () => {
  const input = '\ufeffLast name,Grade\nPark,95\nAvery Park,85%\nVan den Berg\t92.5\nO\'Neil\t\n"Doe, Jr.",0'
  const { changes, issues } = previewGrades(input, roster)
  assert.deepEqual([...changes], [['a', 85], ['c', 92.5], ['d', undefined], ['e', 0]])
  assert.equal(issues.length, 1)
  assert.match(issues[0], /multiple students/)
})

test('flags duplicate, unknown, and invalid rows without saving a conflicting mark', () => {
  const { changes, issues } = previewGrades('Avery Park,85\nAvery Park,90\nUnknown,90\nSam Park,102', roster)
  assert.equal(changes.size, 0)
  assert.match(issues.join('\n'), /Rows 1 and 2/)
  assert.match(issues.join('\n'), /wasn’t found/)
  assert.match(issues.join('\n'), /0 to 100/)
})

test('detects a pasted Markdown roster with bold grades and keeps the first student row', () => {
  const table = [
    '| Jane Doe | **95%** |',
    '| -------- | :-----: |',
    '| Alex Park | **66%** |',
    '| Avery Park | **100%** |',
  ].join('\r\n')
  assert.equal(hasGradeColumns(table), true)
  assert.equal(hasGradeColumns('| Jane | Doe |\n| Alex | Park |'), false)
  assert.deepEqual(previewGradedRoster(table), {
    students: [
      { name: 'Jane Doe', grade: 95 },
      { name: 'Alex Park', grade: 66 },
      { name: 'Avery Park', grade: 100 },
    ],
    matchedRows: 3,
    issues: [],
  })
})

test('matches extra marks against a draft roster and keeps its other marks', () => {
  const draft = [{ name: 'Jane Doe', grade: 92 }, { name: 'Alex Park' }, { name: 'Ivy Lee', grade: 80 }]
  const { students, issues } = previewGradedRoster('Park,66\nLee,', draft)
  assert.deepEqual(students, [{ name: 'Jane Doe', grade: 92 }, { name: 'Alex Park', grade: 66 }, { name: 'Ivy Lee', grade: undefined }])
  assert.deepEqual(issues, [])
})
