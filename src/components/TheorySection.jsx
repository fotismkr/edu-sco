import { useState } from 'react'

export default function TheorySection({ data }) {
  const [expandedCards, setExpandedCards] = useState(new Set(['def']))

  const toggleCard = (id) => {
    const newExpanded = new Set(expandedCards)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedCards(newExpanded)
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Section Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          Θεωρία
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Ιδιότητες Δυνάμεων
        </h2>
        <p className="text-gray-500 mt-2">
          Μάθε τις βασικές ιδιότητες των δυνάμεων με εκθέτη θετικό ακέραιο
        </p>
      </div>

      {/* Theory Cards */}
      <div className="space-y-4">
        {data.map((item, index) => (
          <div
            key={item.id}
            id={item.id}
            className="card cursor-pointer hover:shadow-xl"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div
              className="flex items-start justify-between"
              onClick={() => toggleCard(item.id)}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl font-bold text-sm shrink-0">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                  <p className="text-gray-600 mt-1">{item.content}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors shrink-0">
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${expandedCards.has(item.id) ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Expandable content */}
            <div className={`overflow-hidden transition-all duration-300 ${expandedCards.has(item.id) ? 'max-h-96 mt-4' : 'max-h-0'}`}>
              <div className="pt-4 border-t border-gray-100 space-y-4">
                {/* Formula */}
                {item.formula && (
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
                    <p className="text-xs font-medium text-blue-600 uppercase tracking-wider mb-2">Τύπος</p>
                    <p className="text-xl font-mono text-blue-800 text-center">{item.formula}</p>
                  </div>
                )}

                {/* Example */}
                {item.example && (
                  <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                    <p className="text-xs font-medium text-green-600 uppercase tracking-wider mb-2">Παράδειγμα</p>
                    <p className="font-mono text-green-800">{item.example}</p>
                  </div>
                )}

                {/* Bullets */}
                {item.bullets && (
                  <ul className="space-y-2">
                    {item.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Note */}
                {item.note && (
                  <div className="flex items-start gap-2 text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                    <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{item.note}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Table */}
      <div className="card mt-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          Συνοπτικός Πίνακας Ιδιοτήτων
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left font-semibold text-gray-700 rounded-tl-lg">Ιδιότητα</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700">Τύπος</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-700 rounded-tr-lg">Παράδειγμα</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-600">Γινόμενο (ίδια βάση)</td>
                <td className="px-4 py-3 text-center font-mono text-blue-700">αᵐ · αⁿ = αᵐ⁺ⁿ</td>
                <td className="px-4 py-3 text-center font-mono text-green-700">2³ · 2⁴ = 2⁷</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-600">Πηλίκο (ίδια βάση)</td>
                <td className="px-4 py-3 text-center font-mono text-blue-700">αᵐ : αⁿ = αᵐ⁻ⁿ</td>
                <td className="px-4 py-3 text-center font-mono text-green-700">5⁷ : 5³ = 5⁴</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-600">Ύψωση δύναμης</td>
                <td className="px-4 py-3 text-center font-mono text-blue-700">(αᵐ)ⁿ = αᵐ·ⁿ</td>
                <td className="px-4 py-3 text-center font-mono text-green-700">(3²)⁴ = 3⁸</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-600">Γινόμενο (ίδιος εκθέτης)</td>
                <td className="px-4 py-3 text-center font-mono text-blue-700">αⁿ · βⁿ = (α·β)ⁿ</td>
                <td className="px-4 py-3 text-center font-mono text-green-700">2³ · 5³ = 10³</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-600">Πηλίκο (ίδιος εκθέτης)</td>
                <td className="px-4 py-3 text-center font-mono text-blue-700">αⁿ : βⁿ = (α/β)ⁿ</td>
                <td className="px-4 py-3 text-center font-mono text-green-700">6⁴ : 3⁴ = 2⁴</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
