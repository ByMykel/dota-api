const LISTS = ["heroes", "sets", "items", "contains", "contains_rare", "treasures"];

const refsOf = item => [
    ...LISTS.flatMap(list => (Array.isArray(item[list]) ? item[list] : [])),
    ...(item.autograph?.treasure ? [item.autograph.treasure] : []),
];

export const checkRefs = all => {
    const missing = Object.values(all).flatMap(item =>
        refsOf(item)
            .filter(ref => !all[ref.id])
            .map(ref => `${item.id} -> ${ref.id}`)
    );
    if (missing.length) throw new Error(`${missing.length} broken ids: ${missing.slice(0, 5).join(", ")}`);
};
