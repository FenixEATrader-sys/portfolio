import type { BuildStep, SectionText, SkillGroup } from '../data'

interface HowIBuildProps {
  section: SectionText
  steps: BuildStep[]
  skills: SkillGroup[]
}

function HowIBuild({ section, steps, skills }: HowIBuildProps) {
  return (
    <section className="band alt" aria-labelledby="build-heading">
      <div className="wrap">
        <h2 id="build-heading">{section.heading}</h2>
        <p>{section.intro}</p>
        <div className="steps">
          {steps.map((step) => (
            <div className="step" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
        <div className="skills">
          {skills.map((group) => (
            <div key={group.name}>
              <b>{group.name}</b>
              {group.items}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowIBuild
