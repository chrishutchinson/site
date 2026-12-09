import NextLink from "next/link";
import { Flex, Link, Text } from "theme-ui";
import { Page } from "../components/Page";
import { PageTitle } from "../components/PageTitle";

export default function NotFound() {
  return (
    <Page title="Page not found">
      <PageTitle
        eyebrow="404"
        title="There's nothing here."
        intro="The page may have moved, or the link may be wrong."
      />
      <Flex sx={{ mt: 32, gap: "10px", flexWrap: "wrap" }}>
        <NextLink href="/" passHref legacyBehavior>
          <Link sx={{ variant: "buttons.primary" }}>Go to the home page</Link>
        </NextLink>
        <NextLink href="/journal" passHref legacyBehavior>
          <Link sx={{ variant: "buttons.outline" }}>Read my writing</Link>
        </NextLink>
      </Flex>
      <Text as="p" sx={{ mt: 18, fontSize: 1, color: "muted" }}>
        If you followed a link here from somewhere on this site, email{" "}
        <Link href="mailto:hello@chrishutchinson.me">
          hello@chrishutchinson.me
        </Link>{" "}
        and I'll fix it.
      </Text>
    </Page>
  );
}
