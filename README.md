# Systems Analyst | Software & AI Systems Verification

<p align="center"><a href="README.md">English</a> · <a href="README.ru.md">Русский</a></p>

A systems analyst portfolio focused on software architecture, API contracts, data structures, integrations, and AI-assisted workflows. Findings are checked against available source code, specifications, tests, and traceable evidence.

**Portfolio dashboard:** https://ekatmoz88-alt.github.io/systems-analyst-portfolio/  
**API documentation portfolio:** https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/  
**GitHub:** https://github.com/ekatmoz88-alt

## Professional focus

I investigate architecture, components, data, interfaces, and integrations; compare requirements and documentation with source code, API contracts (OpenAPI and SOAP), and test results; and record evidence, limitations, and risks. Technical writing is an additional competency. AI is both a subject of verification and a supporting investigation tool.

## Selected public projects

### API Documentation & Integration Analysis
- REST/OpenAPI documentation, request and response schemas, integration scenarios, and technical validation.
- Clear separation between documented contracts, local test results, and behavior not verified against a production service.

[Portfolio](https://ekatmoz88-alt.github.io/api-docs-portfolio-v2/) · [Repository](https://github.com/ekatmoz88-alt/api-docs-portfolio-v2)

### Architecture Case Studies and C4 Editor
- Source-based architecture views, component boundaries, and interaction diagrams.
- A separate visual editor for C4 architecture representations.

[Architecture cases](./architecture-case-studies.html) · [C4 Editor](https://ekatmoz88-alt.github.io/quietgridlabs-c4-editor/)

### Agentic AI Workbench
- A prototype with specialist workflow roles and typed artifacts passed between stages.
- Deterministic demo mode, local model support, and an evaluation workflow; automated scoring does not replace manual review.

[Repository](https://github.com/ekatmoz88-alt/agentic-ai-workbench)

## Working approach

- Analyze system components, interfaces, dependencies, and data flows.
- Compare requirements and documentation with source code, API contracts, and tests.
- Review AI-generated technical claims for evidence, contradictions, and unsupported statements.
- Record findings, supporting evidence, validation limits, and risks.
- Distinguish confirmed facts, documentation-only information, and open questions.

## Evidence standard

Project descriptions must not go beyond what available materials support. Source-code analysis, a local build, a mock-endpoint test, and a call to a real service are different kinds of verification. A successful local test is not evidence that a closed production system works.

Public portfolio pages contain selected, generalized project descriptions and exclude internal implementation details and customer-identifying information.

## About the dashboard

React 18 · Vite 6 · JavaScript · GitHub REST API · GitHub Actions

```bash
npm ci
npm run dev
npm run check:portfolio
npm run build
```
