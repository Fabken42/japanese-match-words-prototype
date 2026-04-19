
'use client'

import { useState, useEffect } from 'react'

export default function NotebookPage() {
  const [savedWords, setSavedWords] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem('savedWords')
    if (stored) {
      setSavedWords(JSON.parse(stored))
    }
  }, [])

  const removeWord = (wordId) => {
    const updated = savedWords.filter(w => w.id !== wordId)
    setSavedWords(updated)
    localStorage.setItem('savedWords', JSON.stringify(updated))
  }

  if (savedWords.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📓</div>
        <h2 className="text-2xl font-bold mb-2">Seu caderno está vazio</h2>
        <p className="text-gray-600 mb-6">
          Complete as lições e salve as palavras que você quer lembrar!
        </p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Meu Caderno</h1>
      <p className="text-gray-600 mb-8">
        {savedWords.length} palavra{savedWords.length !== 1 ? 's' : ''} salva{savedWords.length !== 1 ? 's' : ''}
      </p>

      <div className="space-y-4">
        {savedWords.map((word) => (
          <div key={word.id} className="card">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="text-xl font-bold text-gray-900">
                    {word.japaneseTerm}
                  </h3>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-700 text-lg">{word.meaning}</span>
                </div>
                
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Contexto:</p>
                  <p className="text-gray-800">{word.contextSentence}</p>
                </div>
                
                <p className="text-xs text-gray-400 mt-2">
                  Adicionado em: {new Date(word.addedAt).toLocaleDateString('pt-BR')}
                </p>
              </div>
              
              <button
                onClick={() => removeWord(word.id)}
                className="text-red-500 hover:text-red-700 transition-colors ml-4"
                aria-label="Remover palavra"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}