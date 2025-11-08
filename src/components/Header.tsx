import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import DarkModeToggle from './DarkModeToggle'

export default function Header() {
  return (
    <header className="bg-white/60 dark:bg-gray-900/60 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/favicon.svg" alt="logo" className="w-10 h-10 rounded" />
          <span className="font-semibold">Your Name</span>
        </Link>

        <nav className="flex items-center gap-4">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-teal-600' : ''}>Home</NavLink>
          <NavLink to="/projects" className={({isActive}) => isActive ? 'text-teal-600' : ''}>Projects</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'text-teal-600' : ''}>About</NavLink>
          <DarkModeToggle />
        </nav>
      </div>
    </header>
  )
}
