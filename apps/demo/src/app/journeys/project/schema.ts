import type { WaypointSchema } from "@waypointjs/core";

export const projectSchema: WaypointSchema = {
  version: "1",
  id: "project-creation",
  name: "Project Creation",
  persistenceMode: "zustand",
  steps: [
    {
      id: "informations",
      title: "General information",
      url: "/journeys/project/informations",
      fields: [
        {
          id: "name",
          type: "text",
          label: "Project name",
          placeholder: "e.g. E-commerce platform redesign",
          validation: [{ type: "required", message: "Name is required" }],
        },
        {
          id: "type",
          type: "select",
          label: "Project type",
          options: [
            { label: "Personal", value: "personal" },
            { label: "Professional", value: "pro" },
          ],
          validation: [{ type: "required", message: "Select a type" }],
        },
        {
          id: "description",
          type: "textarea",
          label: "Description (optional)",
          placeholder: "Describe your project in a few lines…",
        },
      ],
    },
    {
      id: "equipe",
      title: "Team",
      url: "/journeys/project/equipe",
      visibleWhen: {
        combinator: "and",
        rules: [
          { field: "informations.type", operator: "equals", value: "pro" },
        ],
      },
      fields: [
        {
          id: "teamSize",
          type: "select",
          label: "Team size",
          options: [
            { label: "1 — Solo", value: "solo" },
            { label: "2–5 people", value: "small" },
            { label: "6–20 people", value: "medium" },
            { label: "20+ people", value: "large" },
          ],
          validation: [{ type: "required", message: "Required" }],
        },
        {
          id: "yourRole",
          type: "text",
          label: "Your role in the team",
          placeholder: "e.g. Product Manager, Lead developer…",
          validation: [{ type: "required", message: "Required" }],
        },
      ],
    },
    {
      id: "budget",
      title: "Budget",
      url: "/journeys/project/budget",
      fields: [
        {
          id: "budgetRange",
          type: "select",
          label: "Budget range",
          options: [
            { label: "Less than €10,000", value: "<10k" },
            { label: "€10,000 – €50,000", value: "10k-50k" },
            { label: "€50,000 – €200,000", value: "50k-200k" },
            { label: "More than €200,000", value: ">200k" },
          ],
          validation: [{ type: "required", message: "Required" }],
        },
        {
          id: "currency",
          type: "select",
          label: "Currency",
          options: [
            { label: "Euro (€)", value: "EUR" },
            { label: "Dollar ($)", value: "USD" },
            { label: "Pound (£)", value: "GBP" },
          ],
          validation: [{ type: "required", message: "Required" }],
        },
      ],
    },
    {
      id: "lancement",
      title: "Launch",
      url: "/journeys/project/lancement",
      fields: [
        {
          id: "launchDate",
          type: "date",
          label: "Desired launch date",
          validation: [{ type: "required", message: "Required" }],
        },
        {
          id: "priority",
          type: "select",
          label: "Priority",
          options: [
            { label: "🟢 Low", value: "low" },
            { label: "🟡 Medium", value: "medium" },
            { label: "🔴 High", value: "high" },
          ],
          validation: [{ type: "required", message: "Required" }],
        },
      ],
    },
  ],
  externalVariables: [],
};
