/** Μορφή: { question, options[4], correctIndex, explanation } */
export function normalizeQuestions(rawList) {
  return rawList.map((item, i) => ({
    id: i + 1,
    question: item.question,
    options: item.options,
    correct: item.correct,
    explanation: item.explanation,
  }))
}
