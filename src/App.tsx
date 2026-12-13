import './App.css'
import Intro from './components/Intro'
import TransitMap from './components/TransitMap'
import { intro, transitMap } from './data'

function App() {
  return (
    <section className="band">
      <div className="wrap">
        <Intro intro={intro} />
        <TransitMap map={transitMap} />
      </div>
    </section>
  )
}

export default App
