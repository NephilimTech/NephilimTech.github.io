import { useEffect, useRef, useState } from 'react'
import { Box, Image } from '@chakra-ui/react'

interface VideoBackgroundProps {
  src: string
  poster?: string
  fallbackImage?: string
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  playsInline?: boolean
}

export const VideoBackground = ({
  src,
  poster = '/bgvec.png',
  fallbackImage = '/bgvec.png',
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
}: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleCanPlay = () => {
      setIsLoaded(true)
      if (autoPlay) {
        video.play().catch(() => {
          // Graceful fallback to static image if autoplay is blocked
          setHasError(true)
        })
      }
    }

    const handleError = () => {
      setHasError(true)
    }

    video.muted = muted
    video.loop = loop
    video.playsInline = playsInline

    if (video.readyState >= 3) {
      handleCanPlay()
    }

    video.addEventListener('canplay', handleCanPlay)
    video.addEventListener('error', handleError)

    return () => {
      video.removeEventListener('canplay', handleCanPlay)
      video.removeEventListener('error', handleError)
    }
  }, [autoPlay, muted, loop, playsInline])

  return (
    <Box
      position="absolute"
      inset={0}
      overflow="hidden"
      bg="#090d16"
      zIndex={0}
    >
      {/* Subtle obsidian & cyan-violet ambient backdrop while video initializes or on fallback */}
      <Box
        position="absolute"
        inset={0}
        bg="#090d16"
        backgroundImage="radial-gradient(circle at 20% 25%, rgba(56, 189, 248, 0.14), transparent 50%), radial-gradient(circle at 80% 75%, rgba(168, 85, 247, 0.14), transparent 50%)"
      />

      {hasError || !autoPlay ? (
        <Image
          src={fallbackImage}
          alt=""
          aria-hidden="true"
          objectFit="cover"
          width="100%"
          height="100%"
          position="absolute"
          inset={0}
          opacity={0.45}
        />
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'translate(-50%, -50%)',
            opacity: isLoaded ? 0.52 : 0,
            transition: 'opacity 0.6s ease',
          }}
          aria-hidden="true"
        />
      )}

      {/* Dark readable obsidian scrim */}
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-b, rgba(9, 13, 22, 0.72) 0%, rgba(9, 13, 22, 0.56) 50%, rgba(9, 13, 22, 0.90) 100%)"
        pointerEvents="none"
      />
    </Box>
  )
}
