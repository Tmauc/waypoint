import { redirect } from "next/navigation";
import { EXAMPLES } from "../../../builder/examples";

// Static export: one redirect page per example schema, to its first step.
export const dynamicParams = false;
export const generateStaticParams = () => EXAMPLES.map((example) => ({ schemaId: example.id }));

export default async function RunIndexPage({ params }: { params: Promise<{ schemaId: string }> }) {
  const { schemaId } = await params;
  const example = EXAMPLES.find((e) => e.id === schemaId);
  if (!example) redirect("/journeys");
  redirect(`/journeys/run/${schemaId}/${example.schema.steps[0]?.id}`);
}
