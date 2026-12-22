# All items

Everything from every list in a single object, keyed by `id`.

- URL: https://raw.githubusercontent.com/ByMykel/dota-api/main/public/api/en/all.json
- Size: 42.3 MB, 15,924 items
- It's the biggest file. Use the smaller lists unless you need to look up any item by `id`.

## Schema

An object keyed by item `id`. Each item looks the same as it does in its own list.

## Example

A real item from the English file, with long arrays and text cut short.

```jsonc
{
  "hero-1": {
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
  // 15,923 more ids
}
```
