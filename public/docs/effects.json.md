# Effects

Emblems, versus screens, teleports, kill streaks and weather.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/effects.json
- Size: 41 KB, 42 items
- `item_type` says which one it is.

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
| `treasures` | `object[]` { id, name, rarity, image } | Treasures it comes in |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "effect-663",
    def_index: "663",
    name: "Emblem of the Crystal Echelon",
    description: "Equippable by all heroes, the Emblem of the Crystal Echelon imbues its chosen bearers with an exclusive emblem featuring the Aegis of Champions and custom ambie…",
    item_type: "Emblem",
    rarity: {
      id: "rarity-legendary",
      name: "Legendary",
      color: "#d32ce6",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH-Ldm_WpMGmY2kRw-I73pA2-RxuiyJKzrHUJ7…",
    created_at: "2018-05-07",
    marketable: true,
    market_hash_name: "Emblem of the Crystal Echelon",
    original: {
      name: "Emblem of the Crystal Echelon",
      item_name: "#DOTA_Item_Emblem_of_the_Crystal_Echelon",
      image_inventory: "econ/tools/ti8_hero_relic",
    },
    heroes: [],
    treasures: [
      {
        id: "treasure-12189",
        name: "Immortal Treasure I 2018",
        rarity: {
          id: "rarity-immortal",
          name: "Immortal",
          color: "#e4ae39",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH-Ldm_WoOHaY90J0-Ljg-FzmUgjjm6mxsyED6…",
      },
      {
        id: "treasure-12193",
        name: "Immortal Treasure III 2018",
        rarity: {
          id: "rarity-immortal",
          name: "Immortal",
          color: "#e4ae39",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH-Ldm_WoOHaY90J0-Ljg-FzmUgjjm6mzs3ZYt…",
      },
      // 1 more
    ],
  },
  // 41 more
]
```
