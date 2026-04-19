'use client'

import { useState, useEffect, useRef } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import WordButton from './WordButton'
import WordListModal from './WordListModal'

export default function MatchGame({ sentence, onComplete, isActive = true }) {
  const [availableWords, setAvailableWords] = useState([])
  const [matchedPairs, setMatchedPairs] = useState({})
  const [completed, setCompleted] = useState(false)
  const [parsedSentence, setParsedSentence] = useState([])
  const [nextExpectedJapanese, setNextExpectedJapanese] = useState(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [showWordModal, setShowWordModal] = useState(false)
  const [uniqueWords, setUniqueWords] = useState([])

  const hasCompletedRef = useRef(false)
  const isInitializedRef = useRef(false)

  useEffect(() => {
    // Reset everything when sentence changes
    const parseSentence = () => {
      const parts = []
      const words = []

      const tokens = sentence.mixedText.split(/(\s+)/)

      for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i]
        const bracketMatch = token.match(/^([^[\]]+)\[([^\]]+)\]$/)

        if (bracketMatch) {
          const japanese = bracketMatch[1].trim()
          const portuguese = bracketMatch[2].trim()

          parts.push({
            type: 'word',
            japanese: japanese,
            portuguese: portuguese,
            matched: false,
            originalToken: token,
            order: words.length
          })

          words.push({ japanese, portuguese, order: words.length })
        } else if (token.trim() !== '') {
          parts.push({ type: 'text', content: token })
        } else if (token === ' ') {
          parts.push({ type: 'text', content: ' ' })
        }
      }

      // Extrair palavras únicas para o modal
      const unique = []
      const seen = new Set()
      words.forEach(word => {
        if (!seen.has(word.japanese)) {
          seen.add(word.japanese)
          unique.push(word)
        }
      })
      setUniqueWords(unique)

      return { parts, words }
    }

    const { parts, words } = parseSentence()
    setParsedSentence(parts)

    const shuffledWords = [...words].sort(() => Math.random() - 0.5)
    setAvailableWords(shuffledWords)
    setMatchedPairs({})
    setCompleted(false)
    setNextExpectedJapanese(words[0]?.japanese || null)
    setCurrentStep(0)

    // Reset refs
    hasCompletedRef.current = false
    isInitializedRef.current = true
  }, [sentence])

  useEffect(() => {
    // Only check completion if initialized
    if (!isInitializedRef.current) return

    const totalWords = parsedSentence.filter(p => p.type === 'word').length
    const matchedCount = Object.keys(matchedPairs).length

    if (matchedCount === totalWords && totalWords > 0 && !hasCompletedRef.current) {
      hasCompletedRef.current = true
      setCompleted(true)
      if (onComplete) onComplete()
    }
  }, [matchedPairs, parsedSentence, onComplete])

  const handleJapaneseClick = (japaneseWord) => {
    if (completed || !isActive) return;

    const isAlreadyMatched = Object.values(matchedPairs).includes(japaneseWord)
    if (isAlreadyMatched) {
      toast.error(`❌ "${japaneseWord}" já foi utilizado`, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: false,
        progress: undefined,
        theme: "colored",
      })
      return
    }

    if (japaneseWord === nextExpectedJapanese) {
      const originalWords = parsedSentence.filter(p => p.type === 'word')
      const currentWordObj = originalWords.find(w => w.japanese === japaneseWord)

      if (currentWordObj) {
        setMatchedPairs(prev => ({
          ...prev,
          [currentWordObj.portuguese]: japaneseWord
        }))

        setAvailableWords(prev => prev.filter(w => w.japanese !== japaneseWord))

        const nextStep = currentStep + 1
        const originalWordsList = parsedSentence.filter(p => p.type === 'word')

        if (nextStep < originalWordsList.length) {
          setNextExpectedJapanese(originalWordsList[nextStep].japanese)
        } else {
          setNextExpectedJapanese(null)
        }

        setCurrentStep(nextStep)

        toast.success(`✅ Correto! ${japaneseWord}`, {
          position: "top-right",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: false,
          progress: undefined,
          theme: "colored",
        })
      }
    } else {
      const originalWords = parsedSentence.filter(p => p.type === 'word')
      const expectedWord = originalWords[currentStep]

      toast.error(`❌ Errado! A palavra correta é "${nextExpectedJapanese}"`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: false,
        progress: undefined,
        theme: "colored",
      })
    }
  }

  const renderMixedText = () => {
    return parsedSentence.map((part, index) => {
      if (part.type === 'text') {
        return (
          <span key={index} className="inline text-gray-700 whitespace-pre-wrap">
            {part.content}
          </span>
        )
      } else if (part.type === 'word') {
        const isMatched = matchedPairs[part.portuguese]

        if (isMatched) {
          return (
            <span
              key={index}
              className="inline-block bg-green-100 text-green-800 font-bold px-3 py-1 rounded-lg shadow-sm mx-0.5"
            >
              {isMatched}
            </span>
          )
        } else {
          const isNext = nextExpectedJapanese === part.japanese

          return (
            <span
              key={index}
              className={`inline-block px-3 py-1 rounded-lg mx-0.5 font-semibold ${isNext
                  ? 'bg-yellow-200 text-yellow-800'
                  : 'bg-gray-100 text-gray-500'
                }`}
            >
              {part.portuguese}
            </span>
          )
        }
      }
      return null
    })
  }

  const openWordModal = () => {
    setShowWordModal(true)
  }

  const closeWordModal = () => {
    setShowWordModal(false)
  }

  const handleWordsSaved = (count) => {
    // Optional: Add any additional logic after saving
  }

  const resetGame = () => {
    const parseSentence = () => {
      const tokens = sentence.mixedText.split(/(\s+)/)
      const words = []

      for (const token of tokens) {
        const bracketMatch = token.match(/^([^[\]]+)\[([^\]]+)\]$/)
        if (bracketMatch) {
          words.push({
            japanese: bracketMatch[1].trim(),
            portuguese: bracketMatch[2].trim(),
            order: words.length
          })
        }
      }
      return words
    }

    const words = parseSentence()
    const shuffledWords = [...words].sort(() => Math.random() - 0.5)
    setAvailableWords(shuffledWords)
    setMatchedPairs({})
    setCompleted(false)
    setNextExpectedJapanese(words[0]?.japanese || null)
    setCurrentStep(0)
    hasCompletedRef.current = false

    toast.info('🔄 Jogo reiniciado!', {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: false,
      progress: undefined,
      theme: "colored",
    })
  }

  const totalWords = parsedSentence.filter(p => p.type === 'word').length
  const matchedCount = Object.keys(matchedPairs).length

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover={true}
        theme="colored"
        limit={3}
        style={{
          top: '20px',
          right: '20px',
        }}
        toastStyle={{
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: '500',
        }}
      />

      {showWordModal && (
        <WordListModal
          words={uniqueWords}
          sentence={sentence}
          onClose={closeWordModal}
          onSave={handleWordsSaved}
        />
      )}

      <div className="space-y-8">
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-500 mb-3">
            Complete a frase clicando nas palavras em japonês na ordem correta:
          </h3>
          <div className="text-xl leading-relaxed bg-gray-50 p-6 rounded-lg">
            {renderMixedText()}
          </div>
        </div>

        {!completed && availableWords.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
              Palavras em Japonês disponíveis:
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {availableWords.map((word) => (
                <WordButton
                  key={word.japanese}
                  word={word.japanese}
                  onClick={() => handleJapaneseClick(word.japanese, word.portuguese, word.order)}
                  disabled={!isActive}
                />
              ))}
            </div>
          </div>
        )}

        {completed && (
          <div className="card bg-green-50 border-green-200">
            <h3 className="text-lg font-semibold text-green-800 mb-3">
              ✓ Parabéns! Você completou a frase!
            </h3>

            {/* Mostrar significado da frase em português */}
            {sentence.portugueseTranslation && (
              <div className="mb-4 p-4 bg-white rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 mb-1">📖 Significado da frase:</p>
                <p className="text-gray-800 font-medium">{sentence.portugueseTranslation}</p>
              </div>
            )}

            <p className="text-green-700 mb-4">
              Ótimo trabalho! Salve as palavras que você quer lembrar no seu caderno.
            </p>
            <div className="flex gap-3">
              <button onClick={openWordModal} className="btn-primary">
                📓 Salvar Palavras Selecionadas
              </button>
              <button onClick={resetGame} className="btn-secondary">
                🔄 Praticar Novamente
              </button>
            </div>
          </div>
        )}

        {!completed && (
          <div className="text-center text-sm text-gray-500">
            Progresso: {matchedCount} / {totalWords} palavras
          </div>
        )}
      </div>
    </>
  )
}