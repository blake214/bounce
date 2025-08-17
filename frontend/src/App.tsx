import { useCallback, useEffect, useState } from 'react'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'

import { ChartHero } from './components/chart-hero'
import { Header } from './components/header'
import { fetchAsteroids } from './api/nasa'
import mockAsteroids from './assets/mockData.json'

// ---------------- Theme
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0a0f1a',
      paper: 'rgba(255,255,255,0.05)',
    },
    primary: { main: '#FFAC1C' },
  },
  typography: {
    fontFamily: `"Inter", system-ui, -apple-system, sans-serif`,
  },
})

export default function App() {
  const [date, setDate] = useState<Dayjs | null>(dayjs())
  const [data, setData] = useState<AsteroidInfo[]>(
    mockAsteroids as AsteroidInfo[]
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleRefresh = useCallback(async () => {
    if (!date) return
    setLoading(true)
    setError(null)
    try {
      const next = await fetchAsteroids({
        start: date.subtract(3, 'day').toDate(),
        end: date.add(3, 'day').toDate(),
      })
      setData(next)
    } catch (err: any) {
      setError('Failed to fetch asteroid data')
    } finally {
      setLoading(false)
    }
  }, [date])

  useEffect(() => {
    handleRefresh()
  }, [handleRefresh])

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Header
            controls={
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <DatePicker
                  label="Day"
                  value={date}
                  onChange={(v) => setDate(v ?? null)}
                  disabled={loading}
                />
              </div>
            }
          />

          {error ? (
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f44336',
              }}
            >
              {error}
            </div>
          ) : (
            <ChartHero data={data} loading={loading} />
          )}
        </div>
      </LocalizationProvider>
    </ThemeProvider>
  )
}
