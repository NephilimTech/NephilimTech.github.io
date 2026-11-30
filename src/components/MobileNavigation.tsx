import {
  Box,
  Button,
  VStack,
  HStack,
  Text,
  useDisclosure,
  IconButton,
  Portal,
  Image,
} from '@chakra-ui/react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'quantum', label: 'Quantum', accent: '#38bdf8' },
  { id: 'ai', label: 'AI', accent: '#c084fc' },
  { id: 'life-science', label: 'Life Science', accent: '#34d399' },
  { id: 'about', label: 'About', accent: '#a855f7' },
]

interface MobileNavigationProps {
  scrollToSection: (sectionId: string) => void
  activeSection?: string
  isScrolled?: boolean
}

export const MobileNavigation = ({
  scrollToSection,
  activeSection = 'hero',
  isScrolled = false,
}: MobileNavigationProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure()

  const handleNavClick = (sectionId: string) => {
    scrollToSection(sectionId)
    onClose()
  }

  return (
    <>
      {/* Mobile Top Bar - Immediately visible, frosted obsidian glass on scroll */}
      <Box
        position="fixed"
        top="10px"
        left="10px"
        right="10px"
        zIndex={1001}
        display={{ base: 'block', md: 'none' }}
      >
        <HStack
          justify="space-between"
          align="center"
          px={4}
          py={2.5}
          borderRadius="16px"
          bg={isScrolled ? 'rgba(9, 13, 22, 0.86)' : 'rgba(9, 13, 22, 0.25)'}
          border="1px solid"
          borderColor={isScrolled ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.06)'}
          backdropFilter={isScrolled ? 'blur(16px) saturate(140%)' : 'blur(8px)'}
          sx={{
            WebkitBackdropFilter: isScrolled ? 'blur(16px) saturate(140%)' : 'blur(8px)',
          }}
          boxShadow={isScrolled ? '0 10px 30px -10px rgba(0, 0, 0, 0.7)' : 'none'}
          transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        >
          <HStack
            spacing={2.5}
            as="button"
            type="button"
            onClick={() => scrollToSection('hero')}
            bg="transparent"
            border="none"
            cursor="pointer"
          >
            <Image
              src="/neplogo.png"
              alt="Nephilim Logo"
              boxSize="28px"
              objectFit="contain"
            />
            <Text fontSize="md" fontWeight="bold" color="white" letterSpacing="-0.01em">
              Nephilim
            </Text>
          </HStack>

          <IconButton
            aria-label="Open Menu"
            size="sm"
            icon={<Menu size={20} />}
            onClick={onOpen}
            bg="rgba(255, 255, 255, 0.08)"
            border="1px solid rgba(255, 255, 255, 0.1)"
            color="white"
            _hover={{
              bg: 'rgba(56, 189, 248, 0.18)',
              borderColor: 'rgba(56, 189, 248, 0.4)',
            }}
            borderRadius="10px"
          />
        </HStack>
      </Box>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <Portal>
          <Box
            position="fixed"
            inset={0}
            bg="rgba(4, 7, 15, 0.72)"
            backdropFilter="blur(6px)"
            zIndex={1002}
            onClick={onClose}
          />
          <Box
            position="fixed"
            top={0}
            right={0}
            h="100vh"
            w="80%"
            maxW="320px"
            bg="rgba(11, 17, 32, 0.96)"
            borderLeft="1px solid rgba(255, 255, 255, 0.08)"
            zIndex={1003}
            boxShadow="-8px 0 32px rgba(0, 0, 0, 0.6)"
            backdropFilter="blur(20px) saturate(140%)"
            sx={{ WebkitBackdropFilter: 'blur(20px) saturate(140%)' }}
          >
            <VStack h="100%" p={6} spacing={6} align="stretch">
              {/* Close Button */}
              <HStack justify="space-between" align="center">
                <HStack
                  spacing={2.5}
                  cursor="pointer"
                  onClick={() => handleNavClick('hero')}
                >
                  <Image
                    src="/neplogo.png"
                    alt="Nephilim Logo"
                    boxSize="32px"
                    objectFit="contain"
                  />
                  <Text fontSize="lg" fontWeight="bold" color="white">
                    Nephilim
                  </Text>
                </HStack>

                <IconButton
                  aria-label="Close Menu"
                  size="sm"
                  icon={<X size={18} />}
                  onClick={onClose}
                  bg="rgba(255, 255, 255, 0.08)"
                  border="1px solid rgba(255, 255, 255, 0.1)"
                  color="white"
                  _hover={{
                    bg: 'rgba(255, 255, 255, 0.16)',
                  }}
                  borderRadius="10px"
                />
              </HStack>

              {/* Navigation Items */}
              <VStack spacing={2.5} align="stretch" flex={1} pt={4}>
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id
                  return (
                    <Button
                      key={item.id}
                      variant="ghost"
                      color={isActive ? 'white' : 'gray.300'}
                      bg={isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent'}
                      border="1px solid"
                      borderColor={isActive ? `${item.accent}66` : 'transparent'}
                      justifyContent="flex-start"
                      fontSize="md"
                      fontWeight={isActive ? 'semibold' : 'medium'}
                      py={6}
                      px={4}
                      borderRadius="14px"
                      _hover={{
                        bg: 'rgba(255, 255, 255, 0.08)',
                        color: 'white',
                      }}
                      onClick={() => handleNavClick(item.id)}
                      leftIcon={
                        <Box
                          w="8px"
                          h="8px"
                          borderRadius="full"
                          bg={item.accent}
                          opacity={isActive ? 1 : 0.65}
                        />
                      }
                    >
                      {item.label}
                    </Button>
                  )
                })}
              </VStack>

              {/* Footer Info */}
              <Box pt={4} borderTop="1px solid rgba(255, 255, 255, 0.08)">
                <Text color="gray.300" fontSize="xs" textAlign="center" fontWeight="medium">
                  Nephilim Technologies Pvt Ltd
                </Text>
                <Text color="gray.500" fontSize="xs" textAlign="center" mt={1}>
                  © 2026 All rights reserved
                </Text>
              </Box>
            </VStack>
          </Box>
        </Portal>
      )}
    </>
  )
}
