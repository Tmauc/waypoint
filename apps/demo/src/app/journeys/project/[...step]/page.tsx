import { projectSchema } from "../schema";
import ProjectStepPage from "./client";

// Static export: one page per step of the schema.
export const dynamicParams = false;
export const generateStaticParams = () =>
  projectSchema.steps.map((step) => ({ step: step.url.split("/").slice(3) }));

export default function Page() {
  return <ProjectStepPage />;
}
