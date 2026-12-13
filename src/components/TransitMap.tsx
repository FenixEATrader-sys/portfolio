import type { CSSProperties } from 'react'
import type { TransitMap as TransitMapData } from '../data'

interface TransitMapProps {
  map: TransitMapData
}

function TransitMap({ map }: TransitMapProps) {
  return (
    <div className="map" role="img" aria-label={map.label}>
      <div className="maphead">
        <span>{map.caption}</span>
        <span className="key">
          <span>
            <i></i>
            {map.aiKey}
          </span>
        </span>
      </div>
      {map.lines.map((line) => (
        <div
          className="line"
          key={line.name}
          style={{ '--c': `var(--${line.color})` } as CSSProperties}
        >
          <div className="lname">
            {line.name}
            <small>{line.schedule}</small>
          </div>
          {line.stations.map((station) => (
            <div
              className={station.kind ? `st ${station.kind}` : 'st'}
              key={station.label}
            >
              {station.label}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default TransitMap
