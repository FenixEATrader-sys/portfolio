import Card from './Card'
import type { PersonalProject, SectionText } from '../data'

interface PersonalProjectsProps {
  section: SectionText
  projects: PersonalProject[]
}

function PersonalProjects({ section, projects }: PersonalProjectsProps) {
  return (
    <section className="band" aria-labelledby="projects-heading">
      <div className="wrap">
        <h2 id="projects-heading">{section.heading}</h2>
        <p>{section.intro}</p>
        <div className="cards">
          {projects.map((project) => (
            <Card
              key={project.title}
              title={project.title}
              color={project.color}
              tags={project.tags}
            >
              <p>{project.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PersonalProjects
