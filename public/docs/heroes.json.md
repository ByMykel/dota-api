# Heroes

Every hero, with its stats, abilities, talents and lore.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/heroes.json
- Size: 1.2 MB, 128 items
- `roles` goes from 0 to 3 in `level`, for all nine roles.
- `stats` are the ones of level 1. In each attribute, `gain` is what it gets per level.
- `cosmetics` is how many cosmetics the hero has in [Cosmetics](cosmetics.html).
- Names, stats and images come from dota2.com, not from the item files.

## Schema

Array of objects:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name |
| `summary` | `string` | One line about the hero |
| `description` | `string` | In-game description |
| `lore` | `string` | Story of the hero |
| `attribute` | `string` | Main attribute |
| `attack_type` | `string` | Melee or ranged |
| `complexity` | `number` | How hard it is to play, from 1 to 3 |
| `roles` | `object[]` { id, name, level } | Roles and their level, from 0 to 3 |
| `stats` | `object` { strength, agility, intelligence, health, health_regen, mana, mana_regen, armor, magic_resistance, damage_min, damage_max, attack_rate, attack_range, projectile_speed, movement_speed, turn_rate, vision_day, vision_night } | Attributes, health, mana, damage, speed and vision |
| `abilities` | `object[]` { id, name, description, lore, notes, scepter, shard, is_innate, is_ultimate, granted_by, cooldowns, mana_costs, values, image, video, original } | Abilities, with their values, image and video |
| `talents` | `object[]` { level, options } | The two options of each talent level |
| `cosmetics` | `number` | Number of cosmetics it has |
| `image` | `string` | Image URL |
| `render` | `string` | Transparent render of the hero |
| `original` | `object` { id, name } | Raw values from the game files |

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
[
  {
    id: "hero-1",
    name: "Anti-Mage",
    summary: "Slashes his foes with mana-draining attacks",
    description: "Should Anti-Mage have the opportunity to gather his full strength, few can stop his assaults. Draining mana from enemies with every strike or teleporting short …",
    lore: "The monks of Turstarkuri watched the rugged valleys below their mountain monastery as wave after wave of invaders swept through the lower kingdoms. Ascetic and …",
    attribute: "agility",
    attack_type: "melee",
    complexity: 1,
    roles: [
      {
        id: "role-carry",
        name: "Carry",
        level: 3,
      },
      {
        id: "role-support",
        name: "Support",
        level: 0,
      },
      // 7 more
    ],
    stats: {
      strength: {
        base: 21,
        gain: 1.6,
      },
      agility: {
        base: 25,
        gain: 2.8,
      },
      intelligence: {
        base: 12,
        gain: 1.8,
      },
      health: 620,
      health_regen: 3.6,
      mana: 219,
      mana_regen: 0.6,
      armor: 6.17,
      magic_resistance: 25,
      damage_min: 54,
      damage_max: 58,
      attack_rate: 1.4,
      attack_range: 150,
      projectile_speed: 900,
      movement_speed: 315,
      turn_rate: 0.6,
      vision_day: 1800,
      vision_night: 800,
    },
    abilities: [
      {
        id: "ability-5003",
        name: "Mana Break",
        description: "Burns an opponent's mana on each attack and deals damage equal to a percentage of the mana burnt.",
        lore: "A modified technique of the Turstarkuri monks' peaceful ways is to turn magical energies on their owner.",
        notes: [
          "Mana Break has 25% mana burn effect if caused by illusions.",
        ],
        scepter: "Increases Max Mana Burned per Hit.",
        shard: null,
        is_innate: false,
        is_ultimate: false,
        granted_by: null,
        cooldowns: [],
        mana_costs: [],
        values: [
          {
            name: "MANA BURNED AS DAMAGE",
            value: "65",
          },
          {
            name: "MANA BURNED PER HIT",
            value: "25/30/35/40",
          },
          // 1 more
        ],
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/antimage_mana_break.png",
        video: "https://cdn.cloudflare.steamstatic.com/apps/dota2/videos/dota_react/abilities/antimage/antimage_mana_break.mp4",
        original: {
          id: 5003,
          name: "antimage_mana_break",
        },
      },
      {
        id: "ability-5004",
        name: "Blink",
        description: "Short distance teleportation that allows Anti-Mage to move in and out of combat.",
        lore: "In his encounter with the Dead Gods, Anti-Mage learned the value of being elusive.",
        notes: [
          "You can use Blink to dodge incoming projectiles.",
        ],
        scepter: "After casting Blink, your next Mana Break within 5s burns an additional 20% max mana and prevents the target from regenerating or gaining mana for a short durat…",
        shard: null,
        is_innate: false,
        is_ultimate: false,
        granted_by: null,
        cooldowns: [
          10.5,
          9,
          // 2 more
        ],
        mana_costs: [
          60,
          55,
          // 2 more
        ],
        values: [],
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/antimage_blink.png",
        video: "https://cdn.cloudflare.steamstatic.com/apps/dota2/videos/dota_react/abilities/antimage/antimage_blink.mp4",
        original: {
          id: 5004,
          name: "antimage_blink",
        },
      },
      // 3 more
    ],
    talents: [
      {
        level: 10,
        options: [
          "+25% Counterspell Reflected Spell Debuff Duration",
          "+10% Mana Break Mana Burned As Damage",
        ],
      },
      {
        level: 15,
        options: [
          "+9%/18% Persecutor Min/Max Movement Slow",
          "+10% Counterspell Magic Resistance",
        ],
      },
      // 2 more
    ],
    cosmetics: 209,
    image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/antimage.png",
    render: "https://cdn.cloudflare.steamstatic.com/apps/dota2/videos/dota_react/heroes/renders/antimage.png",
    original: {
      id: 1,
      name: "npc_dota_hero_antimage",
    },
  },
  // 127 more
]
```
