import { normalizeQuestions } from './helpers'

const packs = {
  '3.1': [
    { question: 'Συνάρτηση αντιστοιχίζει κάθε τιμή του x σε:', options: ['πολλές τιμές y', 'ακριβώς μία τιμή y', 'καμία τιμή', 'δύο τιμές'], correct: 1, explanation: 'Ορισμός συνάρτησης.' },
    { question: 'Αν f(x)=2x+1, τότε f(0)=', options: ['0', '1', '2', '3'], correct: 1, explanation: '2·0+1=1.' },
    { question: 'Πίνακας τιμών περιέχει:', options: ['μόνο x', 'ζεύγη (x,y)', 'μόνο y', 'μόνο γραφική'], correct: 1, explanation: 'Αντιστοιχίσεις τιμών.' },
    { question: 'Το f(−2) για f(x)=x² είναι:', options: ['−4', '4', '2', '−2'], correct: 1, explanation: '(−2)²=4.' },
    { question: 'Ο τύπος y=f(x) δηλώνει ότι το y:', options: ['εξαρτάται από το x', 'είναι σταθερό πάντα', 'δεν ορίζεται', 'ισούται πάντα με x'], correct: 0, explanation: 'Η τιμή της συνάρτησης στο x.' },
  ],
  '3.2': [
    { question: 'Το σημείο (−2,5) έχει τετμημένη:', options: ['−2', '5', '0', '3'], correct: 0, explanation: 'Πρώτη συντεταγμένη = x.' },
    { question: 'Η αρχή των αξόνων έχει συντεταγμένες:', options: ['(1,1)', '(0,0)', '(0,1)', '(1,0)'], correct: 1, explanation: 'Ο(0,0).' },
    { question: 'Το τρίτο τεταρτημόριο έχει:', options: ['x>0,y>0', 'x<0,y<0', 'x>0,y<0', 'x<0,y>0'], correct: 1, explanation: 'Αρνητικό x και αρνητικό y.' },
    { question: 'Η γραφική παράσταση συνάρτησης είναι σύνολο σημείων:', options: ['(x,f(x))', '(y,x)', '(0,y)', 'τυχαία'], correct: 0, explanation: 'Ορισμός.' },
    { question: 'Απόσταση σημείου (3,4) από την αρχή (κατά Πυθαγόρα):', options: ['5', '7', '12', '25'], correct: 0, explanation: '√(9+16)=5.' },
  ],
  '3.3': [
    { question: 'Για y=αx με α≠0, η γραφική είναι:', options: ['παραβολή', 'ευθεία που περνά από την αρχή', 'κύκλος', 'υπερβολή'], correct: 1, explanation: 'Αναλογία → ευθεία από Ο.' },
    { question: 'Αν y=3x και x=2, τότε y=', options: ['5', '6', '9', '1'], correct: 1, explanation: '3·2=6.' },
    { question: 'Στην y=αx, το α είναι:', options: ['τεταγμένη στην αρχή', 'κλίση', 'διάμετρος', 'εμβαδόν'], correct: 1, explanation: 'Κλίση ευθείας.' },
    { question: 'Αν α>0, η y=αx είναι:', options: ['φθίνουσα', 'αύξουσα', 'σταθερή', 'κάθετη'], correct: 1, explanation: 'Αύξουσα γραμμική.' },
    { question: 'Το σημείο (0,0) ανήκει σε κάθε y=αx γιατί:', options: ['0·α=0', 'είναι κύκλος', 'είναι πάντα μέγιστο', 'δεν ανήκει'], correct: 0, explanation: 'y=α·0=0.' },
  ],
  '3.4': [
    { question: 'Στην y=αx+β, το β είναι η τεταγμένη της τομής με:', options: ['άξονα x', 'άξονα y', 'ευθεία x=1', 'κανέναν'], correct: 1, explanation: 'Για x=0, y=β.' },
    { question: 'Οι y=2x+1 και y=2x−3 είναι:', options: ['ταυτόσημες', 'παράλληλες', 'κάθετες', 'ταυτόσημες τομές'], correct: 1, explanation: 'Ίδια κλίση 2.' },
    { question: 'Κλίση της y=−x+5 είναι:', options: ['5', '−1', '1', '0'], correct: 1, explanation: 'Συντελεστής του x.' },
    { question: 'Η ευθεία που περνά από (0,3) και έχει κλίση 1 έχει τύπο:', options: ['y=x+3', 'y=3x', 'y=x−3', 'y=1'], correct: 0, explanation: 'y=x+β με β=3.' },
    { question: 'Για y=αx+β με α≠0, η γραφική είναι:', options: ['ευθεία', 'κύκλος', 'παραβολή', 'κενό'], correct: 0, explanation: 'Γραμμική συνάρτηση.' },
  ],
  '3.5': [
    { question: 'Για y=α/x με α≠0, το πεδίο ορισμού εξαιρεί:', options: ['x=1', 'x=0', 'y=0', 'όλα τα αρνητικά'], correct: 1, explanation: 'Διαίρεση με μηδέν.' },
    { question: 'Αν x·y=6 (αντιστρόφως ανάλογα), για x=2 το y είναι:', options: ['12', '3', '4', '8'], correct: 1, explanation: 'y=6/x=3.' },
    { question: 'Η γραφική της y=1/x είναι:', options: ['ευθεία', 'υπερβολή', 'παραβολή', 'κύκλος'], correct: 1, explanation: 'Κλασική υπερβολή.' },
    { question: 'Για α>0 και x>0, στη y=α/x όταν το x αυξάνεται το y:', options: ['αυξάνεται', 'μειώνεται', 'μένει 1', 'γίνεται αρνητικό'], correct: 1, explanation: 'Αντιστρόφως ανάλογη σχέση.' },
    { question: 'Το σημείο (2,3) ανήκει στην y=6/x γιατί:', options: ['2+3=6', '2·3=6', '6/2=3', '2/6=3'], correct: 2, explanation: '6/x για x=2 δίνει y=3.' },
  ],
  '3.6': [
    { question: 'Η y=αx με α≠0 περνά πάντα από:', options: ['(1,0)', '(0,0)', '(0,α)', '(α,0)'], correct: 1, explanation: 'y=α·0=0.' },
    { question: 'Παράλληλες ευθείες έχουν:', options: ['ίδια τομή με y', 'ίδια κλίση', 'ίδιο β', 'κάθετη γωνία πάντα'], correct: 1, explanation: 'Ίδια κλίση.' },
    { question: 'Για συναρτήσεις, η f(−1) σημαίνει:', options: ['−f(1)', 'τιμή για x=−1', '1/f(1)', 'μηδενικό'], correct: 1, explanation: 'Αντικατάσταση x=−1.' },
    { question: 'Απόσταση από την αρχή στο επίπεδο για (a,b):', options: ['|a|+|b|', '√(a²+b²)', 'a+b', 'ab'], correct: 1, explanation: 'Πυθαγόρειο.' },
    { question: 'Η μορφή y=α/x έχει γραφική συμμετρία ως προς:', options: ['μόνο x', 'τις νεροκαμπύλες (δύο κλαδιά)', 'άξονα y μόνο', 'σημείο (1,1) πάντα'], correct: 1, explanation: 'Κλασική συμμετρία υπερβολής.' },
  ],
}

export function getChapter3(sectionId) {
  const raw = packs[sectionId]
  return raw ? normalizeQuestions(raw) : null
}
