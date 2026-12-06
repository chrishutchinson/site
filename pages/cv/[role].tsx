import { GetStaticPaths, GetStaticProps } from "next";
import Error from "next/error";
import NextLink from "next/link";
import { Link, Text } from "theme-ui";
import { Page } from "../../components/Page";
import { PageTitle } from "../../components/PageTitle";
import { externalLinks } from "../../data/links";

export default function RolePage({ roleId }: { roleId: string | null }) {
  const role = roles.find((r) => r.id === roleId);

  if (!role) {
    return <Error statusCode={404} />;
  }

  return (
    <Page title={role.companyName}>
      <PageTitle
        eyebrow={role.dates}
        title={role.companyName}
        intro={role.roleTitle}
      />
      <Text as="p" variant="article" sx={{ mt: 32 }}>
        {role.summary}
      </Text>
      <Text as="p" sx={{ mt: 40, fontSize: 2 }}>
        <NextLink href="/about" passHref legacyBehavior>
          <Link variant="nav">← More about me</Link>
        </NextLink>
      </Text>
    </Page>
  );
}

const roles = [
  {
    id: "learnerbly",
    companyName: "Learnerbly",
    roleTitle: "Head of Technology",
    dates: "2022 - 2025",
    summary: (
      <>
        <Link href={externalLinks.learnerbly}>Learnerbly</Link> is an learning
        and development marketplace aimed at knowledge businesses. My time was
        focused on improving product development processes, developing automated
        testing and infrastructure pipelines, reviewing and enhancing security
        practices, and supporting the development of the data platform.
      </>
    ),
  },
  {
    id: "made-tech",
    companyName: "Made Tech",
    roleTitle: "Lead Engineer",
    dates: "2021 - 2022",
    summary: (
      <>
        <Link href={externalLinks.madeTech}>Made Tech</Link> is a consultancy
        focused on public sector digital transformation. I was the Technical
        Lead for the Hackney Council account, working across a number of
        projects including their social care system, document management, and
        data platform.
      </>
    ),
  },
  {
    id: "the-times",
    companyName: "The Times",
    roleTitle: "Principal Engineer",
    dates: "2015 - 2021",
    summary: (
      <>
        <Link href={externalLinks.theTimes}>
          The Times and The Sunday Times
        </Link>{" "}
        are leading UK newspapers. I held a number of roles there, starting out
        in the newsroom building interactive, visual, and data-led stories,
        alongside developing internal tools to support editors. Later, I moved
        into the product and technology department as Principal Engineer,
        leading the development of the web and mobile apps, and launching Times
        Radio.
      </>
    ),
  },
  {
    id: "hutora",
    companyName: "Hutora",
    roleTitle: "CTO",
    dates: "2025 to 2026",
    summary: (
      <>
        Hutora was an early-stage HR tech start-up. As CTO I wrote the first
        code and built the product, and spent as much time with customers as
        with the codebase: running discovery, selling, deploying alongside
        clients, and deciding what we built next. We ran out of runway in 2026.
        If you're building something early and want someone who has done that
        whole loop, email me at{" "}
        <Link href="mailto:hello@chrishutchinson.me">
          hello@chrishutchinson.me
        </Link>
        .
      </>
    ),
  },
];

export const getStaticProps: GetStaticProps = ({ params }) => {
  return {
    props: {
      roleId: params?.role || null,
    },
  };
};

export const getStaticPaths: GetStaticPaths = () => {
  return {
    paths: roles.map((role) => `/cv/${role.id}`),
    fallback: false, // can also be true or 'blocking'
  };
};
