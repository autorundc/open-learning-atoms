# Open Learning Atoms

Open Learning Atoms is an open toolkit for creating, validating, and reusing learning units traceable to their sources, with transparent quality checks and without exposing the private logic of a learning product.

## Why this exists

Educators and learning teams often begin with reference materials that are long, technical, or difficult to reuse across formats. This project proposes a portable **learning atom**: a bounded unit with a source reference, a clear central idea, and (when a course context is known) a pedagogical instantiation.

The toolkit is intended for adult and professional learning, but it does not claim that one instructional strategy fits every learner or subject. It is a research and practice artifact, not a validated learning product.

## What is included

- A versioned JSON schema for source-grounded learning units.
- A deterministic JavaScript QA helper for basic integrity checks.
- A public, fictional example and a test suite.
- An evaluation protocol for comparing learning-unit approaches fairly.
- A concise theory note with links to the underlying literature.
- Public-release provenance fields and corpus-level audit signals.
- Repository-local skills for source handling, alignment, corpus QA, and schema releases.
- A browser-local, English/Spanish playground with grouped plain-language review signals and a human-review rubric.

## What is deliberately not included

This repository is not the ET-LXP product. It excludes private source materials, client data, internal prompts, proprietary orchestration, commercial workflows, credentials, and product-specific rules. Do not place confidential educational material in public issues or examples.

## Quick start

Requires Node.js 20 or later.

```bash
npm test
npm run build:playground
```

Open `playground/dist/index.html` through a local static server to use the browser-local validator. The playground processes entries in the browser and does not transmit them.

Use the schema in `schema/learning-atom.schema.json` to validate a record, then run `auditAtoms()` from `lib/audit.js` to surface transparent QA findings. Use `auditCorpus()` for aggregate provenance and source-reuse signals. Neither function certifies factual accuracy, pedagogy, licensing, or safety.

## Design principles

1. **Source grounding.** Every unit identifies the source passage or reference used to create it.
2. **Appropriate granularity.** A unit should be small enough to reuse but large enough to retain educational meaning.
3. **Context matters.** The source-grounded content layer is separate from the course-specific pedagogical layer.
4. **Auditable quality checks.** Deterministic checks are findings, not automated approval.
5. **Expert review.** Domain experts remain responsible for accuracy in specialized, legal, medical, safety, or regulated content.
6. **Public boundary.** The public toolkit contains no client data, private sources, prompts, credentials, or proprietary orchestration. See [`docs/PUBLIC_SCOPE.md`](docs/PUBLIC_SCOPE.md).

## Evidence and limits

The approach is being evaluated through controlled comparisons. Results vary by content type, and this repository makes no claim of superior learning outcomes. See [`docs/EVALUATION.md`](docs/EVALUATION.md) before using it for research or production decisions.

## How the research is reflected

- **Traceability and source rights:** `provenencia`, `atom-source-provenance`, and `auditCorpus()` make source review and public-release suitability explicit.
- **Constructive alignment:** the pedagogical layer remains separate from content and is guided by `atom-pedagogical-alignment`; automated checks do not replace expert review.
- **Reliable evolution:** tests, deterministic audit findings, and `atom-schema-release` keep schema changes inspectable and backward-conscious.
- **Public-safe openness:** `docs/PUBLIC_SCOPE.md` and the release checks separate generalizable methods from private sources, client data, prompts, commercial workflows, and proprietary orchestration.

The repository adopts the useful parts of the reviewed skill patterns—provenance, contracts, test-first changes, verification, accessibility-ready product thinking, and security review—while keeping the implementation intentionally small and portable.

## License

MIT. See [LICENSE](LICENSE).
