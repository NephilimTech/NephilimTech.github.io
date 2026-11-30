import { useEffect, useState } from 'react'
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Image,
  SimpleGrid,
  Text,
  usePrefersReducedMotion,
  VStack,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { ArrowRight, Cpu, Dna, Network } from 'lucide-react'
import { ScrollIndicator } from './components/ScrollIndicator'
import { MobileNavigation } from './components/MobileNavigation'
import { GrainEffect } from './components/GrainEffect'
import { VideoBackground } from './components/VideoBackground'
import { DomainSection } from './components/DomainSection'
import { AboutSection } from './components/AboutSection'
import { Footer } from './components/Footer'
import { domains } from './data/domains'

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`

const NAV_LINKS = [
  { id: 'quantum', label: 'Quantum', title: 'Quantum', accent: '#38bdf8' },
  { id: 'ai', label: 'AI', title: 'AI', accent: '#c084fc' },
  { id: 'life-science', label: 'Life Science', title: 'Life Science', accent: '#34d399' },
  { id: 'about', label: 'About', title: 'Vision', accent: '#a855f7' },
] as const

const CONVERGENCE_PILLARS = [
  {
    targetId: 'quantum',
    label: '01 · Optical Hardware',
    title: 'Quantum Photonics',
    description:
      'High-Q silicon nanocavities and programmable interferometer meshes provide the low-latency optical fabric for quantum links and photonic compute.',
    accent: '#38bdf8',
    icon: Cpu,
    cta: 'Explore Quantum',
  },
  {
    targetId: 'ai',
    label: '02 · Autonomous Intelligence',
    title: 'Multi-Agent AI',
    description:
      'Governed multi-agent swarms inverse-design photonic layouts, synthesize scientific knowledge, and orchestrate in-silico workflows.',
    accent: '#c084fc',
    icon: Network,
    cta: 'Explore AI',
  },
  {
    targetId: 'life-science',
    label: '03 · Molecular Engineering',
    title: 'In-Silico Biologics',
    description:
      'High-fidelity structural modeling and ML simulation engineer therapeutic candidates with higher developability from digital design to assay.',
    accent: '#34d399',
    icon: Dna,
    cta: 'Explore Life Science',
  },
] as const

function App() {
  const prefersReduced = usePrefersReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
    }
  }

  useEffect(() => {
    const sectionIds = ['hero', 'quantum', 'ai', 'life-science', 'about']
    let rafId = 0

    const updateScrollState = () => {
      rafId = 0
      setIsScrolled(window.scrollY > 36)

      const triggerLine = window.innerHeight * 0.36
      let current = 'hero'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= triggerLine) {
          current = id
        }
      }

      setActiveSection(current)
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState)
      }
    }

    updateScrollState()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const activeNavMeta = NAV_LINKS.find((link) => link.id === activeSection)

  return (
    <Box minH="100vh" p={{ base: '10px', md: '15px' }} bg="#090d16">
      {/* Desktop Navigation - Visible immediately, frosted obsidian glass on scroll */}
      <Box
        as="nav"
        aria-label="Primary navigation"
        position="fixed"
        top={{ base: '10px', md: '15px' }}
        left={{ base: '10px', md: '15px' }}
        right={{ base: '10px', md: '15px' }}
        zIndex={1000}
        display={{ base: 'none', md: 'block' }}
      >
        <Box
          bg={isScrolled ? 'rgba(9, 13, 22, 0.86)' : 'rgba(9, 13, 22, 0.24)'}
          border="1px solid"
          borderColor={isScrolled ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.06)'}
          borderRadius="18px"
          px={{ md: 6, lg: 8 }}
          py={2.5}
          backdropFilter={isScrolled ? 'blur(16px) saturate(140%)' : 'blur(6px)'}
          sx={{
            WebkitBackdropFilter: isScrolled ? 'blur(16px) saturate(140%)' : 'blur(6px)',
          }}
          boxShadow={isScrolled ? '0 12px 32px -12px rgba(0, 0, 0, 0.7)' : 'none'}
          transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        >
          <HStack justify="space-between" align="center" spacing={4}>
            <HStack
              as="button"
              type="button"
              spacing={3}
              bg="transparent"
              border="none"
              cursor="pointer"
              onClick={() => scrollToSection('hero')}
              _hover={{ opacity: 0.9 }}
              transition="opacity 0.2s ease"
            >
              <Image
                src="/neplogo.png"
                alt="Nephilim Logo"
                boxSize="32px"
                objectFit="contain"
              />
              <HStack spacing={2} align="baseline">
                <Text
                  fontSize="xl"
                  fontWeight="bold"
                  color="white"
                  letterSpacing="-0.02em"
                  whiteSpace="nowrap"
                >
                  Nephilim
                </Text>
                {activeNavMeta && (
                  <Text
                    key={activeNavMeta.id}
                    fontSize="sm"
                    fontWeight="semibold"
                    color={activeNavMeta.accent}
                    whiteSpace="nowrap"
                    animation={!prefersReduced ? `${fadeUp} 0.3s ease-out` : undefined}
                  >
                    · {activeNavMeta.title}
                  </Text>
                )}
              </HStack>
            </HStack>

            <HStack spacing={1.5}>
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <Button
                    key={item.id}
                    size="sm"
                    variant="ghost"
                    color={isActive ? 'white' : 'gray.300'}
                    bg={isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent'}
                    border="1px solid"
                    borderColor={isActive ? `${item.accent}55` : 'transparent'}
                    fontSize="sm"
                    fontWeight={isActive ? 'semibold' : 'medium'}
                    borderRadius="full"
                    px={4}
                    py={4}
                    transition="all 0.2s ease"
                    _hover={{
                      bg: 'rgba(255, 255, 255, 0.08)',
                      color: 'white',
                    }}
                    onClick={() => scrollToSection(item.id)}
                    leftIcon={
                      <Box
                        w="6px"
                        h="6px"
                        borderRadius="full"
                        bg={item.accent}
                        opacity={isActive ? 1 : 0.45}
                        transition="opacity 0.2s ease"
                      />
                    }
                  >
                    {item.label}
                  </Button>
                )
              })}
            </HStack>
          </HStack>
        </Box>
      </Box>

      {/* Mobile Navigation */}
      <MobileNavigation
        scrollToSection={scrollToSection}
        activeSection={activeSection}
        isScrolled={isScrolled}
      />

      {/* Hero Section */}
      <Box
        id="hero"
        borderRadius={{ base: '16px', md: '24px' }}
        overflow="hidden"
        minH={{ base: 'calc(100vh - 20px)', md: 'calc(100vh - 30px)' }}
        position="relative"
        display="flex"
        alignItems="center"
        justifyContent="center"
        border="1px solid rgba(255, 255, 255, 0.08)"
        bg="#090d16"
        pt={{ base: '84px', md: '96px' }}
        pb={{ base: 10, md: 12 }}
      >
        <VideoBackground
          src="/bg_vid.mp4"
          poster="/bgvec.png"
          fallbackImage="/bgvec.png"
          autoPlay={!prefersReduced}
        />

        <GrainEffect opacity={0.04} />

        <Container
          maxW="container.xl"
          zIndex={2}
          textAlign="center"
          px={{ base: 4, md: 8 }}
          position="relative"
        >
          <VStack
            spacing={{ base: 6, md: 7 }}
            animation={!prefersReduced ? `${fadeUp} 0.45s ease-out` : undefined}
          >
            {/* Brand Mark & Pill */}
            <VStack spacing={3}>
              <Image
                src="/neplogo.png"
                alt="Nephilim Logo"
                boxSize={{ base: '56px', md: '72px' }}
                objectFit="contain"
              />
              <HStack
                spacing={2}
                px={3.5}
                py={1.5}
                borderRadius="full"
                bg="rgba(9, 13, 22, 0.65)"
                border="1px solid rgba(255, 255, 255, 0.12)"
                backdropFilter="blur(8px)"
              >
                <Box
                  w="7px"
                  h="7px"
                  borderRadius="full"
                  bgGradient="linear(to-r, #38bdf8, #a855f7)"
                />
                <Text
                  fontSize="xs"
                  fontWeight="bold"
                  letterSpacing="0.18em"
                  color="gray.200"
                  textTransform="uppercase"
                >
                  Nephilim Technologies
                </Text>
              </HStack>
            </VStack>

            {/* Immediate Crisp Headline */}
            <Heading
              as="h1"
              fontSize={{ base: '2xl', sm: '3xl', md: '4xl', xl: '44px' }}
              fontWeight="bold"
              color="white"
              lineHeight={1.2}
              letterSpacing="-0.025em"
              maxW="6xl"
              display="flex"
              flexWrap="wrap"
              justifyContent="center"
              alignItems="center"
              columnGap={{ base: 2.5, md: 3 }}
              rowGap={1}
            >
              <Box as="span" color="#e0f2fe" whiteSpace="nowrap">
                Quantum Photonics
              </Box>{' '}
              <Box
                as="span"
                color="#38bdf8"
                display={{ base: 'none', md: 'inline' }}
                aria-hidden="true"
              >
                ·
              </Box>{' '}
              <Box
                as="span"
                bgGradient="linear(to-r, #38bdf8, #c084fc)"
                bgClip="text"
                whiteSpace="nowrap"
              >
                Multi-Agent AI
              </Box>{' '}
              <Box
                as="span"
                color="#34d399"
                display={{ base: 'none', md: 'inline' }}
                aria-hidden="true"
              >
                ·
              </Box>{' '}
              <Box as="span" color="#ecfdf5" whiteSpace="nowrap">
                In-Silico Biologics
              </Box>
            </Heading>

            {/* Concise 1-Line Convergence Summary */}
            <Text
              fontSize={{ base: 'md', md: 'xl' }}
              color="gray.300"
              maxW="2xl"
              lineHeight={1.65}
              fontWeight="normal"
            >
              AI-designed silicon photonic hardware, coordinated multi-agent intelligence, and generative protein engineering—unified on one scientific compute stack.
            </Text>

            {/* Clean Dual CTAs */}
            <Flex
              direction={{ base: 'column', sm: 'row' }}
              gap={4}
              pt={2}
              w={{ base: '100%', sm: 'auto' }}
              justify="center"
            >
              <Button
                size="lg"
                borderRadius="full"
                px={7}
                bgGradient="linear(135deg, #38bdf8 0%, #a855f7 100%)"
                color="#090d16"
                fontWeight="bold"
                fontSize="md"
                rightIcon={<ArrowRight size={17} />}
                _hover={{
                  opacity: 0.94,
                  transform: 'translateY(-1px)',
                  boxShadow: '0 12px 28px -8px rgba(56, 189, 248, 0.45)',
                }}
                _active={{ transform: 'translateY(0)' }}
                transition="all 0.2s ease"
                onClick={() => scrollToSection('quantum')}
              >
                Explore Platforms
              </Button>

              <Button
                size="lg"
                variant="outline"
                borderRadius="full"
                px={7}
                bg="rgba(9, 13, 22, 0.55)"
                border="1px solid rgba(255, 255, 255, 0.18)"
                color="white"
                fontWeight="semibold"
                fontSize="md"
                backdropFilter="blur(8px)"
                _hover={{
                  bg: 'rgba(255, 255, 255, 0.1)',
                  borderColor: 'rgba(56, 189, 248, 0.5)',
                  transform: 'translateY(-1px)',
                }}
                _active={{ transform: 'translateY(0)' }}
                transition="all 0.2s ease"
                onClick={() => scrollToSection('footer')}
              >
                Partner With Us
              </Button>
            </Flex>

            {/* Scroll Indicator */}
            <Box pt={{ base: 2, md: 4 }}>
              <ScrollIndicator onClick={() => scrollToSection('convergence')} />
            </Box>
          </VStack>
        </Container>
      </Box>

      {/* Compact 3-Pillar Convergence Bridge Strip */}
      <Box
        id="convergence"
        pt={{ base: '12px', md: '16px' }}
        scrollMarginTop={{ base: '80px', md: '88px' }}
      >
        <Box
          borderRadius={{ base: '16px', md: '24px' }}
          bg="rgba(15, 23, 42, 0.78)"
          bgGradient="linear(165deg, rgba(15, 23, 42, 0.88) 0%, rgba(9, 13, 22, 0.94) 100%)"
          border="1px solid rgba(255, 255, 255, 0.08)"
          boxShadow="0 20px 50px rgba(0, 0, 0, 0.4)"
          position="relative"
          overflow="hidden"
        >
          <Container maxW="container.xl" py={{ base: 8, md: 10 }} px={{ base: 4, md: 8 }}>
            <VStack spacing={{ base: 6, md: 7 }} align="stretch">
              <Flex
                direction={{ base: 'column', md: 'row' }}
                justify="space-between"
                align={{ base: 'flex-start', md: 'flex-end' }}
                gap={3}
              >
                <Box>
                  <Text
                    fontSize="xs"
                    fontWeight="bold"
                    textTransform="uppercase"
                    letterSpacing="0.16em"
                    bgGradient="linear(to-r, #38bdf8, #a855f7)"
                    bgClip="text"
                    mb={1.5}
                  >
                    Convergence Architecture
                  </Text>
                  <Heading
                    as="h2"
                    fontSize={{ base: 'xl', md: '2xl' }}
                    fontWeight="bold"
                    color="white"
                    letterSpacing="-0.02em"
                  >
                    Three pillars reinforcing one closed discovery loop
                  </Heading>
                </Box>
                <Text fontSize="sm" color="gray.400" maxW="md" lineHeight={1.6}>
                  AI designs photonic chips and molecular candidates; photonics accelerates optical compute and high-sensitivity readout.
                </Text>
              </Flex>

              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 4, md: 5 }}>
                {CONVERGENCE_PILLARS.map((pillar) => {
                  const IconComponent = pillar.icon
                  return (
                    <Box
                      key={pillar.targetId}
                      as="button"
                      type="button"
                      textAlign="left"
                      onClick={() => scrollToSection(pillar.targetId)}
                      bg="rgba(9, 13, 22, 0.62)"
                      border="1px solid rgba(255, 255, 255, 0.08)"
                      borderRadius={{ base: '14px', md: '18px' }}
                      p={{ base: 5, md: 6 }}
                      position="relative"
                      overflow="hidden"
                      cursor="pointer"
                      transition="all 0.25s ease"
                      _hover={{
                        borderColor: `${pillar.accent}66`,
                        transform: 'translateY(-2px)',
                        bg: 'rgba(15, 23, 42, 0.82)',
                      }}
                      _focusVisible={{
                        outline: `2px solid ${pillar.accent}`,
                        outlineOffset: '2px',
                      }}
                    >
                      <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        height="2px"
                        bgGradient={`linear(to-r, ${pillar.accent}, transparent)`}
                        opacity={0.8}
                      />

                      <VStack align="start" spacing={3}>
                        <HStack justify="space-between" width="100%">
                          <Text
                            fontSize="xs"
                            fontWeight="bold"
                            color={pillar.accent}
                            textTransform="uppercase"
                            letterSpacing="0.12em"
                          >
                            {pillar.label}
                          </Text>
                          <Box
                            p={2}
                            borderRadius="10px"
                            bg={`${pillar.accent}18`}
                            border="1px solid"
                            borderColor={`${pillar.accent}44`}
                            color={pillar.accent}
                          >
                            <IconComponent size={16} />
                          </Box>
                        </HStack>

                        <Heading as="h3" fontSize="lg" fontWeight="bold" color="gray.50">
                          {pillar.title}
                        </Heading>

                        <Text fontSize="sm" color="gray.400" lineHeight={1.6}>
                          {pillar.description}
                        </Text>

                        <HStack spacing={1.5} color={pillar.accent} fontSize="xs" fontWeight="semibold" pt={1}>
                          <Text>{pillar.cta}</Text>
                          <ArrowRight size={13} />
                        </HStack>
                      </VStack>
                    </Box>
                  )
                })}
              </SimpleGrid>
            </VStack>
          </Container>
        </Box>
      </Box>

      {/* Domain Sections */}
      {domains.map((domain) => (
        <DomainSection key={domain.id} domain={domain} />
      ))}

      {/* About Section */}
      <AboutSection />

      {/* Footer Section */}
      <Footer />
    </Box>
  )
}

export default App
