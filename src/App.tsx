import './App.css'
import Footer from './components/Footer'
import HowIBuild from './components/HowIBuild'
import Intro from './components/Intro'
import PersonalProjects from './components/PersonalProjects'
import TransitMap from './components/TransitMap'
import WorkAutomations from './components/WorkAutomations'
import {
  buildSection,
  buildSteps,
  footerNote,
  intro,
  personalProjects,
  projectsSection,
  skills,
  transitMap,
  workAutomations,
  workCardLabels,
  workSection,
} from './data'

function App() {
  return (
    <>
      <section className="band">
        <div className="wrap">
          <Intro intro={intro} />
          <TransitMap map={transitMap} />
        </div>
      </section>
      <WorkAutomations
        section={workSection}
        labels={workCardLabels}
        automations={workAutomations}
      />
      <PersonalProjects section={projectsSection} projects={personalProjects} />
      <HowIBuild section={buildSection} steps={buildSteps} skills={skills} />
      <Footer note={footerNote} />
    </>
  )
}

export default App
