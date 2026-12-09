const KNOWLEDGE_TYPES = new Set(['declarativo', 'procedimental', 'conceptual', 'actitudinal']);
const BLOOM = new Set(['recordar', 'comprender', 'aplicar', 'analizar', 'evaluar', 'crear']);
const UNOBSERVABLE_VERBS = ['entender', 'conocer', 'saber'];
const PUBLIC_RELEASE_RISK = /-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|(?:sk|pk)-[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{20,}|(?:password|secret|api[_ -]?key)\s*[:=]/i;

/**
 * Returns transparent, deterministic findings. It does not certify educational
 * quality, factual accuracy, or safety; those require contextual expert review.
 */
export function auditAtoms(atoms = []) {
  const findings = [];
  const add = (id, severity, code, detail) => findings.push({ id, severity, code, detail });
  const ids = new Set();

  for (const atom of atoms) {
    const id = atom?.id || '(missing id)';
    if (!atom?.id || ids.has(atom.id)) add(id, 'error', 'ID_UNIQUE', 'Each atom needs a unique id.');
    ids.add(atom?.id);
    if (!atom?.fuente?.trim()) add(id, 'error', 'SOURCE_REQUIRED', 'A source reference is required for traceability.');
    if (!atom?.provenencia) {
      add(id, 'warning', 'SOURCE_PROVENANCE', 'Record source rights and whether the atom is safe to publish as a public example.');
    } else {
      if (!atom.provenencia.referencia_estable?.trim()) add(id, 'warning', 'STABLE_REFERENCE', 'Provide a non-sensitive, stable source reference.');
      if (atom.provenencia.estado_derechos === 'sin-verificar') add(id, 'warning', 'SOURCE_RIGHTS_UNVERIFIED', 'Verify source rights before publishing or reusing this atom.');
      if (atom.provenencia.apta_para_ejemplo_publico !== true) add(id, 'warning', 'PUBLIC_EXAMPLE_BLOCKED', 'Do not commit this atom as a public example.');
    }
    if (PUBLIC_RELEASE_RISK.test([atom?.fuente, atom?.contenido, atom?.notas_ambiguedad].filter(Boolean).join('\n'))) {
      add(id, 'error', 'PUBLIC_RELEASE_RISK', 'Potential credential or secret-like text detected; remove it before sharing this record.');
    }
    if (!atom?.concepto_central || atom.concepto_central.trim().length < 10) add(id, 'warning', 'CENTRAL_IDEA', 'State one sufficiently clear central idea.');
    if (!atom?.contenido || atom.contenido.trim().length < 40) add(id, 'warning', 'CONTENT_LENGTH', 'Content may be too short to be self-contained.');
    if (!KNOWLEDGE_TYPES.has(atom?.tipo_conocimiento)) add(id, 'error', 'KNOWLEDGE_TYPE', 'Use a supported knowledge type.');
    if (typeof atom?.requiere_validacion_experto !== 'boolean') add(id, 'warning', 'EXPERT_REVIEW_FLAG', 'Explicitly state whether expert validation is required.');

    if (atom?.tipo_conocimiento === 'procedimental') {
      const opening = (atom.contenido || '').trimStart().slice(0, 180).toLowerCase();
      const startsWithSteps = /^(\d+[.)]|paso\s*1|primero[,:]|-\s)/.test(opening);
      const hasPurpose = /(para |porque|permite|sirve|objetivo|evita|garantiza|con el fin)/.test(opening);
      if (startsWithSteps || !hasPurpose) add(id, 'warning', 'PROCEDURE_PURPOSE', 'Explain the purpose before listing procedural steps.');
    }

    if (atom?.objetivo_aprendizaje) {
      const objective = atom.objetivo_aprendizaje.toLowerCase();
      const unsupported = UNOBSERVABLE_VERBS.find((verb) => objective.startsWith(verb) || objective.includes(` ${verb} `));
      if (unsupported) add(id, 'warning', 'OBSERVABLE_OBJECTIVE', `Avoid the non-observable verb “${unsupported}”.`);
      if (!BLOOM.has(atom.nivel_bloom)) add(id, 'warning', 'BLOOM_LEVEL', 'A pedagogical objective needs a supported Bloom level.');
      if (!atom.item_evaluacion?.pregunta) add(id, 'warning', 'ASSESSMENT', 'A pedagogical objective needs an assessment item.');
    }
  }

  return {
    summary: {
      atoms: atoms.length,
      errors: findings.filter((f) => f.severity === 'error').length,
      warnings: findings.filter((f) => f.severity === 'warning').length
    },
    findings
  };
}

/**
 * Summarizes corpus-level signals without treating repeated sources as errors.
 * Use it to decide where human review is most needed before a public release.
 */
export function auditCorpus(atoms = []) {
  const atomAudit = auditAtoms(atoms);
  const sourceCounts = new Map();
  let missingProvenance = 0;
  let blockedFromPublicExamples = 0;

  for (const atom of atoms) {
    const source = atom?.fuente?.trim();
    if (source) sourceCounts.set(source, (sourceCounts.get(source) || 0) + 1);
    if (!atom?.provenencia) missingProvenance += 1;
    if (atom?.provenencia && atom.provenencia.apta_para_ejemplo_publico !== true) blockedFromPublicExamples += 1;
  }

  return {
    ...atomAudit,
    corpus: {
      distinctSources: sourceCounts.size,
      atomsWithoutProvenance: missingProvenance,
      atomsBlockedFromPublicExamples: blockedFromPublicExamples,
      reusedSources: [...sourceCounts.entries()]
        .filter(([, count]) => count > 1)
        .map(([source, count]) => ({ source, count }))
    }
  };
}
