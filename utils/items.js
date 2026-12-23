import { NOT_ON_MARKET, ON_MARKET } from "../constants.js";
import { state } from "./gameData.js";
import { heroRefs } from "./heroes.js";
import { slug, uniqueById } from "./helpers.js";
import { itemImage } from "./images.js";
import { hasOwnLock } from "./tradeLocks.js";
import { $t } from "./translations.js";

const itemId = item => `${slug(item.category)}-${item.def_index}`;

const itemName = item => $t(item.item_name) ?? item.name;

// The game has both "Head" and "head"
const capitalize = text => text && text[0].toUpperCase() + text.slice(1);

const getRarity = key => {
    const rarity = state.itemsGame.rarities[key];
    if (!rarity) return null;
    return {
        id: `rarity-${key}`,
        name: $t(rarity.loc_key) ?? key,
        color: state.itemsGame.colors[rarity.color]?.hex_color ?? null,
    };
};

export const getSlot = key => {
    if (!key || key === "none") return null;
    return { id: `slot-${slug(key)}`, name: $t(`LoadoutSlot_${key}`) ?? key };
};

// Everyone has the default items, so nobody can sell them
export const isMarketable = item => {
    if (ON_MARKET.includes(item.def_index)) return true;
    if (NOT_ON_MARKET.includes(item.def_index)) return false;
    return item.baseitem !== "1" && !hasOwnLock(item) && !state.lockedBySource.has(item.name);
};

export const marketName = item => (isMarketable(item) ? ($t(item.item_name) ?? item.name) : null);

export const baseItem = item => ({
    id: itemId(item),
    def_index: item.def_index,
    name: itemName(item),
    description: $t(item.item_description),
    item_type: capitalize($t(item.item_type_name)),
    rarity: getRarity(item.item_rarity),
    image: itemImage(item),
    created_at: item.creation_date ?? null,
    marketable: isMarketable(item),
    market_hash_name: marketName(item),
    original: {
        name: item.name,
        item_name: item.item_name ?? null,
        image_inventory: item.image_inventory ?? null,
    },
});

// The bundle of a set and the set are the same thing for whoever uses the API
const idAndName = item =>
    state.setByBundle.has(item.name)
        ? setRef(state.setByBundle.get(item.name))
        : { id: itemId(item), name: itemName(item) };

// Bundles don't list their hero, the pieces do
const heroNames = item => {
    const set = state.itemsGame.item_sets[state.setByBundle.get(item.name)];
    if (!set) return item.hero_names;
    return Object.keys(set.items).flatMap(name => state.itemsByName.get(name)?.hero_names ?? []);
};

export const ref = item => ({
    ...idAndName(item),
    rarity: getRarity(item.item_rarity),
    heroes: heroRefs(heroNames(item)),
    image: itemImage(item),
});

export const shortRef = item => ({
    id: itemId(item),
    name: itemName(item),
    rarity: getRarity(item.item_rarity),
    image: itemImage(item),
});

// Without the autographed copies, some treasures have more than 80
export const treasureRefs = names => {
    const treasures = names.flatMap(name => state.treasuresByItem.get(name) ?? []);
    const originals = treasures.filter(treasure => !treasure.autograph);
    return uniqueById((originals.length ? originals : treasures).map(shortRef));
};

export const setRef = key => {
    const set = state.itemsGame.item_sets[key];
    const bundle = state.itemsByName.get(set.store_bundle);
    return {
        id: `set-${slug(key)}`,
        name: $t(set.name) ?? key,
        rarity: getRarity(bundle?.item_rarity),
        image: itemImage(bundle),
    };
};

export const styles = item =>
    Object.values(item.visuals?.styles ?? {})
        .filter(style => style.name)
        .map(style => $t(style.name) ?? style.name);
