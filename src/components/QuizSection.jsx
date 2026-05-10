import { useState } from 'react'

export default function QuizSection({ questions, introSubtitle }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [quizStarted, setQuizStarted] = useState(false)

  const handleAnswer = (questionId, answerIndex) => {
    if (showResults) return
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const calculateScore = () => {
    let correct = 0
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correct) {
        correct++
      }
    })
    return correct
  }

  const resetQuiz = () => {
    setSelectedAnswers({})
    setShowResults(false)
    setCurrentQuestion(0)
    setQuizStarted(false)
  }

  const score = calculateScore()
  const percentage =
    questions.length > 0 ? Math.round((score / questions.length) * 100) : 0

  if (!questions.length) {
    return (
      <div className="card max-w-2xl mx-auto text-center text-gray-600">
        <p>Δεν υπάρχουν διαθέσιμες ερωτήσεις τεστ για αυτή την ενότητα.</p>
      </div>
    )
  }

  if (!quizStarted) {
    return (
      <div className="animate-fadeIn">
        <div className="card max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Τεστ Αξιολόγησης</h2>
          <p className="text-gray-500 mb-6">
            {introSubtitle ??
              'Έλεγξε τις γνώσεις σου με σύντομες ερωτήσεις πολλαπλής επιλογής'}
          </p>

          <div className="flex items-center justify-center gap-6 mb-8 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-600">{questions.length} ερωτήσεις</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-600">~10 λεπτά</span>
            </div>
          </div>

          <button
            onClick={() => setQuizStarted(true)}
            className="btn-primary text-lg px-8"
          >
            Ξεκίνα το Τεστ
          </button>
        </div>
      </div>
    )
  }

  if (showResults) {
    return (
      <div className="animate-fadeIn">
        <div className="card max-w-2xl mx-auto text-center">
          {/* Score circle */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#e5e7eb"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke={percentage >= 70 ? '#22c55e' : percentage >= 50 ? '#eab308' : '#ef4444'}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${percentage * 3.52} 352`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-800">{percentage}%</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {percentage >= 70 ? 'Εξαιρετικά!' : percentage >= 50 ? 'Καλή προσπάθεια!' : 'Χρειάζεται εξάσκηση'}
          </h2>
          <p className="text-gray-500 mb-6">
            Απάντησες σωστά σε {score} από {questions.length} ερωτήσεις
          </p>

          <div className="flex justify-center gap-4 mb-8">
            <button onClick={resetQuiz} className="btn-secondary">
              Ξανά από την αρχή
            </button>
            <button
              onClick={() => {
                setShowResults(false)
                setCurrentQuestion(0)
              }}
              className="btn-primary"
            >
              Δες τις απαντήσεις
            </button>
          </div>

          {/* Questions review */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Ανασκόπηση</h3>
            <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
              {questions.map((q, i) => {
                const isCorrect = selectedAnswers[q.id] === q.correct
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentQuestion(i)
                      setShowResults(false)
                    }}
                    className={`w-10 h-10 rounded-lg font-medium transition-all
                      ${isCorrect
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                  >
                    {i + 1}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const isAnswered = selectedAnswers[question.id] !== undefined

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Progress bar */}
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600">
            Ερώτηση {currentQuestion + 1} από {questions.length}
          </span>
          <span className="text-sm text-gray-500">
            {Object.keys(selectedAnswers).length} απαντημένες
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question card */}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl font-bold">
            {currentQuestion + 1}
          </div>
          <h3 className="text-xl font-semibold text-gray-800">{question.question}</h3>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswers[question.id] === index
            const isCorrect = index === question.correct
            const showFeedback = isAnswered

            let optionClass = 'quiz-option'
            if (showFeedback) {
              if (isCorrect) {
                optionClass += ' correct'
              } else if (isSelected && !isCorrect) {
                optionClass += ' incorrect'
              }
            } else if (isSelected) {
              optionClass += ' selected'
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(question.id, index)}
                disabled={isAnswered}
                className={`${optionClass} w-full text-left flex items-center gap-4`}
              >
                <span className={`w-8 h-8 flex items-center justify-center rounded-lg font-medium text-sm
                  ${isSelected
                    ? showFeedback
                      ? isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                      : 'bg-blue-500 text-white'
                    : showFeedback && isCorrect
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {showFeedback && isCorrect && (
                  <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
                {showFeedback && isSelected && !isCorrect && (
                  <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            )
          })}
        </div>

        {/* Explanation */}
        {isAnswered && (
          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100 animate-fadeIn">
            <p className="text-sm font-medium text-blue-600 mb-1">Επεξήγηση</p>
            <p className="text-gray-700">{question.explanation}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Προηγούμενη
        </button>

        {currentQuestion < questions.length - 1 ? (
          <button
            onClick={() => setCurrentQuestion(prev => prev + 1)}
            className="btn-primary"
          >
            Επόμενη →
          </button>
        ) : (
          <button
            onClick={() => setShowResults(true)}
            disabled={Object.keys(selectedAnswers).length < questions.length}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Ολοκλήρωση
          </button>
        )}
      </div>

      {/* Question navigator */}
      <div className="card">
        <p className="text-sm font-medium text-gray-600 mb-3">Πλοήγηση ερωτήσεων</p>
        <div className="flex flex-wrap gap-2">
          {questions.map((q, i) => {
            const isAnswered = selectedAnswers[q.id] !== undefined
            const isCurrent = i === currentQuestion

            return (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(i)}
                className={`w-10 h-10 rounded-lg font-medium text-sm transition-all
                  ${isCurrent
                    ? 'bg-blue-600 text-white shadow-md'
                    : isAnswered
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {i + 1}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
