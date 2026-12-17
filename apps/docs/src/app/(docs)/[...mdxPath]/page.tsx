import type { Metadata } from "next";
import { generateStaticParamsFor, importPage } from "nextra/pages";
import { useMDXComponents as getMDXComponents } from "../../../mdx-components";

interface DocsPageProps {
  params: Promise<{ mdxPath: string[] }>;
}

export const generateStaticParams = generateStaticParamsFor("mdxPath");

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  const { metadata } = await importPage((await params).mdxPath);
  return { ...metadata, openGraph: { title: `${metadata.title} – waypoint` } };
}

const { wrapper: Wrapper } = getMDXComponents();

export default async function DocsPage(props: DocsPageProps) {
  const params = await props.params;
  const { default: MDXContent, ...page } = await importPage(params.mdxPath);
  return (
    <Wrapper {...page}>
      <MDXContent {...props} params={params} />
    </Wrapper>
  );
}
