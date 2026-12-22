# Terrains

Skins for the whole map.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/terrains.json
- Size: 9 KB, 13 items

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
    id: "terrain-11476",
    def_index: "11476",
    name: "The King's New Journey",
    description: "This terrain does not expire.",
    item_type: "Terrain",
    rarity: {
      id: "rarity-mythical",
      name: "Mythical",
      color: "#8847ff",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJGzyVmxWfibycW0J3WS_Glh8ZXm61DpD0TzyZOxrXNat…",
    created_at: "2016-12-12",
    marketable: true,
    market_hash_name: "The King's New Journey",
    original: {
      name: "The King's New Journey",
      item_name: "#DOTA_Item_The_Kings_New_Journey",
      image_inventory: "econ/terrain/journey_terrain",
    },
    heroes: [],
    treasures: [],
  },
  // 12 more
]
```
