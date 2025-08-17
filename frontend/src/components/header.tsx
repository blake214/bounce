import * as React from 'react'
import PublicIcon from '@mui/icons-material/Public'
import { useMediaQuery } from '@mui/material'

type Props = {
  controls?: React.ReactNode
  title?: string
  icon?: React.ReactNode
}

export function Header({
  controls,
  title = 'The astroids are getting close...',
  icon = <PublicIcon />,
}: Props) {
  const isSmall = useMediaQuery('(max-width:600px)')

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isSmall ? 'column' : 'row',
        justifyContent: isSmall ? 'center' : 'space-between',
        alignItems: 'center',
        textAlign: isSmall ? 'center' : 'left',
        padding: '12px 24px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        gap: isSmall ? 12 : 0,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {icon}
        <h2 style={{ margin: 0, fontWeight: 600 }}>{title}</h2>
      </div>

      {/* RHS controls */}
      {controls}
    </div>
  )
}
