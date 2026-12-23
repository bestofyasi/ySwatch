"""Build a reproducible, text-only ChatGPT plugin from the shared design guides."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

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

with ZipFile(output, 'w') as archive:
    for name, text in files.items():
        archive.writestr(ZipInfo(name), text, compress_type=ZIP_DEFLATED)
print(output)
