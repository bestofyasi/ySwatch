"""Build a reproducible, text-only ChatGPT plugin from the shared design guides."""
import argparse
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true', help='check the published ZIP without rewriting it')
args = parser.parse_args()

root = Path(__file__).resolve().parents[1]
plugin = root / 'plugin'
skills = plugin / 'skills'
output = root / 'site/public/yswatch.zip'
entry = (plugin / 'docs/chatgpt.md').read_text()
files = {'plugin.json': (plugin / 'plugin.json').read_text(), 'LICENSE': (root / 'LICENSE').read_text()}
prefix = 'skills/y-mode/'

for page in sorted((skills / 'y-mode/playbooks').glob('*.md')):
    files[prefix + 'playbooks/' + page.name] = page.read_text()

def body(path):
    return path.read_text().split('\n---\n', 1)[1].lstrip()

for path in sorted(skills.glob('*/SKILL.md')):
    name = path.parent.name
    if name in {'y-mode', 'look', 'critique'}:
        continue
    files[prefix + 'references/' + name + '.md'] = body(path)
    if name.startswith('principle-'):
        entry += f'\n- [{name}](references/{name}.md)'
files[prefix + 'references/critic.md'] = body(plugin / 'agents/yswatch-critic.md')
files[prefix + 'SKILL.md'] = entry + '\n'

for target in re.findall(r'\]\(([^)]+)\)', entry):
    if prefix + target not in files:
        raise SystemExit(f'Missing ChatGPT reference: {target}')
for page in files:
    if page.startswith(prefix + 'playbooks/') and f'({page[len(prefix):]})' not in entry:
        raise SystemExit(f'Unlisted ChatGPT playbook: {page}')

if args.check:
    with ZipFile(output) as archive:
        if sorted(archive.namelist()) != sorted(files) or any(
            archive.read(name) != text.encode() for name, text in files.items()
        ):
            raise SystemExit('Stale ZIP. Run python3 scripts/package-chatgpt.py')
else:
    with ZipFile(output, 'w') as archive:
        for name, text in files.items():
            archive.writestr(ZipInfo(name), text, compress_type=ZIP_DEFLATED)
print(output)
