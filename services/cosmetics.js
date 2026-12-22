import { ofCategory, state } from "../utils/gameData.js";
import { heroRefs } from "../utils/heroes.js";
import { baseItem, getSlot, setRef, styles, treasureRefs } from "../utils/items.js";

// Alone, or as a piece of a set
const treasuresOf = item => {
    const sets = state.setsByItem.get(item.name) ?? [];
    return treasureRefs([item.name, ...sets.map(key => state.itemsGame.item_sets[key].store_bundle)]);
};

export const getCosmetics = () =>
    ofCategory("cosmetic").map(item => ({
        ...baseItem(item),
        heroes: heroRefs(item.hero_names),
        slot: getSlot(item.item_slot),
        styles: styles(item),
        sets: (state.setsByItem.get(item.name) ?? []).map(setRef),
        treasures: treasuresOf(item),
    }));
