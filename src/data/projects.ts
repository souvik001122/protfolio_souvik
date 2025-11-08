export type Project = {
  id: string
  title: string
  description: string
  tech: string[]
  image: string
  url?: string
}

const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Interactive Dashboard',
    description: 'A data-rich dashboard with charts and filters built with React and D3.',
    tech: ['React', 'D3', 'TypeScript'],
    image: '/src/assets/project-1.svg',
    url: '#'
  },
  {
    id: 'project-2',
    title: 'E‑commerce UI',
    description: 'A high-performance e-commerce frontend with accessible components.',
    tech: ['React', 'Tailwind', 'Vite'],
    image: '/src/assets/project-2.svg',
    url: '#'
  },
  {
    id: 'project-3',
    title: 'Open‑Source CLI',
    description: 'A developer CLI tool with great DX and TypeScript typings.',
    tech: ['Node', 'TypeScript'],
    image: '/src/assets/project-3.svg',
    url: '#'
  }
]

export default projects
