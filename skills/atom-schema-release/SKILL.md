---
name: atom-schema-release
description: Change or release the Open Learning Atom JSON schema when compatibility, deterministic audits, example fixtures, and versioned public documentation must stay aligned.
---

# Schema release for learning atoms

Make schema changes additive when possible. For a breaking change, increment the schema version and document migration expectations before release.

1. Add a failing test that captures the intended contract.
2. Update the JSON Schema, deterministic audit only when it can explain its finding, and representative fictional fixtures.
3. Keep validation findings distinct from pedagogical or factual approval.
4. Run `npm test` and inspect the diff for accidental private content, credentials, or internal workflow details.
5. Update public documentation only with generalizable behavior.

Do not add fields solely to encode product strategy, private evaluation thresholds, client workflows, prompts, or proprietary orchestration.
