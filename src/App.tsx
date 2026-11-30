import { useEffect, useState } from 'react'
import {
  Box,
  Button,
  Container,
  Text,
  VStack,
  usePrefersReducedMotion,
  HStack,
  Image,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { ScrollIndicator } from './components/ScrollIndicator'
import { MobileNavigation } from './components/MobileNavigation'
import { GrainEffect } from './components/GrainEffect'
import { VideoBackground } from './components/VideoBackground'
import { TypewriterText } from './components/TypewriterText'
import { Footer } from './components/Footer'
import { AboutSection } from './components/AboutSection'
import { DomainSection } from './components/DomainSection'
import { domains } from './data/domains'

const logoPop = keyframes`
  0% { opacity: 0; transform: translateY(20px) scale(.35); filter: blur(4px) hue-rotate(-8deg); }
  60% { opacity: 1; transform: translateY(0px) scale(1.0); filter: blur(0) hue-rotate(0); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
`

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`

function App() {
  const prefersReduced = usePrefersReducedMotion()
  const [isNavVisible, setIsNavVisible] = useState(false)

  // Sample video URL - can be easily replaced
  const videoUrl = "/bg_vid.mp4"

  // Simple scroll function
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Simple scroll to next section
  const scrollToNext = () => {
    scrollToSection('quantum')
  }

  const [activeSection, setActiveSection] = useState('hero')

  // Handle scroll event to show/hide navbar and track active section
  useEffect(() => {
    let rafId = 0

    const updateNav = () => {
      rafId = 0
      const heroSection = document.getElementById('hero')
      if (heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom
        // Show navbar when we've scrolled past 30% of the hero section
        setIsNavVisible(heroBottom < window.innerHeight * 0.3)
      }
    }

    // At most one layout read per frame while scrolling
    const handleScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateNav)
    }

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger when section is in middle of viewport
      threshold: 0
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    const sections = ['hero', 'quantum', 'ai', 'life-science', 'about']

    sections.forEach(id => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  // Ensure page starts at top on load
  useEffect(() => {
    // Force scroll to top immediately and prevent browser scroll restoration
    window.scrollTo(0, 0)
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }

    // Force scroll to top again after a short delay to override any browser behavior
    setTimeout(() => {
      window.scrollTo(0, 0)
    }, 100)
  }, [])

  const getNavbarTitle = () => {
    switch (activeSection) {
      case 'quantum': return 'Nephilim Quantum'
      case 'ai': return 'Nephilim AI'
      case 'life-science': return 'Nephilim LifeScience'
      case 'about': return 'Nephilim Technologies'
      default: return 'Nephilim'
    }
  }

  return (
    // outer inset so the rounded gradient box sits responsive padding from each screen edge
    <Box minH="100vh" p={{ base: '10px', md: '15px' }} bg="transparent">
      {/* Desktop Navigation - Hidden on mobile */}
      <Box
        position="fixed"
        top={{ base: '10px', md: '15px' }}
        height={'10vh'}
        left={{ base: '10px', md: '15px' }}
        right={{ base: '10px', md: '15px' }}
        zIndex={1000}
        opacity={isNavVisible ? 1 : 0}
        transform={isNavVisible ? 'translateY(0)' : 'translateY(-20px)'}
        transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
        pointerEvents={isNavVisible ? 'auto' : 'none'}
        display={{ base: 'none', md: 'block' }}
      >
        <Box
          /* translucent gradient (glassmorphism) */
          bgGradient="linear(135deg, rgba(187,125,164,0.8) 0%, rgba(96,194,227,0.8) 100%)"
          borderRadius={{ base: '15px', md: '25px' }}
          px={{ base: 4, md: 8 }}
          py={{ base: 3, md: 4 }}
          backdropFilter="blur(4px) saturate(120%)"
          sx={{ WebkitBackdropFilter: 'blur(12px) saturate(120%)' }}
          opacity={1}
        >
          <HStack justify="space-between" align="center" spacing={{ base: 2, md: 4 }}>
            <HStack spacing={2}>
              <Image
                src="/neplogo.png"
                alt="Nephilim Logo"
                boxSize="40px"
                objectFit="contain"
                animation={!prefersReduced ? `${logoPop} 900ms cubic-bezier(.2,.9,.2,1) forwards` : undefined}
                aria-hidden={prefersReduced}
              />
              <Box
                minW="300px"
                display="flex"
                alignItems="center"
              >
                <Text
                  key={activeSection} // Key change triggers animation
                  fontSize={{ base: '3xl', md: '3xl' }}
                  fontWeight="bold"
                  color="white"
                  cursor="pointer"
                  onClick={() => scrollToSection('hero')}
                  _hover={{ opacity: 0.8 }}
                  animation={`${fadeUp} 0.5s ease-out forwards`}
                  whiteSpace="nowrap"
                  lineHeight="1.2"
                  pb="2px" // Slight padding for descenders
                >
                  {getNavbarTitle()}
                </Text>
              </Box>
            </HStack>

            <HStack spacing={{ base: 1, md: 2 }}>
              <Button
                variant="ghost"
                color="white"
                fontSize={{ base: 'md', md: 'lg' }}
                transition="background 0.2s, border-radius 0.2s"
                _hover={{ bg: 'whiteAlpha.200', borderRadius: '9999px' }}
                onClick={() => scrollToSection('quantum')}
              >
                Quantum
              </Button>
              <Button
                variant="ghost"
                color="white"
                fontSize={{ base: 'md', md: 'lg' }}
                _hover={{ bg: 'whiteAlpha.200', borderRadius: '9999px' }}
                onClick={() => scrollToSection('ai')}
              >
                AI
              </Button>
              <Button
                variant="ghost"
                color="white"
                fontSize={{ base: 'md', md: 'lg' }}
                _hover={{ bg: 'whiteAlpha.200', borderRadius: '9999px' }}
                onClick={() => scrollToSection('life-science')}
              >
                Life Science
              </Button>
              <Button
                variant="ghost"
                color="white"
                fontSize={{ base: 'md', md: 'lg' }}
                _hover={{ bg: 'whiteAlpha.200', borderRadius: '9999px' }}
                onClick={() => scrollToSection('about')}
              >
                About
              </Button>
            </HStack>
          </HStack>
        </Box>
      </Box>

      {/* Mobile Navigation */}
      <MobileNavigation
        scrollToSection={scrollToSection}
        isNavVisible={isNavVisible}
      />

      {/* Global scrollbar styles - removed scroll-snap to avoid conflicts */}
      <style>{`
        /* WebKit browsers */
        ::-webkit-scrollbar { width: 12px; height: 12px; }
        ::-webkit-scrollbar-track { background: rgba(0,0,0,0.06); }
        ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.22); border-radius: 999px; border: 3px solid transparent; background-clip: padding-box; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.32); }

        /* Firefox */
        html { scrollbar-width: thin; scrollbar-color: rgba(0,0,0,0.22) rgba(0,0,0,0.06); }
        
        /* Smooth scroll behavior only - removed scroll-snap to avoid conflicts with useScrollManager */
        html {
          scroll-behavior: smooth;
        }
        
        /* Prevent momentum scrolling on mobile for better control */
        @media (max-width: 768px) {
          body {
            overscroll-behavior: contain;
          }
        }
      `}</style>
      <Box
        borderRadius={{ base: '15px', md: '25px' }}
        overflow="hidden"
        height={{ base: 'calc(100vh - 20px)', md: 'calc(100vh - 30px)' }}
        position="relative"
      >
        {/* Hero */}
        <Box
          id="hero"
          position="relative"
          height="100%"
          display="flex"
          alignItems="center"
          justifyContent="center"
          overflow="hidden"
        >
          {/* Background Layer */}
          <VideoBackground src={videoUrl} />

          {/* Grain Effect Overlay */}
          <GrainEffect />

          <Container
            maxW={{ base: 'container.sm', md: 'container.md' }}
            zIndex={1}
            textAlign="center"
            px={{ base: 4, md: 6 }}
            position="relative"
          >
            <VStack spacing={{ base: 6, md: 8 }}>
              <Image
                src="/neplogo.png"
                alt="Nephilim Logo"
                boxSize={{ base: '120px', md: '200px' }}
                objectFit="contain"
                opacity={prefersReduced ? 1 : 0}
                animation={!prefersReduced ? `${logoPop} 900ms cubic-bezier(.2,.9,.2,1) forwards` : undefined}
                aria-hidden={prefersReduced}
              />

              <Box
                width={{ base: '48px', md: '64px' }}
                height={{ base: '3px', md: '4px' }}
                bg="white"
                opacity={prefersReduced ? 1 : 0}
                transform="scaleX(.7)"
                animation={!prefersReduced ? `separator 600ms ease forwards` : undefined}
                sx={{
                  '@keyframes separator': {
                    from: { opacity: 0, transform: 'scaleX(.6)' },
                    to: { opacity: 1, transform: 'scaleX(1)' },
                  },
                  animationDelay: '850ms',
                }}
              />

              <TypewriterText
                heading="Nephilim"
                taglines={[
                  "Accelerating research with AI.",
                  "Transforming data into insights.",
                  "Powering next-generation solutions.",
                  "Innovating for a smarter future."
                ]}
                typingSpeed={50}
                deletingSpeed={20}
                pauseDuration={2000}
                cursorBlinkSpeed={400}
                headingSize={{ base: '2xl', md: '3xl' }}
                textSize={{ base: 'lg', md: '2xl' }}
                color="white"
                prefersReducedMotion={prefersReduced}
              />

              {/* Animated Scroll Indicator */}
              <Box mt={{ base: 6, md: 8 }}>
                <ScrollIndicator
                  onClick={() => scrollToNext()}
                  size={{ base: '32px', md: '40px' }}
                />
              </Box>
            </VStack>
          </Container>
        </Box>

      </Box>

      {/* Quantum, AI and Life Science Sections */}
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
