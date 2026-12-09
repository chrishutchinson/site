import { useRouter } from "next/dist/client/router";
import Head from "next/head";
import NextLink from "next/link";
import { PropsWithChildren } from "react";
import { Box, Flex, Link } from "theme-ui";
import { externalLinks } from "../data/links";

const SITE_NAME = "Chris Hutchinson";
const PRODUCTION_ORIGIN = "https://www.chrishutchinson.me";

// Share images need absolute URLs. Vercel previews point at themselves, so
// their share cards can be checked before anything goes live.
const origin =
  process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" &&
  process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : PRODUCTION_ORIGIN;

export type ShareImage = { url: string; alt: string };

const metadata = {
  url: (path = "/") => `${PRODUCTION_ORIGIN}${path}`,
  title: (i?: string) => `${i ? `${i} • ` : ""}${SITE_NAME}`,
  description: (text?: string) =>
    text
      ? text
      : "Chris Hutchinson is an engineer and product builder in Edinburgh.",
  image: {
    url: "/share-image.png",
    alt: "Chris Hutchinson, engineer and product builder",
  } as ShareImage,
};

const absolute = (url: string) => (url.startsWith("http") ? url : origin + url);

const nav = [
  { href: "/about", label: "About" },
  { href: "/journal", label: "Writing" },
  { href: "/photography", label: "Photography" },
];

const footerLinks = [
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
    /** "article" for writing; everything else is a page of the website. */
    type?: "website" | "article";
    publishedAt?: string;
    image?: ShareImage;
  }>
> = ({
  title,
  description,
  bare = false,
  type = "website",
  publishedAt,
  image = metadata.image,
  children,
}) => {
  const router = useRouter();
  const path = router.asPath.split(/[?#]/)[0];
  const isNotFound = router.pathname === "/404";

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <title>{metadata.title(title)}</title>
        <meta name="description" content={metadata.description(description)} />
        {isNotFound ? (
          <meta name="robots" content="noindex" />
        ) : (
          <link rel="canonical" href={metadata.url(path)} />
        )}
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:url" content={metadata.url(path)} />
        <meta property="og:type" content={type} />
        <meta property="og:title" content={title ?? SITE_NAME} />
        <meta
          property="og:description"
          content={metadata.description(description)}
        />
        <meta property="og:image" content={absolute(image.url)} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={image.alt} />
        {type === "article" && publishedAt && (
          <meta property="article:published_time" content={publishedAt} />
        )}
        {type === "article" && (
          <meta property="article:author" content={SITE_NAME} />
        )}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@chrishutchinson" />
        <meta name="twitter:creator" content="@chrishutchinson" />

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

      <Link
        href="#content"
        sx={{
          variant: "buttons.primary",
          position: "absolute",
          top: 12,
          left: 12,
          zIndex: 10,
          transform: "translateY(-200%)",
          ":focus": { transform: "none" },
        }}
      >
        Skip to content
      </Link>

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
            <Flex as="nav" aria-label="Main" sx={{ gap: [3, 20], fontSize: 2 }}>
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
          id="content"
          tabIndex={-1}
          sx={{
            ":focus": { outline: "none" },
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
          <Box>Chris Hutchinson, {new Date().getFullYear()}</Box>
        </Flex>
      </Flex>
    </>
  );
};
