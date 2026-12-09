const { auditCorpus } = window.openLearningAtoms;
const examples = window.openLearningAtomExamples;

const select = document.querySelector('#examples');
const input = document.querySelector('#atom-input');
const findings = document.querySelector('#findings');
const summary = document.querySelector('#summary');
const status = document.querySelector('#status');

examples.forEach((example, index) => select.add(new Option(example.label, index)));
function loadExample() { input.value = JSON.stringify(examples[Number(select.value)].atom, null, 2); runAudit(); }
function setStatus(text, kind = '') { status.textContent = text; status.className = `status ${kind}`; }
function runAudit() {
  findings.replaceChildren();
  let parsed;
  try { parsed = JSON.parse(input.value); } catch (error) { summary.textContent = `Invalid JSON: ${error.message}`; setStatus('Fix JSON', 'error'); return; }
  const atoms = Array.isArray(parsed) ? parsed : [parsed];
  const result = auditCorpus(atoms);
  summary.textContent = `${result.summary.atoms} atom${result.summary.atoms === 1 ? '' : 's'} · ${result.summary.errors} error${result.summary.errors === 1 ? '' : 's'} · ${result.summary.warnings} warning${result.summary.warnings === 1 ? '' : 's'} · ${result.corpus.distinctSources} distinct source${result.corpus.distinctSources === 1 ? '' : 's'}.`;
  setStatus(result.summary.errors ? 'Review required' : result.summary.warnings ? 'Needs review' : 'No findings', result.summary.errors ? 'error' : result.summary.warnings ? 'review' : 'ok');
  if (!result.findings.length) findings.innerHTML = '<li class="ok">No deterministic findings. Confirm factual accuracy, rights and pedagogy with an appropriate human reviewer.</li>';
  for (const finding of result.findings) {
    const item = document.createElement('li');
    const code = document.createElement('span');
    code.className = 'finding-code';
    code.textContent = `${finding.id} · ${finding.code}`;
    item.className = finding.severity;
    item.append(code, document.createTextNode(finding.detail));
    findings.append(item);
  }
}
document.querySelector('#load-example').addEventListener('click', loadExample);
document.querySelector('#validate').addEventListener('click', runAudit);
document.querySelector('#format-json').addEventListener('click', () => { try { input.value = JSON.stringify(JSON.parse(input.value), null, 2); } catch { setStatus('Fix JSON', 'error'); } });
loadExample();
