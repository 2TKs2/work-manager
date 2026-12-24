'use strict';

// The Microsoft Store (appx) build must declare the `workmanager` URI
// scheme in its package manifest. Inside an appx, `app.setAsDefaultProtocolClient`
// returns true but registers nothing other apps can see (Electron docs), so
// without the manifest entry the browser cannot hand the OneDrive OAuth
// callback back to the app (#8572). The shipped v19.3.1 appx had no
// `windows.protocol` extension because its config lived in a CI secret that
// never declared one.
//
// Loads the config through electron-builder's own loader, so `extends` and its
// merge rules are exercised the same way the release workflow uses them.

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { getConfig } = require('app-builder-lib/out/util/config/config');

// getConfig logs "loaded configuration" to stdout. Under `node --test` the
// child's stdout carries the runner's serialized messages, and Node 22's parser
// tries to deserialize text that lands right after a message in the same chunk
// ("Unable to deserialize cloned data", build run 42880293974). Send the logger
// to stderr, which the runner reads as plain lines.
const builderUtilLog = require.resolve('builder-util/out/log', {
  paths: [require.resolve('app-builder-lib')],
});
require(builderUtilLog).log.stream = process.stderr;

const ROOT = join(__dirname, '..');
const APPX_CONFIG = 'build/electron-builder.appx.yaml';

const loadAppxConfig = () => getConfig(ROOT, join(ROOT, APPX_CONFIG), null);

test('appx config declares the workmanager URI scheme', async () => {
  const config = await loadAppxConfig();
  const schemes = [config.protocols, config.win?.protocols]
    .flat()
    .filter(Boolean)
    .flatMap((p) => p.schemes);
  assert.ok(
    schemes.includes('workmanager'),
    `expected scheme "workmanager", got ${JSON.stringify(schemes)}`,
  );
});

test('appx config keeps its Store identity', async () => {
  const { appx } = await loadAppxConfig();
  // Placeholders until the app has a Store reservation. The package family name in
  // electron/backup.ts is derived from them.
  assert.equal(appx.identityName, '2TKs2.WorkManager');
  assert.equal(appx.publisher, 'CN=2TKs2');
  assert.equal(appx.applicationId, 'WorkManager');
});

test('appx config builds only the appx target', async () => {
  const { win } = await loadAppxConfig();
  assert.deepEqual(
    [win.target].flat().map((t) => t.target),
    ['appx'],
  );
});

test('Store workflow builds from the in-repo appx config', () => {
  const workflow = readFileSync(
    join(ROOT, '.github', 'workflows', 'build-create-windows-store-on-release.yml'),
    'utf8',
  );
  assert.ok(
    workflow.includes(`--config ${APPX_CONFIG}`),
    `Store workflow must pass --config ${APPX_CONFIG}`,
  );
  assert.doesNotMatch(workflow, /WIN_STORE_ELECTRON_BUILDER_YML/);
});
