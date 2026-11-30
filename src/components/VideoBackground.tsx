import { useEffect, useRef, useState } from 'react'
import { Box } from '@chakra-ui/react'

interface VideoBackgroundProps {
  src: string
}

export const VideoBackground = ({ src }: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleCanPlay = () => {
      setIsLoaded(true)
      video.play().catch((err: unknown) => {
        // An interrupted play() is retried by the browser; anything else means
        // autoplay is blocked, so the gradient is shown instead.
        if (err instanceof DOMException && err.name === 'AbortError') return
        setHasError(true)
      })
    }
    const handleError = () => setHasError(true)

    video.muted = true

    video.addEventListener('canplay', handleCanPlay)
    video.addEventListener('error', handleError)
    // A cached video can be ready before the listeners are attached
    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) handleCanPlay()

    return () => {
      video.removeEventListener('canplay', handleCanPlay)
      video.removeEventListener('error', handleError)
    }
  }, [])

  return (
    <Box position="absolute" inset={0} overflow="hidden" zIndex={0}>
      {!hasError && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'translate(-50%, -50%)',
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
          aria-hidden="true"
        />
      )}

      {/* Shown while the video loads, and if it cannot be played */}
      {(!isLoaded || hasError) && (
        <Box
          position="absolute"
          inset={0}
          bgGradient="linear(135deg, #e55d87 0%, #5fc3e4 100%)"
        />
      )}
    </Box>
  )
}
