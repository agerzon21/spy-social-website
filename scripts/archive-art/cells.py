"""The cells scripts/archive-art/run.sh draws: the plain Legendaries and the float page's examples (cells-base.json) and
every Unique on the ledger (?op=uniques), or with --missing <public/archive/art/index.json> only the Uniques that have
no picture yet (archive-pictures-1124: Beta 3's Uniques of Nov 24 stood on "Picture coming soon" because nobody re-ran
the pictures after Nov 18; a copy drawn once never changes, so a catch-up draws the new ones alone and never repaints an
old copy with a newer app look).
Usage: python3 cells.py <uniques.json> <cells-base.json> <out cells.json> [--missing <art index.json>]
Prints how many cells it wrote; 0 cells: run.sh stops before Metro."""
import json
import sys


def copy_cell(c):
    return {'key': f"u-{c['item_code']}-{c['serial']}", 'kind': c['item_kind'], 'code': c['item_code'], 'serial': c['serial'],
            'float': c['float'], 'pattern': c['pattern']}


def cells_of(live, base, drawn=None):
    """All cells (drawn None), else only the copies whose key isn't in `drawn` (the base cells are drawn already)."""
    copies = [copy_cell(c) for c in live]
    if drawn is None:
        return base + copies
    seen = set(drawn)
    return [c for c in copies if c['key'] not in seen]


def main(argv):
    args = argv[1:]
    drawn = None
    if '--missing' in args:
        i = args.index('--missing')
        with open(args[i + 1]) as fh:
            drawn = json.load(fh)
        args = args[:i] + args[i + 2:]
    uniques, base_file, out = args
    with open(uniques) as fh:
        live = json.load(fh)['copies']
    with open(base_file) as fh:
        base = json.load(fh)
    cells = cells_of(live, base, drawn)
    with open(out, 'w') as fh:
        json.dump(cells, fh)
    print(len(cells))


if __name__ == '__main__':
    main(sys.argv)
