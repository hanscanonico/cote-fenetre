// What the ground can be. The order is the number written in the tiles: add at the end, never move.
export const CLASSES = ['none', 'grass', 'garden', 'town', 'meadow', 'ley', 'wheat', 'barley', 'rye', 'maize', 'sorghum', 'rape', 'sunflower', 'soy', 'flax', 'hemp', 'beet', 'potato', 'vegetable', 'pulse', 'lucerne', 'lavender', 'herbs', 'rice', 'vine', 'orchard', 'nuts', 'olive', 'hops', 'tobacco', 'fallow', 'soil', 'nursery', 'grove', 'reeds', 'saltpan',
  'leaf', 'mixed', 'conifer', 'poplar', 'evergreen', 'larch', 'open', 'scrub', 'hedge', 'alp', 'scree', 'rock', 'ice', 'water', 'sea', 'sand', 'mud', 'shingle', 'marsh', 'road', 'track', 'ballast', 'yard', 'pitch', 'grave', 'runway', 'quarry', 'home', 'abroad'];
export const P = Object.fromEntries(CLASSES.map((c, i) => [c, i]));
export const WOODED = new Set(['leaf', 'mixed', 'conifer', 'poplar', 'evergreen', 'larch', 'open', 'hedge'].map(c => P[c]));
export const FIELD = c => c >= P.wheat && c <= P.nursery;
// kinds of trees and bushes
export const TREES = ['none', 'leaf', 'conifer', 'poplar', 'evergreen', 'larch', 'fruit', 'bush']; export const T = Object.fromEntries(TREES.map((c, i) => [c, i]));
// roofs and walls
export const ROOFS = ['tile', 'slate', 'zinc', 'flat', 'sheet', 'glass', 'stone', 'other']; export const WALLS = ['plaster', 'stone', 'brick', 'concrete', 'wood', 'cladding', 'glass', 'other'];
// single things that stand up
export const THINGS = ['steeple', 'turbine', 'pylon', 'mast', 'chimney', 'watertower', 'cross', 'lighthouse', 'tower', 'silo', 'tank', 'pole', 'pier', 'arch']; export const LINES = ['wire', 'bridge', 'platform', 'wall', 'barrier', 'railbridge', 'dam', 'cable', 'ramp'];
