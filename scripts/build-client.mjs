/**
 * Bundle the browser half into one DSH module-loader factory.
 *
 * The package commits the generated client.js, so installing or updating the
 * plugin never runs a build script. Run `npm run build` after editing JSX.
 */

import { build } from 'esbuild'
import { writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const result = await build({
  absWorkingDir: root,
  entryPoints: ['src/client/index.jsx'],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome100'],
  external: ['react'],
  jsx: 'transform',
  charset: 'utf8',
  minify: false,
  legalComments: 'none',
  logLevel: 'warning',
})

const code = result.outputFiles[0].text
const output = [
  '/**',
  ' * dsh-my-prompt — generated browser bundle.',
  ' * Source: src/client/*.jsx. Rebuild with `npm run build`; do not edit by hand.',
  ' */',
  'window.__ModuleLoader__.load({',
  "  id: 'dsh-my-prompt',",
  '  factory(require) {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  code.trimEnd(),
  '    return module.exports.default ?? module.exports;',
  '  },',
  '});',
  '',
].join('\n')

await writeFile(join(root, 'client.js'), output, 'utf8')
process.stdout.write(`Built client.js (${Buffer.byteLength(output, 'utf8')} bytes)\n`)
