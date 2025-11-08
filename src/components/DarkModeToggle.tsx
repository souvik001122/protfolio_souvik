import React, { useEffect, useState } from 'react'

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState<boolean>(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [isDark])

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setIsDark(v => !v)}
      className="p-2 rounded bg-gray-100 dark:bg-gray-800"
    >
      {isDark ? '🌙' : '☀️'}
    </button>
  )
}
