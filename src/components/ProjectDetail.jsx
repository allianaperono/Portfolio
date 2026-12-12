import { useParams, useNavigate } from 'react-router-dom'
import { projects } from './Projects'

export default function ProjectDetail() {
  const { id } = useParams()      
  const navigate = useNavigate()   

  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <section className="panel">
        <p>Project not found.</p>
        <button onClick={() => navigate('/projects')} className="btn mt-4">Back</button>
      </section>
    )
  }

  return (
    <section className="panel">
      <button onClick={() => navigate('/projects')} className="btn">← Back</button>

      <h1 className="mt-4 text-3xl font-extrabold">{project.title}</h1>
      <p className="font-bold text-berry">{project.category}</p>
      <p className="mt-3">{project.description}</p>

      <ul className="mt-3 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-grape px-3 py-1 text-sm font-bold text-black">
            {tag}
          </li>
        ))}
      </ul>

      <a href={project.link} target="_blank" rel="noreferrer" className="btn mt-5">
        View project
      </a>
    </section>
  )
}