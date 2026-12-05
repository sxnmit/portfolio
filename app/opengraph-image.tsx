import { ImageResponse } from 'next/og'
import { site } from '@/lib/content'

export const alt = site.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const balls = ['#f4b41a', '#1e4fa3', '#d2362b', '#5b3a99', '#ee7a22', '#1f7a4c']

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#1d6fb8',
          border: '28px solid #6b4226',
          color: '#fff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, fontWeight: 600 }}>{site.name}</div>
        <div
          style={{
            display: 'flex',
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: -3,
            maxWidth: 900,
          }}
        >
          {site.headline}
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          {balls.map((color) => (
            <div
              key={color}
              style={{
                width: 46,
                height: 46,
                borderRadius: 999,
                background: color,
                border: '3px solid rgba(255,255,255,0.9)',
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  )
}
