// Read-only inventory. The agent resolves design decisions after inspecting the evidence.
import {existsSync, readFileSync, realpathSync, statSync} from 'node:fs';
import {dirname, isAbsolute, join, relative, resolve, sep} from 'node:path';
import {pathToFileURL} from 'node:url';

function inside(root, path) {
  const rel = relative(root, path);
  return !isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + sep);
}

export function inspectDesign(root, target = '.') {
  root = realpathSync(root);
  let dir = resolve(root, target);
  if (!inside(root, dir)) throw Error('Target outside workspace');
  while (!existsSync(dir) && dir !== root) dir = dirname(dir);
  dir = realpathSync(dir);
  if (!inside(root, dir)) throw Error('Target outside workspace');
  if (!statSync(dir).isDirectory()) dir = dirname(dir);

  const guides = [], signals = [];
  let stack;
  for (;;) {
    for (const name of ['DESIGN.md', 'components.json', 'tokens.json', 'design-system', 'components/ui', 'src/components/ui', 'package.json']) {
      const file = join(dir, name);
      if (!existsSync(file) || !inside(root, realpathSync(file))) continue;
      const path = relative(root, file);
      if (name === 'DESIGN.md' && statSync(file).isFile()) guides.unshift(path);
      else if (name === 'package.json') {
        const pkg = JSON.parse(readFileSync(file, 'utf8'));
        const deps = {...pkg.dependencies, ...pkg.devDependencies, ...pkg.peerDependencies};
        stack ??= {path, reactWeb: Boolean(deps.react && (deps['react-dom'] || deps.next) && !deps['react-native'])};
        for (const lib of Object.keys(deps)) {
          if (/^(@mui\/|@carbon\/|@mantine\/|@chakra-ui\/|@primer\/|@atlaskit\/|@radix-ui\/|shadcn$|antd$)/.test(lib)) signals.push({path, lib});
        }
      } else signals.push({path});
    }
    if (dir === root) break;
    dir = dirname(dir);
  }
  const next = guides.length ? 'read-guides' : signals.length ? 'inspect-existing' : 'ask-if-missing';
  return {guides, signals, stack, next, ...(next === 'ask-if-missing' && stack?.reactWeb ? {candidate: 'shadcn/ui'} : {})};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(inspectDesign(process.cwd(), process.argv[2]), null, 2));
}
