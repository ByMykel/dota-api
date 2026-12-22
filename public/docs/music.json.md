# Music

Music packs.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/music.json
- Size: 20 KB, 25 items

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `def_index` | `string` | Id of the item in the game files |
| `name` | `string` | Display name |
| `description` | `string \| null` | In-game description |
| `item_type` | `string` | Item type, like Sword or Taunt |
| `rarity` | `object` { id, name, color } | Rarity and its hex color |
| `image` | `string` | Image URL |
| `created_at` | `string` | Date it was added |
| `marketable` | `boolean` | Can be sold on the Steam market |
| `market_hash_name` | `string \| null` | Steam market name without the quality, null when it isn't marketable |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `heroes` | `any[]` | Heroes that can use it, empty when it isn't for a hero |
| `treasures` | `any[]` | Treasures it comes in |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "music-10850",
    def_index: "10850",
    name: "The International 2014 Music Pack",
    description: "Ride into battle with epic music from award-winning artist Chance Thomas. Granted to owners of the 2014 Compendium for The International.",
    item_type: "Music Pack",
    rarity: {
      id: "rarity-mythical",
      name: "Mythical",
      color: "#8847ff",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIijyEKzH-Ldl_WsIGie5mll9YT_pFq2FEj0m8O3-3ADt…",
    created_at: "2014-08-20",
    marketable: true,
    market_hash_name: "The International 2014 Music Pack",
    original: {
      name: "The International 2014 Music Pack",
      item_name: "#DOTA_Item_The_International_2014_Music_Pack",
      image_inventory: "econ/music/ti4_music_pack",
    },
    heroes: [],
    treasures: [],
  },
  // 24 more
]
```
