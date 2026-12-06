const KNOWLEDGE_TYPES = new Set(['declarativo', 'procedimental', 'conceptual', 'actitudinal']);
const BLOOM = new Set(['recordar', 'comprender', 'aplicar', 'analizar', 'evaluar', 'crear']);
const UNOBSERVABLE_VERBS = ['entender', 'conocer', 'saber'];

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
