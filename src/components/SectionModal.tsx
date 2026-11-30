import {
  Box,
  Button,
  HStack,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack,
} from '@chakra-ui/react'

interface SectionModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  content?: string
  gradient?: string
  accentColor?: string
  category?: string
}

export const SectionModal = ({
  isOpen,
  onClose,
  title,
  content = 'Additional details will be added here soon. This modal will contain more information about this section.',
  gradient = 'linear(135deg, #e0f2fe 0%, #38bdf8 55%, #0284c7 100%)',
  accentColor = '#38bdf8',
  category,
}: SectionModalProps) => {
  const contentLines = content
    ? content
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
    : []

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      isCentered
      scrollBehavior="inside"
    >
      <ModalOverlay bg="blackAlpha.700" backdropFilter="blur(8px)" />
      <ModalContent
        maxW={{ base: 'calc(100vw - 24px)', md: '2xl' }}
        borderRadius={{ base: '16px', md: '24px' }}
        bg="rgba(15, 23, 42, 0.94)"
        backdropFilter="blur(16px)"
        border="1px solid rgba(255, 255, 255, 0.12)"
        boxShadow="0 25px 70px rgba(0, 0, 0, 0.65)"
        color="gray.100"
      >
        <ModalHeader
          pt={6}
          pb={4}
          px={{ base: 5, md: 6 }}
          pr={12}
          borderBottom="1px solid rgba(255, 255, 255, 0.08)"
        >
          {category && (
            <HStack spacing={2} mb={2}>
              <Box
                w="6px"
                h="6px"
                borderRadius="full"
                bg={accentColor}
                flexShrink={0}
              />
              <Text
                fontSize="xs"
                color={accentColor}
                textTransform="uppercase"
                letterSpacing="0.14em"
                fontWeight="bold"
              >
                {category}
              </Text>
            </HStack>
          )}
          <Text
            as="span"
            display="block"
            bgGradient={gradient}
            bgClip="text"
            fontSize={{ base: 'lg', md: '2xl' }}
            fontWeight="bold"
            lineHeight={1.25}
          >
            {title}
          </Text>
        </ModalHeader>

        <ModalCloseButton
          color="gray.300"
          _hover={{ color: 'white', bg: 'whiteAlpha.200' }}
          borderRadius="full"
          top={4}
          right={4}
        />

        <ModalBody py={6} px={{ base: 5, md: 6 }}>
          <VStack spacing={4} align="stretch">
            {contentLines.map((line, idx) => {
              const isBullet = /^[-•]/.test(line)
              const textValue = isBullet ? line.replace(/^[-•]\s*/, '') : line

              if (isBullet) {
                return (
                  <HStack
                    key={`${title}-line-${idx}`}
                    align="start"
                    spacing={3}
                    pl={1}
                  >
                    <Box
                      w="6px"
                      h="6px"
                      borderRadius="full"
                      bg={accentColor}
                      mt="10px"
                      flexShrink={0}
                    />
                    <Text
                      fontSize={{ base: 'sm', md: 'md' }}
                      color="gray.300"
                      lineHeight={1.75}
                    >
                      {textValue}
                    </Text>
                  </HStack>
                )
              }

              return (
                <Text
                  key={`${title}-line-${idx}`}
                  fontSize={{ base: 'sm', md: 'md' }}
                  color="gray.200"
                  lineHeight={1.75}
                >
                  {textValue}
                </Text>
              )
            })}
          </VStack>
        </ModalBody>

        <ModalFooter
          bg="rgba(9, 13, 22, 0.5)"
          borderTop="1px solid rgba(255, 255, 255, 0.08)"
          borderBottomRadius={{ base: '16px', md: '24px' }}
          py={4}
          px={{ base: 5, md: 6 }}
        >
          <Button
            onClick={onClose}
            borderRadius="full"
            px={6}
            size="sm"
            bg={`${accentColor}22`}
            color={accentColor}
            border="1px solid"
            borderColor={`${accentColor}66`}
            _hover={{
              bg: `${accentColor}36`,
              borderColor: accentColor,
            }}
          >
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
