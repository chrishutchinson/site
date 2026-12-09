import { format } from "date-fns";
import NextLink from "next/link";
import { FunctionComponent } from "react";
import { Box, Link, Text } from "theme-ui";
import { ExternalPost, Post, Weeknote } from "../../api/prismic";

type Item =
  | { type: "weeknote"; document: Weeknote }
  | { type: "post"; document: Post }
  | { type: "externalPost"; document: ExternalPost };

const toRow = ({ type, document }: Item) => {
  if (type === "externalPost") {
    return {
      id: document.id,
      href: document.url,
      title: document.headline,
      publishedAt: document.publishedAt,
      external: true,
    };
  }

  return {
    id: document.id,
    href: `/journal/entry/${document.slug}`,
    title: type === "weeknote" ? document.subheading : document.headline,
    publishedAt: document.publishedAt,
    external: false,
  };
};

// A plain list of writing: title on the left, date on the right, hairlines between.
export const PostList: FunctionComponent<{
  items: Item[];
  dateFormat?: string;
}> = ({ items, dateFormat = "MMM yyyy" }) => {
  return (
    <Box as="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
      {items.map(toRow).map((row) => (
        <Box
          as="li"
          key={row.id}
          sx={{ borderTop: "1px solid", borderColor: "line" }}
        >
          <NextLink href={row.href} passHref legacyBehavior>
            <Link
              variant="plain"
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: 3,
                py: "11px",
                ":hover .title": {
                  textDecoration: "underline",
                  textDecorationColor: "muted",
                },
              }}
              {...(row.external
                ? { target: "_blank", rel: "noopener" }
                : undefined)}
            >
              <Text className="title" sx={{ minWidth: 0 }}>
                {row.title}
                {row.external && (
                  <>
                    <Text as="span" sx={{ color: "muted" }} aria-hidden="true">
                      {" "}
                      ↗
                    </Text>
                    <span className="visually-hidden">
                      {" "}
                      (opens in a new tab)
                    </span>
                  </>
                )}
              </Text>
              <Text
                sx={{
                  flex: "none",
                  fontSize: 1,
                  color: "muted",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <time dateTime={row.publishedAt}>
                  {format(new Date(row.publishedAt), dateFormat)}
                </time>
              </Text>
            </Link>
          </NextLink>
        </Box>
      ))}
    </Box>
  );
};
