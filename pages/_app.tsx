/** @jsxImportSource theme-ui */

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AppProps } from "next/app";
import { ThemeUIProvider } from "theme-ui";

import theme from "../theme";

const CustomApp = ({ Component, pageProps }: AppProps) => {
  return (
    <ThemeUIProvider theme={theme}>
      <Analytics />
      <Component {...pageProps} />
      <SpeedInsights />
    </ThemeUIProvider>
  );
};

export default CustomApp;
