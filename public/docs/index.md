# Dota 2 API

> Dota 2 heroes and cosmetics in plain JSON, straight from the game files.

Use it for anything that needs Dota 2 item data: inventory viewers, trading sites, Discord bots. Names, rarities, images, sets and treasures, all in one place. No API key, nothing to host.

Every endpoint is a JSON file on GitHub, just GET it.

- Base URL: `https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/{file}`, only English for now
- Docs: https://bymykel.github.io/dota-api/
- Source: https://github.com/ByMykel/dota-api

## Fetch data

```js
const res = await fetch("https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/heroes.json");
const heroes = await res.json();
```

## Endpoints

- [Heroes](https://bymykel.github.io/dota-api/heroes.json.md): Every hero, with its stats, abilities, talents and lore. `heroes.json`, 1.2 MB
- [Cosmetics](https://bymykel.github.io/dota-api/cosmetics.json.md): Everything a hero can wear, piece by piece. `cosmetics.json`, 21.7 MB
- [Sets](https://bymykel.github.io/dota-api/sets.json.md): Pieces that go together, almost always for one hero. `sets.json`, 6.5 MB
- [Treasures](https://bymykel.github.io/dota-api/treasures.json.md): Treasures and gifts, with what's inside. `treasures.json`, 9.8 MB
- [Couriers](https://bymykel.github.io/dota-api/couriers.json.md): Couriers that carry the items of the team. `couriers.json`, 341 KB
- [Wards](https://bymykel.github.io/dota-api/wards.json.md): Skins for observer and sentry wards. `wards.json`, 78 KB
- [Taunts](https://bymykel.github.io/dota-api/taunts.json.md): Animations a hero can do. `taunts.json`, 106 KB
- [Loading screens](https://bymykel.github.io/dota-api/loading_screens.json.md): Images shown while a match loads. `loading_screens.json`, 971 KB
- [HUD skins](https://bymykel.github.io/dota-api/hud_skins.json.md): Skins for the game interface. `hud_skins.json`, 64 KB
- [Announcers](https://bymykel.github.io/dota-api/announcers.json.md): Voices that narrate the match. `announcers.json`, 51 KB
- [Music](https://bymykel.github.io/dota-api/music.json.md): Music packs. `music.json`, 20 KB
- [Cursor packs](https://bymykel.github.io/dota-api/cursor_packs.json.md): Skins for the mouse cursor. `cursor_packs.json`, 16 KB
- [Terrains](https://bymykel.github.io/dota-api/terrains.json.md): Skins for the whole map. `terrains.json`, 9 KB
- [Effects](https://bymykel.github.io/dota-api/effects.json.md): Emblems, versus screens, teleports, kill streaks and weather. `effects.json`, 41 KB
- [Bundles](https://bymykel.github.io/dota-api/bundles.json.md): Packs that aren't a set of one hero. `bundles.json`, 693 KB
- [All items](https://bymykel.github.io/dota-api/all.json.md): Everything from every list in a single object, keyed by `id`. `all.json`, 41.8 MB

## Tips

- Only things you collect are here. Tools, stickers, tournament tickets and similar items aren't.
- The files can be big. Grab the smallest one that has what you need, and leave `all.json` for when you really need it.
- Every item has an `id` like `cosmetic-6943` or `set-acid-hydra`. Lists point to each other through it: `cosmetics[].sets[].id` is a `sets[].id`.
- Every `id` you find in an item is in one of the lists, and in `all.json`.
- `image` is null for the few items without an icon in the game files or on Steam. Most are tournament bundles, you can show the images in `contains` instead.
- `marketable` comes from the game files. Items that only come from treasures or bundles that can't be traded can't be traded either.
- Use `market_hash_name` to link to the Steam market, it's null when the item isn't marketable. Some items are only there with their quality before the name: `Genuine Entropic Shield`.
