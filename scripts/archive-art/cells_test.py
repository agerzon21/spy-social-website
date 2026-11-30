"""python3 -m unittest discover -s scripts/archive-art -p 'cells_test.py' (the site has no test runner; Python runs it)."""
import json
import os
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cells import cells_of  # noqa: E402

BASE = [{'key': 'l-hologram', 'kind': 'frame', 'code': 'hologram'}]
LIVE = [
    {'item_code': 'hologram', 'item_kind': 'frame', 'serial': 27, 'float': '0.1', 'pattern': 3},
    {'item_code': 'hologram', 'item_kind': 'frame', 'serial': 28, 'float': '0.2', 'pattern': None},
    {'item_code': 'frame_black_diamond', 'item_kind': 'frame', 'serial': 49, 'float': '0.3', 'pattern': 1},
]


class CellsTest(unittest.TestCase):
    def test_all_cells_base_then_every_copy(self):
        keys = [c['key'] for c in cells_of(LIVE, BASE)]
        self.assertEqual(keys, ['l-hologram', 'u-hologram-27', 'u-hologram-28', 'u-frame_black_diamond-49'])

    def test_missing_only_undrawn_copies_no_base(self):
        cells = cells_of(LIVE, BASE, ['l-hologram', 'u-hologram-27'])
        self.assertEqual([c['key'] for c in cells], ['u-hologram-28', 'u-frame_black_diamond-49'])
        self.assertEqual(cells[0], {'key': 'u-hologram-28', 'kind': 'frame', 'code': 'hologram', 'serial': 28, 'float': '0.2', 'pattern': None})

    def test_missing_nothing_new(self):
        self.assertEqual(cells_of(LIVE, BASE, ['u-hologram-27', 'u-hologram-28', 'u-frame_black_diamond-49']), [])

    def test_cli_missing(self):
        with tempfile.TemporaryDirectory() as d:
            p = lambda n: os.path.join(d, n)  # noqa: E731
            json.dump({'copies': LIVE}, open(p('u.json'), 'w'))
            json.dump(BASE, open(p('b.json'), 'w'))
            json.dump(['u-hologram-27'], open(p('i.json'), 'w'))
            here = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cells.py')
            r = subprocess.run([sys.executable, here, p('u.json'), p('b.json'), p('c.json'), '--missing', p('i.json')], capture_output=True, text=True, check=True)
            self.assertEqual(r.stdout.strip(), '2')
            self.assertEqual([c['key'] for c in json.load(open(p('c.json')))], ['u-hologram-28', 'u-frame_black_diamond-49'])


if __name__ == '__main__':
    unittest.main()
