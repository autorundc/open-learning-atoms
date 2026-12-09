import test from 'node:test';
import assert from 'node:assert/strict';
import { auditAtoms, auditCorpus } from '../lib/audit.js';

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

test('flags records that are not safe public examples or contain secret-like text', () => {
  const result = auditAtoms([{
    id: 'release-risk-001',
    concepto_central: 'Public examples need verified rights and safe provenance.',
    contenido: 'This record must not publish an api_key=sk-abcdefghijklmnopqrstuvwxyz or private material.',
    fuente: 'Private draft',
    tipo_conocimiento: 'conceptual',
    requiere_validacion_experto: false,
    provenencia: {
      referencia_estable: 'Internal material',
      estado_derechos: 'sin-verificar',
      apta_para_ejemplo_publico: false
    }
  }]);
  assert.deepEqual(
    result.findings.map((finding) => finding.code),
    ['SOURCE_RIGHTS_UNVERIFIED', 'PUBLIC_EXAMPLE_BLOCKED', 'PUBLIC_RELEASE_RISK']
  );
});

test('reports corpus-level provenance and reuse signals', () => {
  const atoms = [
    { id: 'corpus-001', concepto_central: 'One source can support more than one learning atom.', contenido: 'The same source can be reused when each atom keeps a distinct and self-contained learning purpose.', fuente: 'Public source A', tipo_conocimiento: 'conceptual', requiere_validacion_experto: false },
    { id: 'corpus-002', concepto_central: 'Reuse must remain traceable across a corpus.', contenido: 'A corpus-level audit should reveal when several learning atoms refer to the same underlying source.', fuente: 'Public source A', tipo_conocimiento: 'conceptual', requiere_validacion_experto: false }
  ];
  const result = auditCorpus(atoms);
  assert.deepEqual(result.corpus, {
    distinctSources: 1,
    atomsWithoutProvenance: 2,
    atomsBlockedFromPublicExamples: 0,
    reusedSources: [{ source: 'Public source A', count: 2 }]
  });
});

test('requires traceability and a valid knowledge type', () => {
  const result = auditAtoms([{ id: 'bad-001', contenido: 'Enough text to exercise the deterministic audit without a usable source.', requiere_validacion_experto: true }]);
  assert.equal(result.summary.errors, 2);
  assert.deepEqual(
    result.findings.filter((finding) => finding.severity === 'error').map((finding) => finding.code),
    ['SOURCE_REQUIRED', 'KNOWLEDGE_TYPE']
  );
});
