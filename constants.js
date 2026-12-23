const GAME_FILES_URL = "https://raw.githubusercontent.com/ByMykel/dota-file-tracker/main/static";
export const ITEMS_GAME = `${GAME_FILES_URL}/items_game.json`;
export const TEXT_FILES = [`${GAME_FILES_URL}/dota_english.json`, `${GAME_FILES_URL}/items_english.json`];

export const IMAGES_JSON = "https://raw.githubusercontent.com/ByMykel/dota-image-tracker/main/public/api/images.json";

export const HERO_LIST = "https://www.dota2.com/datafeed/herolist?language=english";
export const heroData = id => `https://www.dota2.com/datafeed/herodata?language=english&hero_id=${id}`;

const CDN = "https://cdn.cloudflare.steamstatic.com/apps/dota2";
export const HERO_IMAGES = `${CDN}/images/dota_react/heroes`;
export const HERO_RENDERS = `${CDN}/videos/dota_react/heroes/renders`;
export const ABILITY_IMAGES = `${CDN}/images/dota_react/abilities`;
export const INNATE_IMAGE = `${CDN}/images/dota_react/icons/innate_icon.png`;
export const ABILITY_VIDEOS = `${CDN}/videos/dota_react/abilities`;

// Same order as primary_attr in the hero list
export const ATTRIBUTES = ["strength", "agility", "intelligence", "universal"];

// Same order as role_levels in the hero data
export const ROLES = [
    "Carry",
    "Support",
    "Nuker",
    "Disabler",
    "Jungler",
    "Durable",
    "Escape",
    "Pusher",
    "Initiator",
];

// Items that are on the Steam market even though the game files say they can't be traded,
// by def index. Bundles are here for their set
export const ON_MARKET = [
    "6713", // Totem of the Samurai Soul
    "6904", // Bracers of the Samurai Soul
    "6905", // Belt of the Samurai Soul
    "6906", // Helmet of the Samurai Soul
    "7969", // Shoulders of the Fortified Fabricator
    "10019", // Braze the Zonkey
    "10033", // Defense Season 2 War Dog
    "10831", // Samurai Soul Loading Screen
    "13984", // Radiant Conqueror Back
    "13985", // Radiant Conqueror Weapon
    "13986", // Radiant Conqueror Shoulder
    "13987", // Radiant Conqueror Legs
    "13988", // Radiant Conqueror Head
    "13989", // Radiant Conqueror Arms
    "14219", // Bionic Birdie
    "14414", // Spirit of the Sacred Grove - Bow
    "14416", // Spirit of the Sacred Grove - Guardian
    "14417", // Spirit of the Sacred Grove - Quiver
    "14418", // Spirit of the Sacred Grove - Head
    "14419", // Spirit of the Sacred Grove - Back
    "14420", // Spirit of the Sacred Grove - Arms
    "20616", // Samurai Soul
    "20692", // Rider of Avarice
    "20694", // Scorched Fletcher
    "20696", // Bloody Ripper
    "20715", // Umbra Rider
    "20774", // Incandescent Liturgy
    "20775", // Smoldering Journey
    "20777", // Baleful Hollow
    "21475", // Radiant Conqueror
    "21556", // Spirit of the Sacred Grove
    "23519", // Eager Drocsnozzle
    "28113", // Moil the Fettered
    "33315", // King of Fools - Weapon
    "33316", // King of Fools - Belt
    "33317", // King of Fools - Armor
    "33318", // King of Fools - Head
    "34538", // Announcer: Ringmaster
    "34539", // Mega-Kills: Ringmaster
];

// Items that nobody can sell, even though the game files don't say they can't be traded
export const NOT_ON_MARKET = [
    // Treasures that disappeared when their event ended. An expiration date alone isn't enough to tell
    "10046", // Treasure of Champions
    "10047", // Treasure of Challengers

    // Loading screens that aren't in the bundle of their set or in any treasure
    "12646", // Alchemist-Jungle Chief Loadingscreen
    "13717", // Fury of the Damned Loading Screen
    "17931", // Herald of the Gar Beast Loading Screen
    "18717", // Song of the Bluebird - Loading Screen
    "25737", // Seed of Sorrow - Loading Screen
    "31218", // Thalassic Slayer - Loading Screen
    "31240", // Sunken Singularity - Loading Screen
    "31294", // Caustic Corruption - Loading Screen

    // Bundle that isn't in the store or in any treasure. Its pieces can be sold
    "29344", // Legacy Bindings of Deep Magma
];
