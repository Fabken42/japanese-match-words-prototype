'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import MatchGame from '@/components/MatchGame'
import lessonsData from '@/data/lessons.json'

export default function LessonDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [lesson, setLesson] = useState(null)
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0)
  const [completedSentences, setCompletedSentences] = useState({})
  const [allLessons, setAllLessons] = useState([])
  const [currentLessonIndex, setCurrentLessonIndex] = useState(-1)
  const [isGameActive, setIsGameActive] = useState(true)

  useEffect(() => {
    setAllLessons(lessonsData.lessons)
    const foundLesson = lessonsData.lessons.find(l => l.id === params.lessonId)
    setLesson(foundLesson)

    // Find current lesson index
    const index = lessonsData.lessons.findIndex(l => l.id === params.lessonId)
    setCurrentLessonIndex(index)

    // Reset states when lesson changes
    setCurrentSentenceIndex(0)
    setCompletedSentences({})
    setIsGameActive(true)
  }, [params.lessonId])

  if (!lesson) {
    return <div className="text-center py-12">Carregando...</div>
  }

  const currentSentence = lesson.sentences[currentSentenceIndex]
  const isLastSentence = currentSentenceIndex === lesson.sentences.length - 1

  // Calculate progress based on completed sentences, not current index
  const completedCount = Object.keys(completedSentences).length
  const progressPercentage = (completedCount / lesson.sentences.length) * 100

  // Check if current lesson is complete
  const isLessonComplete = completedCount === lesson.sentences.length

  // Check if there's a next lesson
  const hasNextLesson = currentLessonIndex < allLessons.length - 1
  const nextLesson = hasNextLesson ? allLessons[currentLessonIndex + 1] : null

  // Check if there's a previous lesson
  const hasPreviousLesson = currentLessonIndex > 0
  const previousLesson = hasPreviousLesson ? allLessons[currentLessonIndex - 1] : null

  const handleSentenceComplete = () => {
    setCompletedSentences(prev => ({
      ...prev,
      [currentSentenceIndex]: true
    }))
  }

  const handleNext = () => {
    if (!isLastSentence) {
      setIsGameActive(false)
      setTimeout(() => {
        setCurrentSentenceIndex(currentSentenceIndex + 1)
        setTimeout(() => {
          setIsGameActive(true)
        }, 50)
      }, 100)
    }
  }

  const handlePrevious = () => {
    if (currentSentenceIndex > 0) {
      setIsGameActive(false)
      setTimeout(() => {
        setCurrentSentenceIndex(currentSentenceIndex - 1)
        setTimeout(() => {
          setIsGameActive(true)
        }, 50)
      }, 100)
    }
  }

  const handleNextLesson = () => {
    if (nextLesson) {
      router.push(`/lessons/${nextLesson.id}`)
    }
  }

  const handlePreviousLesson = () => {
    if (previousLesson) {
      router.push(`/lessons/${previousLesson.id}`)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-2xl font-bold">{lesson.title} #{lesson.id}</h1>
            <p className="text-gray-600">{lesson.source}</p>
          </div>
          <div className="flex gap-2">
            {hasPreviousLesson && (
              <button
                onClick={handlePreviousLesson}
                className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                ← Lição Anterior
              </button>
            )}
            {hasNextLesson && (
              <button
                onClick={handleNextLesson}
                // REMOVA a condição disabled que exigia conclusão da lição
                // disabled={!isLessonComplete}
                className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Próxima Lição →
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Frase {currentSentenceIndex + 1} de {lesson.sentences.length}</span>
          <span>{Math.round(progressPercentage)}% Completo</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 rounded-full h-2 transition-all"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Match Game */}
      <MatchGame
        key={currentSentence.id}
        sentence={currentSentence}
        onComplete={handleSentenceComplete}
        isActive={isGameActive}
      />

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handlePrevious}
          disabled={currentSentenceIndex === 0}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Frase Anterior
        </button>

        <button
          onClick={handleNext}
          className="btn-primary"
        >
          Próxima Frase →
        </button>
      </div>
    </div>
  )
}