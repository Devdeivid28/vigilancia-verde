# Project Rules

- Keep all reference options shared in `src/lib/form-reference.ts` so every notification form uses the same institutional values.
- Validate each notification with Zod before simulated submission because browser attributes alone do not cover cross-field clinical rules.- Patient-event forms (Quedas, Identificação, Lesão, Cirurgia) share src/components/forms/PatientEventForm.tsx — one place for common clinical rules.
- Keep dashboard demonstration aggregates in a dedicated module and label them as demonstration data; visual indicators must not imply real submissions are stored.
- Use the shared notification-form presentation classes for all public forms so visual updates preserve their clinical fields and validation.
- Frontend authentication and users live in `src/features/`; external API calls go through `src/services/api/` and access checks use permission guards, not role-name comparisons, to keep mock and real modes consistent.
- The Express/Prisma backend is an independently hosted source deliverable, never executable server code in this Vite project; keep the frontend at the repository root.
