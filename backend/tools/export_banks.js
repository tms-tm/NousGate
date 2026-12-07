/* Copies the in-scope content (Module 6A and 6B) from the website into the backend's text files.
   Run once from the backend folder:  node tools/export_banks.js
   It reads modules/banks/m6a.js, m6b.js and the lesson files, and writes data/questions.txt and data/lessons.txt.
   The website files are only read, never changed. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const site = path.join(__dirname, '..', '..');
const dataDir = path.join(__dirname, '..', 'data');
const MODULES = ['m6a', 'm6b'];

// Run a site script with a stand-in NG object that only records what we need.
function load(file, ng) {
  const anything = new Proxy(function () {}, { get: () => anything, apply: () => anything });
  const NG = new Proxy(ng, { get: (t, k) => (k in t ? t[k] : anything) });
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { NG, window: {}, document: anything, console });
}

// A field may not contain the separator or a line break.
function clean(s) {
  s = String(s == null ? '' : s).replace(/\r?\n/g, ' ').trim();
  if (s.indexOf('|') > -1) throw new Error('A field contains "|": ' + s.slice(0, 60));
  return s;
}

const qLines = [];
const lLines = [];
for (const mod of MODULES) {
  load(path.join(site, 'modules', 'banks', mod + '.js'), {
    registerBank(id, questions) {
      for (const q of questions) {
        if (q.options.length !== 4 || q.why.length !== 4) throw new Error('Question ' + q.id + ' needs 4 options and 4 why lines');
        qLines.push([q.id, mod, q.topic, q.diff, q.answer, q.q].concat(q.options, [q.hint, q.explain], q.why).map(clean).join('|'));
      }
    }
  });
  // Lesson parts (not worked examples), sorted by their order like the site does.
  const parts = [];
  const dir = path.join(site, 'modules', 'lessons');
  for (const f of fs.readdirSync(dir)) {
    if (!f.startsWith(mod + '-') || f.indexOf('examples') > -1) continue;
    load(path.join(dir, f), { lesson(id, part) { if (id === mod) parts.push(part); } });
  }
  parts.sort((a, b) => a.order - b.order);
  for (const p of parts) for (const c of p.concepts) lLines.push([mod, c.id, c.title].map(clean).join('|'));
}

fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(path.join(dataDir, 'questions.txt'), qLines.join('\n') + '\n');
fs.writeFileSync(path.join(dataDir, 'lessons.txt'), lLines.join('\n') + '\n');
console.log('Wrote ' + qLines.length + ' questions and ' + lLines.length + ' lesson concepts.');
