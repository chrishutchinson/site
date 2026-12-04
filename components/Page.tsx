import { useRouter } from "next/dist/client/router";
import Head from "next/head";
import NextLink from "next/link";
import { PropsWithChildren } from "react";
import { Box, Flex, Link } from "theme-ui";
import { externalLinks } from "../data/links";

const metadata = {
  url: (path = "/") => `https://www.chrishutchinson.me${path}`,
  title: (i) => `${i ? `${i} • ` : ""}Chris Hutchinson`,
  description: (text?: string) =>
    text
      ? text
      : "Chris Hutchinson is an Edinburgh-based engineer and casual photographer.",
  image: () => "/share-image.png",
};

const nav = [
  { href: "/about", label: "About" },
  { href: "/journal", label: "Writing" },
  { href: "/photography", label: "Photography" },
];

const footerLinks = [
  { href: "/pal", label: "Pal" },
  { href: externalLinks.github, label: "GitHub" },
  { href: externalLinks.linkedin, label: "LinkedIn" },
  { href: externalLinks.substack, label: "Substack" },
  { href: "/api/feed.xml", label: "RSS" },
];

const isActive = (pathname: string, href: string) =>
  pathname === href || (href === "/journal" && pathname.startsWith("/journal"));

export const Page: React.FC<
  PropsWithChildren<{
    title?: string;
    description?: string;
    /** The home page introduces itself, so it hides the header. */
    bare?: boolean;
  }>
> = ({ title, description, bare = false, children }) => {
  const router = useRouter();

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <title>{metadata.title(title)}</title>
        <meta name="description" content={metadata.description(description)} />
        <meta property="og:url" content={metadata.url(router.asPath)} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={metadata.title(title)} />
        <meta
          property="og:description"
          content={metadata.description(description)}
        />
        <meta property="og:image" content={metadata.image()} />
        <meta property="twitter:card" content="summary"></meta>
        <meta property="twitter:site" content="chrishutchinson"></meta>
        <meta property="twitter:image" content={metadata.image()} />

        <link
          rel="alternate"
          type="application/rss+xml"
          title="Chris Hutchinson (Journal)"
          href={metadata.url("/api/feed.xml")}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Chris Hutchinson (Journal) [Deprecated]"
          href={metadata.url("/api/journal/feed.xml")}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Chris Hutchinson (Weeknotes) [Deprecated]"
          href={metadata.url("/api/weeknotes/feed.xml")}
        />
      </Head>

      <Flex
        sx={{
          minHeight: "100vh",
          flexDirection: "column",
          pl: "max(20px, env(safe-area-inset-left, 0px))",
          pr: "max(20px, env(safe-area-inset-right, 0px))",
        }}
      >
        {!bare && (
          <Flex
            as="header"
            sx={{
              width: "100%",
              maxWidth: "column",
              mx: "auto",
              pt: [24, 32],
              justifyContent: "space-between",
              alignItems: "baseline",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <NextLink href="/" passHref legacyBehavior>
              <Link
                variant="plain"
                sx={{ fontWeight: "heading", letterSpacing: "-0.02em" }}
              >
                Chris Hutchinson
              </Link>
            </NextLink>
            <Flex as="nav" sx={{ gap: [3, 20], fontSize: 2 }}>
              {nav.map(({ href, label }) => (
                <NextLink key={href} href={href} passHref legacyBehavior>
                  <Link
                    variant="nav"
                    aria-current={
                      isActive(router.pathname, href) ? "page" : undefined
                    }
                    sx={{
                      '&[aria-current="page"]': { color: "text" },
                    }}
                  >
                    {label}
                  </Link>
                </NextLink>
              ))}
            </Flex>
          </Flex>
        )}

        <Box
          as="main"
          sx={{
            flex: 1,
            width: "100%",
            maxWidth: "column",
            mx: "auto",
            pt: bare ? [32, 48] : [32, 40],
          }}
        >
          {children}
        </Box>

        <Flex
          as="footer"
          sx={{
            width: "100%",
            maxWidth: "column",
            mx: "auto",
            mt: [64, 96],
            pb: 24,
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            fontSize: 0,
            color: "muted",
          }}
        >
          <Flex
            as="nav"
            aria-label="Elsewhere"
            sx={{ gap: 3, flexWrap: "wrap", justifyContent: "center" }}
          >
            {(bare ? [...nav, ...footerLinks] : footerLinks).map(
              ({ href, label }) => (
                <NextLink key={href} href={href} passHref legacyBehavior>
                  <Link variant="nav">{label}</Link>
                </NextLink>
              ),
            )}
          </Flex>
          <Box>Chris Hutchinson, Edinburgh. {new Date().getFullYear()}</Box>
        </Flex>
      </Flex>
    </>
  );
};
