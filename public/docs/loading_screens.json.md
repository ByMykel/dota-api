# Loading screens

Images shown while a match loads.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/loading_screens.json
- Size: 970 KB, 1,172 items
- The ones of teams aren't here, they don't have an image.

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
| `heroes` | `object[]` { id, name } | Heroes that can use it, empty when it isn't for a hero |
| `treasures` | `object[]` { id, name, rarity, image } | Treasures it comes in |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "loading-screen-18572",
    def_index: "18572",
    name: "Aghanim's Labyrinth 2021 Loading Screen I",
    description: "Barbarian Aghanim",
    item_type: "Loading Screen",
    rarity: {
      id: "rarity-rare",
      name: "Rare",
      color: "#4b69ff",
    },
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGIm52k-5XvHr0MmzMH6Z9hl084_n1Qu3E0zOnJfy_yNJ5…",
    created_at: "2021-11-12",
    marketable: true,
    market_hash_name: "Aghanim's Labyrinth 2021 Loading Screen I",
    original: {
      name: "Aghanim's Labyrinth 2021 Loading Screen I",
      item_name: "#DOTA_Item_Aghanims_Labyrinth_2021_Loading_Screen_I",
      image_inventory: "econ/loading_screens/aghs_2021_barbarian_loadingscreen",
    },
    heroes: [],
    treasures: [
      {
        id: "treasure-22706",
        name: "Aghanim's 2021 Scenes from the Continuum Vault",
        rarity: {
          id: "rarity-rare",
          name: "Rare",
          color: "#4b69ff",
        },
        image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttydbPaERSR0Wqmu7LAocGJG51EejH_fTy8uvPHaotwYnpbj45VjjSBP2oYXj7yde4…",
      },
    ],
  },
  // 1,171 more
]
```
