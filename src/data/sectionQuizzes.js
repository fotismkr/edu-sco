import { chapterData } from './chapter1_1'
import { getChapter1 } from './quizzes/chapter1'
import { getChapter2 } from './quizzes/chapter2'
import { getChapter3 } from './quizzes/chapter3'
import { getChapter4 } from './quizzes/chapter4'
import { getChapter5 } from './quizzes/chapter5'
import { getChapter6 } from './quizzes/chapter6'
import { getChapter7 } from './quizzes/chapter7'
import { getChapter8 } from './quizzes/chapter8'

/** Ερωτήσεις τεστ ανά ενότητα · κενός πίνακας αν δεν υπάρχει τράπεζα. */
export function getQuizQuestions(sectionId) {
  if (!sectionId) return []
  if (sectionId === '1.1') return chapterData.quiz

  const [ch] = sectionId.split('.')
  const chapter = parseInt(ch, 10)
  if (!Number.isFinite(chapter)) return []

  const table = {
    1: getChapter1,
    2: getChapter2,
    3: getChapter3,
    4: getChapter4,
    5: getChapter5,
    6: getChapter6,
    7: getChapter7,
    8: getChapter8,
  }[chapter]

  if (!table) return []
  const pack = table(sectionId)
  return pack ?? []
}
