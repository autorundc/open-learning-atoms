import test from 'node:test';
import assert from 'node:assert/strict';
import { auditAtoms } from '../lib/audit.js';

test('accepts a complete, source-grounded atom without errors', () => {
  const atom = {
    id: 'safe-example-001',
    concepto_central: 'A source reference enables later verification.',
    contenido: 'A source reference lets an educator revisit the original material before using a learning unit.',
    fuente: 'Example source section 1',
    tipo_conocimiento: 'conceptual',
    requiere_validacion_experto: false
  };
  assert.equal(auditAtoms([atom]).summary.errors, 0);
});

test('requires traceability and a valid knowledge type', () => {
  const result = auditAtoms([{ id: 'bad-001', contenido: 'Enough text to exercise the deterministic audit without a usable source.', requiere_validacion_experto: true }]);
  assert.equal(result.summary.errors, 2);
  assert.deepEqual(
    result.findings.filter((finding) => finding.severity === 'error').map((finding) => finding.code),
    ['SOURCE_REQUIRED', 'KNOWLEDGE_TYPE']
  );
});
