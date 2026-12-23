# Sets

Pieces that go together, almost always for one hero.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/sets.json
- Size: 6.5 MB, 1,866 items
- `marketable` and `market_hash_name` are the ones of its bundle: the set `Battleseeker` is `Battleseeker Set` on the market.
- They have no `def_index`, their `id` uses the name of the set in the game files.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `rarity` | `object` { id, name, color } | Rarity and its hex color |
| `image` | `string \| null` | Image URL |
| `heroes` | `object[]` { id, name } | Heroes that can use it, empty when it isn't for a hero |
| `created_at` | `string \| null` | Date it was added |
| `marketable` | `boolean` | Can be sold on the Steam market |
| `market_hash_name` | `string \| null` | Steam market name without the quality, null when it isn't marketable |
| `items` | `object[]` { id, name, rarity, heroes, image } | Pieces of the set |
| `treasures` | `object[]` { id, name, rarity, image } | Treasures it comes in |
| `original` | `object` { name, image_inventory } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "set-aberrant-observer",
    name: "Aberrant Observer",
    rarity: {
      id: "rarity-mythical",
      name: "Mythical",
      color: "#8847ff",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJazz1j_VPnAwvWoIX6a2ld38ZXm61fzfhLzjZPy6ydJo…",
    heroes: [
      {
        id: "hero-14",
        name: "Pudge",
      },
    ],
    created_at: "2024-07-09",
    marketable: true,
    market_hash_name: "Aberrant Observer",
    items: [
      {
        id: "cosmetic-26782",
        name: "Aberrant Observer - Back",
        rarity: {
          id: "rarity-mythical",
          name: "Mythical",
          color: "#8847ff",
        },
        heroes: [
          {
            id: "hero-14",
            name: "Pudge",
          },
        ],
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIyi3kajH-bBx82kenqV4ERn9Yng1VblUhjjiJPywiBa7…",
      },
      {
        id: "cosmetic-26783",
        name: "Aberrant Observer - Belt",
        rarity: {
          id: "rarity-mythical",
          name: "Mythical",
          color: "#8847ff",
        },
        heroes: [
          {
            id: "hero-14",
            name: "Pudge",
          },
        ],
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIyi3kajH-bBx82kenqV4ERn9Yng1VblUhjjiJPywiBe4…",
      },
      // 5 more
    ],
    treasures: [
      {
        id: "treasure-29639",
        name: "Crownfall 2024 Collector's Cache",
        rarity: {
          id: "rarity-mythical",
          name: "Mythical",
          color: "#8847ff",
        },
        image: "https://raw.githubusercontent.com/ByMykel/dota-image-tracker/main/static/panorama/images/econ/tools/crownfall_2024_collectors_cache.png",
      },
    ],
    original: {
      name: "Aberrant Observer",
      image_inventory: "econ/sets/DOTA_Item_Aberrant_Observer",
    },
  },
  // 1,865 more
]
```
