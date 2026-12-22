import { getAttribute, state } from "./gameData.js";

// Bonus drops on top of the normal ones. A list can have several of each.
export const EXTRA_DROPS = ["additional_drop", "escalating_chance_drop", "escalating_chance_drop_by_rarity"];

export const lootListOf = treasure =>
    getAttribute(treasure, "treasure loot list") ?? treasure.tool?.usage?.loot_list;

// Loot lists have item names, other loot lists and settings like "can_have_duplicates"
const collect = (name, contents, seen) => {
    const list = state.itemsGame.loot_lists[name];
    if (!list || seen.has(name)) return;
    seen.add(name);

    for (const key of Object.keys(list)) {
        if (EXTRA_DROPS.includes(key)) continue;
        if (state.itemsByName.has(key)) contents.items.add(state.itemsByName.get(key));
        else collect(key, contents, seen);
    }

    for (const drop of EXTRA_DROPS.flatMap(key => list[key] ?? [])) {
        const extra = { items: new Set(), rare: [] };
        if (state.itemsByName.has(drop.item)) extra.items.add(state.itemsByName.get(drop.item));
        // The extra list can also be one of the normal ones, so it starts its own path
        if (drop.loot_list) collect(drop.loot_list, extra, new Set([name]));
        const chance = drop.treasure_rarity_override ?? null;
        contents.rare.push(...[...extra.items].map(item => ({ item, chance })), ...extra.rare);
    }
};

export const treasureContents = name => {
    const contents = { items: new Set(), rare: [] };
    collect(name, contents, new Set());
    return {
        items: [...contents.items],
        rare: contents.rare.filter(drop => !contents.items.has(drop.item)),
    };
};
