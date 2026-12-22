import { HERO_LIST, TEXT_FILES, heroData } from "../constants.js";
import { checkInnateImages } from "./images.js";
import { loadJson } from "./load.js";

const PARALLEL_REQUESTS = 8;

const tokens = {};
let heroes = [];

// The list only has the names, everything else is in a file per hero
const loadHeroes = async () => {
    const list = (await loadJson(HERO_LIST)).result.data.heroes;
    const result = new Array(list.length);
    let next = 0;
    const worker = async () => {
        while (next < list.length) {
            const index = next++;
            result[index] = (await loadJson(heroData(list[index].id))).result.data.heroes[0];
        }
    };
    await Promise.all(Array.from({ length: PARALLEL_REQUESTS }, worker));
    return result;
};

export const loadTranslations = async () => {
    const [heroList, ...texts] = await Promise.all([loadHeroes(), ...TEXT_FILES.map(loadJson)]);
    heroes = heroList;
    // Token names don't always match the case used in items_game
    for (const text of texts) {
        for (const [key, value] of Object.entries(text.lang.Tokens)) tokens[key.toLowerCase()] = value;
    }
    await checkInnateImages(heroes);
};

// Some texts have extra spaces at the start or the end
export const $t = key => (key ? tokens[key.replace(/^#/, "").toLowerCase()]?.trim() || null : null);

export const getHeroes = () => heroes;
