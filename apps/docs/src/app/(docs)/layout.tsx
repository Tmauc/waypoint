import type { ReactNode } from "react";
import { Footer, Layout, Navbar } from "nextra-theme-docs";
import { getPageMap } from "nextra/page-map";

export default async function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <Layout
      navbar={
        <Navbar
          logo={<strong>◈ waypoint</strong>}
          projectLink="https://github.com/tmauc/waypoint"
        />
      }
      footer={<Footer>waypoint — Schema-driven multi-step journeys — MIT License</Footer>}
      docsRepositoryBase="https://github.com/tmauc/waypoint/tree/main/apps/docs"
      pageMap={await getPageMap()}
      copyPageButton={false}
    >
      {children}
    </Layout>
  );
}
