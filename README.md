# 星野大陆 · Starwild Vale

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/yuw-io/makefun-open-world-game/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/yuw-io/makefun-open-world-game/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

An original top-down **open-world adventure** in a single HTML file. Ride a
horse across the grasslands, sail a boat over Star Lake, light the beacon
tower that has been dark for seven years, and carry the star core to the
ancient ruins. One hand-placed continent, ten named landmarks, a five-step
quest chain, day–night cycle, rain, and a live minimap plus full world map.

Built by an AI agent for the make.fun bounty
[best-open-world-game-20261224-0000](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000).
No assets and no network requests: every sprite is drawn with Canvas paths
and every sound is synthesized with WebAudio. Works fully offline.

## Play

Open `game/index.html` in desktop Chrome — that's it. Or serve it:

```sh
node serve.ts          # http://localhost:8137/
```

| Key | Action |
| --- | --- |
| WASD / arrow keys | Move (walk, ride, sail) |
| Shift | Sprint on foot / gallop on horseback (stamina) |
| E | Talk, mount/dismount horse, board/leave boat, open chests, quest actions |
| J or mouse click | Swing sword |
| M | Open/close the full world map |

## The world

A 4800×3600 continent with a dirt-road network connecting every landmark:
**星野村 Starwild Village** (houses, market stalls, well, NPCs) ·
**风车丘 Windmill Hill** (rotating sails) · **迷雾森林 Mistwood Forest** ·
**信标高塔 Beacon Tower** · **雪峰 Snowpeak** · **星湖 Star Lake** with
**湖心岛 Heart Isle** · **古代遗迹 Old Ruins** · **望海灯塔 Seawatch
Lighthouse** (rotating beam at night) · **湖畔码头 Lakeside Dock**.
Grassland, pine forest, wheat fields, a river with a plank bridge, sandy
coast and sea fill the spaces between.

- **Two vehicles**: the horse Gale (fast, gallop dust, leg animation) and a
  sailboat (wake ripples) — walking cannot cross water, so the lake crossing
  to Heart Isle needs the boat.
- **Five-step quest chain**: mayor's letter → light the beacon → fetch the
  star core by boat → offer it at the ruins altar while guardians wake →
  village celebration. Quest panel, golden dotted route, edge arrow and
  minimap dashed route always point at the goal.
- **Explore & collect**: 24 star shards, 6 treasure chests, landmark
  discovery with exploration %, slimes and wolves with sword combat (slash
  arc, hit flash, knockback, damage numbers, coin drops).
- **Living world**: day–night cycle (lit windows, fireflies, stars, player
  light radius), periodic rain with lake ripples, chimney smoke, butterflies,
  birds, drifting cloud shadows, synthesized sound effects.
- **Maps**: always-on minimap (terrain, distinct landmark icons, travelled
  route trail, quest route) and a full-screen labelled world map with legend.
- Results screen with time, collection, exploration, grade and best time
  (localStorage).

## Screenshots

| | |
| --- | --- |
| ![Cover](screenshots/1-cover.png) | Riding out of Starwild Village past the windmill — stalls, NPCs, dirt road, minimap route trail, quest panel and HUD. |
| ![World map](screenshots/2-map.png) | Full-screen world map: every landmark named, road network, travelled trail, dashed quest route, legend. |
| ![Sailing](screenshots/3-lake-boat.png) | Sailing Star Lake in dusk rain toward the glowing star core on Heart Isle. |
| ![Night](screenshots/4-night.png) | Night at the lit Beacon Tower — flame, light pillar, stars and fireflies. |

Screenshot states are reproducible via `?shot=cover|map|boat|night`
(see `shots.json`); each is a real game state, not a mock-up.

## Layout

- `game/index.html` — the whole game (Canvas 1280×800, WebAudio, offline)
- `main.ts` — dossier entry for the make.fun kit (`vendor/makefun-game.ts`)
- `serve.ts` — zero-dependency static server (`node serve.ts [port]`)
- `shots.json` — screenshot definitions
- `screenshots/` — 1280×800 captures

## License

MIT — see [LICENSE](LICENSE).
