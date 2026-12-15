// Jalankan dari direktori Express setelah npm install: node <path-ke-script>.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const {createRequire} = require('node:module');
const repo = process.cwd();
const localRequire = createRequire(path.join(repo, 'package.json'));
const {Linter} = localRequire('eslint');

const production = ['index.js', ...fs.readdirSync('lib').filter((name) => name.endsWith('.js')).map((name) => 'lib/' + name)];
const files = cp.execFileSync('git', ['ls-files', '*.js'], {encoding: 'utf8'}).trim().split(/\r?\n/);
const lines = (file) => fs.readFileSync(file, 'utf8').split(/\r?\n/);
const countLOC = (names) => names.reduce((sum, file) => sum + lines(file).filter((line) => line.trim()).length, 0);
const stats = [];
const linter = new Linter();
for (const file of production) {
  const source = fs.readFileSync(file, 'utf8');
  const warnings = linter.verify(source, {
    parserOptions: {ecmaVersion: 'latest', sourceType: 'script'},
    rules: {complexity: ['warn', 0]}
  }, file);
  for (const warning of warnings) {
    if (warning.fatal) throw new Error(warning.message);
    if (warning.ruleId !== 'complexity') continue;
    const score = Number(warning.message.match(/complexity of (\d+)/)[1]);
    stats.push({file, line: warning.line, score, label: warning.message.split(' has a complexity')[0]});
  }
}
const total = stats.reduce((sum, item) => sum + item.score, 0);
stats.sort((left, right) => right.score - left.score);
const fanOut = production.map(file => ({
  file,
  targets: [...new Set([...fs.readFileSync(file, 'utf8').matchAll(/\brequire\(['"]([^'"]+)['"]\)/g)].map(match => match[1]))]
}));
console.log(JSON.stringify({
  revision: cp.execFileSync('git', ['rev-parse', 'HEAD'], {encoding:'utf8'}).trim(),
  productionFiles: production.length,
  productionNonBlankLines: countLOC(production),
  repositoryJSFiles: files.length,
  repositoryNonBlankJSLines: countLOC(files),
  measuredFunctions: stats.length,
  averageCC: Number((total / stats.length).toFixed(2)),
  maxCC: stats[0].score,
  over10: stats.filter((item) => item.score > 10).length,
  over20: stats.filter((item) => item.score > 20).length,
  topFunctions: stats.slice(0, 12),
  staticRequireFanOut: fanOut
}, null, 2));
