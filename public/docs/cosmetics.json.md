# Cosmetics

Everything a hero can wear, piece by piece.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/cosmetics.json
- Size: 21.6 MB, 10,421 items
- `slot` is the part of the hero it replaces, like Weapon or Shoulder.
- `sets` and `treasures` are where the piece comes from.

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
| `image` | `string \| null` | Image URL |
| `created_at` | `string \| null` | Date it was added |
| `marketable` | `boolean` | Can be sold on the Steam market |
| `market_hash_name` | `string \| null` | Steam market name without the quality, null when it isn't marketable |
| `original` | `object` { name, item_name, image_inventory } | Raw values from the game files |
| `heroes` | `object[]` { id, name } | Heroes that can use it, empty when it isn't for a hero |
| `slot` | `object` { id, name } | Part of the hero it goes on |
| `styles` | `string[]` | Names of its styles |
| `sets` | `object[]` { id, name, rarity, image } | Sets it's in |
| `treasures` | `object[]` { id, name, rarity, image } | Treasures it comes in |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "cosmetic-4517",
    def_index: "4517",
    name: "Horns of the Wicked Succubus",
    description: "From deepest twilight come temptations dark and terrifying.",
    item_type: "Horns and Hair",
    rarity: {
      id: "rarity-uncommon",
      name: "Uncommon",
      color: "#5e98d9",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIyi3kajH-fBxs-vOn2H5F97u5Pk5mbvQBTjoZr28XMU-…",
    created_at: "2013-05-13",
    marketable: true,
    market_hash_name: "Horns of the Wicked Succubus",
    original: {
      name: "Horns of the Wicked Succubus",
      item_name: "#DOTA_Item_Horns_of_the_Wicked_Succubus",
      image_inventory: "econ/items/queenofpain/tpl_hair_lvl1/tpl_hair_lvl1",
    },
    heroes: [
      {
        id: "hero-39",
        name: "Queen of Pain",
      },
    ],
    slot: {
      id: "slot-head",
      name: "Head",
    },
    styles: [
      "Small Horns",
      "Medium Horns",
      // 1 more
    ],
    sets: [
      {
        id: "set-wicked-succubus",
        name: "The Wicked Succubus",
        rarity: {
          id: "rarity-common",
          name: "Common",
          color: "#b0c3d9",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJazz1j_VPnAwvWoIX6a2kF894zx7mb0VB7yi5T17h1I6…",
      },
    ],
    treasures: [
      {
        id: "treasure-11867",
        name: "Trust of the Benefactor 2016",
        rarity: {
          id: "rarity-immortal",
          name: "Immortal",
          color: "#e4ae39",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH-LdlfW1J26E8Wl68rjg4lzYQxj_m5Dh_jZU_…",
      },
      {
        id: "treasure-15144",
        name: "Bonus Gift",
        rarity: {
          id: "rarity-uncommon",
          name: "Uncommon",
          color: "#5e98d9",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH_Hdxd6eJnKZ4lpwuoTyvgrlFBynx5WwqiZYv…",
      },
      // 2 more
    ],
  },
  // 10,420 more
]
```
