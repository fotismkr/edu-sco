import { useMemo, useState } from 'react'
import './index.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ChaptersView from './components/ChaptersView'
import TheorySection from './components/TheorySection'
import ExercisesSection from './components/ExercisesSection'
import QuizSection from './components/QuizSection'
import MarkdownTheoryCards from './components/MarkdownTheoryCards'
import MarkdownExercisesCards from './components/MarkdownExercisesCards'
import MissingSectionPlaceholder from './components/MissingSectionPlaceholder'
import { getQuizQuestions } from './data/sectionQuizzes'
import { getSectionData } from './data/sectionDataIndex'
import { bookData } from './data/allChapters'
import {
  getMarkdownSections,
  extractTripleHeadings,
  countMatches,
} from './utils/sectionMarkdown'

function normalizeSectionId(id) {
  if (id == null || id === '') return null
  return String(id).trim()
}

/** Μοναδική πηγή αληθείας για τίτλο κεφαλαίου/ενότητας — όχι αποθηκευμένο αντικείμενο (αποφεύγει λάθος τίτλο με σωστό id). */
function resolveSectionFromBook(sectionId) {
  if (!sectionId) return null
  for (const ch of bookData.chapters) {
    const sec = ch.sections.find((s) => normalizeSectionId(s.id) === sectionId)
    if (sec) return { chapter: ch, section: sec }
  }
  return null
}

function App() {
  const [view, setView] = useState('chapters')
  const [activeSection, setActiveSection] = useState('theory')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  /** Μόνο το id ενότητας — τα υπόλοιπα metadata από bookData / chapterData ανά περίπτωση */
  const [selectedSectionId, setSelectedSectionId] = useState(null)

  const sectionId = normalizeSectionId(selectedSectionId)

  /** Structured data (like 1.1 format) — null αν δεν υπάρχει για αυτό το sectionId */
  const structuredData = useMemo(() => getSectionData(sectionId), [sectionId])
  const isInteractive = !!structuredData

  const sectionResolved = useMemo(() => resolveSectionFromBook(sectionId), [sectionId])

  const quizQuestions = useMemo(
    () => (sectionId ? getQuizQuestions(sectionId) : []),
    [sectionId],
  )

  /** Quiz: προτεραιότητα στο ενσωματωμένο quiz του structured data (10 ερωτήσεις) */
  const effectiveQuiz = useMemo(() => {
    if (structuredData?.quiz?.length) return structuredData.quiz
    return quizQuestions
  }, [structuredData, quizQuestions])

  const quizIntroSubtitle = useMemo(() => {
    if (isInteractive && structuredData) {
      return `Έλεγξε τις γνώσεις σου: ${structuredData.title} ${structuredData.subtitle}`
    }
    if (sectionResolved?.section?.title) {
      return `Έλεγξε τις γνώσεις σου: ${sectionResolved.section.title}`
    }
    return undefined
  }, [isInteractive, structuredData, sectionResolved])

  const mdSections = useMemo(() => {
    if (!sectionId || isInteractive) return null
    return getMarkdownSections(sectionId)
  }, [sectionId, isInteractive])

  const chapterRecord = sectionResolved?.chapter ?? null

  /** Breadcrumb: όχι σιωπηλό fallback στο Κεφ. 1 — μόνο αν δεν υπάρχει καθόλου ενότητα ή άγνωστο id. */
  const chapterLineFallback = useMemo(() => {
    if (!sectionId) return ''
    const parts = sectionId.split('.')
    const chNum = parseInt(parts[0], 10)
    if (!Number.isFinite(chNum)) return `Ενότητα ${sectionId}`
    const cr = bookData.chapters.find((c) => c.id === chNum)
    return cr ? `Κεφάλαιο ${cr.id}: ${cr.title}` : `Άγνωστο κεφάλαιο (${sectionId})`
  }, [sectionId])

  const sectionMeta = useMemo(() => {
    const chapterLine = chapterRecord
      ? `Κεφάλαιο ${chapterRecord.id}: ${chapterRecord.title}`
      : chapterLineFallback
    if (isInteractive && structuredData) {
      return {
        unitId: structuredData.id,
        title: structuredData.title,
        subtitle: structuredData.subtitle,
        chapterLine,
      }
    }
    return {
      unitId: sectionId ?? '',
      title: sectionResolved?.section?.title ?? '',
      subtitle: '',
      chapterLine,
    }
  }, [isInteractive, structuredData, chapterRecord, chapterLineFallback, sectionResolved, sectionId])

  const theoryNavItems = useMemo(() => {
    if (isInteractive && structuredData) {
      return structuredData.theory.map((t) => ({ id: t.id, title: t.title }))
    }
    return []
  }, [isInteractive, structuredData])

  const counts = useMemo(() => {
    const quizCount = effectiveQuiz.length
    if (isInteractive && structuredData) {
      return {
        theory: structuredData.theory.length,
        exercises: structuredData.exercises.length,
        quiz: quizCount,
      }
    }
    if (mdSections) {
      const ex = mdSections.exercises || ''
      const exCount = countMatches(ex, /^###\s+Άσκηση/gm)
      const th = mdSections.theory || ''
      const thHeads = extractTripleHeadings(th).length
      return {
        theory: Math.max(thHeads, th ? 1 : 0),
        exercises: exCount,
        quiz: quizCount,
      }
    }
    return { theory: 0, exercises: 0, quiz: quizCount }
  }, [isInteractive, structuredData, mdSections, effectiveQuiz.length])

  const handleSelectSection = (section) => {
    const id = normalizeSectionId(section.id)
    if (section.hasContent && id && resolveSectionFromBook(id)) {
      setSelectedSectionId(id)
      setView('content')
      setActiveSection('theory')
    }
  }

  const handleBackToChapters = () => {
    setView('chapters')
    setSelectedSectionId(null)
  }

  const headerSectionTitle = isInteractive && structuredData
    ? structuredData.title
    : sectionResolved?.section?.title ?? ''

  const renderContent = () => {
    if (isInteractive && structuredData) {
      switch (activeSection) {
        case 'theory':
          return <TheorySection data={structuredData.theory} />
        case 'exercises':
          return <ExercisesSection exercises={structuredData.exercises} />
        case 'quiz':
          return (
            <QuizSection
              questions={effectiveQuiz}
              introSubtitle={quizIntroSubtitle}
            />
          )
        default:
          return <TheorySection data={structuredData.theory} />
      }
    }

    if (!mdSections) {
      if (activeSection === 'quiz' && effectiveQuiz.length > 0) {
        return (
          <QuizSection
            questions={effectiveQuiz}
            introSubtitle={quizIntroSubtitle}
          />
        )
      }
      return <MissingSectionPlaceholder sectionId={sectionId} />
    }

    switch (activeSection) {
      case 'theory':
        return (
          <MarkdownTheoryCards
            markdown={mdSections.theory}
            unitTitle={sectionResolved?.section?.title}
            emptyMessage="Δεν εντοπίστηκε κείμενο πριν τις «Άσκηση». Δείτε την καρτέλα Ασκήσεις."
          />
        )
      case 'exercises':
        return (
          <MarkdownExercisesCards
            markdown={mdSections.exercises}
            unitTitle={sectionResolved?.section?.title}
            emptyMessage={
              mdSections.theory
                ? 'Δεν βρέθηκαν επικεφαλίδες «### Άσκηση» στο αρχείο· το υλικό μπορεί να εμφανίζεται στη θεωρία.'
                : 'Δεν υπάρχουν ασκήσεις σε αυτό το απόσπασμα.'
            }
          />
        )
      case 'quiz':
        return (
          <QuizSection
            questions={effectiveQuiz}
            introSubtitle={quizIntroSubtitle}
          />
        )
      default:
        return <MissingSectionPlaceholder sectionId={sectionId} />
    }
  }

  if (view === 'chapters') {
    return (
      <div className="min-h-screen">
        <header className="bg-purple-900/80 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-white/10">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="e-du.gr" className="w-10 h-10 object-contain" />
              <div>
                <h1 className="text-white font-bold text-lg">{bookData.title}</h1>
                <p className="text-white/60 text-xs">{bookData.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="p-2 text-white/60 hover:text-white transition-colors" aria-label="Βοήθεια">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
              <button type="button" className="p-2 text-white/60 hover:text-white transition-colors" aria-label="Ρυθμίσεις">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <ChaptersView chapters={bookData.chapters} onSelectSection={handleSelectSection} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header
        chapter={
          chapterRecord
            ? `Κεφάλαιο ${chapterRecord.id}: ${chapterRecord.title}`
            : chapterLineFallback
        }
        title={headerSectionTitle}
        sectionId={sectionId ?? undefined}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onBack={handleBackToChapters}
        showBackButton={true}
      />

      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          sectionMeta={sectionMeta}
          theoryNavItems={theoryNavItems}
          counts={counts}
          showTheoryOutline={isInteractive}
        />

        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-0'}`}>
          <div key={sectionId ?? 'none'} className="p-6 md:p-8 max-w-5xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
