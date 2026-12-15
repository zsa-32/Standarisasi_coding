import {build} from 'esbuild';

await build({
  entryPoints: ['src/cli.js'],
  outfile: 'dist/index.cjs',
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node24',
});
