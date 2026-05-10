import { useState } from 'react'

export default function ExercisesSection({ exercises }) {
  const [showSolutions, setShowSolutions] = useState({})
  const [filter, setFilter] = useState('all')

  const toggleSolution = (id) => {
    setShowSolutions(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const filteredExercises = filter === 'all'
    ? exercises
    : exercises.filter(ex => ex.difficulty === filter)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700'
      case 'medium': return 'bg-yellow-100 text-yellow-700'
      case 'hard': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getDifficultyLabel = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'Εύκολη'
      case 'medium': return 'Μέτρια'
      case 'hard': return 'Δύσκολη'
      default: return difficulty
    }
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Section Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          Ασκήσεις
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Λυμένες Ασκήσεις
        </h2>
        <p className="text-gray-500 mt-2">
          Εξάσκησε τις γνώσεις σου με βήμα-βήμα λύσεις
        </p>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2 justify-center">
        {['all', 'easy', 'medium', 'hard'].map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${filter === level
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-gray-50 shadow'
              }`}
          >
            {level === 'all' ? 'Όλες' : getDifficultyLabel(level)}
            {level !== 'all' && (
              <span className="ml-2 text-xs opacity-75">
                ({exercises.filter(ex => ex.difficulty === level).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Exercises */}
      <div className="space-y-4">
        {filteredExercises.map((exercise, index) => (
          <div
            key={exercise.id}
            className="card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Exercise header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl font-bold text-sm shrink-0">
                  {exercise.id}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                      {getDifficultyLabel(exercise.difficulty)}
                    </span>
                    <span className="text-xs text-gray-400 uppercase">
                      {exercise.type === 'practice' ? 'Άσκηση' : 'Πρόβλημα'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Question */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <p className="text-gray-800 font-medium">{exercise.question}</p>
            </div>

            {/* Solution toggle button */}
            <button
              onClick={() => toggleSolution(exercise.id)}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all duration-200
                ${showSolutions[exercise.id]
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              <svg
                className={`w-5 h-5 transition-transform duration-300 ${showSolutions[exercise.id] ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              {showSolutions[exercise.id] ? 'Απόκρυψη Λύσης' : 'Εμφάνιση Λύσης'}
            </button>

            {/* Solution */}
            <div className={`overflow-hidden transition-all duration-300 ${showSolutions[exercise.id] ? 'max-h-96 mt-4' : 'max-h-0'}`}>
              <div className="border-t border-gray-100 pt-4 space-y-4">
                <p className="text-sm font-medium text-purple-600 uppercase tracking-wider">Λύση</p>

                {/* Steps */}
                <div className="space-y-3">
                  {exercise.solution.steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 flex items-center justify-center bg-purple-100 text-purple-700 rounded-full text-xs font-bold shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-gray-700">{step}</p>
                    </div>
                  ))}
                </div>

                {/* Answer */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
                  <p className="text-sm font-medium text-green-600 uppercase tracking-wider mb-1">Απάντηση</p>
                  <p className="text-lg font-bold text-green-800 font-mono">{exercise.solution.answer}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredExercises.length === 0 && (
        <div className="text-center py-12">
          <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="text-gray-500">Δεν υπάρχουν ασκήσεις σε αυτή την κατηγορία</p>
        </div>
      )}
    </div>
  )
}
