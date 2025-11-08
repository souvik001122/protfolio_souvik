import React from 'react'
import Hero from '../components/Hero'
import ProjectsGrid from '../components/ProjectsGrid'

export default function Home(){
  return (
    <div>
      <Hero />

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Selected projects</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">A selection of recent work — click to explore details.</p>
        <div className="mt-6">
          <ProjectsGrid />
        </div>
      </section>
    </div>
  )
}
