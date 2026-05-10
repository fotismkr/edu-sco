/**
 * Κεντρικός κατάλογος structured section data.
 * Κάθε entry αντιστοιχεί σε ένα sectionId και εξάγει chapterData
 * στο ίδιο format με το chapter1_1.js (theory, exercises, quiz).
 */

import { chapterData as d11 } from './chapter1_1'
import { chapterData as d21 } from './chapter2_1'
import { chapterData as d22 } from './chapter2_2'
import { chapterData as d23 } from './chapter2_3'
import { chapterData as d24 } from './chapter2_4'
import { chapterData as d25 } from './chapter2_5'
import { chapterData as d26 } from './chapter2_6'

const SECTION_DATA = {
  '1.1': d11,
  '2.1': d21,
  '2.2': d22,
  '2.3': d23,
  '2.4': d24,
  '2.5': d25,
  '2.6': d26,
}

/**
 * Επιστρέφει structured chapterData για ένα sectionId, ή null αν δεν υπάρχει.
 */
export function getSectionData(sectionId) {
  if (!sectionId) return null
  return SECTION_DATA[String(sectionId).trim()] ?? null
}

export default SECTION_DATA
