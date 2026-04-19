
'use client'

import { useState } from 'react'
import { toast } from 'react-toastify'

export default function WordListModal({ words, sentence, onClose, onSave }) {
  const [selectedWords, setSelectedWords] = useState({})
  const [saving, setSaving] = useState(false)

  // Inicializar seleção de palavras
  useState(() => {
    const initialSelection = {}
    words.forEach(word => {
      initialSelection[word.japanese] = true
    })
    setSelectedWords(initialSelection)
  }, [words])

  const toggleWord = (japanese) => {
    setSelectedWords(prev => ({
      ...prev,
      [japanese]: !prev[japanese]
    }))
  }

  const toggleAll = () => {
    const allSelected = Object.values(selectedWords).every(v => v === true)
    const newSelection = {}
    words.forEach(word => {
      newSelection[word.japanese] = !allSelected
    })
    setSelectedWords(newSelection)
  }

  const handleSave = () => {
    const wordsToSave = words.filter(word => selectedWords[word.japanese])
    
    if (wordsToSave.length === 0) {
      toast.warning('Selecione pelo menos uma palavra para salvar!', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeButton: false,
        icon: false,
      })
      return
    }

    setSaving(true)
    
    // Salvar palavras selecionadas
    const existingWords = JSON.parse(localStorage.getItem('savedWords') || '[]')
    const existingTerms = new Set(existingWords.map(w => w.japaneseTerm))
    
    const newWords = wordsToSave.map(word => ({
      id: `${Date.now()}_${word.japanese}_${Math.random()}`,
      japaneseTerm: word.japanese,
      meaning: word.portuguese,
      contextSentence: sentence.mixedText,
      lessonId: 'current',
      addedAt: new Date().toISOString()
    })).filter(word => !existingTerms.has(word.japaneseTerm))
    
    const combined = [...existingWords, ...newWords]
    localStorage.setItem('savedWords', JSON.stringify(combined))
    
    if (onSave) onSave(newWords.length)
    
    toast.success(`${newWords.length} palavra(s) salva(s) com sucesso!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeButton: false,
      icon: false,
    })
    
    setSaving(false)
    onClose()
  }

  const selectedCount = Object.values(selectedWords).filter(v => v === true).length
  const allSelected = selectedCount === words.length

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-gray-900">
            Salvar Palavras no Caderno
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-4">
            <button
              onClick={toggleAll}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {allSelected ? 'Desmarcar todas' : 'Selecionar todas'}
            </button>
          </div>

          <div className="space-y-3">
            {words.map((word) => (
              <label
                key={word.japanese}
                className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedWords[word.japanese] || false}
                  onChange={() => toggleWord(word.japanese)}
                  className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{word.japanese}</div>
                  <div className="text-sm text-gray-600">{word.portuguese}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Salvando...' : `Salvar ${selectedCount} palavra(s)`}
            </button>
            <button
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}