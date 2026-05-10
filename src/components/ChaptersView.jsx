import { useEffect, useRef, useState } from 'react'

export default function ChaptersView({ chapters, onSelectSection }) {
  const [expandedChapter, setExpandedChapter] = useState(null)
  const sectionsPanelRef = useRef(null)

  /** Μόνο expand/collapse — η επιλογή ενότητας γίνεται ρητά από τη λίστα «ΠΑΡΑΓΡΑΦΟΙ» ώστε να φαίνονται τα υποκεφάλαια. */
  const toggleChapter = (chapterId) => {
    setExpandedChapter(expandedChapter === chapterId ? null : chapterId)
  }

  useEffect(() => {
    if (!expandedChapter) return
    requestAnimationFrame(() => {
      sectionsPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    })
  }, [expandedChapter])

  const selectedChapter = chapters.find(c => c.id === expandedChapter)

  return (
    <div className="min-h-[calc(100vh-80px)] relative overflow-x-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center py-8 px-4">
        {/* Logo */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl border border-white/30">
            <img src="/logo.png" alt="e-du.gr" className="w-14 h-14 object-contain" />
          </div>
        </div>

        {/* Main container — σε κινητά στοίβαξη κάθετα ώστε να φαίνονται πάντα οι παράγραφοι */}
        <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 items-stretch">
          {/* Chapters Panel */}
          <div
            className={`transition-all duration-500 shrink-0 ${
              expandedChapter ? 'w-full lg:w-1/2' : 'w-full max-w-2xl mx-auto'
            }`}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
                <h2 className="text-white text-xl font-bold text-center tracking-wide">ΚΕΦΑΛΑΙΑ</h2>
              </div>

              {/* Chapter list */}
              <div className="divide-y divide-white/10">
                {chapters.map((chapter) => (
                  <button
                    type="button"
                    key={chapter.id}
                    onClick={() => toggleChapter(chapter.id)}
                    className={`w-full px-6 py-4 flex items-center justify-between transition-all duration-300 group
                      ${expandedChapter === chapter.id
                        ? 'bg-white/20 text-white'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                  >
                    <span className="text-left">
                      <span className="font-medium">{chapter.id}ο</span>
                      <span className="ml-2">{chapter.title}</span>
                    </span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-300 ${expandedChapter === chapter.id ? 'rotate-90' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sections Panel (shows when chapter is expanded) */}
          {expandedChapter && selectedChapter && (
            <div ref={sectionsPanelRef} className="w-full lg:w-1/2 animate-slideIn min-w-0">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-4">
                  <h2 className="text-white text-xl font-bold text-center tracking-wide">ΠΑΡΑΓΡΑΦΟΙ</h2>
                  <p className="text-white/85 text-xs text-center mt-2 leading-relaxed px-1">
                    Διάλεξε <strong>ενότητα</strong> (υποκεφάλαιο) από τη λίστα για να ανοίξει το μάθημα. Σε κινητό η λίστα
                    εμφανίζεται <strong>κάτω</strong> από το κεφάλαιο.
                  </p>
                </div>

                {/* Sections list */}
                <div className="divide-y divide-white/10 max-h-[60vh] overflow-y-auto">
                  {selectedChapter.sections.map((section) => (
                    <button
                      key={section.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (section.hasContent) onSelectSection(section)
                      }}
                      disabled={!section.hasContent}
                      className={`w-full px-6 py-3 flex items-center justify-between transition-all duration-200 group
                        ${section.hasContent
                          ? 'text-white/90 hover:bg-white/10 hover:text-white cursor-pointer'
                          : 'text-white/40 cursor-not-allowed'
                        }`}
                    >
                      <span className="text-left text-sm">
                        <span className="font-medium text-cyan-300">{section.id}</span>
                        <span className="ml-2">{section.title}</span>
                      </span>
                      {section.hasContent ? (
                        <svg className="w-4 h-4 opacity-60 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      ) : (
                        <span className="text-xs bg-white/10 px-2 py-1 rounded text-white/50">Σύντομα</span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Footer info */}
                <div className="bg-black/20 px-6 py-3">
                  <p className="text-white/60 text-xs text-center">
                    Κεφάλαιο {selectedChapter.id} • Σελίδες {selectedChapter.pages}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Book info */}
        <div className="mt-8 text-center text-white/60 text-sm">
          <p>Μαθηματικά Β' Γυμνασίου • Εκδόσεις Πουκαμισάς • 302 σελίδες</p>
        </div>
      </div>
    </div>
  )
}
