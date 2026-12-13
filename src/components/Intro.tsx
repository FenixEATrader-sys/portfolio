import type { Intro as IntroData } from '../data'

interface IntroProps {
  intro: IntroData
}

function Intro({ intro }: IntroProps) {
  return (
    <div className="top">
      <div>
        <h1>{intro.title}</h1>
        <p className="lede">{intro.lede}</p>
      </div>
      <div className="figs">
        {intro.figures.map((figure) => (
          <div className="fig" key={figure.label}>
            <b>{figure.value}</b>
            <span>{figure.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Intro
