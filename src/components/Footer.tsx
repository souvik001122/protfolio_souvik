import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-8 text-center text-sm">
        © {new Date().getFullYear()} Your Name. Built with React + Vite.
      </div>
    </footer>
  )
}
