import { ofCategory } from "../utils/gameData.js";
import { heroRefs } from "../utils/heroes.js";
import { baseItem, treasureRefs } from "../utils/items.js";

export const getWards = () =>
    ofCategory("ward").map(item => ({
        ...baseItem(item),
        heroes: heroRefs(item.hero_names),
        treasures: treasureRefs([item.name]),
    }));
