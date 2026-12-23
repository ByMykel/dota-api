import { state } from "../utils/gameData.js";
import { heroRefs } from "../utils/heroes.js";
import { isMarketable, marketName, ref, setRef, treasureRefs } from "../utils/items.js";

export const getSets = () =>
    Object.entries(state.itemsGame.item_sets).flatMap(([key, set]) => {
        const items = Object.keys(set.items ?? {})
            .map(name => state.itemsByName.get(name))
            .filter(Boolean);
        // Its pieces were left out
        if (items.length === 0) return [];
        // The bundle is the item you buy or get from a treasure, the set is only the list of pieces
        const bundle = state.itemsByName.get(set.store_bundle);
        return {
            ...setRef(key),
            heroes: heroRefs(items.flatMap(item => item.hero_names)),
            created_at: bundle?.creation_date ?? null,
            ...(bundle && {
                marketable: isMarketable(bundle),
                market_hash_name: marketName(bundle),
            }),
            items: items.map(ref),
            treasures: treasureRefs([set.store_bundle]),
            original: { name: key, image_inventory: bundle?.image_inventory ?? null },
        };
    });
