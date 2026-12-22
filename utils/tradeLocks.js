import { getAttribute } from "./gameData.js";
import { EXTRA_DROPS, lootListOf } from "./lootLists.js";

const hasFlag = (item, name) => Number(getAttribute(item, name)) === 1;

// The market only takes items that can be traded, except the ones with their own flag for it
export const hasOwnLock = item =>
    !hasFlag(item, "marketable not tradable") && (hasFlag(item, "cannot trade") || hasFlag(item, "not marketable"));

/**
 * Items that can't be traded because of where they come from. An item from a treasure or a bundle
 * gets its lock, unless it has "inherit source item tradeability" set to 0. For example, the pieces
 * of Fires of Vashundol only come from The International 2015 Collector's Cache, which can't be traded.
 * Items sold in the store can always be traded.
 *
 * Dota Plus items are also in lists with every set, that old items that can be traded use. So for
 * them, only the treasures that list them directly count. Some of their pieces are on the market,
 * so this lock isn't passed to them.
 */
export const findLockedBySource = itemsGame => {
    const items = new Map(Object.values(itemsGame.items).map(item => [item.name, item]));
    const sources = new Map();
    const addSource = (name, source) => {
        if (!sources.has(name)) sources.set(name, new Set());
        sources.get(name).add(source);
    };

    const directSources = new Map();
    const addLootList = (listName, source, seen = new Set()) => {
        const list = itemsGame.loot_lists[listName];
        if (!list || seen.has(listName)) return;
        seen.add(listName);
        for (const key of Object.keys(list)) {
            if (EXTRA_DROPS.includes(key)) continue;
            if (items.has(key)) addSource(key, source);
            else addLootList(key, source, seen);
        }
        for (const drop of EXTRA_DROPS.flatMap(key => list[key] ?? [])) {
            if (items.has(drop.item)) addSource(drop.item, source);
            if (drop.loot_list) addLootList(drop.loot_list, source, seen);
        }
    };

    for (const item of items.values()) {
        const lootList = lootListOf(item);
        if (lootList) addLootList(lootList, item.name);
        for (const name of Object.keys(itemsGame.loot_lists[lootList] ?? {})) {
            if (!directSources.has(name)) directSources.set(name, []);
            directSources.get(name).push(item);
        }
        for (const piece of Object.keys(item.bundle ?? {})) addSource(piece, item.name);
    }

    const locked = new Map();
    const isLocked = (name, path = new Set()) => {
        if (locked.has(name)) return locked.get(name);
        const item = items.get(name);
        if (!item) return false;
        if (hasOwnLock(item)) return true;
        const itemSources = [...(sources.get(name) ?? [])];
        if (
            itemSources.length === 0 ||
            item.price_info ||
            getAttribute(item, "inherit source item tradeability") === "0" ||
            path.has(name)
        ) {
            return false;
        }
        path.add(name);
        const result = itemSources.every(source => isLocked(source, path));
        path.delete(name);
        locked.set(name, result);
        return result;
    };

    const isDotaPlusLocked = item => {
        const treasures = directSources.get(item.name) ?? [];
        return Boolean(item.shards_purchase_price) && treasures.length > 0 && treasures.every(hasOwnLock);
    };

    return new Set(
        [...items.values()]
            .filter(item => !hasOwnLock(item) && (isLocked(item.name) || isDotaPlusLocked(item)))
            .map(item => item.name)
    );
};
