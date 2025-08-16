import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Badge,
  useColorModeValue,
} from "@chakra-ui/react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Head from "next/head";
import { useAccount } from "wagmi";

export default function Home() {
  const { isConnected } = useAccount();
  const bgColor = useColorModeValue("gray.50", "gray.900");

  return (
    <>
      <Head>
        <title>Decentralized Game Store</title>
        <meta name="description" content="Give game ownership back to the players" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Box minH="100vh" bg={bgColor}>
        <Container maxW="container.xl" py={8}>
          <VStack spacing={8} align="stretch">
            {/* Header */}
            <HStack justify="space-between" align="center">
              <VStack align="start" spacing={2}>
                <Heading size="xl" color="blue.500">
                  🎮 Decentralized Game Store
                </Heading>
                <Badge colorScheme="green" fontSize="sm">
                  Powered by Flow EVM
                </Badge>
              </VStack>
              <ConnectButton />
            </HStack>

            {/* Hero Section */}
            <Box
              textAlign="center"
              py={16}
              px={8}
              bg={useColorModeValue("white", "gray.800")}
              borderRadius="lg"
              shadow="md"
            >
              <VStack spacing={6}>
                <Heading size="2xl" maxW="600px">
                  True Digital Game Ownership
                </Heading>
                <Text fontSize="xl" color="gray.600" maxW="800px">
                  Buy games as NFTs, own them forever. No censorship, no platform lock-in, 
                  and the freedom to resell. Your games, your rules.
                </Text>
                
                {isConnected ? (
                  <VStack spacing={4}>
                    <Text color="green.500" fontSize="lg" fontWeight="semibold">
                      ✅ Wallet Connected - Ready to explore!
                    </Text>
                    <HStack spacing={4}>
                      <Button colorScheme="blue" size="lg">
                        Browse Games (TODO)
                      </Button>
                      <Button variant="outline" size="lg">
                        My Library (TODO)
                      </Button>
                    </HStack>
                  </VStack>
                ) : (
                  <Text color="orange.500" fontSize="lg">
                    Connect your wallet to get started
                  </Text>
                )}
              </VStack>
            </Box>

            {/* Features Preview */}
            <VStack spacing={4} align="stretch">
              <Heading size="lg" textAlign="center">
                Coming Soon - MVP Features
              </Heading>
              
              <HStack spacing={6} justify="center" wrap="wrap">
                <FeatureCard
                  title="🛍️ Game Store"
                  description="Browse and purchase games as NFTs"
                  status="TODO"
                />
                <FeatureCard
                  title="📚 Game Library"
                  description="View and download your owned games"
                  status="TODO"
                />
                <FeatureCard
                  title="📤 Publisher Portal"
                  description="Upload and sell your games"
                  status="TODO"
                />
              </HStack>
            </VStack>
          </VStack>
        </Container>
      </Box>
    </>
  );
}

function FeatureCard({ title, description, status }: { 
  title: string; 
  description: string; 
  status: string; 
}) {
  return (
    <Box
      p={6}
      bg={useColorModeValue("white", "gray.800")}
      borderRadius="lg"
      shadow="md"
      maxW="300px"
      textAlign="center"
    >
      <VStack spacing={3}>
        <Text fontSize="2xl">{title}</Text>
        <Text color="gray.600">{description}</Text>
        <Badge colorScheme="orange">{status}</Badge>
      </VStack>
    </Box>
  );
}
