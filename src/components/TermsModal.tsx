import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  Text,
  VStack,
  Heading,
  Box,
  useBreakpointValue,
} from '@chakra-ui/react'

interface TermsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TermsModal({ isOpen, onClose }: TermsModalProps) {
  const modalSize = useBreakpointValue({ base: 'sm', md: 'md', lg: 'lg' })
  const padding = useBreakpointValue({ base: 5, md: 7 })

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size={modalSize}
      isCentered
      scrollBehavior="inside"
    >
      <ModalOverlay
        bg="rgba(4, 7, 15, 0.78)"
        backdropFilter="blur(10px)"
      />
      <ModalContent
        bg="rgba(11, 17, 32, 0.96)"
        border="1px solid rgba(255, 255, 255, 0.1)"
        color="gray.100"
        borderRadius="20px"
        boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.75)"
        backdropFilter="blur(20px)"
        mx={4}
      >
        <ModalHeader
          fontSize={{ base: 'xl', md: '2xl' }}
          fontWeight="bold"
          borderBottom="1px solid rgba(255, 255, 255, 0.08)"
          py={4}
          px={padding}
          bgGradient="linear(135deg, #38bdf8 0%, #a855f7 100%)"
          bgClip="text"
        >
          Terms of Service
        </ModalHeader>
        <ModalCloseButton
          color="gray.400"
          _hover={{ bg: 'rgba(255, 255, 255, 0.1)', color: 'white' }}
          borderRadius="full"
          top={4}
          right={4}
        />

        <ModalBody px={padding} py={5}>
          <VStack spacing={5} align="start">
            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Acceptance of Terms
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                By accessing and using Nephilim Technologies Pvt Ltd&apos;s services, you accept and agree to be bound by the terms and provisions of this agreement.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Use License
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                Permission is granted to temporarily access the materials (information or software) on Nephilim&apos;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Disclaimer
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                The materials on Nephilim&apos;s website are provided on an &apos;as is&apos; basis. Nephilim makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Limitations
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                In no event shall Nephilim Technologies Pvt Ltd or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Nephilim&apos;s website.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Privacy Policy
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                Your privacy is important to us. Please review our Privacy Policy, which also governs the Site, to understand our practices.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Contact Information
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                Questions about the Terms of Service should be sent to us at support@nephilim.co.in.
              </Text>
            </Box>
          </VStack>
        </ModalBody>

        <ModalFooter
          borderTop="1px solid rgba(255, 255, 255, 0.08)"
          py={4}
          px={padding}
        >
          <Button
            bg="rgba(255, 255, 255, 0.08)"
            border="1px solid rgba(255, 255, 255, 0.14)"
            color="white"
            _hover={{
              bg: 'rgba(56, 189, 248, 0.16)',
              borderColor: 'rgba(56, 189, 248, 0.45)',
            }}
            onClick={onClose}
            borderRadius="full"
            px={6}
            size="sm"
          >
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
