<div align="center">

# Dota 2 API

Dota 2 heroes and cosmetics as JSON, straight from the game files.

[Docs](https://bymykel.github.io/dota-api/) · [llms.txt](https://bymykel.github.io/dota-api/llms.txt) · [Report an issue](https://github.com/ByMykel/dota-api/issues)

</div>

It's still in development, so the files can change.

## Get a file

Every file is on GitHub, only in English for now:

```
https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/{file}
```

<!-- ENDPOINTS:START -->
| File | What's inside | Items | Size |
| --- | --- | ---: | ---: |
| [`heroes.json`](https://bymykel.github.io/dota-api/heroes.html) | Every hero, with its stats, abilities, talents and lore | 128 | 1.2 MB |
| [`cosmetics.json`](https://bymykel.github.io/dota-api/cosmetics.html) | Everything a hero can wear, piece by piece | 10,421 | 21.7 MB |
| [`sets.json`](https://bymykel.github.io/dota-api/sets.html) | Pieces that go together, almost always for one hero | 1,866 | 6.5 MB |
| [`treasures.json`](https://bymykel.github.io/dota-api/treasures.html) | Treasures and gifts, with what's inside | 975 | 9.8 MB |
| [`couriers.json`](https://bymykel.github.io/dota-api/couriers.html) | Couriers that carry the items of the team | 217 | 341 KB |
| [`wards.json`](https://bymykel.github.io/dota-api/wards.html) | Skins for observer and sentry wards | 86 | 78 KB |
| [`taunts.json`](https://bymykel.github.io/dota-api/taunts.html) | Animations a hero can do | 123 | 106 KB |
| [`loading_screens.json`](https://bymykel.github.io/dota-api/loading-screens.html) | Images shown while a match loads | 1,172 | 971 KB |
| [`hud_skins.json`](https://bymykel.github.io/dota-api/hud-skins.html) | Skins for the game interface | 96 | 64 KB |
| [`announcers.json`](https://bymykel.github.io/dota-api/announcers.html) | Voices that narrate the match | 61 | 51 KB |
| [`music.json`](https://bymykel.github.io/dota-api/music.html) | Music packs | 25 | 20 KB |
| [`cursor_packs.json`](https://bymykel.github.io/dota-api/cursor-packs.html) | Skins for the mouse cursor | 22 | 16 KB |
| [`terrains.json`](https://bymykel.github.io/dota-api/terrains.html) | Skins for the whole map | 13 | 9 KB |
| [`effects.json`](https://bymykel.github.io/dota-api/effects.html) | Emblems, versus screens, teleports, kill streaks and weather | 42 | 41 KB |
| [`bundles.json`](https://bymykel.github.io/dota-api/bundles.html) | Packs that aren't a set of one hero | 259 | 693 KB |
| [`all.json`](https://bymykel.github.io/dota-api/all.html) | Everything from every list in a single object, keyed by `id` | 15,506 | 41.8 MB |
<!-- ENDPOINTS:END -->

## Marketable

`marketable` says if an item or set can be sold on the Steam market. A set uses the value of its bundle, which can be different from the one of its pieces. Items that only come from treasures or bundles that can't be traded can't be traded either, like the pieces of Fires of Vashundol.

`market_hash_name` is the name on the Steam market, always in English, or `null` if the item isn't marketable. It doesn't have the quality, and some items are only on the market with it (`Genuine Entropic Shield`).

## Autographs

Many treasures have copies signed by a caster or player. They are in `treasures.json` with an `autograph`, which has the name and the original treasure. The `treasures` of an item only list the originals.

## What's left out

Only things you collect are here. Tools, stickers, tournament tickets and similar items are left out, also from the contents of treasures and bundles. The prefabs in use are in `CATEGORIES`, in `utils/gameData.js`. Workshop items that are in the game files but never came out, like the sets that lost a Collector's Cache vote, are left out too.

## How it works

The game files come from [dota-file-tracker](https://github.com/ByMykel/dota-file-tracker), the hero list from dota2.com and the item icons from [dota-image-tracker](https://github.com/ByMykel/dota-image-tracker). `update.js` reads them and saves the files in `public/api/en/`. It fails if an item points to an `id` that isn't in the API. A workflow runs it after dota-image-tracker updates the images for a new version of the game. dota-file-tracker checks for one once a week, on Sunday morning.

## Run it locally

It needs Node 18 or newer and no dependencies.

```
npm run update
npm run readme
npm run docs
```

`npm run readme` updates the table above. `npm run docs` builds the docs in `docs/dist/` with [littledocs](https://github.com/ByMykel/littledocs), and GitHub does the same when it deploys them.

## License

[MIT](LICENSE). Not affiliated with Valve. Dota 2 is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners.
