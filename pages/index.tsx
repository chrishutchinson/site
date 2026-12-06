import { GetStaticProps } from "next";
import Image from "next/image";
import NextLink from "next/link";
import { Box, Flex, Heading, Link, Text } from "theme-ui";
import { ExternalPost, getAllDocuments, Post, Weeknote } from "../api/prismic";
import { Page } from "../components/Page";
import { PostList } from "../components/post-cards/PostList";
import { externalLinks } from "../data/links";

type Content = Array<
  | { type: "weeknote"; document: Weeknote }
  | { type: "post"; document: Post }
  | { type: "externalPost"; document: ExternalPost }
>;

const Home: React.FC<{ content: Content }> = ({ content }) => {
  return (
    <Page bare>
      <Heading
        as="h1"
        sx={{
          fontSize: [7, 8],
          letterSpacing: "-0.04em",
          lineHeight: 1,
        }}
      >
        Chris Hutchinson
      </Heading>
      <Text
        as="p"
        sx={{
          mt: "14px",
          fontSize: 4,
          color: "muted",
          textWrap: "balance",
        }}
      >
        Engineer and start-up CTO, based in Edinburgh.
      </Text>

      <Box
        sx={{
          position: "relative",
          mt: 32,
          width: "min(360px, 100%)",
          aspectRatio: "4 / 5",
          // Rounded at the top only; the bottom fades out, so it has no edge to round.
          borderRadius: "24px 24px 0 0",
          overflow: "hidden",
          maskImage: "linear-gradient(to bottom, #000 55%, transparent 96%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 55%, transparent 96%)",
        }}
      >
        <Image
          src="/photography/DSCF5996.jpeg"
          alt="Chris, photographing himself in an old mirror on a green stairwell"
          fill
          sizes="360px"
          priority
          style={{ objectFit: "cover", objectPosition: "38% 78%" }}
        />
      </Box>

      <Heading
        as="h2"
        sx={{
          mt: 40,
          fontSize: "15.5px",
          lineHeight: 1.4,
          fontWeight: "semibold",
          letterSpacing: "-0.005em",
          textWrap: "balance",
        }}
      >
        I work out what's worth building, then build it properly, and quickly.
      </Heading>

      <Box
        sx={{
          mt: 12,
          display: "grid",
          gridTemplateColumns: ["minmax(0, 1fr)", "repeat(2, minmax(0, 1fr))"],
          gap: ["10px", "0 32px"],
          "p + p": { mt: "10px" },
          strong: { fontWeight: "semibold" },
        }}
      >
        <Box>
          <Text as="p">
            <strong>Until recently</strong> I was CTO at{" "}
            <NextLink href="/cv/hutora" passHref legacyBehavior>
              <Link>Hutora</Link>
            </NextLink>
            , an HR tech start-up. I wrote the first code, then spent as much
            time with customers as with the codebase: on discovery calls, in
            sales meetings, deploying alongside them, and deciding what we'd
            build next.
          </Text>
          <Text as="p">
            Hutora ran out of runway in 2026. I'd do it again. I got good at
            making calls with half the information, and at hearing what a
            customer needs underneath what they ask for.
          </Text>
        </Box>
        <Box>
          <Text as="p">
            <strong>How I work now:</strong> agents write a lot of my code. That
            leaves my time for judgement: what's worth building, whether it's
            any good, and the parts that have to be right first time, like
            architecture and security.
          </Text>
          <Text as="p">
            <strong>Before Hutora</strong> I was head of technology at{" "}
            <NextLink href="/cv/learnerbly" passHref legacyBehavior>
              <Link>Learnerbly</Link>
            </NextLink>
            , led the Hackney Council work at{" "}
            <NextLink href="/cv/made-tech" passHref legacyBehavior>
              <Link>Made Tech</Link>
            </NextLink>
            , and spent six years at{" "}
            <NextLink href="/cv/the-times" passHref legacyBehavior>
              <Link>The Times</Link>
            </NextLink>
            , from newsroom graphics to launching Times Radio.
          </Text>
          <Text as="p">
            <strong>On the side</strong> I'm building{" "}
            <Link href="/pal">Pal</Link>, a home for the apps I make with AI,
            and I shoot{" "}
            <NextLink href="/photography" passHref legacyBehavior>
              <Link>street photography</Link>
            </NextLink>{" "}
            around Edinburgh.
          </Text>
        </Box>
      </Box>

      <Flex sx={{ mt: 32, gap: "10px", flexWrap: "wrap" }}>
        <Link
          href="mailto:hello@chrishutchinson.me"
          sx={{ variant: "buttons.primary" }}
        >
          Email me
        </Link>
        <Link href={externalLinks.linkedin} sx={{ variant: "buttons.outline" }}>
          LinkedIn
        </Link>
        <Link href={externalLinks.github} sx={{ variant: "buttons.outline" }}>
          GitHub
        </Link>
      </Flex>
      <Text as="p" sx={{ mt: 18, fontSize: 1, color: "muted" }}>
        I'm looking for what's next in 2027. If you're building something early,
        I'd like to hear about it.
      </Text>

      <Box as="section" sx={{ mt: [56, 72] }}>
        <Flex
          sx={{
            justifyContent: "space-between",
            alignItems: "baseline",
            mb: 2,
          }}
        >
          <Heading
            as="h2"
            sx={{ fontSize: "15.5px", fontWeight: "semibold", lineHeight: 1.4 }}
          >
            Writing
          </Heading>
          <NextLink href="/journal" passHref legacyBehavior>
            <Link variant="nav" sx={{ fontSize: 1 }}>
              All writing
            </Link>
          </NextLink>
        </Flex>
        <PostList items={content} />
      </Box>
    </Page>
  );
};

export default Home;

export const getStaticProps: GetStaticProps = async () => {
  const content = await getAllDocuments({ count: 5 });

  return {
    props: {
      content,
    },
    revalidate: 60,
  };
};
