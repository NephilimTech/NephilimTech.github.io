import { useState } from 'react'
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Image,
  Flex,
  useDisclosure,
  Button,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { SectionModal } from './SectionModal'
import { GrainEffect } from './GrainEffect'
import type { DomainConfig, DomainItem } from '../data/domains'

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`

interface DomainSectionProps {
  domain: DomainConfig
}

export const DomainSection = ({ domain }: DomainSectionProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [selectedSection, setSelectedSection] = useState<DomainItem | null>(null)

  const handleLearnMore = (section: DomainItem) => {
    setSelectedSection(section)
    onOpen()
  }

  return (
    <Box id={domain.id} pt={{ base: '10px', md: '15px' }} bg="transparent" scrollMarginTop={{ base: 'calc(9vh)', md: 'calc(9vh)' }}>
      <Box
        borderRadius={{ base: '15px', md: '25px' }}
        overflow="hidden"
        minH="100vh"
        position="relative"
        bgGradient="linear(135deg, #4e4e4eff 0%, #171b1dff 100%)"
      >
        {/* Grain Effect Overlay */}
        <GrainEffect />
        <Container
          maxW="container.xl"
          py={{ base: 12, md: 16 }}
          px={{ base: 4, md: 6 }}
        >
          <VStack spacing={{ base: 10, md: 12 }}>
            {/* Section Header */}
            <Box
              width="100%"
              textAlign={domain.align}
              animation={`${fadeIn} 0.8s ease-out`}
            >
              <Heading
                as="h2"
                size={{ base: '2xl', md: '3xl' }}
                mb={6}
                bgGradient={domain.accentGradient}
                bgClip="text"
                fontWeight="bold"
              >
                {domain.title}
              </Heading>

              <Box
                width={{ base: "60px", md: "80px" }}
                height="4px"
                bgGradient={domain.accentGradient}
                mr={domain.align === 'left' ? 'auto' : undefined}
                ml={domain.align === 'right' ? 'auto' : undefined}
                mb={8}
                borderRadius="full"
              />

              <Text
                fontSize={{ base: 'md', md: 'lg' }}
                color={domain.summaryColor}
                lineHeight={1.8}
                maxW="4xl"
                mx="auto"
                mb={8}
              >
                {domain.summary}
              </Text>
            </Box>

            {/* Domain items */}
            <VStack spacing={{ base: 8, md: 12 }} width="100%">
              {domain.items.map((section, index) => (
                <Box
                  key={section.id}
                  width="100%"
                  transition="all 0.3s ease"
                  animation={`${fadeIn} 0.8s ease-out`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <Flex
                    direction={{ base: 'column', md: index % 2 === 0 ? 'row' : 'row-reverse' }}
                    align="center"
                    justify="space-between"
                    gap={{ base: 6, md: 10 }}
                  >
                    {/* Image Section */}
                    <Box
                      flex={{ base: 1, md: 1 }}
                      minH={{ base: '200px', md: '300px' }}
                      h={{ base: '300px', md: '400px' }}
                      bg="gray.100"
                      position="relative"
                      overflow="hidden"
                      borderRadius={{ base: '16px', md: '24px' }}
                    >
                      <Image
                        src={section.image}
                        alt={section.imageAlt}
                        loading="lazy"
                        width="100%"
                        height="100%"
                        objectFit="cover"
                      />
                    </Box>

                    {/* Text Section */}
                    <Box
                      flex={{ base: 1, md: 1 }}
                      p={{ base: 6, md: 10 }}
                      display="flex"
                      flexDirection="column"
                      justifyContent="center"
                    >
                      <VStack align="start" spacing={4}>
                        <Text
                          fontSize="xs"
                          fontWeight="bold"
                          color={domain.accentColor}
                          textTransform="uppercase"
                          letterSpacing="widest"
                        >
                          {section.category}
                        </Text>

                        <Heading
                          as="h3"
                          size={{ base: 'lg', md: 'xl' }}
                          bgGradient={domain.accentGradient}
                          bgClip="text"
                          fontWeight="bold"
                        >
                          {section.title}
                        </Heading>

                        <Text
                          fontSize="sm"
                          fontWeight="bold"
                          color="gray.300"
                          textTransform="uppercase"
                          letterSpacing="wide"
                        >
                          {section.subtitle}
                        </Text>

                        <Button
                          variant="link"
                          color={domain.accentColor}
                          fontWeight="semibold"
                          mt={2}
                          onClick={() => handleLearnMore(section)}
                        >
                          Click to learn more →
                        </Button>
                      </VStack>
                    </Box>
                  </Flex>
                </Box>
              ))}
            </VStack>
          </VStack>
        </Container>
      </Box>

      {/* Section Modal */}
      <SectionModal
        isOpen={isOpen}
        onClose={onClose}
        title={selectedSection?.title ?? domain.title}
        content={selectedSection?.description}
        category={selectedSection?.category}
        gradient={domain.modalGradient}
      />
    </Box>
  )
}