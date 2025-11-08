import React from 'react'
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects'

export default function ProjectDetail(){
  const { id } = useParams()
  const project = projects.find(p => p.id === id)

  if(!project) return <div>Project not found — <Link to="/projects">back to projects</Link></div>

  return (
    <article>
      <h1 className="text-3xl font-bold">{project.title}</h1>
      <img src={project.image} alt={project.title} className="w-full max-w-3xl mt-4 rounded" />
      <p className="mt-4 text-gray-700 dark:text-gray-200">{project.description}</p>
      <p className="mt-3 text-sm text-gray-500">Tech: {project.tech.join(', ')}</p>
      <div className="mt-6">
        <a href={project.url} className="text-teal-600">Visit project</a>
      </div>
    </article>
  )
}
