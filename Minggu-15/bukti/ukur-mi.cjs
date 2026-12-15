// Jalankan dari root Express setelah memasang typhonjs-escomplex@0.1.0 tanpa menyimpan dependency.
const fs = require('node:fs');
const path = require('node:path');
const {createRequire} = require('node:module');
const localRequire = createRequire(path.resolve('package.json'));
const analyzer = localRequire('typhonjs-escomplex');
const files = ['index.js', ...fs.readdirSync('lib').filter(file => file.endsWith('.js')).map(file => 'lib/' + file)];
for (const file of files) {
  const result = analyzer.analyzeModule(fs.readFileSync(file, 'utf8'));
  console.log(JSON.stringify({file, maintainability: result.maintainability, aggregate: result.aggregate.sloc}));
}
