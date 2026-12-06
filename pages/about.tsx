import NextLink from "next/link";
import { Flex, Link, Text } from "theme-ui";
import { Page } from "../components/Page";
import { PageTitle } from "../components/PageTitle";
import { externalLinks } from "../data/links";

export default function AboutPage() {
  return (
    <Page title="About">
      <PageTitle
        title="Hey, I'm Chris."
        intro="A human and engineer living in Edinburgh, Scotland."
      />
      <Flex
        sx={{
          mt: 32,
          flexDirection: "column",
          gap: "1.1em",
        }}
      >
        <Text variant="article">
          I have been making computers do things for a long time, and I write
          about it on this blog, as well as occasionally on my{" "}
          <NextLink href={externalLinks.substack} passHref legacyBehavior>
            <Link>Substack</Link>
          </NextLink>
          .
        </Text>

        <Text variant="article">
          I've previously worked on{" "}
          <NextLink href="/cv/learnerbly" passHref legacyBehavior>
            <Link>L&D products for knowledge businesses</Link>
          </NextLink>
          , on{" "}
          <NextLink href="/cv/made-tech" passHref legacyBehavior>
            <Link>local and central government</Link>
          </NextLink>{" "}
          projects, and in{" "}
          <NextLink href="/cv/the-times" passHref legacyBehavior>
            <Link>media</Link>
          </NextLink>
          . Most recently I was CTO at{" "}
          <NextLink href="/cv/hutora" passHref legacyBehavior>
            <Link>Hutora</Link>
          </NextLink>
          , an HR tech start-up, where I wrote the first code and spent as much
          time with customers as with the codebase. We ran out of runway in
          2026, and I'm now looking for what's next.
        </Text>

        <Text variant="article">
          I also love to build things for myself – usually, but not exclusively,
          for fun rather than function – including a{" "}
          <NextLink
            href={externalLinks.raspberryPiTrainDepartureScreenArticle}
            passHref
            legacyBehavior
          >
            <Link>miniature UK train departure screen</Link>
          </NextLink>{" "}
          (
          <NextLink
            href={externalLinks.raspberryPiTrainDepartureScreenRepo}
            passHref
            legacyBehavior
          >
            <Link>GitHub</Link>
          </NextLink>
          ), and{" "}
          <NextLink
            href={externalLinks.christmasTreePainterLightsRepo}
            passHref
            legacyBehavior
          >
            <Link>an app for "painting" your Christmas tree lights</Link>
          </NextLink>
          . I'm actively working on building a household Star Wars-inspired
          droid, and{" "}
          <Link href="/pal">
            an iOS app that's home for all the tools I've built for myself
          </Link>
          .
        </Text>

        <Text variant="article">
          I'm a <Link href="/photography">casual photographer</Link> too,
          shooting mostly street and nature photography in and around Edinburgh,
          as well as on my travels.
        </Text>

        <Text variant="article">
          If you'd like to get in touch, you can email me at{" "}
          <Link href="mailto:hello@chrishutchinson.me">
            hello@chrishutchinson.me
          </Link>{" "}
          or message me on{" "}
          <NextLink href={externalLinks.linkedin} passHref legacyBehavior>
            <Link>LinkedIn</Link>
          </NextLink>
          . Whether it's about something I've written, one of my projects, or
          just to say hi, please do reach out if you're thinking about it –
          hearing from readers and fellow makers is part of why I do all this!
        </Text>

        <Text variant="article">
          I do have one favour to ask of you – I'm prioritising reading more
          books over the next twelve months (fiction, non-fiction – I'm not
          fussy!), so if you have any recommendations, please do send them my
          way!
        </Text>
      </Flex>
    </Page>
  );
}
