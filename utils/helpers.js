export const isObject = value => Boolean(value) && typeof value === "object";

export const slug = text => text.toLowerCase().replace(/[\s_]+/g, "-");

export const uniqueById = refs => [...new Map(refs.map(ref => [ref.id, ref])).values()];

export const pushTo = (map, key, value) => map.set(key, [...(map.get(key) ?? []), value]);
