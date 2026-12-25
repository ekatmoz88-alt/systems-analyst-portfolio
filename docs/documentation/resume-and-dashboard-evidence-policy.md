# Resume and Dashboard Evidence Policy

This document defines the evidence and publication rules for the public resume and portfolio dashboard.

## Evidence rules

- Every technical claim must be supported by a public artifact, an inspected source, or a clearly identified test result.
- Distinguish source-confirmed facts, documentation-based statements, test-confirmed behavior, inferences, and conceptual proposals.
- Do not turn a local mock test into a claim about a production service.
- Do not describe a proposed or reconstructed architecture as a deployed system.
- Avoid unsupported metrics, implementation claims, and statements about runtime behavior that has not been observed.

## Public-link rules

- Link only to projects approved for public presentation.
- Prefer canonical project pages over internal source folders and raw evidence files.
- Do not expose private repositories, internal project names, customer-specific documents, credentials, personal data, internal endpoints, or operational details.
- Use generalized descriptions when a project cannot be publicly identified.
- Keep internal evidence inventories outside public navigation.

## Resume and dashboard maintenance

Before publication, review project cards, README files, static HTML pages, data snapshots, navigation scripts, and generated indexes. Remove obsolete links and verify the resulting build and deployment.

A successful local build confirms the build process only. GitHub Actions deployment status and the published page must be checked separately.
