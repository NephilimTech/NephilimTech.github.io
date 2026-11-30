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

interface PrivacyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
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
          Privacy Policy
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
                Information We Collect
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                We collect information you provide directly to us, such as when you contact us for support or inquire about our services. This may include your name, email address, and any other information you choose to provide.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                How We Use Your Information
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                We use the information we collect to provide, maintain, and improve our services, process requests, and communicate with you about our products, services, and research updates.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Information Sharing
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this privacy policy or as required by law.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Data Security
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </Text>
            </Box>

            <Box>
              <Heading size="xs" color="#38bdf8" textTransform="uppercase" letterSpacing="wider" mb={1.5}>
                Contact Us
              </Heading>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.300" lineHeight={1.7}>
                If you have any questions about this Privacy Policy, please contact us at support@nephilim.co.in.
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
