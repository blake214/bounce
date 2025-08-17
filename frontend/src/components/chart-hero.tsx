import { CircularProgress } from '@mui/material'
import AsteroidRadialScatter from './asteroid-radar'

type Props = {
  data: AsteroidInfo[]
  loading?: boolean
}

export function ChartHero({ data, loading = false }: Props) {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: 'min(1200px, 95vw)',
          height: 600,
          overflow: 'hidden',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        {loading ? (
          <CircularProgress />
        ) : (
          <AsteroidRadialScatter data={data} height={800} />
        )}
      </div>

      <p style={{ opacity: 0.8, marginTop: 8 }}>
        Hover over asteroids for more info
      </p>
      <p style={{ marginTop: 20, opacity: 0.6, fontSize: '0.8rem' }}>
        Radial view · size by diameter · distance on log radius
      </p>
    </div>
  )
}
