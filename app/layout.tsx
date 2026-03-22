import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'My Blog',
  description: 'Thoughts, notes and ideas.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${outfit.className} bg-gray-950 text-white min-h-screen`}>
        <nav className="border-b border-gray-800">
          <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
            <a href="/" className="font-bold text-lg">My Blog</a>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="/" className="hover:text-white transition-colors">Home</a>
              <a href="/about" className="hover:text-white transition-colors">About</a>
            </div>
          </div>
        </nav>
        {children}
        <footer className="border-t border-gray-800 mt-20">
          <div className="max-w-3xl mx-auto px-6 py-8 text-sm text-gray-500">
            © 2026 My Blog. Built with Next.js and Payload CMS.
          </div>
        </footer>
      </body>
    </html>
  )
}