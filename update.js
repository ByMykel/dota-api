import { getAnnouncers } from "./services/announcers.js";
import { getBundles } from "./services/bundles.js";
import { getCosmetics } from "./services/cosmetics.js";
import { getCouriers } from "./services/couriers.js";
import { getCursorPacks } from "./services/cursorPacks.js";
import { getEffects } from "./services/effects.js";
import { getHeroes } from "./services/heroes.js";
import { getHudSkins } from "./services/hudSkins.js";
import { getLoadingScreens } from "./services/loadingScreens.js";
import { getMusic } from "./services/music.js";
import { getSets } from "./services/sets.js";
import { getTaunts } from "./services/taunts.js";
import { getTerrains } from "./services/terrains.js";
import { getTreasures } from "./services/treasures.js";
import { getWards } from "./services/wards.js";
import { checkRefs } from "./utils/checkRefs.js";
import { loadGameData } from "./utils/gameData.js";
import { loadImages } from "./utils/images.js";
import { saveDataJson } from "./utils/saveDataJson.js";
import { loadTranslations } from "./utils/translations.js";

// Only English for now. The folder keeps the language, like in CSGO-API
const API_DIR = "./public/api/en";

await loadImages();
await loadGameData();

const endpoints = {
    heroes: getHeroes,
    cosmetics: getCosmetics,
    sets: getSets,
    treasures: getTreasures,
    couriers: getCouriers,
    wards: getWards,
    taunts: getTaunts,
    loading_screens: getLoadingScreens,
    hud_skins: getHudSkins,
    announcers: getAnnouncers,
    music: getMusic,
    cursor_packs: getCursorPacks,
    terrains: getTerrains,
    effects: getEffects,
    bundles: getBundles,
};

await loadTranslations();
const all = {};
for (const [name, get] of Object.entries(endpoints)) {
    const data = get();
    saveDataJson(`${API_DIR}/${name}.json`, data);
    console.log(`${name}: ${data.length}`);
    for (const item of data) all[item.id] = item;
}
checkRefs(all);
saveDataJson(`${API_DIR}/all.json`, all);
