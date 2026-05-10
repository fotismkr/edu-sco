export default function Sidebar({
  isOpen,
  activeSection,
  setActiveSection,
  sectionMeta,
  theoryNavItems,
  counts,
  showTheoryOutline,
}) {
  const menuItems = [
    {
      id: 'theory',
      label: 'Θεωρία',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      count: counts.theory,
    },
    {
      id: 'exercises',
      label: 'Ασκήσεις',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      count: counts.exercises,
    },
    {
      id: 'quiz',
      label: 'Τεστ Αξιολόγησης',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      count: counts.quiz,
    },
  ]

  const fmt = (n) => (typeof n === 'number' ? n : '–')

  return (
    <aside
      className={`fixed left-0 top-[73px] md:top-[65px] h-[calc(100vh-73px)] md:h-[calc(100vh-65px)] w-72 bg-white shadow-lg transform transition-transform duration-300 z-40 overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      <div className="p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <p className="text-sm opacity-80">Ενότητα {sectionMeta.unitId}</p>
        <h2 className="font-semibold leading-snug">{sectionMeta.title}</h2>
        {sectionMeta.subtitle ? (
          <p className="text-sm opacity-80 mt-1">{sectionMeta.subtitle}</p>
        ) : null}
        <p className="text-xs opacity-70 mt-2 border-t border-white/20 pt-2">{sectionMeta.chapterLine}</p>
      </div>

      <div className="p-4 border-b">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">Πρόοδος</span>
          <span className="font-medium text-blue-600">—</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '0%' }} />
        </div>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200
                  ${activeSection === item.id
                    ? 'bg-blue-50 text-blue-700 shadow-sm'
                    : 'hover:bg-gray-50 text-gray-700'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <span className={activeSection === item.id ? 'text-blue-600' : 'text-gray-400'}>
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.label}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full
                  ${activeSection === item.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                  {fmt(item.count)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {activeSection === 'theory' && showTheoryOutline && theoryNavItems?.length > 0 && (
        <div className="px-4 pb-4">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 px-4">
            Περιεχόμενα Θεωρίας
          </p>
          <ul className="space-y-1">
            {theoryNavItems.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <span className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs font-medium">
                    {index + 1}
                  </span>
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="sticky bottom-0 left-0 right-0 p-4 border-t bg-gray-50 mt-auto">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
          <img src="/logo.png" alt="e-du.gr" className="h-6" />
          <span>e-du.gr © 2024</span>
        </div>
      </div>
    </aside>
  )
}
