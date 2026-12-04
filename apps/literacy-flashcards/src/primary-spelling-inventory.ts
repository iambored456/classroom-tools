import { createSession } from './deck'

const entries = [
  ['fan', 'A blue appliance with spinning blades blows air.'],
  ['pet', 'An orange kitten plays with a ball of yarn.'],
  ['dig', 'A child uses a shovel to make a hole in the ground.'],
  ['rob', 'A raccoon takes an egg from a nest.'],
  ['hope', 'A student crosses her fingers as the teacher holds a sheet of paper.'],
  ['wait', 'A child sits by a mailbox and thinks about a letter.'],
  ['gum', 'A pink, sticky blob stretches from the sidewalk to the bottom of a shoe.'],
  ['sled', 'Two dogs pull a wooden runner across the snow.'],
  ['stick', 'A child pushes a small branch into the dirt.'],
  ['shine', 'Two hands polish a gold object until it sparkles.'],
  ['dream', 'A sleeping child imagines a flying elephant.'],
  ['blade', 'A kitchen knife rests on a cutting board.'],
  ['coach', 'An adult in a ball cap gives directions to a soccer team.'],
  ['fright', 'A boy jumps back from someone dressed as a ghost.'],
  ['chewed', 'A puppy gnaws on a bone, scattering crumbs.'],
  ['crawl', 'A child moves on hands and knees beneath a bed.'],
  ['wishes', 'A child imagines getting a puppy and a bicycle as a fairy waves a wand.'],
  ['thorn', 'A child pricks a finger on a sharp point on a rose stem.'],
  ['shouted', 'Two children cup their hands around their mouths to call loudly to a dog.'],
  ['spoil', 'Mould grows on a piece of toast and an apple.'],
  ['growl', 'A dog bares its teeth and makes a low sound.'],
  ['third', 'Four children line up at a door. The child in yellow stands behind the first two.'],
  ['camped', 'A family sits by a fire in front of a tent.'],
  ['tries', 'A child keeps working on a piece of writing beside two crumpled drafts.'],
  ['clapping', 'An audience applauds a dancer on a stage.'],
  ['riding', 'Two children pedal bicycles past a shop.'],
]

export const primarySpellingCards = entries.map(([word, pictureDescription], index) => ({
  id: index + 1, word, pictureDescription,
}))

export const primarySpellingGroups = [
  { id: 'A', first: 1, last: 9 },
  { id: 'B', first: 10, last: 18 },
  { id: 'C', first: 19, last: 26 },
] as const

export type PrimarySpellingGroupId = typeof primarySpellingGroups[number]['id']
export const allPrimarySpellingGroupIds = primarySpellingGroups.map(group => group.id)

export function normalizePrimarySpellingSelection(ids: readonly unknown[]) {
  return allPrimarySpellingGroupIds.filter(id => ids.includes(id))
}

export function primarySpellingCardsForGroups(ids: readonly PrimarySpellingGroupId[]) {
  return primarySpellingGroups.filter(group => ids.includes(group.id))
    .flatMap(group => primarySpellingCards.slice(group.first - 1, group.last))
}

export function createShuffledPrimarySpellingSession(ids: readonly PrimarySpellingGroupId[], random = Math.random) {
  let firstPosition = 1
  const cardPositions = primarySpellingGroups.filter(group => ids.includes(group.id)).map(group => {
    const length = group.last - group.first + 1
    const positions = Array.from({ length }, (_, index) => firstPosition + index)
    firstPosition += length
    return positions
  })
  const session = createSession(cardPositions.length, random)
  return { ...session, order: session.order.flatMap(id => cardPositions[id - 1]) }
}
