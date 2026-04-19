
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
  const pathname = usePathname()

  const isActive = (path) => pathname === path

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            📚 Japanese Study
          </Link>
          
          <nav className="flex gap-6">
            <Link 
              href="/lessons"
              className={`transition-colors ${
                isActive('/lessons') 
                  ? 'text-blue-600 font-medium' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Lessons
            </Link>
            <Link 
              href="/notebook"
              className={`transition-colors ${
                isActive('/notebook') 
                  ? 'text-blue-600 font-medium' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Notebook
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}