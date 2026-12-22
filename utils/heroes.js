import { HERO_IMAGES } from "../constants.js";
import { getHeroes } from "./translations.js";

export const shortName = hero => hero.name.replace("npc_dota_hero_", "");

export const heroImage = hero => `${HERO_IMAGES}/${shortName(hero)}.png`;

export const heroRef = hero => ({ id: `hero-${hero.id}`, name: hero.name_loc });

// Items also list summons and wards like npc_dota_visage_familiar, those are left out
export const heroRefs = names =>
    getHeroes()
        .filter(hero => names.includes(hero.name))
        .map(heroRef);
