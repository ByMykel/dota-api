# HUD skins

Skins for the game interface.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/hud_skins.json
- Size: 64 KB, 96 items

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
    id: "hud-skin-10137",
    def_index: "10137",
    name: "Cruel Diretide",
    description: "As tide and temperature turn, life ebbs from the land.  The Diretide has arrived.",
    item_type: "Hud Skin",
    rarity: {
      id: "rarity-rare",
      name: "Rare",
      color: "#4b69ff",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGI2j31j_WOPQ_M6oJ36D7FJwutShuQviFU2hzMTlqHBZ7…",
    created_at: null,
    marketable: true,
    market_hash_name: "Cruel Diretide",
    original: {
      name: "Cruel Diretide",
      item_name: "#DOTA_Item_Cruel_Diretide",
      image_inventory: "econ/huds/hud_diretide",
    },
    heroes: [],
    treasures: [
      {
        id: "treasure-15374",
        name: "Level 6 Present",
        rarity: {
          id: "rarity-rare",
          name: "Rare",
          color: "#4b69ff",
        },
        image: "https://cdn.steamstatic.com/apps/570/icons/econ/tools/present_06.b1e703152899b24042b4fd627eb61e41e9c35c88.png",
      },
    ],
  },
  // 95 more
]
```
