export default function MissingSectionPlaceholder({ sectionId }) {
  return (
    <div className="card animate-fadeIn max-w-2xl mx-auto text-center py-12">
      <div className="text-5xl mb-4">📄</div>
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Δεν βρέθηκε περιεχόμενο για την ενότητα {sectionId}</h2>
      <p className="text-gray-600 mb-4">
        Το αρχείο λύσεων (<code className="bg-gray-100 px-1 rounded">Mathimatika_B_Gym_Kefaleo…_Lyseis.md</code>) δεν περιέχει
        ακόμα μπλοκ «Ενότητα {sectionId}» ή η ενότητα καλύπτεται με άλλη μορφή στο κείμενο.
      </p>
      <p className="text-sm text-gray-500">
        Τα αρχεία λύσεων πρέπει να βρίσκονται στον <strong>γονικό</strong> φάκελο του έργου (π.χ.{' '}
        <code className="bg-gray-100 px-1 rounded">edu-poc/Mathimatika_B_Gym_Kefaleo1_Lyseis.md</code>) ώστε το import{' '}
        <code className="bg-gray-100 px-1 rounded">../../../…Lyseis.md</code> να λειτουργεί. Αν έχεις κλωνοποιήσει μόνο το{' '}
        <code className="bg-gray-100 px-1 rounded">edu-math-platform</code>, πρόσθεσε εκεί τα .md ή κλώνισε όλο το monorepo.
      </p>
    </div>
  )
}
