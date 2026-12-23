import { ITEMS_GAME } from "../constants.js";
import { isObject, pushTo } from "./helpers.js";
import { itemImage } from "./images.js";
import { loadJson } from "./load.js";
import { lootListOf, treasureContents } from "./lootLists.js";
import { findLockedBySource } from "./tradeLocks.js";

export const state = {};

// Category of each prefab. Items with any other one are left out of the API, like tools, stickers or
// leagues: most of them have no image and aren't something you collect.
const CATEGORIES = {
    cosmetic: ["wearable"],
    treasure: ["treasure_chest", "retired_treasure_chest"],
    bundle: ["bundle"],
    courier: ["courier"],
    ward: ["ward"],
    taunt: ["taunt"],
    loading_screen: ["loading_screen"],
    hud_skin: ["hud_skin"],
    announcer: ["announcer"],
    music: ["music"],
    cursor_pack: ["cursor_pack"],
    terrain: ["terrain"],
    effect: [
        "emblem",
        "weather",
        "versus_screen",
        "teleport_effect",
        "blink_effect",
        "streak_effect",
        "kill_effect",
        "death_effect",
        "head_effect",
        "courier_effect",
        "map_effect",
    ],
};
const categoryOf = Object.fromEntries(
    Object.entries(CATEGORIES).flatMap(([category, prefabs]) => prefabs.map(prefab => [prefab, category]))
);

// Gifts are tools for the game, but they are opened like a treasure.
// Gem packs are gifts too, with a single gem they were exchanged for.
const isGift = item => item.tool?.type === "gift" && !item.tool.usage.loot_list.startsWith("gem_conversion_");

const getCategory = item => (isGift(item) ? "treasure" : categoryOf[item.prefab]);

// Workshop items that were added to the files, most of them to vote for them, but never came out.
// "Vote_Only" in the name isn't enough to tell, because Greevil Master has it and people own it.
// One tournament bundle has the attribute too, but it isn't from the Workshop.
const isUnreleased = item =>
    getAttribute(item, "workshop accepted") === "0" &&
    item.item_type_name !== "#DOTA_WearableType_Tournament_Bundle";

// The loading screens without an image are the ones of teams
const isListed = item =>
    item.category && !isUnreleased(item) && (item.category !== "loading_screen" || itemImage(item));

export const bundleItems = bundle =>
    Object.keys(bundle.bundle ?? {})
        .map(name => state.itemsByName.get(name))
        .filter(Boolean);

// Everything they had was left out. Some old treasures don't have a loot list, those stay.
const isEmpty = item => {
    if (item.category === "bundle") return bundleItems(item).length === 0;
    if (item.category !== "treasure" || !state.itemsGame.loot_lists[lootListOf(item)]) return false;
    const { items, rare } = treasureContents(lootListOf(item));
    return items.length + rare.length === 0;
};

const setItems = items => {
    state.items = items;
    state.itemsByName = new Map(items.map(item => [item.name, item]));
};

// Older items have attributes as { attribute_class, value }
export const getAttribute = (item, name) => {
    const attribute = item.static_attributes?.[name];
    return (isObject(attribute) ? attribute.value : attribute) ?? null;
};

export const ofCategory = category => state.items.filter(item => item.category === category);

export const loadGameData = async () => {
    const { items_game } = await loadJson(ITEMS_GAME);
    state.itemsGame = items_game;
    state.lockedBySource = findLockedBySource(items_game);

    const items = Object.entries(items_game.items)
        .filter(([defIndex]) => defIndex !== "default")
        .map(([defIndex, raw]) => {
            // Prefabs only have a name for when the item is missing its own, so just take the rest
            const prefab = items_game.prefabs[raw.prefab] ?? {};
            return {
                ...raw,
                def_index: defIndex,
                category: getCategory(raw),
                item_type_name: raw.item_type_name ?? prefab.item_type_name,
                item_slot: raw.item_slot ?? prefab.item_slot,
                item_rarity: raw.item_rarity ?? prefab.item_rarity,
                // Some items have "1" here instead of a list of heroes
                hero_names: isObject(raw.used_by_heroes) ? Object.keys(raw.used_by_heroes) : [],
            };
        });
    setItems(items.filter(isListed));
    // A bundle can have a treasure that was left out
    while (state.items.some(isEmpty)) setItems(state.items.filter(item => !isEmpty(item)));

    state.setsByItem = new Map();
    state.setByBundle = new Map();
    for (const [key, set] of Object.entries(items_game.item_sets)) {
        for (const name of Object.keys(set.items ?? {})) pushTo(state.setsByItem, name, key);
        // A few sets have one of their own pieces here instead of a bundle
        if (state.itemsByName.get(set.store_bundle)?.category === "bundle") {
            state.setByBundle.set(set.store_bundle, key);
        }
    }

    state.contents = new Map();
    state.treasuresByItem = new Map();
    for (const treasure of ofCategory("treasure")) {
        const contents = treasureContents(lootListOf(treasure));
        state.contents.set(treasure, contents);
        const items = new Set([...contents.items, ...contents.rare.map(drop => drop.item)]);
        for (const item of items) pushTo(state.treasuresByItem, item.name, treasure);
    }
};
