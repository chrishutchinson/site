import { Elements, HTMLSerializer } from "prismic-reactjs";
import React from "react";
import { Box, Link, Text } from "theme-ui";

import { Image } from "../components/content-blocks/Image";
import { linkResolver } from "./link-resolver";

export const htmlSerializer: HTMLSerializer<React.ReactNode> = (
  type,
  element,
  content,
  children,
  key,
) => {
  switch (type) {
    case Elements.paragraph:
      return (
        <Box
          key={key}
          sx={{
            marginBottom: "1.1em",
          }}
        >
          <style jsx global>{`
            .inline-code {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 0.9em;
            }
          `}</style>
          <Text as="p" variant="article">
            {children}
          </Text>
        </Box>
      );

    case Elements.image:
      return (
        <Box
          sx={{
            marginTop: 32,
            marginBottom: 32,
          }}
        >
          <Image
            key={key}
            url={element.url}
            alt={element.alt}
            dimensions={element.dimensions}
          />
        </Box>
      );

    case Elements.hyperlink:
      const isExternal =
        element.data.url.includes("https://") ||
        element.data.url.includes("http://");

      return (
        <Link
          key={key}
          href={element.data.url || linkResolver(element.data)}
          target={element.data.target}
          rel={isExternal ? "noopener" : undefined}
        >
          {children}
          {isExternal && (
            <Box as="span" sx={{ color: "muted" }} aria-hidden="true">
              {"\u00a0"}↗
            </Box>
          )}
        </Link>
      );

    case Elements.preformatted:
      return (
        <Text
          as="pre"
          variant="article"
          sx={{
            marginBottom: "1.1em",
            width: "100%",
            overflow: "auto",
            fontFamily: "monospace",
            fontSize: 2,
            lineHeight: 1.6,
            bg: "surface",
            borderRadius: 12,
            p: 3,
          }}
        >
          {children}
        </Text>
      );

    case Elements.list:
      return (
        <Box
          as="ul"
          key={key}
          sx={{
            marginBottom: "1.1em",
            pl: "1.25em",
          }}
        >
          {children}
        </Box>
      );

    case Elements.listItem:
      return (
        <Box
          as="li"
          key={key}
          sx={{
            marginBottom: 1,
          }}
        >
          <style jsx global>{`
            .inline-code {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 0.9em;
            }
          `}</style>
          <Text as="span" variant="article">
            {children}
          </Text>
        </Box>
      );

    default:
      return null;
  }
};
