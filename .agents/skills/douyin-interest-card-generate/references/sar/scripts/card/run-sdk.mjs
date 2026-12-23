import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const sdk = '@open-dy/vibecoding-sdk-opencard';

async function runSarCardSdk(action) {
  if (action !== 'init' && action !== 'build') throw new Error('Expected init or build');
  const entry = action === 'init' ? '/build/sar-card/init' : '/build/sar-card';
  const [game, host] = process.argv.slice(2);
  if (!game || !host) throw new Error('Expected <sar_game> <card-app>');

  const card = path.join(realpathSync(host), 'opencard');
  const manifest = path.join(card, 'package.json');
  const load = createRequire(manifest);
  const resolve = () => load.resolve(sdk + entry);
  let executable;
  try {
    executable = resolve();
  } catch (error) {
    if (error.code === 'MODULE_NOT_FOUND') {
      const { dependencies, devDependencies } = JSON.parse(readFileSync(manifest, 'utf8'));
      if (!dependencies?.[sdk] && !devDependencies?.[sdk]) throw new Error(`Declare ${sdk} in ${manifest}`, { cause: error });
      execFileSync('pnpm', ['install'], { cwd: card, stdio: 'inherit' });
      try { executable = resolve(); } catch (installError) { error = installError; }
    }
    if (!executable) {
      if (error.code !== 'ERR_PACKAGE_PATH_NOT_EXPORTED') throw error;
      throw new Error(`The OpenCard SDK installed in ${card} does not provide ${entry}. Install the OpenCard SDK version that includes the SAR Card templates and retry.`, { cause: error });
    }
  }
  await import(pathToFileURL(executable).href);
}

const [action] = process.argv.splice(2, 1);
await runSarCardSdk(action);
