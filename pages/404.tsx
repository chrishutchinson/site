import NextLink from "next/link";
import { Link, Text } from "theme-ui";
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
      <Text as="p" sx={{ mt: 24 }}>
        <NextLink href="/" passHref legacyBehavior>
          <Link>Go to the home page</Link>
        </NextLink>
      </Text>
    </Page>
  );
}
