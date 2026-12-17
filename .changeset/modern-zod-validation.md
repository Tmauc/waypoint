---
"@waypointjs/core": minor
"@waypointjs/next": minor
---

Upgrade generated validation schemas to Zod 4 and the Next.js integration to `@hookform/resolvers` 5. Consumers calling `zodResolver` themselves must use Zod 4 and `@hookform/resolvers` 5 or later.

Missing required text, checkbox, and multiselect values retain the "Required" message, and invalid numbers retain "Must be a number". URL validation preserves the original value without trimming. Zod 4 rejects infinite numbers and uses new native issue shapes and default messages for other invalid types; use `z.flattenError(error)` instead of `error.formErrors`.
