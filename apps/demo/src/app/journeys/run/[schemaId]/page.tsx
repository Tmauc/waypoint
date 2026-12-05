import { redirect } from "next/navigation";
import { EXAMPLES } from "../../../builder/examples";

// Static export: one redirect page per example schema, to its first step.
export const dynamicParams = false;
export const generateStaticParams = () => EXAMPLES.map((example) => ({ schemaId: example.id }));

export default function RunIndexPage({ params }: { params: { schemaId: string } }) {
  const example = EXAMPLES.find((e) => e.id === params.schemaId);
  if (!example) redirect("/journeys");
  redirect(`/journeys/run/${params.schemaId}/${example.schema.steps[0]?.id}`);
}
