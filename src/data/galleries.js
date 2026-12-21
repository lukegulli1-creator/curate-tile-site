// Galleria photos. Florim / Sicis images came from the original site;
// /images/client/ photos are Curate Tile's own installations.
const B44 = '/images/site/';
const client = (name, alt) => ({ src: `/images/client/${name}.jpg`, alt });
const range = (prefix, nums, alt) => nums.map((n) => client(n === 1 ? prefix : `${prefix}-${n}`, alt));
const nums = (a, b, skip = []) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter((n) => !skip.includes(n));

export const BATHROOMS = [
  { src: B44 + 'e4d3b0fc2_FlorimBreachMatte.webp', alt: 'Florim Breach Matte — black marble bathroom' },
  { src: B44 + 'd20931a7c_FlorimEtoileRenoirGlossy.jpg', alt: 'Florim Etoile Renoir Glossy — freestanding bath' },
  { src: B44 + 'b6add6178_FlorimSageGlossy.webp', alt: 'Florim Sage Glossy — grand onyx bathroom suite' },
  client('bathrooms', 'Curate Tile bathroom — onyx double vanity'),
  client('bathrooms-11', 'Curate Tile bathroom — freestanding tub in travertine-look tile'),
  client('bathrooms-12', 'Curate Tile bathroom — black tub against dramatic stone'),
  client('bathrooms-16', 'Curate Tile bathroom — blue stone shower wall'),
  client('bathrooms-24', 'Curate Tile bathroom — black marble vanity'),
];

export const COMMERCIAL = [
  { src: B44 + '1edfd6348_FlorimAlmondGlossyCaramelGlossy.jpg', alt: 'Florim Almond Glossy / Caramel Glossy — luxury restaurant dining' },
  { src: B44 + 'ef104408b_SicisGemGlassOnigem.jpg', alt: 'Sicis Gem Glass Onigem — backlit onyx bar' },
  { src: B44 + '45f4caf64_SicisGemGlassReef.jpg', alt: 'Sicis Gem Glass Reef — mosaic ceiling luxury boutique' },
  client('commercial-7', 'Curate Tile commercial — hotel lobby'),
  client('commercial-11', 'Curate Tile commercial — marble reception desk'),
  client('commercial-12', 'Curate Tile commercial — bar with marble floor'),
  client('commercial-15', 'Curate Tile commercial — round reception'),
  client('commercial-16', 'Curate Tile commercial — geometric feature wall lounge'),
];

export const POOLS = [
  client('pools', 'Curate Tile pool installation'),
  client('pools-6', 'Curate Tile pool installation'),
  client('pools-7', 'Curate Tile pool installation'),
  client('pools-8', 'Curate Tile pool installation'),
  client('pools-9', 'Curate Tile pool installation'),
  client('pools-10', 'Curate Tile pool installation'),
  client('pools-11', 'Curate Tile pool installation'),
  client('pools-section', 'Curate Tile pool installation'),
];

export const STATEMENT_WALLS = [
  { src: B44 + 'c9571b7bc_FlorimEtoileSymphonieMatte.jpg', alt: 'Florim Etoile Symphonie Matte — marble focal wall with sofa' },
  { src: B44 + '63dc4fa02_FlorimHeritageEmeraldGlossyHeritageCloudMatteSilk.webp', alt: 'Florim Heritage Emerald Glossy — green stone feature wall' },
  { src: B44 + 'c9fac8de2_SicisiPixCollectionMosaic.jpg', alt: 'Sicis iPix Collection Mosaic — library mural wall' },
  { src: B44 + '8c1e294d6_SicisGemGlassGalaxy.jpg', alt: 'Sicis Gem Glass Galaxy — blue glass panel outdoor' },
  { src: B44 + '68358b046_SicisGemGlassGrain.jpg', alt: 'Sicis Gem Glass Grain — dramatic marble bathroom wall' },
  { src: B44 + '2b90492fd_SicisGemGlassVenezia.jpg', alt: 'Sicis Gem Glass Venezia — teal glass panel on yacht' },
  client('focal-walls', 'Curate Tile statement wall'),
];

export const KITCHENS = [
  { src: B44 + '132249d4f_FlorimAgedBronzeMatte.webp', alt: 'Florim Aged Bronze Matte — kitchen floor and island' },
  { src: B44 + 'ba8fe97eb_FlorimForge02MatteCure04Matte.webp', alt: 'Florim Forge 02 Matte / Cure 04 Matte — sleek green kitchen island' },
  { src: B44 + '30fb43551_FlorimIvorieMatte.jpg', alt: 'Florim Ivorie Matte — dining space with stone-effect tiles' },
];

export const OUTDOOR = [
  { src: B44 + '87ff89546_FlorimArdoiseBlanc.jpg', alt: 'Florim Ardoise Blanc — Mediterranean terrace dining' },
  { src: B44 + '16b41db4f_FlorimChampagneMatteChampagneGrip.webp', alt: 'Florim Champagne Matte — infinity pool terrace with mountain view' },
  { src: B44 + 'fb1443bf3_FlorimMetalBurnishedMatteCementLightGrayMatte.webp', alt: 'Florim Metal Burnished / Cement Light Gray Matte — architectural entrance' },
];

export const BEDROOMS = [
  client('living-ase-corallo-glossy-cemento-matter-webp', 'Florim Corallo Glossy / Cemento Matte — statement bedroom wall'),
  client('living-heritage-emerald-glossy-heritage-cloud-glossy-png', 'Florim Heritage Emerald / Heritage Cloud Glossy — bedroom feature wall'),
];
