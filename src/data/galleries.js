// Galleria photos. Florim / Sicis images came from the original site;
// /images/client/ photos are Curate Tile's own installations.
const B44 = '/images/site/';
const client = (name, alt) => ({ src: `/images/client/${name}.jpg`, alt });
// Pages Wendy & Lesley picked from their SICIS PDFs (file = <pdf>-p<page>).
const sicis = (file, alt) => ({ src: `/images/client/sicis/${file}.jpg`, alt });
const range = (prefix, nums, alt) => nums.map((n) => client(n === 1 ? prefix : `${prefix}-${n}`, alt));
const nums = (a, b, skip = []) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter((n) => !skip.includes(n));

export const BATHROOMS = [
  client('bathrooms-gem-glass-0872', 'Glass bathtub against a book-matched onyx wall'),
  { src: B44 + 'd20931a7c_FlorimEtoileRenoirGlossy.jpg', alt: 'Florim Etoile Renoir Glossy — freestanding bath' },
  client('bathrooms-gem-glass-green', 'Backlit green Gem Glass bath, shower and vanity'),
  client('bathrooms-gem-glass-0871', 'Blue glass bathtub with stone-look wall and vanity'),
  client('bathrooms-23', 'Marquinia Classico Polished — black floor and vanity'),
  client('bathrooms-gem-glass-0868', 'Backlit blue Gem Glass round bathtub'),
  client('bathrooms', 'Curate Tile bathroom — onyx double vanity'),
  client('bathrooms-24', 'Marquinia Classico Polished — black marble-look vanity'),
];

export const COMMERCIAL = [
  { src: B44 + '45f4caf64_SicisGemGlassReef.jpg', alt: 'Sicis Gem Glass Reef — mosaic ceiling luxury boutique' },
  client('commercial-11', 'Curate Tile commercial — marble reception desk'),
  { src: B44 + '1edfd6348_FlorimAlmondGlossyCaramelGlossy.jpg', alt: 'Florim Almond Glossy / Caramel Glossy — luxury restaurant dining' },
  { src: B44 + 'ef104408b_SicisGemGlassOnigem.jpg', alt: 'Sicis Gem Glass Onigem — backlit onyx bar' },
  client('commercial-15', 'Curate Tile commercial — round reception'),
  client('commercial-7', 'Curate Tile commercial — hotel lobby'),
  client('commercial-12', 'Curate Tile commercial — bar with marble floor'),
  client('commercial-24', 'Curate Tile commercial — hotel lobby with chandelier'),
];

export const POOLS = [
  client('pools-8', 'Curate Tile pool installation'),
  client('pools', 'Curate Tile pool installation'),
  client('pools-section', 'Curate Tile pool installation'),
  client('pools-6', 'Curate Tile pool installation'),
  client('pools-11', 'Curate Tile pool installation'),
  client('pools-10', 'Curate Tile pool installation'),
  client('pools-9', 'Curate Tile pool installation'),
  client('pools-7', 'Curate Tile pool installation'),
];

export const STATEMENT_WALLS = [
  { src: B44 + '68358b046_SicisGemGlassGrain.jpg', alt: 'Sicis Gem Glass Grain — dramatic marble bathroom wall' },
  client('sicoro-focal-wall', 'Sicoro Breche Polished and Sicoro Poll Mat — dining room feature wall'),
  { src: B44 + '63dc4fa02_FlorimHeritageEmeraldGlossyHeritageCloudMatteSilk.webp', alt: 'Florim Heritage Emerald Glossy — green stone feature wall' },
  { src: B44 + '8c1e294d6_SicisGemGlassGalaxy.jpg', alt: 'Sicis Gem Glass Galaxy — blue glass panel outdoor' },
  client('focal-wall-indo-steel', 'Indo Steel Mat — curved-line feature wall'),
  { src: B44 + 'c9571b7bc_FlorimEtoileSymphonieMatte.jpg', alt: 'Florim Etoile Symphonie Matte — marble focal wall with sofa' },
  { src: B44 + 'c9fac8de2_SicisiPixCollectionMosaic.jpg', alt: 'Sicis iPix Collection Mosaic — library mural wall' },
  client('focal-walls', 'Curate Tile statement wall'),
];

export const KITCHENS = [
  client('kitchens-terra-tundra', 'Terra M Tundra Polished — kitchen counter and backsplash'),
  sicis('kit-p5', 'SICIS kitchen'),
  client('kitchen-indo-steel', 'Indo Steel Mat — kitchen walls, island and floor'),
  sicis('kit-p12', 'SICIS San Marco / Rialto kitchen'),
  client('kitchen-sen-grigio-fossil', 'Sen Grigio Fossil Mat — open kitchen and dining floor'),
  client('kitchens-terra-tundra-shelves', 'Terra M Tundra Polished — backlit kitchen shelving'),
];

export const OUTDOOR = [
  { src: B44 + '87ff89546_FlorimArdoiseBlanc.jpg', alt: 'Florim Ardoise Blanc — Mediterranean terrace dining' },
  { src: B44 + '16b41db4f_FlorimChampagneMatteChampagneGrip.webp', alt: 'Florim Champagne Matte — infinity pool terrace with mountain view' },
  client('outdoor-indo-steel', 'Indo Steel Mat — stone-walled dining space'),
  { src: B44 + 'fb1443bf3_FlorimMetalBurnishedMatteCementLightGrayMatte.webp', alt: 'Florim Metal Burnished / Cement Light Gray Matte — architectural entrance' },
];

export const BEDROOMS = [
  client('sicoro-poll-mat-bedroom', 'Sicoro Poll Mat — bedroom floor'),
  client('living-ase-corallo-glossy-cemento-matter-webp', 'Florim Corallo Glossy / Cemento Matte — statement bedroom wall'),
  client('living-heritage-emerald-glossy-heritage-cloud-glossy-png', 'Florim Heritage Emerald / Heritage Cloud Glossy — bedroom feature wall'),
];

export const ART = [
  sicis('kit-p14', 'SICIS mosaic art — San Marco / Rialto'),
  sicis('out-p33', 'SICIS art installation — The One Marble'),
];

export const LIVING_ROOMS = [];

export const STAIRS = [
  client('stairs-eux-f-fiocco-polished', 'Etech Fiocco Polished — staircase'),
  client('stairs-sen-grigio-fossil', 'Sen Grigio Fossil Mat — staircase'),
];

// Galleria page → its photos (used for the menu, the Galleria overview and covers).
export const GALLERY_SOURCES = {
  '/gallery/kitchens': KITCHENS,
  '/gallery/bathrooms': BATHROOMS,
  '/gallery/bedrooms': BEDROOMS,
  '/gallery/living-room': LIVING_ROOMS,
  '/gallery/statement-walls': STATEMENT_WALLS,
  '/gallery/stairs': STAIRS,
  '/gallery/outdoor-spaces': OUTDOOR,
  '/gallery/pool-applications': POOLS,
  '/gallery/commercial-spaces': COMMERCIAL,
  '/gallery/art': ART,
};
