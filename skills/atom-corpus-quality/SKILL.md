---
name: atom-corpus-quality
description: Audit a collection of learning atoms when corpus-level provenance coverage, repeated sources, release readiness, or deterministic QA findings need review.
---

# Learning-atom corpus quality

Run `auditCorpus()` and inspect its findings before a release or evaluation run.

- Resolve errors before publication.
- Triage warnings by learner risk, source sensitivity, and intended use.
- Treat repeated sources as a review signal, not an error: reuse can be legitimate when atoms retain distinct learning purposes.
- Track the share of atoms lacking provenance and those blocked from public examples.
- Preserve fixtures that reproduce each new QA rule.

The audit does not approve factual accuracy, rights, instructional quality, or public disclosure. Keep those decisions with the appropriate human reviewer.
