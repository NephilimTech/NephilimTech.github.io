import { Box, usePrefersReducedMotion } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { useState } from 'react'

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-6px);
  }
  60% {
    transform: translateY(-3px);
  }
`

interface ScrollIndicatorProps {
  onClick: () => void
  color?: string
  size?: string | { base: string; md?: string }
}

export const ScrollIndicator = ({
  onClick,
  color = 'rgba(248, 250, 252, 0.72)',
  size = '36px',
}: ScrollIndicatorProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const prefersReduced = usePrefersReducedMotion()

  return (
    <Box
      as="button"
      type="button"
      aria-label="Scroll to next section"
      position="relative"
      display="inline-flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      width={size}
      height={size}
      bg="transparent"
      border="none"
      cursor="pointer"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transition="transform 0.25s ease, opacity 0.25s ease"
      _hover={{ transform: 'translateY(2px)' }}
      _focusVisible={{
        outline: '2px solid #38bdf8',
        outlineOffset: '6px',
        borderRadius: 'full',
      }}
    >
      {/* Mouse wheel outer */}
      <Box
        position="relative"
        width="22px"
        height="34px"
        border="1.5px solid"
        borderColor={isHovered ? '#38bdf8' : color}
        borderRadius="11px"
        opacity={isHovered ? 1 : 0.8}
        transition="border-color 0.25s ease, opacity 0.25s ease"
      >
        {/* Mouse wheel inner dot */}
        <Box
          position="absolute"
          top="7px"
          left="calc(50% - 1.5px)"
          width="3px"
          height="7px"
          bg={isHovered ? '#38bdf8' : color}
          borderRadius="full"
          animation={!prefersReduced ? `${bounce} 2s infinite` : undefined}
          transition="background-color 0.25s ease"
        />
      </Box>
    </Box>
  )
}
