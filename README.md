# Côté fenêtre

The window seat of any train in France, live: <https://fenetre.vantage-ledger.com>

![A field of lavender south of Montélimar, as the site paints it for the passengers of a TGV](public/card.jpg)

Choose a train that is running now. The page shows the landscape it is passing at this moment, painted in the flat inks of the posters that railway companies printed between the wars: the real hills, woods, houses and crops, under the real weather. Touch anything to learn what it is. Another page answers an old question for any journey: [which side of the train should you sit on?](https://fenetre.vantage-ledger.com/en/side)

There is no photograph and no video. Everything is drawn in the browser from the national map, by a WebGL 2 painter written for this site. Neither the page nor the server uses any library.

## How it works

- **The country** (`world/`). The files of IGN, the national mapping agency, are cut into squares of 8 km, then painted into tiles: height, kind of ground, trees one by one, houses with their roofs. Nine levels, each twice as coarse as the one before. Only what lies near a railway is made in full detail.
- **The trains** (`trains/`). SNCF publishes its timetable and, every two minutes, its delays, but not where its trains are. The site finds the tracks each train takes between two stops, then makes it speed up, keep to the limits of the line and brake, so that it arrives at the hour announced.
- **The monuments** (`world/monuments.mjs`, `public/monument.mjs`). About 950 cathedrals, castles and towers get their own shape from the laser survey of IGN: heights every half metre become a few dozen flat pieces of roof and wall, and cones for all that is pointed, in about one kilobyte each. The Eiffel Tower, the great cable bridges and the cooling towers of eleven power stations are drawn by hand (`public/special.mjs`).
- **What each window sees** (`world/views.mjs`). Every hundred metres of track, rays go out on both sides over the ground, the woods and the houses, until something stops them. The seas, lakes, castles and summits they reach make the strip map of a journey, the names over the picture and the advice on where to sit.
- **The painting** (`public/engine.mjs`, `public/glsl.mjs`). Each kind of ground has four inks for each month, from light to deep, and a lithograph's grain between them. Trees are drawn by a small program that grows them, and so are the grasses, reeds, wheat, maize and vines beside the track, as high as they stand in that month. What is close goes by in streaks, as it does from a real train.
- **The letters** (`public/letters.mjs`). The name of the place fills the width of the poster. Its capitals are built from strokes, so they stretch without growing thinner.
- **The sound** (`public/sound.mjs`). A low roll, the air on fast lines, the beat of the joints on small ones: made in the browser from the speed of the train. Nothing is recorded.
- **The posters** (`tools/pictures.mjs`, `trains/posters.mjs`). The finest views were painted by the site itself, each in its best season and light. The wall of posters says when the next train passes each of them.

What is invented is said to be on the [about page](https://fenetre.vantage-ledger.com/en/about): where each tree stands inside a wood, every blade of grass, doors, windows and station clocks, where the rails are joined, and everything but the relief outside France.

## Running it

It needs Node 24 and nothing else.

```sh
node tests/country.mjs state          # a made-up valley around a real track, in about half a minute
STATE=state OFFLINE=1 node server/serve.mjs   # then open http://127.0.0.1:8870
```

`docs/COUNTRY.md` tells how to paint the real country: about 80 GB to download, then a night of work for a good computer.

```sh
node --test tests/parts.test.mjs tests/world.test.mjs tests/site.test.mjs
PLAYWRIGHT_CORE=/path/to/playwright-core node tests/page.mjs chromium   # or firefox, webkit
```

`host/` holds what keeps the site running on a computer at home.

## Sources

| What | From | Licence |
|---|---|---|
| Ground, buildings, roads, water, names, railways, forests, crops | [IGN](https://geoservices.ign.fr/): RGE ALTI, LiDAR HD, BD TOPO, BD Forêt, RPG 2025 | Licence Ouverte 2.0 |
| Timetable and delays | [SNCF](https://transport.data.gouv.fr/datasets/horaires-sncf), through transport.data.gouv.fr | ODbL |
| Tracks, tunnels and speeds | [SNCF Réseau](https://ressources.data.sncf.com/) and IGN | ODbL, Licence Ouverte 2.0 |
| Relief beyond the border | [Copernicus DEM GLO-90](https://registry.opendata.aws/copernicus-dem/) | free, with the notice given on the about page |
| Known places | [Wikidata](https://www.wikidata.org/) | CC0 |
| Weather | [Open-Meteo](https://open-meteo.com/) | CC BY 4.0 |
| Text letters | [Spinnaker](https://fonts.google.com/specimen/Spinnaker), Sorkin Type | OFL |

This site has no link with SNCF or IGN.
