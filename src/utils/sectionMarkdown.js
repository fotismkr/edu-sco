import kef1 from '../../../Mathimatika_B_Gym_Kefaleo1_Lyseis.md?raw'
import kef2 from '../../../Mathimatika_B_Gym_Kefaleo2_Lyseis.md?raw'
import kef3 from '../../../Mathimatika_B_Gym_Kefaleo3_Lyseis.md?raw'
import kef4 from '../../../Mathimatika_B_Gym_Kefaleo4_Lyseis.md?raw'
import kef5 from '../../../Mathimatika_B_Gym_Kefaleo5_Lyseis.md?raw'
import kef6 from '../../../Mathimatika_B_Gym_Kefaleo6_Lyseis.md?raw'
import kef7 from '../../../Mathimatika_B_Gym_Kefaleo7_Lyseis.md?raw'
import kef8 from '../../../Mathimatika_B_Gym_Kefaleo8_Lyseis.md?raw'

const BY_CHAPTER = {
  1: kef1,
  2: kef2,
  3: kef3,
  4: kef4,
  5: kef5,
  6: kef6,
  7: kef7,
  8: kef8,
}

/**
 * Εξάγει το μπλοκ κειμένου για ## Ενότητα X.Y: … μέχρι την επόμενη ## Ενότητα ή EOF.
 */
export function extractSectionBlock(fullText, sectionId) {
  const headerRe = new RegExp(`^##\\s+Ενότητα\\s+${sectionId.replace('.', '\\.')}\\s*:`, 'm')
  const lines = fullText.split(/\r?\n/)
  let start = -1
  for (let i = 0; i < lines.length; i++) {
    if (headerRe.test(lines[i])) {
      start = i + 1
      break
    }
  }
  if (start === -1) return null
  const out = []
  for (let i = start; i < lines.length; i++) {
    if (/^##\s+Ενότητα\s/.test(lines[i])) break
    out.push(lines[i])
  }
  return out.join('\n').trim()
}

/**
 * Χωρίζει σε θεωρία (πριν την πρώτη ### Άσκηση) και ασκήσεις.
 */
/** Αφαιρεί γραμμές υποσημείωσης δημιουργίας/λεξικού από raw markdown (όχι εκπαιδευτικό περιεχόμενο). */
export function stripMarkdownEditorialFooters(text) {
  if (!text) return text
  const lines = text.split(/\r?\n/)
  const out = []
  for (const line of lines) {
    const core = line
      .trim()
      .replace(/^\*+/, '')
      .replace(/\*+$/, '')
      .trim()
    if (/^Δημιουργήθηκε με τον οδηγό Math_AI_Prompt_GR\.md$/i.test(core)) continue
    if (/^Σύμβολα\s*:/i.test(core)) continue
    out.push(line)
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

export function splitTheoryExercises(block) {
  const lines = block.split(/\r?\n/)
  let splitAt = -1
  for (let i = 0; i < lines.length; i++) {
    if (/^###\s+Άσκηση/.test(lines[i])) {
      splitAt = i
      break
    }
  }
  if (splitAt === -1) {
    return { theory: block.trim(), exercises: '' }
  }
  return {
    theory: lines.slice(0, splitAt).join('\n').trim(),
    exercises: lines.slice(splitAt).join('\n').trim(),
  }
}

export function countMatches(text, re) {
  if (!text) return 0
  const m = text.match(re)
  return m ? m.length : 0
}

export function extractTripleHeadings(md) {
  if (!md) return []
  const lines = md.split('\n')
  const items = []
  let n = 0
  for (const line of lines) {
    const hit = line.match(/^###\s+(.+)/)
    if (hit) {
      const title = hit[1].trim()
      items.push({ id: `t-${n++}`, title })
    }
  }
  return items
}

/**
 * @returns {{ theory: string, exercises: string } | null}
 */
export function getMarkdownSections(sectionId) {
  const sid = String(sectionId).trim()
  const parts = sid.split('.')
  if (parts.length !== 2) return null
  const ch = Number(parts[0])
  const raw = BY_CHAPTER[ch]
  if (!raw) return null
  const block = extractSectionBlock(raw, sid)
  if (!block) return null
  const { theory, exercises } = splitTheoryExercises(block)
  return {
    theory: stripMarkdownEditorialFooters(theory),
    exercises: stripMarkdownEditorialFooters(exercises),
  }
}
