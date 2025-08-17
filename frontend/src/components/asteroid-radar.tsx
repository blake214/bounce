import { useMemo } from 'react'
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  type TooltipProps,
} from 'recharts'
import type {
  NameType,
  ValueType,
} from 'recharts/types/component/DefaultTooltipContent'

import earthPng from '../assets/earth.png'

// -------------------------------- Types
type Props = {
  data: AsteroidInfo[]
  height?: number
  pointSizeRangePx?: [number, number]
  earthImageUrl?: string
  earthSizePx?: number
}
type AsteroidInfoPlotter = AsteroidInfo & {
  isEarth?: boolean
}
type AsteroidTooltipProps = TooltipProps<ValueType, NameType> & {
  payload?: { payload: AsteroidInfoPlotter }[]
}

// -------------------------------- Healpers
const angleForIndex = (i: number, n: number) =>
  (i / Math.max(n, 1)) * 2 * Math.PI
const jitter = (max: number) => (Math.random() * 2 - 1) * max
const radialScale = (km: number) => Math.log10(Math.max(0, km) + 1)
const toXY = (r: number, t: number) => ({
  x: r * Math.cos(t),
  y: r * Math.sin(t),
})
const km0 = (v: number) => `${Math.round(v).toLocaleString()} km`
const km2 = (v: number) =>
  `${v.toLocaleString(undefined, { maximumFractionDigits: 2 })} km`

// -------------------------------- Tooltip
function CustomTooltip({ active, payload }: AsteroidTooltipProps) {
  if (!active || !payload || payload.length === 0) return null
  const p = payload[0]?.payload
  if (!p || p.isEarth) return null
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.96)',
        padding: 10,
        border: '1px solid #e0e0e0',
        borderRadius: 8,
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        color: '#111',
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{p.name}</div>
      <div>Diameter: {km2(p.avgDiameterKm)}</div>
      <div>Miss distance: {km0(p.missDistanceKm)}</div>
    </div>
  )
}

// -------------------------------- ImagePoint (earth)
function ImagePoint({
  cx = 0,
  cy = 0,
  size = 64,
  href,
}: {
  cx?: number
  cy?: number
  size?: number
  href: string
}) {
  return (
    <g>
      <image
        href={href}
        x={cx - size / 2}
        y={cy - size / 2}
        width={size}
        height={size}
      />
    </g>
  )
}

// -------------------------------- Main
export default function AsteroidRadialScatter({
  data,
  height = 440,
  pointSizeRangePx = [14, 64],
  earthImageUrl = earthPng,
  earthSizePx = 64,
}: Props) {
  const points = useMemo(
    () =>
      data.map((a, i) => {
        const baseTheta = angleForIndex(i, data.length)
        const theta = baseTheta + jitter(0.3)
        const r = radialScale(a.missDistanceKm)
        const { x, y } = toXY(r, theta)
        return {
          x,
          y,
          z: a.avgDiameterKm,
          name: a.name,
          missDistanceKm: a.missDistanceKm,
          avgDiameterKm: a.avgDiameterKm,
        }
      }),
    [data]
  )

  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const pad = 0.2
  const minX = xs.length ? Math.min(...xs) - pad : -1
  const maxX = xs.length ? Math.max(...xs) + pad : 1
  const minY = ys.length ? Math.min(...ys) - pad : -1
  const maxY = ys.length ? Math.max(...ys) + pad : 1

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ScatterChart margin={{ top: 16, right: 16, bottom: 16, left: 16 }}>
        <XAxis
          type="number"
          dataKey="x"
          domain={[minX, maxX]}
          tick={false}
          axisLine={false}
        />
        <YAxis
          type="number"
          dataKey="y"
          domain={[minY, maxY]}
          tick={false}
          axisLine={false}
        />
        <ZAxis dataKey="z" type="number" range={pointSizeRangePx} />

        {/* Earth */}
        <Scatter
          data={[{ x: 0, y: 0, isEarth: true }]}
          shape={(props: { cx?: number; cy?: number }) => (
            <ImagePoint
              cx={props.cx}
              cy={props.cy}
              size={earthSizePx}
              href={earthImageUrl}
            />
          )}
          isAnimationActive={false}
        />

        {/* Asteroids */}
        <Scatter
          name="Asteroids"
          data={points}
          fill="#FFAC1C"
          animationDuration={700}
          animationEasing="ease-out"
        />

        <Tooltip content={<CustomTooltip />} />
      </ScatterChart>
    </ResponsiveContainer>
  )
}
