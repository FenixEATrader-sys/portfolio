import './App.css'
import Intro from './components/Intro'
import TransitMap from './components/TransitMap'
import WorkAutomations from './components/WorkAutomations'
import {
  intro,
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
    </>
  )
}

export default App
