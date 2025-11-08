import React from 'react'
import ContactForm from '../components/ContactForm'

export default function About(){
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h1 className="text-3xl font-bold">About Me</h1>
        <p className="mt-4 text-gray-700 dark:text-gray-200">I’m a product-focused frontend developer with experience building web apps and design systems. I like fast interfaces and accessible experiences.</p>

        <h3 className="mt-6 font-semibold">Skills</h3>
        <ul className="mt-2 list-disc list-inside text-gray-600 dark:text-gray-300">
          <li>React, TypeScript, Vite</li>
          <li>Tailwind, CSS Architecture</li>
          <li>Accessibility & Performance</li>
        </ul>
      </div>

      <aside>
        <h2 className="text-xl font-semibold">Contact</h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Use the form to reach out — this uses a mailto fallback. Replace with Formspree or your API for production.</p>
        <div className="mt-4">
          <ContactForm />
        </div>
      </aside>
    </div>
  )
}
