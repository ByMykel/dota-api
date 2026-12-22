import { ABILITY_VIDEOS, ATTRIBUTES, HERO_RENDERS, ROLES } from "../constants.js";
import { ofCategory } from "../utils/gameData.js";
import { heroImage, heroRef, shortName } from "../utils/heroes.js";
import { abilityText, formatLevels, plainText, talentText } from "../utils/heroTexts.js";
import { abilityImage } from "../utils/images.js";
import { $t, getHeroes as getHeroData } from "../utils/translations.js";

const ULTIMATE = 1;
const TALENT_LEVELS = [10, 15, 20, 25];

const round = value => Math.round(value * 100) / 100;

const getRoles = hero =>
    ROLES.map((role, index) => ({
        id: `role-${role.toLowerCase()}`,
        name: $t(`DOTA_Hero_Selection_AdvFilter_${role}`),
        level: hero.role_levels[index],
    }));

const getStats = hero => ({
    strength: { base: hero.str_base, gain: round(hero.str_gain) },
    agility: { base: hero.agi_base, gain: round(hero.agi_gain) },
    intelligence: { base: hero.int_base, gain: round(hero.int_gain) },
    health: hero.max_health,
    health_regen: round(hero.health_regen),
    mana: hero.max_mana,
    mana_regen: round(hero.mana_regen),
    armor: round(hero.armor),
    magic_resistance: hero.magic_resistance,
    damage_min: hero.damage_min,
    damage_max: hero.damage_max,
    attack_rate: round(hero.attack_rate),
    attack_range: hero.attack_range,
    projectile_speed: hero.projectile_speed,
    movement_speed: hero.movement_speed,
    turn_rate: round(hero.turn_rate),
    vision_day: hero.sight_range_day,
    vision_night: hero.sight_range_night,
});

const grantedBy = ability => {
    if (ability.ability_is_granted_by_scepter) return "scepter";
    if (ability.ability_is_granted_by_shard) return "shard";
    return null;
};

// Most abilities without a cooldown or cost have a single 0
const levels = values => (values.some(value => value > 0) ? values.map(round) : []);

// Some abilities still have the text of an upgrade they lost
const upgradeText = (hero, ability, upgrade) =>
    ability[`ability_has_${upgrade}`] ? abilityText(hero, ability, ability[`${upgrade}_loc`], upgrade) : null;

const getAbility = (hero, ability) => ({
    id: `ability-${ability.id}`,
    name: ability.name_loc,
    description: abilityText(hero, ability, ability.desc_loc),
    lore: ability.lore_loc || null,
    notes: ability.notes_loc
        .map(note => abilityText(hero, ability, note))
        // One note has a number that isn't in the data
        .filter(note => note && !/%\w+%/.test(note)),
    scepter: upgradeText(hero, ability, "scepter"),
    shard: upgradeText(hero, ability, "shard"),
    is_innate: ability.ability_is_innate,
    is_ultimate: ability.type === ULTIMATE,
    granted_by: grantedBy(ability),
    cooldowns: levels(ability.cooldowns),
    mana_costs: levels(ability.mana_costs),
    values: ability.special_values
        .filter(value => value.heading_loc && value.values_float.some(Boolean))
        .map(value => ({
            name: plainText(value.heading_loc).replace(/:$/, ""),
            value: `${formatLevels(value.values_float)}${value.is_percentage ? "%" : ""}`,
        })),
    image: abilityImage(ability),
    video: `${ABILITY_VIDEOS}/${shortName(hero)}/${ability.name}.mp4`,
    original: { id: ability.id, name: ability.name },
});

const getTalents = hero =>
    TALENT_LEVELS.map((level, index) => ({
        level,
        options: hero.talents.slice(index * 2, index * 2 + 2).map(talent => talentText(hero, talent)),
    }));

export const getHeroes = () => {
    const cosmetics = ofCategory("cosmetic");
    return getHeroData().map(hero => ({
        ...heroRef(hero),
        summary: hero.npe_desc_loc || null,
        description: abilityText(hero, hero.abilities[0], hero.hype_loc),
        lore: abilityText(hero, hero.abilities[0], hero.bio_loc),
        attribute: ATTRIBUTES[hero.primary_attr] ?? null,
        attack_type: hero.attack_capability === 1 ? "melee" : "ranged",
        complexity: hero.complexity,
        roles: getRoles(hero),
        stats: getStats(hero),
        abilities: hero.abilities
            .filter(ability => ability.desc_loc)
            .map(ability => getAbility(hero, ability)),
        talents: getTalents(hero),
        cosmetics: cosmetics.filter(item => item.hero_names.includes(hero.name)).length,
        image: heroImage(hero),
        render: `${HERO_RENDERS}/${shortName(hero)}.png`,
        original: { id: hero.id, name: hero.name },
    }));
};
