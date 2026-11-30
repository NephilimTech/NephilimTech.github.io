import { useEffect, useState } from 'react'
import { Text, Heading, VStack } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'

interface TypewriterTextProps {
  heading: string
  taglines: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
  cursorBlinkSpeed?: number
  headingSize?: string | Record<string, string>
  textSize?: string | Record<string, string>
  color?: string
  prefersReducedMotion?: boolean
}

type Phase = 'heading' | 'typing' | 'deleting'

const blink = keyframes`
  0%, 49.9% { opacity: 1; }
  50%, 100% { opacity: 0; }
`

export const TypewriterText = ({
  heading,
  taglines,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
  cursorBlinkSpeed = 500,
  headingSize,
  textSize,
  color = 'white',
  prefersReducedMotion = false,
}: TypewriterTextProps) => {
  const [phase, setPhase] = useState<Phase>('heading')
  const [headingChars, setHeadingChars] = useState(0)
  const [taglineIndex, setTaglineIndex] = useState(0)
  const [taglineChars, setTaglineChars] = useState(0)

  const tagline = taglines[taglineIndex]
  const taglineCount = taglines.length

  useEffect(() => {
    if (prefersReducedMotion) return

    let delay: number
    let step: () => void

    if (phase === 'heading') {
      const done = headingChars >= heading.length
      delay = done ? 1000 : typingSpeed
      step = done
        ? () => setPhase('typing')
        : () => setHeadingChars((count) => count + 1)
    } else if (phase === 'typing') {
      const done = taglineChars >= tagline.length
      delay = done ? pauseDuration : typingSpeed
      step = done
        ? () => setPhase('deleting')
        : () => setTaglineChars((count) => count + 1)
    } else {
      const done = taglineChars === 0
      delay = done ? 0 : deletingSpeed
      step = done
        ? () => {
            setPhase('typing')
            setTaglineIndex((index) => (index + 1) % taglineCount)
          }
        : () => setTaglineChars((count) => count - 1)
    }

    const timeout = setTimeout(step, delay)
    return () => clearTimeout(timeout)
  }, [
    phase,
    headingChars,
    taglineChars,
    heading.length,
    tagline.length,
    taglineCount,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    prefersReducedMotion,
  ])

  // If reduced motion is preferred, show all text at once
  if (prefersReducedMotion) {
    return (
      <VStack spacing={4}>
        <Heading size={headingSize} color={color}>
          {heading}
        </Heading>
        <Text fontSize={textSize} color={color}>
          {taglines[0]}
        </Text>
      </VStack>
    )
  }

  return (
    <VStack spacing={4}>
      <Heading size={headingSize} color={color} minHeight="1.2em">
        {heading.substring(0, headingChars)}
      </Heading>
      <Text fontSize={textSize} color={color} minHeight="1.5em">
        {tagline.substring(0, taglineChars)}
        {phase !== 'heading' && (
          <Text
            as="span"
            ml="2px"
            animation={`${blink} ${cursorBlinkSpeed * 2}ms infinite`}
          >
            |
          </Text>
        )}
      </Text>
    </VStack>
  )
}
