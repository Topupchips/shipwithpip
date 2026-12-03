import importlib
_MAP = {'skin': ('skin', 'Skin'), 'gut': ('more', 'Gut'), 'joint': ('more', 'Joint'), 'head': ('more', 'Head'),
        'bone': ('more', 'Bone'), 'synapse': ('more', 'Synapse'), 'battery': ('things', 'Battery'),
        'tree': ('things', 'Tree'), 'kernel': ('things', 'Kernel'), 'grape': ('things', 'Grape'), 'stem': ('things', 'Stem')}


class _K(dict):
    def __getitem__(self, k):
        m, c = _MAP[k]
        return getattr(importlib.import_module('kits.' + m), c)


KITS = _K()
