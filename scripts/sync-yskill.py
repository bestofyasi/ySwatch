"""Import Beyond the Happy Path from a local ySkills checkout and refresh the chat package."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1]
name = 'beyond-the-happy-path'
target = root / 'plugin/skills' / name / 'SKILL.md'
lock = root / 'scripts/yskill.json'
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('checkout', type=Path, help='path to the ySkills repository')
args = parser.parse_args()
source = Path('skills/ux-strategy') / name / (name + '.skill')
archive = args.checkout / source

with ZipFile(archive) as package:
    member = name + '/SKILL.md'
    if [item.filename for item in package.infolist() if not item.is_dir()] != [member]:
        raise SystemExit('The source package changed structure. Review its resources before importing.')
    text = package.read(member).decode('utf-8').replace('\r\n', '\n')

header, boundary, body = text.partition('\n---\n')
if not boundary or not header.startswith('---\n') or f'name: {name}' not in header.splitlines() or not body.strip():
    raise SystemExit('Expected a complete Beyond the Happy Path skill.')
# y-mode decides when to apply strategy. Leave routine edits alone.
if 'disable-model-invocation:' not in header:
    header += '\ndisable-model-invocation: true'
content = (header + boundary + body).encode()
target.parent.mkdir(parents=True, exist_ok=True)
target.write_bytes(content)
lock.write_text(json.dumps({
    'source': source.as_posix(),
    'archiveSha256': hashlib.sha256(archive.read_bytes()).hexdigest(),
    'skillSha256': hashlib.sha256(content).hexdigest(),
}, indent=2) + '\n')
subprocess.run([sys.executable, root / 'scripts/package-chatgpt.py'], check=True)
