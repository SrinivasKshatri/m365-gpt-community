import json
from pathlib import Path
import unittest

ROOT=Path(__file__).resolve().parents[1]
DATA=json.loads((ROOT/'content.json').read_text(encoding='utf-8'))
class TestContent(unittest.TestCase):
    def test_coverage(self):
        self.assertGreaterEqual(len(DATA['catalog']),20)
        self.assertGreaterEqual(len(DATA['modules']),15)
        self.assertGreaterEqual(len(DATA['playbooks']),10)
        self.assertGreaterEqual(len(DATA['scripts']),10)
    def test_unique_ids(self):
        for group in ['modules','playbooks']:
            ids=[x['id'] for x in DATA[group]]
            self.assertEqual(len(ids),len(set(ids)))
    def test_complete_modules(self):
        for m in DATA['modules']:
            self.assertGreater(len(m['lesson']),70,m['id'])
            self.assertGreaterEqual(len(m['lab']['steps']),3,m['id'])
            self.assertGreaterEqual(len(m['lab']['options']),3,m['id'])
            self.assertTrue(0 <= m['lab']['correct'] < len(m['lab']['options']))
            self.assertTrue(m['source'].startswith('https://learn.microsoft.com/'))
            self.assertGreaterEqual(len(m['best_practices']),3)
            self.assertIn(m['level'],['Beginner','Intermediate','Advanced','Architect'])
    def test_playbooks_safe(self):
        for p in DATA['playbooks']:
            self.assertTrue(p['safe_command'])
            self.assertTrue(p['questions'])
            self.assertTrue(p['checks'])
            self.assertTrue(p['source'].startswith('https://learn.microsoft.com/'))
    def test_scripts_are_non_mutating(self):
        disallowed=['Remove-','Set-','New-','Add-','Disable-','Enable-','Start-ComplianceSearchAction','Update-Mg','Remove-Mg']
        for s in DATA['scripts']:
            self.assertIn(s['risk'],['Read-only','Connect only'])
            for cmd in disallowed:self.assertNotIn(cmd,s['command'],s['name'])
if __name__=='__main__':unittest.main()
