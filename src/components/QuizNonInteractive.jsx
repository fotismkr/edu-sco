export default function QuizNonInteractive({ sectionId }) {
  return (
    <div className="card animate-fadeIn max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-3">Τεστ αξιολόγησης</h2>
      <p className="text-gray-700 mb-4">
        Το <strong>διαδραστικό τεστ</strong> με ερωτήσεις πολλαπλής επιλογής και άμεση ανατροφοδότηση είναι διαθέσιμο για την
        ενότητα <strong>1.1</strong> (δομημένα δεδομένα στην εφαρμογή).
      </p>
      <p className="text-gray-700 mb-4">
        Για την ενότητα <strong>{sectionId}</strong>, χρησιμοποιήστε τις ερωτήσεις αξιολόγησης και τα κουίζ από το σχολικό βιβλίο
        και τις λύσεις στην καρτέλα <em>Ασκήσεις</em> παραπάνω.
      </p>
      <ul className="list-disc pl-5 text-gray-600 text-sm space-y-1">
        <li>Επανάλαβε τους ορισμούς και τους κανόνες της ενότητας.</li>
        <li>Έλεγξε τις απαντήσεις με τις λυμένες ασκήσεις.</li>
      </ul>
    </div>
  )
}
