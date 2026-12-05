import { depositSchema } from "../schema";
import DepositStepPage from "./client";

// Static export: one page per step of the schema.
export const dynamicParams = false;
export const generateStaticParams = () =>
  depositSchema.steps.map((step) => ({ step: step.url.split("/").slice(3) }));

export default function Page() {
  return <DepositStepPage />;
}
