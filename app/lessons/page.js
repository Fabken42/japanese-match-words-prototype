
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import lessonsData from '@/data/lessons.json'

export default function LessonsPage() {
  const [lessons, setLessons] = useState([])

  useEffect(() => {
    setLessons(lessonsData.lessons)
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Available Lessons</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        {lessons.map((lesson) => (
          <Link href={`/lessons/${lesson.id}`} key={lesson.id}>
            <div className="card hover:shadow-lg transition-shadow cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">{lesson.title}</h2>
              <p className="text-gray-600 text-sm mb-3">{lesson.source}</p>
              <p className="text-gray-700 line-clamp-2">
                {lesson.originalText}
              </p>
              <div className="mt-4 flex items-center text-blue-600 font-medium">
                Start Lesson →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}