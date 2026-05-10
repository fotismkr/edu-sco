import { useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { splitExercisesIntoBlocks } from '../utils/markdownBlocks'

function splitStatementSolution(body) {
  const idx = body.search(/\*\*Λύση\s*:\*\*/)
  if (idx === -1) {
    return { statement: body, solution: null }
  }
  return {
    statement: body.slice(0, idx).trim(),
    solution: body.slice(idx).trim(),
  }
}

export default function MarkdownExercisesCards({ markdown, unitTitle, emptyMessage }) {
  const blocks = useMemo(() => splitExercisesIntoBlocks(markdown || ''), [markdown])
  const [showSolution, setShowSolution] = useState({})

  const toggleSol = (i) => {
    setShowSolution((prev) => ({ ...prev, [i]: !prev[i] }))
  }

  if (!markdown?.trim()) {
    return (
      <div className="card animate-fadeIn">
        <p className="text-gray-600">{emptyMessage || 'Δεν υπάρχουν ασκήσεις σε αυτό το απόσπασμα.'}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          Ασκήσεις
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Ασκήσεις</h2>
        {unitTitle ? <p className="text-gray-500 mt-2">{unitTitle}</p> : null}
      </div>

      <div className="space-y-4">
        {blocks.map((block, index) => {
          const { statement, solution } = splitStatementSolution(block.body)
          const open = !!showSolution[index]

          return (
            <div
              key={`${block.title}-${index}`}
              className="card border border-purple-100/80 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
                <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-600 text-white rounded-xl font-bold text-sm shrink-0">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{block.title}</h3>
              </div>

              {solution ? (
                <>
                  <div className="prose prose-slate max-w-none prose-sm md:prose-base prose-headings:text-gray-900">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{statement}</ReactMarkdown>
                  </div>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleSol(index)}
                      className="btn-secondary text-sm mb-3"
                    >
                      {open ? 'Απόκρυψη λύσης' : 'Εμφάνιση λύσης'}
                    </button>
                    {open ? (
                      <div className="rounded-xl border border-green-200 bg-green-50/80 p-4 prose prose-green max-w-none prose-sm md:prose-base">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{solution}</ReactMarkdown>
                      </div>
                    ) : null}
                  </div>
                </>
              ) : (
                <div className="prose prose-slate max-w-none prose-sm md:prose-base prose-headings:text-gray-900">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{block.body}</ReactMarkdown>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
