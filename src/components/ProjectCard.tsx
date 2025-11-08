import React from 'react'
import { Link } from 'react-router-dom'
import { Project } from '../data/projects'

export default function ProjectCard({project}:{project:Project}){
  return (
    <article className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img src={project.image} alt={project.title} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{project.title}</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{project.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-gray-500">{project.tech.join(' • ')}</div>
          <Link to={`/projects/${project.id}`} className="text-teal-600 text-sm">View →</Link>
        </div>
      </div>
    </article>
  )
}
