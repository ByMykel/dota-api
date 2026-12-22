import { ofCategory, state } from "../utils/gameData.js";
import { uniqueById } from "../utils/helpers.js";
import { baseItem, ref, shortRef } from "../utils/items.js";

// Some treasures have a copy for each caster or player who signed it
const getAutograph = item => {
    if (!item.autograph) return null;
    const original = state.itemsByName.get(item.name.replace(/ Autographed by .*/i, ""));
    return { name: item.autograph.name, treasure: original ? shortRef(original) : null };
};

export const getTreasures = () =>
    ofCategory("treasure").map(item => {
        const { items, rare } = state.contents.get(item);
        return {
            ...baseItem(item),
            contains: items.map(ref),
            contains_rare: uniqueById(rare.map(drop => ({ ...ref(drop.item), chance: drop.chance }))),
            autograph: getAutograph(item),
        };
    });
