import Image from "next/image";
import { Box, Flex, Link, Text } from "theme-ui";
import { Page } from "../../components/Page";
import { PageTitle } from "../../components/PageTitle";
import { externalLinks } from "../../data/links";

const photos = [
  {
    src: "/photography/DSCF4213.jpg",
    alt: "A market stall holder freshening up before their next customer",
    width: 1366,
    height: 2048,
  },
  {
    src: "/photography/DSCF3256.jpeg",
    alt: "Customers queuing up and being served at a bakery",
    width: 1365,
    height: 2048,
  },
  {
    src: "/photography/DSC02072.jpg",
    alt: "Someone sitting on some steps, taking a break, and looking off into the distance (black and white)",
    width: 987,
    height: 1280,
  },
  {
    src: "/photography/DSCF5570.jpg",
    alt: "A market stall holder (black and white)",
    width: 1365,
    height: 2048,
  },
  {
    src: "/photography/DSCF5297.jpeg",
    alt: "Mount Fuji",
    width: 1365,
    height: 2048,
  },
  {
    src: "/photography/DSCF3290.jpeg",
    alt: "An empty barbershop",
    width: 1365,
    height: 2048,
  },
  {
    src: "/photography/DSCF3356.jpg",
    alt: "The silhouette of a person overlooking The Thames and St Paul's Cathedral (black and white)",
    width: 1365,
    height: 2048,
  },
];

export default function PhotographyIndexPage() {
  return (
    <Page
      title="Photography"
      description="Street and nature photography by Chris Hutchinson, mostly in and around Edinburgh."
    >
      <PageTitle
        title="Photography"
        intro="Street and nature, mostly in and around Edinburgh."
      />

      <Flex sx={{ mt: 32, flexDirection: "column", gap: "10px" }}>
        <Text as="p">
          I shoot with a Sony A7III, a Fujifilm X100V, or my iPhone (usually
          with <Link href="https://halide.cam/">Halide</Link>). Since 2024 I've
          spent more time on street photography with the{" "}
          <Link href="https://streetphoto.social/">
            Edinburgh Street Photo Social
          </Link>
          , learning from other photographers and finding new ways to look at
          somewhere familiar.
        </Text>
        <Text as="p">
          I share collections on{" "}
          <Link href={externalLinks.photographyPortfolio}>my portfolio</Link>{" "}
          and select shots on{" "}
          <Link href={externalLinks.instagramPhotography}>Instagram</Link>. A
          few favourites are below.
        </Text>
      </Flex>

      <Flex sx={{ mt: 40, flexDirection: "column", gap: 3 }}>
        {photos.map((photo, index) => (
          <Link
            key={photo.src}
            href={photo.src}
            variant="plain"
            sx={{ display: "block", borderRadius: 16, overflow: "hidden" }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 600px) 100vw, 560px"
              loading={index === 0 ? "eager" : "lazy"}
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </Link>
        ))}
      </Flex>

      <Box sx={{ mt: 32 }}>
        <Link
          href={externalLinks.photographyPortfolio}
          sx={{ variant: "buttons.outline" }}
        >
          See more on my portfolio
        </Link>
      </Box>
    </Page>
  );
}
