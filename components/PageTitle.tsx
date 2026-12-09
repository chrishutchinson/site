import { ReactNode } from "react";
import { Box, Heading, Text } from "theme-ui";

// The top of an inner page: a large, tight title and one muted line under it.
export const PageTitle: React.FC<{
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: ReactNode;
}> = ({ title, intro, eyebrow }) => {
  return (
    <Box as="header">
      {eyebrow && (
        <Text as="p" sx={{ fontSize: 1, color: "muted", mb: 2 }}>
          {eyebrow}
        </Text>
      )}
      <Heading
        as="h1"
        sx={{
          fontSize: [6, 7],
          letterSpacing: "-0.035em",
          lineHeight: 1.1,
          textWrap: "balance",
        }}
      >
        {title}
      </Heading>
      {intro && (
        <Text
          as="p"
          sx={{ mt: "14px", fontSize: 4, color: "muted", textWrap: "pretty" }}
        >
          {intro}
        </Text>
      )}
    </Box>
  );
};
