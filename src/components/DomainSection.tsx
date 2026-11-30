import { useState } from 'react'
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Image,
  Text,
  useDisclosure,
  usePrefersReducedMotion,
  VStack,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { ArrowRight } from 'lucide-react'
import { SectionModal } from './SectionModal'
import type { DomainConfig, DomainItem } from '../data/domains'

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`

interface DomainSectionProps {
  domain: DomainConfig
}

export const DomainSection = ({ domain }: DomainSectionProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const prefersReduced = usePrefersReducedMotion()
  const [selectedItem, setSelectedItem] = useState<DomainItem | null>(null)

  const handleLearnMore = (item: DomainItem) => {
    setSelectedItem(item)
    onOpen()
  }

  return (
    <Box
      id={domain.id}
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
        {/* Subtle domain-tinted ambient glow */}
        <Box
          position="absolute"
          top="-120px"
          right="-120px"
          width="380px"
          height="380px"
          borderRadius="full"
          bg={`radial-gradient(circle, ${domain.accentGlow} 0%, transparent 70%)`}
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
          <VStack spacing={{ base: 8, md: 10 }} align="stretch">
            {/* Section Header */}
            <Box
              width="100%"
              textAlign="left"
              animation={!prefersReduced ? `${fadeIn} 0.7s ease-out` : undefined}
            >
              <Text
                fontSize="xs"
                fontWeight="bold"
                color={domain.accentColor}
                textTransform="uppercase"
                letterSpacing="0.16em"
                mb={3}
              >
                {domain.pillarLabel}
              </Text>

              <Heading
                as="h2"
                size={{ base: 'xl', md: '2xl' }}
                mb={4}
                bgGradient={domain.accentGradient}
                bgClip="text"
                fontWeight="bold"
                letterSpacing="-0.02em"
              >
                {domain.title}
              </Heading>

              <Box
                width={{ base: '56px', md: '72px' }}
                height="3px"
                bgGradient={domain.accentGradient}
                mb={5}
                borderRadius="full"
              />

              <Text
                fontSize={{ base: 'md', md: 'lg' }}
                color="gray.300"
                lineHeight={1.75}
                maxW="3xl"
              >
                {domain.summary}
              </Text>
            </Box>

            {/* Domain Product Cards */}
            <VStack spacing={{ base: 6, md: 8 }} align="stretch">
              {domain.items.map((item, index) => {
                const startRight = domain.initialMediaSide === 'right'
                const isReversed = startRight ? index % 2 === 0 : index % 2 === 1

                return (
                  <Box
                    key={item.id}
                    width="100%"
                    bg="rgba(9, 13, 22, 0.58)"
                    border="1px solid rgba(255, 255, 255, 0.08)"
                    borderRadius={{ base: '14px', md: '20px' }}
                    p={{ base: 4, md: 6 }}
                    transition="border-color 0.25s ease, transform 0.25s ease"
                    _hover={{
                      borderColor: `${domain.accentColor}55`,
                    }}
                    animation={!prefersReduced ? `${fadeIn} 0.7s ease-out` : undefined}
                    style={
                      !prefersReduced
                        ? { animationDelay: `${index * 0.12}s` }
                        : undefined
                    }
                  >
                    <Flex
                      direction={{
                        base: 'column',
                        md: isReversed ? 'row-reverse' : 'row',
                      }}
                      align="center"
                      justify="space-between"
                      gap={{ base: 6, md: 8 }}
                    >
                      {/* Media Frame */}
                      <Box
                        flex="1"
                        width="100%"
                        h={{ base: '240px', sm: '280px', md: '340px' }}
                        bg="blackAlpha.600"
                        border="1px solid rgba(255, 255, 255, 0.08)"
                        borderRadius={{ base: '12px', md: '16px' }}
                        overflow="hidden"
                        p={{ base: 2, md: 3 }}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          width="100%"
                          height="100%"
                          objectFit="contain"
                          borderRadius="8px"
                          loading="lazy"
                        />
                      </Box>

                      {/* Content Column */}
                      <Box
                        flex="1"
                        width="100%"
                        px={{ base: 2, md: 4 }}
                        py={{ base: 1, md: 2 }}
                        display="flex"
                        flexDirection="column"
                        justifyContent="center"
                      >
                        <VStack align="start" spacing={4}>
                          <HStack
                            spacing={2}
                            px={3}
                            py={1}
                            borderRadius="full"
                            bg={`${domain.accentColor}16`}
                            border="1px solid"
                            borderColor={`${domain.accentColor}44`}
                          >
                            <Box
                              w="6px"
                              h="6px"
                              borderRadius="full"
                              bg={domain.accentColor}
                            />
                            <Text
                              fontSize="xs"
                              fontWeight="semibold"
                              color={domain.accentColor}
                              textTransform="uppercase"
                              letterSpacing="0.1em"
                            >
                              {item.category}
                            </Text>
                          </HStack>

                          <Heading
                            as="h3"
                            size={{ base: 'md', md: 'lg' }}
                            color="gray.50"
                            fontWeight="bold"
                            lineHeight={1.25}
                          >
                            {item.title}
                          </Heading>

                          <Text
                            fontSize={{ base: 'sm', md: 'md' }}
                            color="gray.300"
                            lineHeight={1.65}
                            fontWeight="normal"
                          >
                            {item.subtitle}
                          </Text>

                          <Button
                            size="sm"
                            variant="outline"
                            borderRadius="full"
                            px={5}
                            py={4}
                            mt={1}
                            color={domain.accentColor}
                            borderColor={`${domain.accentColor}55`}
                            bg={`${domain.accentColor}12`}
                            fontWeight="semibold"
                            rightIcon={<ArrowRight size={15} />}
                            _hover={{
                              bg: `${domain.accentColor}26`,
                              borderColor: domain.accentColor,
                              transform: 'translateX(2px)',
                            }}
                            transition="all 0.2s ease"
                            onClick={() => handleLearnMore(item)}
                          >
                            Learn more
                          </Button>
                        </VStack>
                      </Box>
                    </Flex>
                  </Box>
                )
              })}
            </VStack>
          </VStack>
        </Container>
      </Box>

      {/* Section Modal */}
      <SectionModal
        isOpen={isOpen}
        onClose={onClose}
        title={selectedItem?.title ?? domain.title}
        content={selectedItem?.description}
        category={selectedItem?.category}
        accentColor={domain.accentColor}
        gradient={domain.accentGradient}
      />
    </Box>
  )
}
