import { ABILITY_IMAGES, IMAGES_JSON, INNATE_IMAGE } from "../constants.js";
import { exists, loadJson } from "./load.js";

let images = {};
const withoutImage = new Set();

export const loadImages = async () => {
    images = await loadJson(IMAGES_JSON);
};

export const itemImage = item => images[item?.image_inventory?.toLowerCase()] ?? null;

const ownImage = ability => `${ABILITY_IMAGES}/${ability.name}.png`;

/** Most innate abilities have no image, the game shows the same one for all of them. */
export const checkInnateImages = async heroes => {
    const innates = heroes.flatMap(hero => hero.abilities).filter(ability => ability.ability_is_innate);
    await Promise.all(
        innates.map(async ability => {
            if (!(await exists(ownImage(ability)))) withoutImage.add(ability.name);
        })
    );
};

export const abilityImage = ability => (withoutImage.has(ability.name) ? INNATE_IMAGE : ownImage(ability));
