import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

// The default social image: the Persian logo (outlined paths, so no font needed) on Ink.
export const alt = 'دادنامه'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const svg = await readFile(path.join(process.cwd(), 'brand/logo/dadname-logo-fa-white.svg'))
  const logo = `data:image/svg+xml;base64,${svg.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#101828' }}>
        <img src={logo} width={640} height={203} alt="" />
      </div>
    ),
    size,
  )
}
