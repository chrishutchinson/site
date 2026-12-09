import { format } from "date-fns";
import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { Box } from "theme-ui";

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
  // Weeknotes are titled by their subheading, which can be empty.
  const title =
    type === "post"
      ? document.headline
      : (document.subheading ?? document.headline);

  return (
    <>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "http://schema.org",
            "@type": "BlogPosting",
            url: `https://www.chrishutchinson.me/journal/entry/${document.slug}`,
            headline: title,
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
        title={title}
        description={type === "post" ? document.subheading : document.headline}
        type="article"
        publishedAt={document.publishedAt}
        image={{
          url: `/api/og?${new URLSearchParams({
            title: title,
            date: document.publishedAt,
          })}`,
          alt: title,
        }}
      >
        <PageTitle
          eyebrow={
            <time dateTime={document.publishedAt}>
              {format(new Date(document.publishedAt), "d MMMM yyyy")}
            </time>
          }
          title={title}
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
    if (e instanceof Error && e.message.startsWith("No post found")) {
      return {
        notFound: true,
        revalidate: 1,
      };
    }

    // Let other errors (such as a CMS outage) fail the regeneration, so the
    // last good version of the page keeps being served.
    throw e;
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
    // New posts render on the server on first request, so an unknown slug is a
    // 404 straight away rather than a loading page with a 200.
    fallback: "blocking",
  };
};
