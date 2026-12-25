# Project Evidence and Case-Study Structure

This document describes the public evidence method used across the portfolio. It intentionally does not catalogue private, client-specific, or internal project materials.

## Evidence categories

| Category | Meaning | How it is presented |
|---|---|---|
| Source-confirmed | Directly supported by inspected source code or configuration | State the exact scope inspected |
| Test-confirmed | Demonstrated by a repeatable test in a stated environment | Name the test type and environment |
| Documentation-based | Stated in an available specification or project document | Attribute the claim to documentation |
| Inferred | A reasoned interpretation, not a directly observed fact | Label it as an inference |
| Conceptual | A proposed or illustrative model | Do not describe it as a deployed implementation |
| Needs revalidation | Evidence may be incomplete, stale, or environment-dependent | State what remains to be checked |

## Standard case-study structure

1. **Context** — a generalized description of the problem and system domain.
2. **Analysis scope** — components, interfaces, data, requirements, and artifacts actually examined.
3. **Method** — how information was collected and compared.
4. **Findings** — concise conclusions linked to public, approved evidence.
5. **Verification** — checks performed, test environment, and observed outcomes.
6. **Limitations** — missing source, unavailable runtime access, assumptions, and unresolved questions.
7. **Publication boundary** — confirm that the public description does not expose internal addresses, credentials, personal data, customer details, or restricted implementation information.

## Publication rule

A portfolio claim must be no stronger than its evidence. A diagram reconstructed from a presentation is a conceptual view, not proof of implementation. A local mock test proves only the tested mock scenario. A successful build proves that the project builds in that environment, not that an external service is operational.

Only generalized case descriptions and explicitly approved public artifacts belong in the public portfolio.
