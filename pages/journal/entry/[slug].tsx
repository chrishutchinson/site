import { format } from "date-fns";
import { GetStaticPaths, GetStaticProps } from "next";
import Error from "next/error";
import Head from "next/head";
import { Box, Text } from "theme-ui";

import { useRouter } from "next/router";
import {
  getAllDocumentSlugs,
  getDocument,
  Post,
  Weeknote,
} from "../../../api/prismic";
import { Content } from "../../../components/Content";
import { Page } from "../../../components/Page";
import { PageTitle } from "../../../components/PageTitle";

const Entry: React.FC<
  | {
      type: "post";
      document: Post;
    }
  | {
      type: "weeknote";
      document: Weeknote;
    }
> = ({ type, document }) => {
  const { isFallback } = useRouter();

  if (isFallback) {
    return (
      <Page title="Loading">
        <Text as="p" sx={{ color: "muted" }}>
          Loading…
        </Text>
      </Page>
    );
  }

  if (!document) {
    return <Error statusCode={404} />;
  }

  return (
    <>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "http://schema.org",
            "@type": "BlogPosting",
            url: `https://www.chrishutchinson.me/journal/entry/${document.slug}`,
            headline: type === "post" ? document.headline : document.subheading,
            alternativeHeadline:
              type === "post" ? document.subheading : document.headline,
            dateCreated: document.publishedAt,
            datePublished: document.publishedAt,
            dateModified: document.publishedAt,
            inLanguage: "en-GB",
            isFamilyFriendly: "true",
            copyrightYear: new Date().getFullYear().toString(),
            copyrightHolder: {
              "@type": "Person",
              name: "Chris Hutchinson",
              url: "https://www.chrishutchinson.me",
            },
            author: {
              "@type": "Person",
              name: "Chris Hutchinson",
              url: "https://www.chrishutchinson.me",
            },
          })}
        </script>
      </Head>

      <Page
        title={type === "post" ? document.headline : document.subheading}
        description={type === "post" ? document.subheading : document.headline}
      >
        <PageTitle
          eyebrow={
            <time dateTime={document.publishedAt}>
              {format(new Date(document.publishedAt), "d MMMM yyyy")}
            </time>
          }
          title={type === "post" ? document.headline : document.subheading}
          intro={type === "post" ? document.subheading : undefined}
        />

        <Box as="article" sx={{ mt: 40 }}>
          <Content body={document.body} />
        </Box>
      </Page>
    </>
  );
};

export default Entry;

export const getStaticProps: GetStaticProps = async ({ params }) => {
  try {
    const { type, document } = await getDocument(
      Array.isArray(params.slug) ? params.slug[0] : params.slug,
    );

    return {
      props: {
        type,
        document,
      },
      revalidate: 1,
    };
  } catch (e) {
    return {
      props: {
        type: null,
        document: null,
      },
      revalidate: 1,
    };
  }
};

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = await getAllDocumentSlugs();

  return {
    paths: slugs.map((slug) => ({
      params: {
        slug,
      },
    })),
    fallback: true,
  };
};
