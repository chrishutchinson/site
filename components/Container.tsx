import { PropsWithChildren } from "react";
import { Box, Theme, ThemeUIStyleObject } from "theme-ui";

// The page already sets the column; this is just a box for page content.
export const Container: React.FC<
  PropsWithChildren<{
    sx?: ThemeUIStyleObject<Theme<{}>>;
  }>
> = ({ children, sx }) => {
  return <Box sx={sx}>{children}</Box>;
};
