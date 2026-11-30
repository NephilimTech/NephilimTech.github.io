import { Box } from '@chakra-ui/react'

interface GrainEffectProps {
  intensity?: number
  opacity?: number
  animate?: boolean
  speed?: number
  position?: 'absolute' | 'fixed'
}

const NOISE_SVG_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")"

export const GrainEffect = ({
  opacity = 0.04,
  position = 'absolute',
}: GrainEffectProps) => {
  return (
    <Box
      position={position}
      inset={0}
      pointerEvents="none"
      opacity={opacity}
      zIndex={1}
      mixBlendMode="overlay"
      backgroundImage={NOISE_SVG_URI}
      backgroundRepeat="repeat"
      backgroundSize="180px 180px"
      aria-hidden="true"
    />
  )
}
