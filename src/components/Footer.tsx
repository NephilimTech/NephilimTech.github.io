import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Link,
  Button,
  useBreakpointValue,
  IconButton,
  Image,
  Divider,
  Flex,
} from '@chakra-ui/react'
import { Twitter, Linkedin, ArrowUp, Mail } from 'lucide-react'
import { PrivacyModal } from './PrivacyModal'
import { TermsModal } from './TermsModal'
import { useState, useEffect } from 'react'

export function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false)
  const [isTermsOpen, setIsTermsOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  const padding = useBreakpointValue({ base: '12px', md: '16px' })
  const borderRadius = useBreakpointValue({ base: '16px', md: '24px' })

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Scroll to Top Button */}
      <IconButton
        position="fixed"
        bottom={{ base: '20px', md: '28px' }}
        right={{ base: '20px', md: '28px' }}
        zIndex={999}
        aria-label="Scroll to top"
        icon={<ArrowUp size={18} />}
        size="md"
        borderRadius="full"
        bg="rgba(11, 17, 32, 0.88)"
        border="1px solid rgba(56, 189, 248, 0.35)"
        color="white"
        backdropFilter="blur(12px)"
        boxShadow="0 10px 25px -5px rgba(0, 0, 0, 0.6)"
        opacity={showScrollTop ? 1 : 0}
        transform={showScrollTop ? 'translateY(0)' : 'translateY(16px)'}
        transition="all 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
        pointerEvents={showScrollTop ? 'auto' : 'none'}
        _hover={{
          bg: 'rgba(56, 189, 248, 0.18)',
          borderColor: '#38bdf8',
          transform: showScrollTop ? 'translateY(-2px)' : 'translateY(16px)',
        }}
        onClick={scrollToTop}
      />

      {/* Main Footer Section */}
      <Box id="footer" pt={padding} bg="transparent" scrollMarginTop={{ base: '80px', md: '88px' }}>
        <Box
          borderRadius={borderRadius}
          overflow="hidden"
          bg="#0b1120"
          backgroundImage="radial-gradient(circle at 15% 15%, rgba(56, 189, 248, 0.08), transparent 45%), radial-gradient(circle at 85% 85%, rgba(168, 85, 247, 0.08), transparent 45%)"
          border="1px solid rgba(255, 255, 255, 0.08)"
          color="white"
          py={{ base: 12, md: 16 }}
          position="relative"
        >
          {/* Top hairline gradient accent */}
          <Box
            position="absolute"
            top={0}
            left="10%"
            right="10%"
            height="1px"
            bgGradient="linear(to-r, transparent, rgba(56, 189, 248, 0.5), rgba(168, 85, 247, 0.5), transparent)"
            pointerEvents="none"
          />

          <Container maxW="container.xl" px={{ base: 5, md: 8 }} position="relative" zIndex={1}>
            <Flex
              direction={{ base: 'column', md: 'row' }}
              justify="space-between"
              align={{ base: 'center', md: 'flex-start' }}
              gap={{ base: 8, md: 12 }}
              textAlign={{ base: 'center', md: 'left' }}
            >
              {/* Brand & Mission */}
              <VStack align={{ base: 'center', md: 'flex-start' }} spacing={3} maxW="md">
                <HStack spacing={3}>
                  <Image
                    src="/neplogo.png"
                    alt="Nephilim Logo"
                    boxSize="36px"
                    objectFit="contain"
                  />
                  <Heading as="h2" fontSize={{ base: 'lg', md: 'xl' }} fontWeight="bold" color="white">
                    Nephilim Technologies Pvt Ltd
                  </Heading>
                </HStack>
                <Text fontSize="sm" color="gray.400" lineHeight={1.6}>
                  Converging quantum photonics, multi-agent AI orchestration, and in-silico biologics to accelerate scientific discovery.
                </Text>
                <HStack spacing={3} pt={1}>
                  <IconButton
                    as="a"
                    href="https://twitter.com/nephilimtech"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow us on X (Twitter)"
                    icon={<Twitter size={18} />}
                    size="sm"
                    borderRadius="full"
                    bg="rgba(255, 255, 255, 0.06)"
                    border="1px solid rgba(255, 255, 255, 0.1)"
                    color="gray.200"
                    _hover={{
                      bg: 'rgba(56, 189, 248, 0.15)',
                      borderColor: 'rgba(56, 189, 248, 0.5)',
                      color: '#38bdf8',
                      transform: 'translateY(-1px)',
                    }}
                    transition="all 0.2s ease"
                  />
                  <IconButton
                    as="a"
                    href="https://linkedin.com/company/nephilimtech"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect with us on LinkedIn"
                    icon={<Linkedin size={18} />}
                    size="sm"
                    borderRadius="full"
                    bg="rgba(255, 255, 255, 0.06)"
                    border="1px solid rgba(255, 255, 255, 0.1)"
                    color="gray.200"
                    _hover={{
                      bg: 'rgba(168, 85, 247, 0.15)',
                      borderColor: 'rgba(168, 85, 247, 0.5)',
                      color: '#c084fc',
                      transform: 'translateY(-1px)',
                    }}
                    transition="all 0.2s ease"
                  />
                </HStack>
              </VStack>

              {/* Contact & Registered Office */}
              <VStack align={{ base: 'center', md: 'flex-end' }} spacing={3} maxW="md" textAlign={{ base: 'center', md: 'right' }}>
                <Text fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="widest" color="#38bdf8">
                  Partner &amp; Contact
                </Text>
                <HStack spacing={4} wrap="wrap" justify={{ base: 'center', md: 'flex-end' }}>
                  <Link
                    href="mailto:contact@nephilim.co.in"
                    fontSize="sm"
                    color="gray.200"
                    display="inline-flex"
                    alignItems="center"
                    gap={1.5}
                    _hover={{ color: '#38bdf8', textDecoration: 'none' }}
                    transition="color 0.2s ease"
                  >
                    <Mail size={14} />
                    contact@nephilim.co.in
                  </Link>
                  <Link
                    href="mailto:support@nephilim.co.in"
                    fontSize="sm"
                    color="gray.400"
                    _hover={{ color: 'white', textDecoration: 'none' }}
                    transition="color 0.2s ease"
                  >
                    support@nephilim.co.in
                  </Link>
                </HStack>
                <Text fontSize="xs" color="gray.400" lineHeight={1.7}>
                  235, Binnamangala, 2nd Flr, 13th Cross Road, 2nd Stage,
                  <br />
                  Bangalore North, Indiranagar, Bangalore - 560038, Karnataka, India
                </Text>
              </VStack>
            </Flex>

            <Divider borderColor="rgba(255, 255, 255, 0.08)" my={8} />

            <Flex
              direction={{ base: 'column', sm: 'row' }}
              justify="space-between"
              align="center"
              gap={4}
            >
              <Text fontSize="xs" color="gray.500">
                © 2026 Nephilim Technologies Pvt Ltd. All rights reserved.
              </Text>

              <HStack spacing={2}>
                <Button
                  variant="ghost"
                  size="xs"
                  color="gray.400"
                  fontWeight="medium"
                  _hover={{ color: 'white', bg: 'rgba(255, 255, 255, 0.06)' }}
                  onClick={() => setIsPrivacyOpen(true)}
                  borderRadius="full"
                  px={3}
                >
                  Privacy
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  color="gray.400"
                  fontWeight="medium"
                  _hover={{ color: 'white', bg: 'rgba(255, 255, 255, 0.06)' }}
                  onClick={() => setIsTermsOpen(true)}
                  borderRadius="full"
                  px={3}
                >
                  Terms
                </Button>
                <Button
                  as="a"
                  href="mailto:contact@nephilim.co.in"
                  variant="ghost"
                  size="xs"
                  color="gray.400"
                  fontWeight="medium"
                  _hover={{ color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.08)' }}
                  borderRadius="full"
                  px={3}
                >
                  Contact
                </Button>
              </HStack>
            </Flex>
          </Container>
        </Box>
      </Box>

      {/* Modals */}
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
    </>
  )
}
