/**
 * Θεωρία: χώρισμα σε κάρτες ανά γραμμή «### Τίτλος» (ίδια λογική με τις κάρτες της 1.1).
 * Κείμενο πριν την πρώτη ### → εισαγωγή.
 */
export function splitTheoryIntoBlocks(markdown) {
  const md = markdown?.trim()
  if (!md) return { intro: '', blocks: [] }

  const lines = md.split(/\r?\n/)
  const blocks = []
  const preamble = []
  let inSection = false
  let sectionTitle = ''
  let sectionBody = []

  const flushSection = () => {
    if (inSection) {
      blocks.push({
        title: sectionTitle,
        body: sectionBody.join('\n').trim(),
      })
      sectionBody = []
      inSection = false
    }
  }

  for (const line of lines) {
    const isH3 = line.match(/^###\s+(.+)/)
    if (isH3 && !/^###\s+Άσκηση\b/.test(line)) {
      flushSection()
      sectionTitle = isH3[1].trim()
      inSection = true
    } else if (inSection) {
      sectionBody.push(line)
    } else {
      preamble.push(line)
    }
  }
  flushSection()

  const intro = preamble.join('\n').trim()

  /* Κανένα ### στη θεωρία — όλο ως εισαγωγή */
  if (!blocks.length && intro) {
    return { intro, blocks: [] }
  }

  return { intro, blocks }
}

/**
 * Ασκήσεις: ένα block ανά «### Άσκηση N»
 */
export function splitExercisesIntoBlocks(markdown) {
  const md = markdown?.trim()
  if (!md) return []

  const lines = md.split(/\r?\n/)
  const blocks = []
  let currentTitle = null
  let body = []

  const flush = () => {
    if (currentTitle !== null) {
      blocks.push({ title: currentTitle, body: body.join('\n').trim() })
      body = []
    }
  }

  for (const line of lines) {
    const m = line.match(/^###\s+Άσκηση\s*(\d+)\s*$/)
    if (m) {
      flush()
      currentTitle = `Άσκηση ${m[1]}`
    } else if (currentTitle !== null) {
      body.push(line)
    }
  }
  flush()

  if (blocks.length === 0) {
    return [{ title: 'Ασκήσεις', body: md }]
  }
  return blocks
}
