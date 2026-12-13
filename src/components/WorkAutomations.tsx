import Card from './Card'
import type { SectionText, WorkAutomation } from '../data'

interface WorkAutomationsProps {
  section: SectionText
  labels: { problem: string; built: string }
  automations: WorkAutomation[]
}

function WorkAutomations({
  section,
  labels,
  automations,
}: WorkAutomationsProps) {
  return (
    <section className="band alt" aria-labelledby="work-heading">
      <div className="wrap">
        <h2 id="work-heading">{section.heading}</h2>
        <p>{section.intro}</p>
        <div className="cards">
          {automations.map((automation) => (
            <Card
              key={automation.title}
              title={automation.title}
              color={automation.color}
              tags={automation.tags}
            >
              <div className="lab">{labels.problem}</div>
              <p>{automation.problem}</p>
              <div className="lab">{labels.built}</div>
              <p>{automation.built}</p>
              <p className="res">{automation.result}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorkAutomations
