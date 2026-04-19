
export default function PhraseCard({ japaneseText, translation, source }) {
  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="space-y-3">
        <p className="text-xl text-gray-900 font-medium leading-relaxed">
          {japaneseText}
        </p>
        
        {translation && (
          <p className="text-gray-600 border-l-4 border-blue-400 pl-3">
            {translation}
          </p>
        )}
        
        {source && (
          <p className="text-xs text-gray-400">
            Source: {source}
          </p>
        )}
      </div>
    </div>
  )
}