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
    </Page>
  );
}
