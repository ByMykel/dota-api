# Announcers

Voices that narrate the match.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/announcers.json
- Size: 51 KB, 61 items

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
| `created_at` | `string \| null` | Date it was added |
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
    id: "announcer-10008",
    def_index: "10008",
    name: "Announcer: Dr. Kleiner",
    description: "This item replaces the Default announcer with the sharp mind of science's Dr. Kleiner.",
    item_type: "Announcer",
    rarity: {
      id: "rarity-mythical",
      name: "Mythical",
      color: "#8847ff",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIS41USlXvXR0YWgO3WY8Fh28ZXL4VXiSBP0jNjm-yBf7…",
    created_at: null,
    marketable: true,
    market_hash_name: "Announcer: Dr. Kleiner",
    original: {
      name: "Announcer: Dr. Kleiner",
      item_name: "#DOTA_Item_Announcer_Dr_Kleiner",
      image_inventory: "econ/announcer/announcer_kleiner",
    },
    heroes: [],
    treasures: [
      {
        id: "treasure-10135",
        name: "Expired Treasure of the Hunted Dragon",
        rarity: {
          id: "rarity-common",
          name: "Common",
          color: "#b0c3d9",
        },
        image: "https://cdn.steamstatic.com/apps/570/icons/econ/tools/treasure_chest_dragon_knight.137daf337c1c353eb3b2d8ee49077b385b78b6c0.png",
      },
    ],
  },
  // 60 more
]
```
