// What neither the map nor the laser says of the best-known buildings: the stone of their walls, the metal of their roofs, and the spires too thin to be measured from the air.
//   wall, roof, top, tip  inks of the walls, the slopes, the flat tops and the spires (see light.mjs)
//   steps  [u, v, half, z]: a square of that half-width is brought to that height; gables ['u' | 'v', from, to, middle, half, eave, ridge]
//   cones  { u, v, r, t (radius at the top), z0, z1, n sides, row }; tips [u, v, z]: how high the spire found there really goes; off [u, v, r]: no spire there; bare: none at all
//   at     where it really stands, where Wikidata is mistaken; with: other buildings that belong to it; walls: also the ramparts that near; wide_, loose: how far its buildings may stand
//   flag, glow  the pattern on its walls, how strongly it is lit at night; no: leave it to the ordinary builder
// All in metres, on the grid that monuments.mjs lays along its walls. Heights: from the articles about each building; the rest from what can be seen of them.
const S = (u, v, r, z0, z1, row, n = 8, t = 0) => ({ u, v, r, z0, z1, row, n, t });
export const BY_HAND = {
  Q180274: { roof: 'copper', steps: [[147, 34.5, 8.3, 56], [147, 68.5, 8.3, 44]], cones: [S(147, 34.5, 6.2, 56, 72, 'stone', 8, 5.4), S(147, 34.5, 4.6, 72, 113, 'stone'), S(147, 68.5, 7.4, 44, 59, 'stone', 8, 6.9), S(147, 68.5, 6.8, 59, 105, 'stone')] }, // Chartres
  Q745460: { roof: 'copper', steps: [[24.5, 14.5, 6.4, 100]], cones: [S(24.5, 14.5, 5.6, 100, 142, 'rose')] }, // Strasbourg
  Q476516: { roof: 'slate', steps: [[75.5, 34.5, 6.5, 66]], cones: [S(75.5, 34.5, 6.2, 66, 102, 'iron', 8, 5), S(75.5, 34.5, 2.7, 102, 151, 'iron')] }, // Rouen
  Q1032205: { wall: 'lava', steps: [[9, 37.5, 4.2, 46], [8, 14.5, 4.2, 46]], cones: [S(9, 37.5, 4.1, 46, 96, 'lava'), S(8, 14.5, 4.1, 46, 96, 'lava')], off: [[10, 26, 5]] }, // Clermont-Ferrand
  Q106934: { steps: [[49, 74, 3.4, 54]], cones: [S(49, 74, 3.4, 54, 112.7, 'slate')] }, // Amiens
  Q1366553: { steps: [[78, 37, 3.4, 54]], cones: [S(78, 37, 3.3, 54, 114, 'zinc')] }, // Orléans
  Q1711691: { steps: [[76, 51.5, 2.4, 50]], cones: [S(76, 51.5, 2.2, 50, 93, 'slate')] }, // Dijon
  Q2981: { roof: 'zinc', gables: [['u', 20, 62, 27, 7, 34, 44], ['u', 76, 106, 27, 7, 34, 44], ['v', 3, 50, 69, 7, 34, 44]], steps: [[69, 27, 3, 45]], cones: [S(69, 27, 2.9, 45, 96, 'slate')], off: [[119, 9, 4]], glow: 255 }, // Notre-Dame de Paris: the laser flew over its building site
  Q656738: { steps: [[9, 68, 4.8, 46], [9, 85, 4.8, 46]], cones: [S(9, 68, 4.6, 46, 81, 'stone'), S(9, 85, 4.6, 46, 81, 'stone')] }, // Bordeaux
  Q2887024: { with: [[418270, 6421384]], tip: 'stone' }, // Saint-Michel de Bordeaux, whose tower stands apart
  Q611944: { steps: [[25, 20, 5.6, 38]], cones: [S(25, 20, 5.2, 38, 80, 'stone')] }, // Autun
  Q907505: { steps: [[7.5, 15, 4.6, 38], [7.5, 33, 4.6, 38]], cones: [S(7.5, 15, 4.2, 38, 70, 'stone'), S(7.5, 33, 4.2, 38, 70, 'stone')] }, // Sées
  Q1636244: { steps: [[11, 32, 4.8, 44], [10, 12, 4.8, 44]], cones: [S(11, 32, 4.4, 44, 76, 'stone'), S(10, 12, 4.4, 44, 76, 'stone'), S(60, 22, 5, 54, 78, 'copper')] }, // Bayeux
  Q7709620: { wall: 'white', roof: 'slate', steps: [[30, 49.3, 4.3, 52]], cones: [S(30, 49.3, 3.4, 52, 72, 'stone')] }, // Lourdes
  Q975925: { wall: 'white', roof: 'stone', steps: [[17.5, 34.5, 5, 49]], cones: [S(17.5, 34.5, 3, 49, 61.5, 'white', 8, 2.3), S(17.5, 34.5, 1.7, 61.5, 72.7, 'gold', 6, .8)], glow: 255 }, // Notre-Dame de la Garde and her golden Virgin
  Q28785: { wall: 'white', roof: 'white', tip: 'white', glow: 255 }, Q1516: { wall: 'white', roof: 'zinc', glow: 255 }, // Sacré-Cœur, Fourvière
  Q651388: { roof: 'slate', tip: 'slate', walls: 330, wide_: 200, glow: 255 }, // Mont-Saint-Michel
  // spires of stone, too high above their place to be seen in a photograph from the air
  Q1468594: { roof: 'slate', tip: 'stone', tips: [[10, 18, 78], [9, 34, 77]] }, Q2419151: { tip: 'stone', tips: [[97, 17, 75], [97, 34, 75]] }, Q2942278: { tip: 'stone', tips: [[71, 11, 84]] }, Q1736171: { tip: 'stone' }, Q63504: { tip: 'stone' }, Q376932: { tip: 'stone' }, Q1774129: { tip: 'stone' }, Q1840649: { tip: 'stone' }, Q1708201: { tip: 'stone' }, Q3581916: { tip: 'stone' }, Q1514062: { tip: 'stone' }, Q1191209: { tip: 'white' }, Q1736169: { tip: 'stone' }, Q1736213: { roof: 'stone', tip: 'stone' }, Q184407: { tip: 'stone' }, Q2887022: { tip: 'white' }, Q919028: { tip: 'stone' }, Q2886896: { tip: 'stone' }, Q954262: { tip: 'stone', tips: [[8, 8, 66]] }, Q1736217: { tip: 'stone' }, Q1399824: { tip: 'stone' },
  Q9528: { tip: 'slate' }, Q671066: { tip: 'ochre', tips: [[42, 18, 88]] }, // Saint-Paul de Lyon, Metz
  // walls
  Q2942292: { wall: 'rose' }, Q2942307: { wall: 'brick' }, Q2942355: { wall: 'brick' }, Q3581873: { wall: 'brick' }, Q1581356: { wall: 'brick' }, Q13408: { wall: 'brick' }, Q3246466: { wall: 'concrete', tip: 'concrete' }, Q2942281: { wall: 'wood', roof: 'wood' }, // Rodez, Pamiers, Perpignan, Paris, Le Raincy, Créteil
  Q2942436: { wall: 'lava' }, Q1537302: { wall: 'lava', roof: 'tile', tip: 'lava' }, Q3129160: { wall: 'lava' }, Q1821831: { wall: 'lava' }, Q1346520: { wall: 'lava' }, Q2969692: { wall: 'lava' }, Q15943705: { wall: 'lava' }, // Saint-Flour, Le Puy, Aiguilhe and castles of the Cantal
  Q597090: { wall: 'white' }, Q1675088: { wall: 'stone' }, Q1344947: { wall: 'stone' }, Q2083583: { wall: 'stone' }, Q2520725: { wall: 'stone' }, Q3378220: { wall: 'white' }, // the North is not all brick
  Q1460418: { wall: 'concrete' }, Q638250: { wall: 'white', roof: 'flat' }, Q1048155: { wall: 'concrete' }, // the grey church in Metz, Ronchamp, the dark castle of Angers
  Q5270: { wall: 'rose', top: 'glass', roof: 'glass' }, Q8647: { wall: 'glass' }, Q3090112: { wall: 'glass' }, // towers of offices
  Q3533158: { at: [650104, 6977144], wall: 'concrete' }, Q92089: { fill: 22 }, // the tower at Amiens's station; Fort Boyard, whose court the laser took for water
  Q2633625: { walls: 230, wide_: 240, loose: 240 }, Q389269: { walls: 340, wide_: 340, loose: 400, roof: 'slate' }, // Brest, the walled city of Carcassonne
  Q3533430: { bare: true },
  // matched with the wrong building, or with a small part of it
  ...Object.fromEntries(['Q1902867', 'Q625', 'Q10149', 'Q2343868', 'Q2346436', 'Q2971101', 'Q20724645', 'Q3378542', 'Q2839983', 'Q2047247', 'Q803523', 'Q810101', 'Q3078293'].map(q => [q, { no: true }])),
};
// stone that belongs to a region: [x0, y0, x1, y1, ink], in Lambert-93; the first that fits
export const COUNTRY = [
  [985000, 6720000, 1090000, 6900000, 'rose'], // Vosges sandstone
  [905000, 6860000, 950000, 6920000, 'ochre'], // Jaumont stone around Metz
  [552000, 6260000, 592000, 6300000, 'brick'], [560000, 6300000, 575000, 6335000, 'brick'], [590000, 6285000, 640000, 6320000, 'brick'], // Toulouse, Montauban, Albi
  [695000, 6515000, 722000, 6545000, 'lava'], // Clermont-Ferrand, Riom
  [640000, 7000000, 760000, 7120000, 'brick'], // the North
  [425000, 6640000, 610000, 6735000, 'white'], // the white limestone of the Loire
];
