import { Box } from "theme-ui";

export const Divider = () => {
  return (
    <Box
      as="hr"
      sx={{
        border: 0,
        height: "1px",
        bg: "line",
        width: 64,
        mx: "auto",
        my: 40,
      }}
    />
  );
};
