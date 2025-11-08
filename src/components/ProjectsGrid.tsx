import React from 'react'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'

export default function ProjectsGrid(){
  return (
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  )
}
