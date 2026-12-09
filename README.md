# Open Learning Atoms

An open, experimental toolkit for representing source-grounded learning units and checking a small set of quality conditions before they are used in a course.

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

## What is deliberately not included

This repository is not the ET-LXP product. It excludes private source materials, client data, internal prompts, proprietary orchestration, commercial workflows, credentials, and product-specific rules. Do not place confidential educational material in public issues or examples.

## Quick start

Requires Node.js 20 or later.

```bash
npm test
```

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

## License

MIT. See [LICENSE](LICENSE).
