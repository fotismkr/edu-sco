import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function MarkdownPanel({ markdown, emptyMessage }) {
  if (!markdown?.trim()) {
    return (
      <div className="card animate-fadeIn">
        <p className="text-gray-600">{emptyMessage || 'Δεν υπάρχει περιεχόμενο.'}</p>
      </div>
    )
  }

  return (
    <article className="card animate-fadeIn prose prose-slate max-w-none prose-headings:text-gray-900 prose-a:text-blue-600 prose-table:text-sm">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </article>
  )
}
