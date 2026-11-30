/// <reference types="vite/client" />
import { ufliTexts } from './ufli-texts'
import generatedScenes from './generated-picture-scenes.json'
import { ufliSupplementalTexts } from './ufli-supplemental-texts'
import gift from './pictures/lost-case-gift.webp?url'
import missing from './pictures/lost-case-missing.webp?url'
import found from './pictures/lost-case-found.webp?url'

type Scene = { end: number; src: string; alt: string }
export const scenesByText = new Map<string, Scene[]>()

const passage = ufliSupplementalTexts.find(({ title }) => title === 'The Lost Case')
if (passage) {
  // Exclusive word offsets include the title, just like the reader's word index.
  const endOfParagraph = (count: number) =>
    [passage.title, ...passage.paragraphs.slice(0, count)].join(' ').trim().split(/\s+/).length

  scenesByText.set(passage.text, [
    { end: endOfParagraph(1), src: gift, alt: 'Chase sets his case by the garden gate.' },
    { end: endOfParagraph(5), src: missing, alt: 'Chase asks Mave about the missing case.' },
    { end: endOfParagraph(6), src: found, alt: 'Chase and Mave hug beside Mom and the case.' },
  ])
}


const generatedImages = import.meta.glob<string>('./pictures/ufli-*.webp', {
  eager: true, query: '?url', import: 'default',
})
type GeneratedPassage = {
  type: string
  title: string
  id: string
  scenes: { file: string; end: number; alt: string }[]
}
const illustratedPassages: GeneratedPassage[] = generatedScenes
for (const { type, title, id, scenes } of illustratedPassages) {
  const passages = type === 'original' ? ufliTexts : ufliSupplementalTexts
  const passage = passages.find((candidate) => candidate.id === id && candidate.title === title)
  if (!passage) continue
  scenesByText.set(passage.text, scenes.map(({ file, end, alt }) => ({
    end, alt, src: generatedImages['./pictures/' + file],
  })))
}
