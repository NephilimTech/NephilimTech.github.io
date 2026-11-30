import { useState } from 'react'
import {
  Box,
  Container,
  Divider,
  Flex,
  Heading,
  HStack,
  Image,
  Text,
  usePrefersReducedMotion,
  VStack,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`

interface Affiliation {
  name: string
  symbol: string
}

interface TeamMember {
  name: string
  position: string
  affiliations: Affiliation[]
}

const abstractParagraphs = [
  'At Nephilim, we envision a future where the convergence of quantum computing, artificial intelligence, and life sciences revolutionizes how we understand and interact with the world.',
  "Our mission is to accelerate scientific discovery and technological innovation by developing cutting-edge solutions that address humanity's most pressing challenges through the synergy of interdisciplinary teams.",
]

const teamMembers: TeamMember[] = [
  {
    name: 'Aaditya Mishra',
    position: 'Chief Scientist',
    affiliations: [{ name: 'University of Birmingham', symbol: '*' }],
  },
  {
    name: 'Abhijit Pati',
    position: 'Chief Operating Officer',
    affiliations: [],
  },
  {
    name: 'Abhishek Purohit',
    position: 'VP of Engineering',
    affiliations: [{ name: 'University of Glasgow', symbol: '†' }],
  },
  {
    name: 'Aman Singh Katariya',
    position: 'Chief Executive Officer',
    affiliations: [{ name: 'IIT Delhi', symbol: '‡' }],
  },
  {
    name: 'Ojas Singh',
    position: 'Chief Technology Officer',
    affiliations: [{ name: 'Maynooth University', symbol: '§' }],
  },
]

const uniqueAffiliations = Array.from(
  new Map(
    teamMembers
      .flatMap((member) => member.affiliations)
      .filter((aff) => aff.name.trim().length > 0)
      .map((aff) => [aff.name, aff])
  ).values()
)

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export const AboutSection = () => {
  const prefersReduced = usePrefersReducedMotion()
  const [selectedAuthorIndex, setSelectedAuthorIndex] = useState<number | null>(
    null
  )

  const handleAuthorClick = (index: number) => {
    const anchor = slugify(teamMembers[index].name)
    const el = document.getElementById(anchor)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setSelectedAuthorIndex(index)
  }

  return (
    <Box
      id="about"
      pt={{ base: '12px', md: '16px' }}
      bg="transparent"
      scrollMarginTop={{ base: '80px', md: '88px' }}
    >
      <Box
        borderRadius={{ base: '16px', md: '24px' }}
        overflow="hidden"
        position="relative"
        bg="rgba(15, 23, 42, 0.78)"
        bgGradient="linear(165deg, rgba(15, 23, 42, 0.88) 0%, rgba(9, 13, 22, 0.94) 100%)"
        border="1px solid rgba(255, 255, 255, 0.08)"
        backdropFilter="blur(12px)"
        boxShadow="0 24px 60px rgba(0, 0, 0, 0.45)"
      >
        {/* Subtle scientific convergence glow */}
        <Box
          position="absolute"
          top="-140px"
          left="50%"
          transform="translateX(-50%)"
          width="520px"
          height="320px"
          borderRadius="full"
          bg="radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(192, 132, 252, 0.08) 45%, transparent 72%)"
          pointerEvents="none"
          zIndex={0}
        />

        <Container
          maxW="container.xl"
          py={{ base: 10, md: 16 }}
          px={{ base: 4, md: 8 }}
          position="relative"
          zIndex={1}
        >
          <VStack
            spacing={{ base: 8, md: 10 }}
            align="stretch"
            animation={!prefersReduced ? `${fadeIn} 0.7s ease-out` : undefined}
          >
            {/* Academic Monograph Header */}
            <VStack align="center" spacing={3} textAlign="center">
              <Text
                fontSize="xs"
                fontWeight="bold"
                color="#38bdf8"
                textTransform="uppercase"
                letterSpacing="0.16em"
              >
                Vision &amp; Leadership · Research Monograph
              </Text>

              <Heading
                as="h2"
                size={{ base: 'xl', md: '2xl' }}
                bgGradient="linear(135deg, #f8fafc 0%, #bae6fd 55%, #c084fc 100%)"
                bgClip="text"
                fontWeight="bold"
                letterSpacing="-0.02em"
                maxW="3xl"
              >
                Solving world problems few at a time
              </Heading>

              <Divider
                borderColor="rgba(255, 255, 255, 0.1)"
                maxW="3xl"
                pt={2}
              />
            </VStack>

            {/* Authors & Affiliations (subtle academic paper nod) */}
            <VStack spacing={3} textAlign="center">
              <Text
                fontSize="xs"
                fontWeight="semibold"
                color="gray.400"
                textTransform="uppercase"
                letterSpacing="0.14em"
              >
                Authors
              </Text>

              <HStack
                spacing={{ base: 4, md: 6 }}
                justify="center"
                align="center"
                wrap="wrap"
              >
                {teamMembers.map((member, index) => {
                  const primarySymbol = member.affiliations[0]?.symbol
                  const primaryName = member.affiliations[0]?.name
                  const isSelected = selectedAuthorIndex === index

                  return (
                    <HStack
                      key={member.name}
                      spacing={1}
                      align="center"
                      role="button"
                      tabIndex={0}
                      cursor="pointer"
                      px={2.5}
                      py={1}
                      borderRadius="full"
                      bg={isSelected ? 'rgba(56, 189, 248, 0.14)' : 'transparent'}
                      transition="background 0.2s ease, color 0.2s ease"
                      _hover={{ bg: 'rgba(255, 255, 255, 0.06)' }}
                      onClick={() => handleAuthorClick(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          handleAuthorClick(index)
                        }
                      }}
                    >
                      <Text
                        as="span"
                        fontSize={{ base: 'sm', md: 'md' }}
                        fontWeight="semibold"
                        color={isSelected ? '#38bdf8' : 'gray.100'}
                      >
                        {member.name}
                      </Text>
                      {primarySymbol && (
                        <Box
                          as="sup"
                          aria-hidden="true"
                          fontSize="xs"
                          color="#38bdf8"
                          fontWeight="bold"
                          title={primaryName}
                        >
                          {primarySymbol}
                        </Box>
                      )}
                    </HStack>
                  )
                })}
              </HStack>

              <HStack
                spacing={{ base: 3, md: 5 }}
                justify="center"
                align="center"
                wrap="wrap"
                pt={1}
              >
                {uniqueAffiliations.map((aff) => (
                  <HStack key={aff.name} spacing={1.5} align="center">
                    <Text as="span" fontSize="sm" color="#38bdf8" fontWeight="bold">
                      {aff.symbol}
                    </Text>
                    <Text fontSize="xs" color="gray.300">
                      {aff.name}
                    </Text>
                  </HStack>
                ))}
              </HStack>

              <HStack spacing={2.5} align="center" justify="center" pt={2}>
                <Image
                  src="/neplogo.png"
                  alt="Nephilim Logo"
                  boxSize="30px"
                  objectFit="contain"
                />
                <Text fontSize="sm" fontWeight="medium" color="gray.200">
                  Nephilim Technologies
                </Text>
              </HStack>
            </VStack>

            {/* Vision Abstract Card */}
            <Box
              maxW="4xl"
              w="100%"
              mx="auto"
              bg="rgba(9, 13, 22, 0.52)"
              border="1px solid rgba(255, 255, 255, 0.08)"
              borderRadius={{ base: '14px', md: '20px' }}
              p={{ base: 6, md: 8 }}
            >
              <VStack spacing={4} align="center">
                <Heading
                  as="h3"
                  size="sm"
                  color="#c084fc"
                  letterSpacing="0.16em"
                  textTransform="uppercase"
                  fontWeight="bold"
                >
                  Vision
                </Heading>

                <VStack align="center" spacing={4} maxW="3xl">
                  {abstractParagraphs.map((paragraph) => (
                    <Text
                      key={paragraph.slice(0, 40)}
                      fontSize={{ base: 'md', md: 'lg' }}
                      color="gray.200"
                      lineHeight={1.7}
                      textAlign="center"
                    >
                      {paragraph}
                    </Text>
                  ))}
                </VStack>
              </VStack>
            </Box>

            {/* Leadership & Author Affiliations Grid */}
            <Box pt={2}>
              <Flex wrap="wrap" justify="center" gap={4}>
                {teamMembers.map((member, idx) => {
                  const isSelected = selectedAuthorIndex === idx
                  const validAffiliations = member.affiliations.filter(
                    (aff) => aff.name.trim().length > 0
                  )

                  return (
                    <Box
                      key={member.name}
                      id={slugify(member.name)}
                      w={{
                        base: '100%',
                        md: 'calc(50% - 8px)',
                        lg: 'calc(33.333% - 11px)',
                      }}
                      bg="rgba(9, 13, 22, 0.58)"
                      border="1px solid"
                      borderColor={
                        isSelected
                          ? 'rgba(56, 189, 248, 0.65)'
                          : 'rgba(255, 255, 255, 0.08)'
                      }
                      boxShadow={
                        isSelected
                          ? '0 0 0 1px rgba(56, 189, 248, 0.35), 0 12px 32px rgba(56, 189, 248, 0.14)'
                          : 'none'
                      }
                      borderRadius="16px"
                      p={5}
                      transition="border-color 0.25s ease, box-shadow 0.25s ease"
                    >
                      <VStack align="start" spacing={2}>
                        <HStack spacing={1.5} align="baseline">
                          <Text
                            fontSize="md"
                            fontWeight="semibold"
                            color="gray.50"
                          >
                            {member.name}
                          </Text>
                          {validAffiliations[0]?.symbol && (
                            <Box
                              as="sup"
                              fontSize="xs"
                              color="#38bdf8"
                              fontWeight="bold"
                            >
                              {validAffiliations[0].symbol}
                            </Box>
                          )}
                        </HStack>

                        <Text
                          fontSize="xs"
                          fontWeight="semibold"
                          color="#38bdf8"
                          textTransform="uppercase"
                          letterSpacing="0.08em"
                        >
                          {member.position}
                        </Text>

                        <HStack spacing={2} wrap="wrap" pt={1}>
                          {validAffiliations.map((aff) => (
                            <Text
                              key={aff.name}
                              fontSize="xs"
                              color="gray.300"
                            >
                              {aff.symbol ? `${aff.symbol} ` : ''}
                              {aff.name}
                            </Text>
                          ))}
                          {validAffiliations.length > 0 && (
                            <Text fontSize="xs" color="gray.500">
                              ·
                            </Text>
                          )}
                          <Text fontSize="xs" color="gray.400">
                            Nephilim Technologies
                          </Text>
                        </HStack>
                      </VStack>
                    </Box>
                  )
                })}
              </Flex>
            </Box>
          </VStack>
        </Container>
      </Box>
    </Box>
  )
}
