"use client";

import { useRouter } from "next/navigation";
import { WaypointRunner } from "@waypointjs/next";
import { WaypointDevtools } from "@waypointjs/devtools";
import { depositSchema } from "./schema";

export default function DepositLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <WaypointRunner
      schema={depositSchema}
      onComplete={(data) => {
        console.log("✅ Deposit confirmed!", data);
        router.push("/journeys?completed=deposit");
      }}
      onStepComplete={(stepId, data) => {
        console.log(`📌 Step "${stepId}" saved`, data);
      }}
    >
      {children}
      <WaypointDevtools forceShow />
    </WaypointRunner>
  );
}
