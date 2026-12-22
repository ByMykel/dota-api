// Hero texts have placeholders for their numbers: "%duration%" in abilities and
// "{s:bonus_duration}" in talents. The numbers are in the special values of the abilities.

const round = value => Math.round(value * 100) / 100;

const sameName = (a, b) => a.toLowerCase() === b.toLowerCase();

export const formatLevels = values => {
    const levels = values.map(round);
    return new Set(levels).size === 1 ? String(levels[0]) : levels.join("/");
};

export const plainText = text =>
    text
        .replace(/<\s*br\s*\/?>|<\/h1>/gi, "\n")
        .replace(/<[^>]+>/g, "")
        .replace(/[\t\r]/g, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();

const findValue = (hero, ability, name) => {
    const values = [ability, ...hero.abilities].flatMap(({ special_values }) => special_values);
    return values.find(value => sameName(value.name, name));
};

/** upgrade is "scepter" or "shard" for the text of that upgrade. */
export const abilityText = (hero, ability, text, upgrade) => {
    const filled = text.replace(/%(\w*)%/g, (placeholder, name) => {
        if (!name) return "%";
        const value = findValue(hero, ability, name) ?? findValue(hero, ability, name.replace(/^bonus_/, ""));
        if (!value) return placeholder;
        const upgraded = upgrade ? value[`values_${upgrade}`] : [];
        return formatLevels(upgraded.length ? upgraded : value.values_float);
    });
    return plainText(filled) || null;
};

const talentBonus = (hero, talent, name) => {
    const own = talent.special_values.find(value => sameName(value.name, name));
    if (own) return own.values_float[0];

    const bonuses = hero.abilities.flatMap(({ special_values }) =>
        special_values.flatMap(({ name: target, bonuses }) =>
            bonuses.filter(bonus => bonus.name === talent.name).map(({ value }) => ({ target, value }))
        )
    );
    const target = name.replace(/^bonus_/, "");
    return (bonuses.find(bonus => sameName(bonus.target, target)) ?? bonuses[0])?.value;
};

export const talentText = (hero, talent) =>
    plainText(
        // The sign is part of the text
        talent.name_loc.replace(/([+-]?)\{s:(\w+)\}([%sx]?)/g, (_, sign, name, unit) => {
            const value = talentBonus(hero, talent, name);
            return value === undefined ? "" : `${sign}${round(Math.abs(value))}${unit}`;
        })
    );
