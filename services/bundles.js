import { bundleItems, ofCategory, state } from "../utils/gameData.js";
import { baseItem, ref, treasureRefs } from "../utils/items.js";

// The bundles of a set are in sets
export const getBundles = () =>
    ofCategory("bundle")
        .filter(item => !state.setByBundle.has(item.name))
        .map(item => ({
            ...baseItem(item),
            contains: bundleItems(item).map(ref),
            treasures: treasureRefs([item.name]),
        }));
