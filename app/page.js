
import Link from 'next/link'

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          Learn Japanese Through Real Sentences
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Match Japanese words with their meanings in context. Save words to your personal notebook.
        </p>
        <Link href="/lessons" className="btn-primary inline-block">
          Start Learning →
        </Link>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="card">
          <div className="text-3xl mb-3">🎯</div>
          <h3 className="text-lg font-semibold mb-2">Match & Learn</h3>
          <p className="text-gray-600">
            Connect Japanese words with their meanings in real sentences from anime and forums.
          </p>
        </div>
        
        <div className="card">
          <div className="text-3xl mb-3">📓</div>
          <h3 className="text-lg font-semibold mb-2">Personal Notebook</h3>
          <p className="text-gray-600">
            Save words you want to remember. Review them anytime with context.
          </p>
        </div>
        
        <div className="card">
          <div className="text-3xl mb-3">✨</div>
          <h3 className="text-lg font-semibold mb-2">Real Context</h3>
          <p className="text-gray-600">
            Learn from authentic Japanese sentences with their original meaning.
          </p>
        </div>
      </section>
    </div>
  )
}