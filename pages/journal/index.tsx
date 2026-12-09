import { GetStaticProps } from "next";
import { Box, Heading, Link, Text } from "theme-ui";
import {
  ExternalPost,
  getAllDocuments,
  Post,
  Weeknote,
} from "../../api/prismic";
import { Page } from "../../components/Page";
import { PageTitle } from "../../components/PageTitle";
import { PostList } from "../../components/post-cards/PostList";
import { externalLinks } from "../../data/links";

type Documents = Array<
  | { type: "post"; document: Post }
  | { type: "weeknote"; document: Weeknote }
  | { type: "externalPost"; document: ExternalPost }
>;

const byYear = (documents: Documents) => {
  const years = new Map<number, Documents>();

  documents.forEach((item) => {
    const year = new Date(item.document.publishedAt).getFullYear();
    years.set(year, [...(years.get(year) ?? []), item]);
  });

  return Array.from(years.entries()).sort(([a], [b]) => b - a);
};

const Journal: React.FC<{ documents: Documents }> = ({ documents }) => {
  return (
    <Page title="Writing">
      <PageTitle
        title="Writing"
        intro={
          <>
            Notes on building software, teams and the odd side project. I also
            write occasionally on{" "}
            <Link href={externalLinks.substack}>Substack</Link>.
          </>
        }
      />

      {byYear(documents).map(([year, items]) => (
        <Box as="section" key={year} sx={{ mt: 32 }}>
          <Heading
            as="h2"
            sx={{
              fontSize: 1,
              fontWeight: "medium",
              color: "muted",
              letterSpacing: 0,
              mb: 1,
            }}
          >
            {year}
          </Heading>
          <PostList items={items} dateFormat="d MMM" />
        </Box>
      ))}

      {documents.length === 0 && (
        <Text as="p" sx={{ mt: 32, color: "muted" }}>
          Nothing here yet.
        </Text>
      )}
    </Page>
  );
};

export default Journal;

export const getStaticProps: GetStaticProps = async () => {
  const documents = await getAllDocuments({
    count: 100,
  });

  return {
    props: {
      documents,
    },
    revalidate: 1,
  };
};
