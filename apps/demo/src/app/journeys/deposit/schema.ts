import type { WaypointSchema } from "@waypointjs/core";

export const depositSchema: WaypointSchema = {
  version: "1",
  id: "deposit",
  name: "Bank Deposit",
  persistenceMode: "zustand",
  steps: [
    {
      id: "compte",
      title: "Bank account",
      url: "/journeys/deposit/compte",
      fields: [
        {
          id: "accountName",
          type: "text",
          label: "Account holder",
          placeholder: "e.g. Jane Smith",
          validation: [{ type: "required", message: "Required" }],
        },
        {
          id: "iban",
          type: "text",
          label: "IBAN",
          placeholder: "FR76 3000 6000 0112 3456 7890 189",
          validation: [
            { type: "required", message: "Required" },
            { type: "minLength", value: "15", message: "Invalid IBAN (at least 15 characters)" },
          ],
        },
      ],
    },
    {
      id: "versement",
      title: "Deposit details",
      url: "/journeys/deposit/versement",
      fields: [
        {
          id: "amount",
          type: "number",
          label: "Amount (€)",
          placeholder: "500",
          validation: [
            { type: "required", message: "Required" },
            { type: "min", value: "1", message: "Minimum amount: €1" },
          ],
        },
        {
          id: "schedule",
          type: "select",
          label: "Frequency",
          options: [
            { label: "One-time", value: "once" },
            { label: "Monthly", value: "monthly" },
            { label: "Quarterly", value: "quarterly" },
          ],
          validation: [{ type: "required", message: "Required" }],
        },
        {
          id: "reference",
          type: "text",
          label: "Reference (optional)",
          placeholder: "e.g. Invoice #2024-001",
        },
      ],
    },
    {
      id: "confirmation",
      title: "Confirmation",
      url: "/journeys/deposit/confirmation",
      fields: [
        {
          id: "executionDate",
          type: "date",
          label: "Execution date",
          validation: [{ type: "required", message: "Required" }],
        },
        {
          id: "notes",
          type: "textarea",
          label: "Internal notes (optional)",
          placeholder: "Comment…",
        },
      ],
    },
  ],
  externalVariables: [],
};
