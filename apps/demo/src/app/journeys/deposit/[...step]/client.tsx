"use client";

import { StepRenderer } from "../../_components/StepRenderer";

export default function DepositStepPage() {
  return (
    <StepRenderer
      journeyName="Bank Deposit"
      journeyHref="/journeys/deposit/compte"
    />
  );
}
