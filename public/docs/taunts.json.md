# Taunts

Animations a hero can do.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/taunts.json
- Size: 106 KB, 123 items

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
| `heroes` | `object[]` { id, name } | Heroes that can use it, empty when it isn't for a hero |
| `treasures` | `object[]` { id, name, rarity, image } | Treasures it comes in |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "taunt-8059",
    def_index: "8059",
    name: "Taunt: Mag Power!",
    description: "With a mighty flex, Magnus shows his power!<br><br>This Taunt can be used while running, and will not cancel teleport actions. Equip the item and bind a key to …",
    item_type: "Taunt",
    rarity: {
      id: "rarity-rare",
      name: "Rare",
      color: "#4b69ff",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG3zkWkQ7nAwt-vIUSe5ll7y4r17VfyUiL8n5Hf7S1M6…",
    created_at: "2015-02-25",
    marketable: true,
    market_hash_name: "Taunt: Mag Power!",
    original: {
      name: "Taunt: Mag Power!",
      item_name: "#DOTA_Item_Taunt_Mag_Power",
      image_inventory: "econ/taunts/taunt_icon_magnus_mag_power",
    },
    heroes: [
      {
        id: "hero-97",
        name: "Magnus",
      },
    ],
    treasures: [
      {
        id: "treasure-11290",
        name: "Manual of Fearsome Moves",
        rarity: {
          id: "rarity-mythical",
          name: "Mythical",
          color: "#8847ff",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH-LdlvWiIGiD6ltK4Ibh5E30DxyknMeyrHIP7…",
      },
    ],
  },
  // 122 more
]
```
