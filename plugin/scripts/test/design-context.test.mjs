import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {inspectDesign} from '../design-context.mjs';

test('only ancestor guides apply, including for an unbuilt route', t => {
  const root = project(t);
  for (const dir of ['.', 'booking', 'loyalty']) {
    mkdirSync(join(root, dir), {recursive:true});
    writeFileSync(join(root, dir, 'DESIGN.md'), dir);
  }
  assert.deepEqual(inspectDesign(root, 'booking/new/page.tsx').guides, ['DESIGN.md','booking/DESIGN.md']);
  assert.deepEqual(inspectDesign(root, 'loyalty').guides, ['DESIGN.md','loyalty/DESIGN.md']);
  assert.throws(() => inspectDesign(root, '../outside'));
});

test('existing UI takes precedence over a React fallback', t => {
  const root = project(t);
  assert.equal(inspectDesign(root).candidate, undefined);
  writeFileSync(join(root,'package.json'), JSON.stringify({dependencies:{react:'19','react-dom':'19'}}));
  assert.equal(inspectDesign(root).candidate, 'shadcn/ui');
  writeFileSync(join(root,'components.json'), '{}');
  assert.equal(inspectDesign(root).next, 'inspect-existing');
  assert.equal(inspectDesign(root).candidate, undefined);
  mkdirSync(join(root,'mobile'));
  writeFileSync(join(root,'mobile/package.json'), '{"dependencies":{"react":"19","react-native":"1"}}');
  assert.equal(inspectDesign(root,'mobile').stack.reactWeb, false);
});

function project(t) {
  const root = mkdtempSync(join(tmpdir(),'yswatch-'));
  t.after(() => rmSync(root,{recursive:true,force:true}));
  return root;
}
