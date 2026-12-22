# Treasures

Treasures and gifts, with what's inside.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/treasures.json
- Size: 9.8 MB, 975 items
- Only items of the other lists are in `contains`. Extras like battle pass levels, gem packs or name tags aren't.
- `contains` has the normal items, `contains_rare` the bonus drops, with their `chance`.
- `autograph` is for copies signed by a player or caster. It has the name and the original treasure, null for the rest.
- Items only list the original treasures in `treasures`, not the signed copies.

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
| `contains` | `object[]` { id, name, rarity, heroes, image } | What's inside |
| `contains_rare` | `object[]` { id, name, rarity, heroes, image, chance } | Bonus drops and their chance |
| `autograph` | `object \| null` { name, treasure } | Who signed it, and the original treasure |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "treasure-10958",
    def_index: "10958",
    name: "Lockless Luckvase 2015 Autographed by Kaci Aitchison",
    description: "No seal or key is needed to open this treasure, as it is already unlocked. This contains the same items as the Lockless Luckvase 2015 as well as an autograph ge…",
    item_type: "Treasure Chest",
    rarity: {
      id: "rarity-immortal",
      name: "Immortal",
      color: "#e4ae39",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH_fB18WmJ3qH7VNxy5Pm71j0VA_0jdnhr3oLu…",
    created_at: "2015-07-29",
    marketable: true,
    market_hash_name: "Lockless Luckvase 2015 Autographed by Kaci Aitchison",
    original: {
      name: "Lockless Luckvase 2015 Autographed by Kaci Aitchison",
      item_name: "#DOTA_Item_Lockless_Luckvase_2015_Autographed_by_Kaci_Aitchison",
      image_inventory: "econ/tools/autographed_treasures/a280668731",
    },
    contains: [
      {
        id: "cosmetic-7462",
        name: "Shatterblast Crown",
        rarity: {
          id: "rarity-immortal",
          name: "Immortal",
          color: "#e4ae39",
        },
        heroes: [
          {
            id: "hero-68",
            name: "Ancient Apparition",
          },
        ],
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIyi3kajH_fawMOkO2-o5EZl9ZX9_lDoT1Lilpf06SdJ7…",
      },
      {
        id: "bundle-20711",
        name: "Thirst of Eztzhok Bundle",
        rarity: {
          id: "rarity-immortal",
          name: "Immortal",
          color: "#e4ae39",
        },
        heroes: [
          {
            id: "hero-4",
            name: "Bloodseeker",
          },
        ],
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIej1U-8VeWbxt67PXSc2lR59YPx-WbuTBD-jILh8R1Z-…",
      },
      // 3 more
    ],
    contains_rare: [
      {
        id: "courier-11091",
        name: "Venoling",
        rarity: {
          id: "rarity-immortal",
          name: "Immortal",
          color: "#e4ae39",
        },
        heroes: [],
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIa5zlm5VeSb1c-vOnee61E64oL65VXuTxqj0Je2-HBa6…",
        chance: null,
      },
      {
        id: "treasure-11637",
        name: "Golden Trove Carafe 2015",
        rarity: {
          id: "rarity-immortal",
          name: "Immortal",
          color: "#e4ae39",
        },
        heroes: [],
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH_Hbz86eIWmY81NK94bn4WbzSEi_z8OwqXALv…",
        chance: null,
      },
    ],
    autograph: {
      name: "Kaci Aitchison",
      treasure: {
        id: "treasure-11608",
        name: "Lockless Luckvase 2015",
        rarity: {
          id: "rarity-immortal",
          name: "Immortal",
          color: "#e4ae39",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH_rbwMGtMGiE2lpg94zi60rifgn4y9i3rXINu…",
      },
    },
  },
  // 974 more
]
```
