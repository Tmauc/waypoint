import { EXAMPLES } from "../../../../builder/examples";
import RunStepPage from "./client";

// Static export: one page per step of each example schema (URLs rewritten by the layout).
export const dynamicParams = false;
export const generateStaticParams = () =>
  EXAMPLES.flatMap((example) =>
    example.schema.steps.map((step) => ({ schemaId: example.id, step: [step.id] })),
  );

export default function Page() {
  return <RunStepPage />;
}
