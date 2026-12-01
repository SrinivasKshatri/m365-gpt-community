#!/usr/bin/env python3
"""Conservative scan for accidentally committed secrets, tracked-only when git present."""
from pathlib import Path
import re,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
files=[]
if (ROOT/'.git').exists():
    r=subprocess.run(['git','ls-files','-z'],cwd=ROOT,capture_output=True)
    if r.returncode==0: files=[ROOT/p.decode() for p in r.stdout.split(b'\0') if p]
if not files:files=[p for p in ROOT.rglob('*') if p.is_file() and '.git' not in p.parts and '__pycache__' not in p.parts]
patterns=[('private key',re.compile(r'-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----')),
          ('GitHub token',re.compile(r'gh[pousr]_[A-Za-z0-9_]{30,}')),
          ('Azure/Entra client secret assignment',re.compile(r'(?i)(client_secret|OPENAI_API_KEY|AZURE_CLIENT_SECRET)\s*[:=]\s*["\']?[^\s"\'${}]{16,}'))]
fail=[]
for f in files:
    if f.suffix in ('.png','.jpg','.jpeg','.zip','.webp','.gif','.ico','.woff','.woff2'):continue
    if f.stat().st_size>3000000:continue
    try:s=f.read_text(encoding='utf-8')
    except (UnicodeDecodeError,OSError):continue
    for name,pattern in patterns:
        if pattern.search(s):fail.append(f'{f.relative_to(ROOT)}: suspected {name}')
if fail:sys.exit('\n'.join(fail))
print('Basic repository secret-pattern scan passed (not a replacement for specialized secret scanning).')
