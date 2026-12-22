# Couriers

Couriers that carry the items of the team.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/couriers.json
- Size: 341 KB, 218 items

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
    id: "courier-10041",
    def_index: "10041",
    name: "Mok",
    description: "One of the wildest beasts of the escaped menagerie that ran amok during the fall of Slom, this wily mandrill took Mok for his name, thinking the citizenry's cri…",
    item_type: "Mandrill Courier",
    rarity: {
      id: "rarity-legendary",
      name: "Legendary",
      color: "#d32ce6",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIyi3kajH_Xb1tioMGnY6Fl-u4r74Re-ERygm8W4rnVfv…",
    created_at: "2013-07-08",
    marketable: true,
    market_hash_name: "Mok",
    original: {
      name: "Mok",
      item_name: "#DOTA_Item_Mok",
      image_inventory: "econ/items/courier/mok/mok",
    },
    heroes: [],
    treasures: [
      {
        id: "treasure-10095",
        name: "Ghastly Treasure of Diretide",
        rarity: {
          id: "rarity-common",
          name: "Common",
          color: "#b0c3d9",
        },
        image: "https://cdn.steamstatic.com/apps/570/icons/econ/tools/treasure_chest_diretide.716941d9ebf4c3cf0f5134fd55989c7df73c5940.png",
      },
      {
        id: "treasure-10139",
        name: "Frosty Treasure of Frostivus",
        rarity: {
          id: "rarity-common",
          name: "Common",
          color: "#b0c3d9",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH_DGzNm1PG2C9ml2_ILn_hfjEU2oncXjq3JZv…",
      },
      // 7 more
    ],
  },
  // 217 more
]
```
