# Painting the real country

What the site shows is made once, on a computer with about 100 GB of free disk and 8 threads, then only read. It is made again when the national files change enough to be worth it (once a year is plenty). Everything runs with Node 24 and `7z`, in one folder:

```
raw/        the national map, cut into squares of 8 km
height/     ground and laser heights near the railways
tiles/      the painted country
```

1. **What to make.** `trains/net-build.mjs` turns the track sections of BD TOPO into `trains/rails.bin` (already in the repository); `world/want.mjs` lists every tile close enough to a line that trains use (`want.bin`).
2. **The maps.** `world/cut-all.sh LIST ARCHIVES raw TAG` cuts the archives of IGN's download service as they arrive, then deletes them: BD TOPO by department (tag `t`), RPG by region (`p`), BD Forêt by department (`f`).
3. **The heights.** `node world/fetch-heights.mjs want.bin height 4.5 4` asks IGN's map service for the squares still missing, at 4.5 MB/s. Then `node world/laser.mjs want.bin height` brings in the ground of the laser survey wherever a line is younger than the older ground model, which still shows the hill it was dug through.
4. **The known places.** `node world/famous.mjs` asks Wikidata for castles, lakes, summits and the like; `node world/sights.mjs` finds the building or the top each one stands for; `node world/tops.mjs` measures how tall it really is, and leaves out what no longer stands (`world/gone.mjs`).
5. **The monuments.** `node world/monuments.mjs outline`, then `fetch`, then `shape`: which buildings of the map each one is made of, what the surveys saw of them, and their shapes, for `public/monuments.bin` and its index `public/monuments.json`. Those that need help are in `world/byhand.mjs`: the stone, the metal of a roof, the height of a thin spire. The houses they replace are listed in `world/skip.json`, which the next step reads.
6. **The track beds.** Start the site once with `gtfs.zip`, so that it finds the way of every train (`legs/`, less than a minute), then `node world/beds.mjs legs beds.bin`. The ground is fitted to the heights the trains run at: the survey does not know every cutting.
7. **The tiles.** `node world/build-all.mjs raw height want.bin tiles 6 beds.bin` makes the squares still missing with six processes; `node world/top.mjs tiles height 6` then makes the three coarsest levels from them. Write a new word in `tiles/version`: visitors' browsers keep a tile for as long as that word lasts.
8. **The names along the tracks.** `node world/along.mjs raw height towns.bin`
9. **What the windows see.** `node world/views.mjs raw height tiles want.bin towns.bin sights.json views.bin 6`, then `node trains/map-build.mjs STATE` for the lines of the small map.
10. **The posters.** `tools/pictures.mjs` paints them from a site that runs; it says how.

Every step can be stopped and started again, except the ninth. With little memory, use fewer processes and set `HEAP`, the most that each may take in MB: 700 is enough for the tiles, 900 for the views. `MOST=60` makes the 60 largest squares first, which are the ones that need it.

The site then needs `tiles/`, `raw/` (to say what stands at a place), `towns.bin` and `views.bin`. It fetches the timetable by itself, and finds the way between any two stops when it first meets them.

`tests/country.mjs` does all of this in miniature, on a valley that does not exist.
