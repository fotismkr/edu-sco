import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { splitTheoryIntoBlocks } from '../utils/markdownBlocks'

export default function MarkdownTheoryCards({ markdown, unitTitle, emptyMessage }) {
  const { intro, blocks } = splitTheoryIntoBlocks(markdown || '')
  const [expanded, setExpanded] = useState(() => new Set([0]))

  const toggle = (i) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  if (!intro && blocks.length === 0) {
    return (
      <div className="card animate-fadeIn">
        <p className="text-gray-600">{emptyMessage || 'Δεν υπάρχει θεωρία σε αυτό το απόσπασμα.'}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          Θεωρία
        </div>
        {unitTitle ? (
          <>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{unitTitle}</h2>
            <p className="text-gray-500 mt-2">Σύνοψη και βασικοί τύποι της ενότητας</p>
          </>
        ) : null}
      </div>

      {intro ? (
        <article className="card prose prose-slate max-w-none prose-headings:text-gray-900 prose-sm md:prose-base">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{intro}</ReactMarkdown>
        </article>
      ) : null}

      <div className="space-y-4">
        {blocks.map((block, index) => (
          <div key={`${block.title}-${index}`} id={`theory-${index}`} className="card cursor-pointer hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between gap-3" onClick={() => toggle(index)}>
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl font-bold text-sm shrink-0">
                  {index + 1}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-gray-800">{block.title}</h3>
                </div>
              </div>
              <button type="button" className="p-2 hover:bg-gray-100 rounded-lg shrink-0" aria-expanded={expanded.has(index)}>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${expanded.has(index) ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                expanded.has(index) ? 'max-h-[min(85vh,1400px)] mt-4 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="pt-4 border-t border-gray-100 prose prose-slate max-w-none prose-headings:text-gray-900 prose-table:text-sm prose-sm md:prose-base overflow-y-auto">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{block.body}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}
