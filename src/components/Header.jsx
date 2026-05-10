import { useState } from 'react'

export default function Header({ chapter, title, sectionId, toggleSidebar, onBack, showBackButton }) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side - Back button, Menu and Logo */}
        <div className="flex items-center gap-4">
          {showBackButton && (
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2 text-gray-600"
              aria-label="Πίσω στα κεφάλαια"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden md:inline text-sm">Κεφάλαια</span>
            </button>
          )}

          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="e-du.gr" className="h-10" />
            <div className="hidden md:block border-l pl-3 border-gray-200">
              <p className="text-xs text-gray-500">{chapter}</p>
              <h1 className="text-lg font-semibold text-gray-800">
                {sectionId && <span className="text-blue-600 mr-2">{sectionId}</span>}
                {title}
              </h1>
            </div>
          </div>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-2">
          <button className="hidden md:flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Βοήθεια
          </button>

          <button className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="hidden md:inline">Μαθητής</span>
          </button>
        </div>
      </div>

      {/* Mobile title bar */}
      <div className="md:hidden px-4 pb-3 border-t border-gray-100">
        <p className="text-xs text-gray-500">{chapter}</p>
        <h1 className="text-base font-semibold text-gray-800">
          {sectionId && <span className="text-blue-600 mr-2">{sectionId}</span>}
          {title}
        </h1>
      </div>
    </header>
  )
}
