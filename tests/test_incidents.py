import sys, json, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
from build_cases import validate_case, build
class GuidedIncidentTests(unittest.TestCase):
    def test_all_scenarios_valid(self):
        files=list((ROOT/'incidents').glob('*.json'))
        self.assertGreaterEqual(len(files),3)
        for path in files:
            with self.subTest(path=path):validate_case(json.loads(path.read_text(encoding='utf-8')),path)
    def test_generated_js_is_current(self):
        self.assertEqual(0,build(True))
    def test_safety_no_automatic_actions(self):
        for f in (ROOT/'incidents').glob('*.json'):
            c=json.loads(f.read_text(encoding='utf-8'))
            self.assertTrue(c['sourceDocs'])
            for n in c['nodes'].values():
                self.assertIn(n['type'],('question','outcome'))
                if n['type']=='question':
                    self.assertNotIn('script',n)
                else:self.assertNotIn('execute',n)
    def test_all_branches_reach_outcome(self):
        for f in (ROOT/'incidents').glob('*.json'):
            c=json.loads(f.read_text(encoding='utf-8'))
            def go(n,seen):
                node=c['nodes'][n]
                if node['type']=='outcome':return True
                return all(go(opt['next'],seen|{n}) for opt in node['options'] if opt['next'] not in seen)
            self.assertTrue(go(c['startNode'],set()),c['id'])
if __name__=='__main__':unittest.main()
