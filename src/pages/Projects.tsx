import React from 'react'
import ProjectsGrid from '../components/ProjectsGrid'

export default function Projects(){
  return (
    <div>
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">Full list of projects and case studies.</p>
      <div className="mt-6">
        <ProjectsGrid />
      </div>
    </div>
  )
}
