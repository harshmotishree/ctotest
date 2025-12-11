'use client'

import { FaHeart } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-dark py-8 px-6 border-t border-dark-light">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm text-center md:text-left">
            <p>© {new Date().getFullYear()} Harshrajsinh Gohil. All rights reserved.</p>
          </div>
          
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Made with</span>
            <FaHeart className="text-secondary animate-pulse" />
            <span>using Next.js & Three.js</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
