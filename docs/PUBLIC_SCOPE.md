# Public scope and contribution boundary

This repository publishes a general schema, deterministic checks, fictional examples, and research-facing documentation. It is not a publication channel for the operational core of any learning product or client engagement.

## Safe to contribute

- General-purpose schema changes, deterministic QA rules, tests, and documentation.
- Public-domain, openly licensed, or expressly authorized examples that can be independently reviewed.
- Aggregated and non-identifying evaluation methods, rubrics, and negative findings.

## Do not contribute

- Client, learner, employee, vendor, or project-identifying data.
- Private source documents, unpublished course material, contracts, or permission records.
- Credentials, tokens, private URLs, internal paths, prompts, model configuration, evaluation thresholds, pricing, or proprietary orchestration.
- Examples whose rights, provenance, or public-release suitability are not verified.

## Release check

Before committing a new public example, provide `provenencia`, verify its rights, set `apta_para_ejemplo_publico` to `true`, run `npm test`, and obtain the domain review appropriate to the subject matter. The built-in secret-like-text check is intentionally narrow; it is not a security scanner or a rights determination.

When a useful improvement depends on private material, contribute the generalized rule and a fictional fixture instead of the source material or business workflow.
