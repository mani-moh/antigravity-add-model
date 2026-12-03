#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const PLUGIN_NAME = 'antigravity-add-model';
const BUNDLE_ENTRIES = [
  'plugin.json',
  path.join('assets', 'logo.svg'),
  'skills',
  'README.md',
];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_TARGET_DIR = path.join(
  os.homedir(),
  '.gemini',
  'config',
  'plugins',
  PLUGIN_NAME,
);

function printUsage() {
  console.log(`Usage: node scripts/install-plugin.mjs [options]

Install or uninstall the ${PLUGIN_NAME} Antigravity plugin bundle.

Options:
  --patch-check      Run "npm run build" and "node scripts/deploy.mjs --check" (default)
  --no-check         Skip running build and deploy patch checks
  --force            Overwrite any existing plugin installation cleanly (default)
  --uninstall        Remove the installed plugin bundle
  --target <dir>     Override the destination plugin directory
  -h, --help         Show this help message
`);
}

function parseArgs(argv) {
  const options = {
    uninstall: false,
    force: true,
    patchCheck: true,
    targetDir: DEFAULT_TARGET_DIR,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    switch (arg) {
      case '--uninstall':
        options.uninstall = true;
        break;
      case '--force':
        options.force = true;
        break;
      case '--patch-check':
        options.patchCheck = true;
        break;
      case '--no-check':
        options.patchCheck = false;
        break;
      case '--target': {
        const next = argv[i + 1];
        if (!next || next.startsWith('-')) {
          throw new Error('Missing directory argument after --target.');
        }
        options.targetDir = path.resolve(next);
        i += 1;
        break;
      }
      case '-h':
      case '--help':
        options.help = true;
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }

  return options;
}

function assertSafeTargetDir(targetDir) {
  const resolved = path.resolve(targetDir);
  const parsed = path.parse(resolved);
  const forbidden = new Set([
    parsed.root,
    path.resolve(os.homedir()),
    REPO_ROOT,
  ]);

  if (forbidden.has(resolved)) {
    throw new Error(`Refusing to modify unsafe target directory: ${resolved}`);
  }
}

function validateBundleSources() {
  for (const entry of BUNDLE_ENTRIES) {
    const srcPath = path.join(REPO_ROOT, entry);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Required plugin bundle path is missing: ${entry}`);
    }
  }

  const manifestPath = path.join(REPO_ROOT, 'plugin.json');
  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch (err) {
    throw new Error(`Failed to parse plugin.json: ${err.message}`);
  }

  if (manifest.name !== PLUGIN_NAME) {
    throw new Error(
      `Expected plugin.json "name" to be "${PLUGIN_NAME}", got "${manifest.name}".`,
    );
  }
}

function installBundle(targetDir) {
  assertSafeTargetDir(targetDir);
  validateBundleSources();

  fs.mkdirSync(path.dirname(targetDir), { recursive: true });

  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }
  fs.mkdirSync(targetDir, { recursive: true });

  for (const entry of BUNDLE_ENTRIES) {
    const srcPath = path.join(REPO_ROOT, entry);
    const destPath = path.join(targetDir, entry);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.cpSync(srcPath, destPath, { recursive: true, force: true });
  }

  console.log(`Installed ${PLUGIN_NAME} plugin bundle to:`);
  console.log(`  ${targetDir}`);
}

function uninstallBundle(targetDir) {
  assertSafeTargetDir(targetDir);

  if (!fs.existsSync(targetDir)) {
    console.log(`Plugin is not installed at: ${targetDir}`);
    return;
  }

  fs.rmSync(targetDir, { recursive: true, force: true });
  console.log(`Removed ${PLUGIN_NAME} plugin bundle from:`);
  console.log(`  ${targetDir}`);
}

function runCommand(command, args, { shell = false, label }) {
  console.log(`\n> ${label}`);
  const result = spawnSync(command, args, {
    cwd: REPO_ROOT,
    stdio: 'inherit',
    shell,
  });

  if (result.error) {
    throw new Error(`Failed to run "${label}": ${result.error.message}`);
  }

  return result.status ?? 1;
}

function runBuildAndPatchCheck() {
  const buildStatus = runCommand('npm', ['run', 'build'], {
    shell: process.platform === 'win32',
    label: 'npm run build',
  });

  if (buildStatus !== 0) {
    console.error(
      `\nBuild failed with exit code ${buildStatus}. Fix compilation errors before deploying.`,
    );
    process.exit(buildStatus);
  }

  const deployScript = path.join(REPO_ROOT, 'scripts', 'deploy.mjs');
  if (!fs.existsSync(deployScript)) {
    console.warn(
      '\nWarning: scripts/deploy.mjs was not found; skipping patch check.',
    );
    return;
  }

  const checkStatus = runCommand(
    process.execPath,
    [deployScript, '--check'],
    { label: 'node scripts/deploy.mjs --check' },
  );

  if (checkStatus === 0) {
    console.log('\nPatch check passed.');
  } else {
    console.log(
      `\nPatch check exited with code ${checkStatus}. This is normal if Antigravity Desktop has not been patched yet.`,
    );
  }
}

function printNextSteps() {
  console.log(`
Next steps to activate the desktop patch:
  1. Close Antigravity Desktop completely (avoid EBUSY locks on app.asar).
  2. Run: node scripts/deploy.mjs
  3. Reopen Antigravity Desktop.

To revert later:
  - Restore desktop app: node scripts/deploy.mjs --restore
  - Remove plugin:       node scripts/install-plugin.mjs --uninstall
`);
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}\n`);
    printUsage();
    process.exit(1);
  }

  if (options.help) {
    printUsage();
    process.exit(0);
  }

  try {
    if (options.uninstall) {
      uninstallBundle(options.targetDir);
      return;
    }

    installBundle(options.targetDir);

    if (options.patchCheck) {
      runBuildAndPatchCheck();
    } else {
      console.log('\nSkipped build and patch check (--no-check).');
    }

    printNextSteps();
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
