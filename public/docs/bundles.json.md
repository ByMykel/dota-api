# Bundles

Packs that aren't a set of one hero.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/bundles.json
- Size: 693 KB, 259 items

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
| `contains` | `object[]` { id, name, rarity, heroes, image } | What's inside |
| `treasures` | `object[]` { id, name, rarity, image } | Treasures it comes in |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "bundle-20191",
    def_index: "20191",
    name: "Regalia of the Bonelord Set",
    description: "This bundle contains all of the items in the 'Regalia of the Bonelord' set for Wraith King:",
    item_type: "Bundle",
    rarity: {
      id: "rarity-uncommon",
      name: "Uncommon",
      color: "#5e98d9",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJazz1j_VPnAwvWoIX6a2kRw84b441jYThvOip7lwiBU4…",
    created_at: "2013-06-13",
    marketable: true,
    market_hash_name: "Regalia of the Bonelord Set",
    original: {
      name: "Regalia of the Bonelord Set",
      item_name: "#DOTA_Item_Regalia_of_the_Bonelord_Set",
      image_inventory: "econ/sets/DOTA_Item_Regalia_of_the_Bonelord_Set",
    },
    contains: [
      {
        id: "cosmetic-5052",
        name: "Regalia of the Wraith Lord Cape",
        rarity: {
          id: "rarity-uncommon",
          name: "Uncommon",
          color: "#5e98d9",
        },
        heroes: [
          {
            id: "hero-42",
            name: "Wraith King",
          },
        ],
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIyi3kajH-HGwsO1PUSc7Fhyu5Xx7VjrSBzOkZDf6Spe0…",
      },
      {
        id: "cosmetic-5053",
        name: "Regalia of the Wraith Lord Sword",
        rarity: {
          id: "rarity-uncommon",
          name: "Uncommon",
          color: "#5e98d9",
        },
        heroes: [
          {
            id: "hero-42",
            name: "Wraith King",
          },
        ],
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIyi3kajH-HGwsO1PUSc7Fhyu5Xx7VjrSBzOkZDf6Spe0…",
      },
      // 3 more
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
  // 258 more
]
```
