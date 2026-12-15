import assert from 'node:assert/strict';
import {test} from 'node:test';
import {pesan} from '../src/index.js';

test('pesan memuat topik default', () => {
  assert.match(pesan(), /standarisasi build/);
});

test('pesan memuat topik yang diteruskan', () => {
  assert.match(pesan('npm ci'), /npm ci/);
});
