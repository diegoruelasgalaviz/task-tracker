import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// font setup - so the warning in console goes away
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Task Tracker',
  description: 'Operations team task tracking app',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>

        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Task Tracker</h1>
                <nav className="flex space-x-8">
                  <a href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-900">Projects</a>
                  <a href="/tasks" className="text-sm font-medium text-gray-500 hover:text-gray-900">Tasks</a>
                </nav>
              </div>
            </div>
          </header>

          {/* main content goes here */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}