#!/usr/bin/env python3
"""Reject PR commits lacking a DCO Signed-off-by trailer."""
import re,subprocess,sys
if len(sys.argv)!=3:sys.exit('usage: check_dco.py <base_sha> <head_sha>')
base,head=sys.argv[1:]
rev=subprocess.check_output(['git','rev-list',f'{base}..{head}'],text=True).splitlines()
if not rev:sys.exit('No pull-request commits in comparison range')
errors=[]
for sha in rev:
    message=subprocess.check_output(['git','show','-s','--format=%B',sha],text=True)
    if not re.search(r'^Signed-off-by:\s*.+\s+<[^<>\s]+@[^<>\s]+>\s*$',message,re.M):errors.append(sha[:12])
if errors:sys.exit('Missing DCO sign-offs on commits: '+', '.join(errors)+'\nUse git commit --amend -s (or git commit -s).')
print('Validated sign-off trailers for',len(rev),'commits')
