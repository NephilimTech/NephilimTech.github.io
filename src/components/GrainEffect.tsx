import { Box } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'

interface GrainEffectProps {
  intensity?: number
  opacity?: number
}

const TILE_SIZE = 256

const tileCache = new Map<number, string>()

// The noise is drawn once into a small tile that every section shares, instead
// of redrawing a full-size canvas per section on every few frames.
const getNoiseTile = (intensity: number): string => {
  const cached = tileCache.get(intensity)
  if (cached !== undefined) return cached

  const canvas = document.createElement('canvas')
  canvas.width = TILE_SIZE
  canvas.height = TILE_SIZE
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const imageData = ctx.createImageData(TILE_SIZE, TILE_SIZE)
  const data = imageData.data
  for (let i = 0; i < data.length; i += 4) {
    const noise = Math.random() * 255 * intensity
    data[i] = noise
    data[i + 1] = noise
    data[i + 2] = noise
    data[i + 3] = 255
  }
  ctx.putImageData(imageData, 0, 0)

  const tile = `url(${canvas.toDataURL('image/png')})`
  tileCache.set(intensity, tile)
  return tile
}

// Jumps the tile between offsets 20 times a second, the rate the grain had when
// it was redrawn on every third frame. Transforms stay on the compositor.
const shimmer = keyframes`
  0%    { transform: translate(0, 0); }
  12.5% { transform: translate(-97px, 61px); }
  25%   { transform: translate(53px, -118px); }
  37.5% { transform: translate(-31px, -73px); }
  50%   { transform: translate(109px, 37px); }
  62.5% { transform: translate(-124px, -19px); }
  75%   { transform: translate(71px, 113px); }
  87.5% { transform: translate(-67px, 89px); }
  100%  { transform: translate(0, 0); }
`

export const GrainEffect = ({
  intensity = 0.5,
  opacity = 0.15,
}: GrainEffectProps) => {
  return (
    <Box
      position="absolute"
      inset={0}
      overflow="hidden"
      pointerEvents="none"
      opacity={opacity}
      zIndex={2}
      mixBlendMode="overlay"
      aria-hidden="true"
    >
      <Box
        position="absolute"
        inset="-128px"
        style={{ backgroundImage: getNoiseTile(intensity) }}
        backgroundSize={`${TILE_SIZE}px ${TILE_SIZE}px`}
        animation={`${shimmer} 0.4s step-end infinite`}
        sx={{
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      />
    </Box>
  )
}
