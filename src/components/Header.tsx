import { Box, Text } from "@chakra-ui/react";

export const Header: React.FC = () => {
  return (
    <Box
      as="header"
      bg="teal.500"
      p={4}
      color="white"
      textAlign="center"
      boxShadow="md"
    >
      <Text fontSize="xl" fontWeight="bold">
        シンプル家計簿
      </Text>
    </Box>
  );
};
