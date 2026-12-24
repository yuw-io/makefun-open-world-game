// 星野大陆 · Starwild Vale — dossier entry for the make.fun bounty
// best-open-world-game-20261224-0000.
//
// NOTE: vendor/makefun-game.ts is added from the official kit before
// bundling; the import shape below follows the kit contract
// (buildDossier / DossierError / DossierCaps) and is verified against
// the kit starter at bundle time.
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const caps: DossierCaps = {
  maxTotalBytes: Math.floor(1.5 * 1024 * 1024), // dossier total ≤ 1.5 MiB
  maxScreenshots: 4,                            // at most 4 screenshots
  maxScreenshotBytes: 256 * 1024,               // each screenshot ≤ 256 KiB
};

const dossier = {
  title: "星野大陆 · Starwild Vale",
  tagline:
    "A top-down open-world adventure: ride a horse across the grasslands, " +
    "sail a boat over Star Lake, light the beacon tower, and carry the " +
    "star core to the ancient ruins — one continent, five quests, " +
    "day-night cycle, rain, minimap and a full world map.",
  description: [
    "Starwild Vale is a complete HTML5 open-world game in a single file",
    "(game/index.html, zero network requests, works offline). A hand-placed",
    "4800×3600 continent connects ten named landmarks — Starwild Village,",
    "Windmill Hill, Mistwood Forest, the Beacon Tower, Snowpeak, Star Lake",
    "with its Heart Isle, the Old Ruins, Seawatch Lighthouse and the",
    "Lakeside Dock — with a dirt-road network the player can actually follow.",
    "",
    "Travel on foot (sprint with stamina), ride the horse Gale, or sail a",
    "boat across the lake (walking cannot cross water). A five-step quest",
    "chain strings the whole map together: take the mayor's letter, light",
    "the beacon, fetch the star core from Heart Isle, offer it at the ruins",
    "altar while guardians wake, then return for the village celebration.",
    "Along the way: 24 star shards, 6 treasure chests, slimes and wolves",
    "with sword combat (slash arc, hit flash, knockback, damage numbers),",
    "landmark discovery and exploration %, a live minimap with travelled",
    "route trail and dashed quest route, a full-screen labelled world map",
    "(M), a day-night cycle with lit windows, fireflies and a rotating",
    "lighthouse beam, periodic rain with lake ripples, synthesized WebAudio",
    "sound effects, and a results screen with grade and best time.",
  ].join("\n"),
  howToPlay: [
    "Open game/index.html in desktop Chrome (or run: node serve.ts).",
    "WASD / arrow keys move · Shift sprint/gallop · E talk, mount horse,",
    "board boat, open chests · J or click to swing the sword · M world map.",
    "Follow the golden dotted route and the quest panel to the next goal.",
  ].join("\n"),
  screenshots: [
    {
      path: "screenshots/1-cover.png",
      caption:
        "Riding Gale out of Starwild Village past the windmill — market stalls, " +
        "NPCs, dirt road, minimap with route trail, quest panel and HUD.",
    },
    {
      path: "screenshots/2-map.png",
      caption:
        "Full-screen world map: every landmark named with its own icon, road " +
        "network, travelled trail, dashed quest route and legend.",
    },
    {
      path: "screenshots/3-lake-boat.png",
      caption:
        "Sailing Star Lake in dusk rain toward the glowing star core on Heart " +
        "Isle — wake ripples, dock, fisher and the horse waiting ashore.",
    },
    {
      path: "screenshots/4-night.png",
      caption:
        "Night at the lit Beacon Tower: flame and light pillar, stars, " +
        "fireflies, lamp glow, keeper NPC, horse and a slime in the pines.",
    },
  ],
  entry: "game/index.html",
};

export async function main() {
  try {
    return await buildDossier({ caps, ...dossier });
  } catch (err) {
    if (err instanceof DossierError) {
      console.error("dossier rejected:", err.message);
    }
    throw err;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await main();
}
