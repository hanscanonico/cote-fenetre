# Côté fenêtre: design of record

Take the window seat of any train that is running in France right now, and see the country it is crossing, painted like a travel poster of the 1930s.

## What a visitor gets

1. **A window.** The page opens in a real train, at the place where the timetable and the last reported delay put it. The landscape goes by at the train's speed. Beneath it, in painted capitals, the name of the place being crossed.
2. **Everything in it is real.** The hills, the woods, each tree near the line, each house with its roof, each field with this year's crop. Touch anything and the page says what it is.
3. **Which side to sit on.** For any train: what each side will show, and when. Useful the day one books a seat.
4. **Another hour, another month.** The same place in May, or at dusk: fields change with their crop.
5. **A poster to keep**, drawn from the view of that very moment.
6. **"I am on this train."** A traveller on board sees what their own window shows, with names. The position never leaves the phone.
7. **A window to leave open.** It can fill the screen, with the sound of the ride made on the spot, and goes from train to train by itself.

## Where the world comes from

| What | Source | Licence |
|---|---|---|
| Ground | IGN, RGE ALTI and LiDAR HD | Licence Ouverte 2.0 |
| Height of trees near the line | IGN, LiDAR HD (MNH) | Licence Ouverte 2.0 |
| Houses, roads, water, woods, names, railways | IGN, BD TOPO | Licence Ouverte 2.0 |
| Crops, field by field | RPG 2025, IGN and ASP | Licence Ouverte 2.0 |
| Mountains beyond the border | Copernicus GLO-90 | free, with attribution |
| Timetables and delays | SNCF, through transport.data.gouv.fr | ODbL |
| Line speeds | SNCF Réseau | ODbL |
| Weather | Open-Meteo | CC BY 4.0, free for a site that earns nothing |

## How it is built

- `world/` turns the national files into tiles, once, on the server. A block is 8,192 m; the finest tile is 256 m. Nine levels, each twice as coarse as the one before.
- `trains/` reads the timetable every night and the delays every two minutes, finds the tracks each train takes, and says where each train is.
- `public/` is the page: a WebGL2 painter with no dependency. Four inks per colour, a lithograph's grain between them.
- `server/` serves both. No account, no cookie. Visits are counted without keeping anything about the visitors.

## Rules

- What is invented is said to be invented: the seat, the clouds' shapes, the sound, the exact speed between two stations.
- Not affiliated with SNCF. No logo, no sound of theirs.
- Never more than three flashes a second over a large part of the picture.
