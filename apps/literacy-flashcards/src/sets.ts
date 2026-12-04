import { cards as eyeWords } from './cards'
import heartWords from './heart-words.json'
import { lesson62Words } from './lesson-62-words'
import closedSyllables from './closed-syllables.json'
import { nonsenseCards, normalizeNonsenseSelection } from './nonsense-words'
import type { NonsenseGroupId } from './nonsense-words'
import { allPrimarySpellingGroupIds, normalizePrimarySpellingSelection, primarySpellingCards, primarySpellingCardsForGroups } from './primary-spelling-inventory'
import type { PrimarySpellingGroupId } from './primary-spelling-inventory'

export type CardSetId = 'eyewords' | 'heart-words' | 'closed-syllables' | 'nonsense-words' | 'primary-spelling-inventory'
export type Flashcard = { id: number; word: string; cue?: string; sentence?: string; pictureDescription?: string; textFront?: boolean }
export type CardSet = {
  id: CardSetId
  name: string
  category: string
  description: string
  cards: Flashcard[]
  imageDirectory: string
  frontKind: 'image' | 'symbols' | 'single' | 'text' | 'picture'
  flippable: boolean
  frontLabel: string
  backLabel: string
  revealHint: string
  returnHint: string
  instructions: string
  credit: string
  previewBackground: string
}

const primarySpellingInventory: CardSet = {
  id: 'primary-spelling-inventory', name: 'Primary Spelling Inventory', category: 'Spelling',
  description: 'Show each picture, then flip the card to reveal its spelling.',
  cards: primarySpellingCards, imageDirectory: 'cards/primary-spelling-inventory', frontKind: 'picture', flippable: true,
  frontLabel: 'Picture side', backLabel: 'Word side',
  revealHint: 'Flip to reveal spelling', returnHint: 'Flip to show the picture',
  instructions: 'Show the picture, then tap the card to reveal the word. Use Next to move through the inventory.',
  credit: 'Illustrations supplied for the Primary Spelling Inventory.',
  previewBackground: '#e3eee0',
}

export const spellingInventories: CardSet[] = [primarySpellingInventory]

export function createPrimarySpellingSet(ids: readonly PrimarySpellingGroupId[]): CardSet {
  return { ...primarySpellingInventory, cards: primarySpellingCardsForGroups(ids) }
}

export const cardSets: CardSet[] = [
  {
    id: 'eyewords', name: 'EyeWords', category: 'Sight words',
    description: 'Read, flip, and remember with picture cues.',
    cards: eyeWords, imageDirectory: 'cards', frontKind: 'image', flippable: true,
    frontLabel: 'Picture side', backLabel: 'Word & cue',
    revealHint: 'Tap to see the word & cue', returnHint: 'Tap to see the picture',
    instructions: 'Read the illustrated word, then tap the card to see the plain word and its memory cue.',
    credit: 'Original cards from Eye Sight Words Flashcards 100 Words. Original artwork and cues © Eyewords.',
    previewBackground: '#e9e2d3',
  },
  {
    id: 'heart-words', name: 'Heart Words', category: 'UFLI Foundations',
    description: 'Read with hearts and sound boxes, then practise the word in a short sentence.',
    cards: heartWords, imageDirectory: 'cards/heart-words', frontKind: 'symbols', flippable: true,
    frontLabel: 'Hearts & sounds', backLabel: 'Sentence side',
    revealHint: 'Tap to read a sentence', returnHint: 'Tap to reveal hearts & sounds',
    instructions: 'Read the original UFLI card with its hearts and sound boxes, then tap to read a short sentence using the word. Hearts mark the irregular parts; blue boxes mark regular sounds.',
    credit: 'Original cards from Flashcards - UFLI Heart Words. © 2022 University of Florida Literacy Institute. Original word, heart, and sound-box artwork preserved; the display crops out the footer logo.',
    previewBackground: '#dbe6ef',
  },
  {
    id: 'closed-syllables', name: 'Reading Universe - Closed Syllables', category: 'Phonics',
    description: 'Read and practise closed syllables.',
    cards: closedSyllables, imageDirectory: 'cards/closed-syllables', frontKind: 'single', flippable: false,
    frontLabel: 'Closed syllable', backLabel: '', revealHint: '', returnHint: '',
    instructions: 'Read the syllable on each single-sided card. Use Next when finished, Reshuffle to save it for later, or the back arrow to revisit the previous card.',
    credit: 'Original cards from Reading Universe, Closed Syllable Flash Cards. © WETA. Support provided by the American Federation of Teachers, AFL-CIO.',
    previewBackground: '#deedf5',
  },
  createNonsenseSet(['A']),
  ...spellingInventories,
]

export function createNonsenseSet(ids: readonly NonsenseGroupId[]): CardSet {
  const selected = normalizeNonsenseSelection(ids)
  return {
    id: 'nonsense-words', name: 'Nonsense Words', category: 'Phonics',
    description: 'Choose one or more sets for shuffled, single-sided practice.',
    cards: nonsenseCards(selected), imageDirectory: '', frontKind: 'text', flippable: false,
    frontLabel: `${selected.length === 1 ? 'Set' : 'Sets'} ${selected.join(', ')}`,
    backLabel: '', revealHint: '', returnHint: '',
    instructions: 'Read each word aloud. Use Next when finished, Reshuffle to save it for later, or the back arrow to revisit the previous word. Return to card sets to choose a different combination of sets.',
    credit: 'Word lists and syllable/blend descriptions supplied for sets A–D. Set VCe uses made-up words and real words to practise the patterns in UFLI Foundations lessons 54–61.',
    previewBackground: '#e6ddf2',
  }
}

export function createHeartWordsSet(includeLesson62: boolean): CardSet {
  const base = cardSets.find(set => set.id === 'heart-words')!
  if (!includeLesson62) return base

  const lessonCards = lesson62Words.map((card, index) => ({
    ...card, id: base.cards.length + index + 1, textFront: true,
  }))
  return {
    ...base,
    cards: [...base.cards, ...lessonCards],
    instructions: base.instructions + ' Read the word on each Lesson 62 card, then tap to see it in a sentence.',
  }
}

export function sessionStorageKey(
  id: CardSetId, groupIds?: readonly string[], shufflePrimaryGroups = false, includeLesson62 = false,
) {
  let selection = ''
  let version = 1
  if (id === 'heart-words' && includeLesson62) selection = '.lesson-62'
  if (id === 'nonsense-words') {
    const groups = normalizeNonsenseSelection(groupIds ?? ['A'])
    selection = `.${groups.join('-')}`
    // The revised VCe deck assigns new words to existing card numbers.
    if (groups.includes('VCe')) version = 2
  }
  if (id === 'primary-spelling-inventory' && groupIds) {
    const groups = normalizePrimarySpellingSelection(groupIds)
    // Keep the full inventory's existing progress key.
    if (groups.length && groups.length < allPrimarySpellingGroupIds.length) selection = `.${groups.join('-')}`
  }
  if (id === 'primary-spelling-inventory' && shufflePrimaryGroups) selection += '.shuffled-groups'
  return `literacy-flashcards.${id}${selection}.v${version}`
}

export function setFromHash(hash: string) {
  return cardSets.find(set => hash === `#${set.id}`) ?? null
}

export function cardImage(set: CardSet, id: number, side: 'front' | 'back') {
  if (set.frontKind === 'picture') {
    const card = set.cards[id - 1]
    const number = String(card.id).padStart(2, '0')
    return `${import.meta.env.BASE_URL}${set.imageDirectory}/${number}-${card.word}.png`
  }
  const number = String(id).padStart(3, '0')
  return `${import.meta.env.BASE_URL}${set.imageDirectory}/${number}${set.frontKind === 'image' ? `-${side}` : ''}.webp`
}
