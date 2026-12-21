// Galleria photos. Florim / Sicis images came from the original site;
// /images/client/ photos are Curate Tile's own installations.
const B44 = '/images/site/';
const client = (name, alt) => ({ src: `/images/client/${name}.jpg`, alt });
const range = (prefix, nums, alt) => nums.map((n) => client(n === 1 ? prefix : `${prefix}-${n}`, alt));
const nums = (a, b, skip = []) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter((n) => !skip.includes(n));

export const BATHROOMS = [
  { src: B44 + 'e4d3b0fc2_FlorimBreachMatte.webp', alt: 'Florim Breach Matte — black marble bathroom' },
  { src: B44 + '149fa5518_FlorimCast02Forge01Cure03Matte.webp', alt: 'Florim Cast 02 / Forge 01 / Cure 03 Matte — double vanity' },
  { src: B44 + '9e2bba9f3_FlorimCloudyWhiteGlossySmokyBlackMattePTVCharmGlossy.jpg', alt: 'Florim Cloudy White Glossy / Smoky Black — spa bathroom' },
  { src: B44 + 'bb2751ed6_FlorimCloudyWhite.jpg', alt: 'Florim Cloudy White — elegant vanity with mirror' },
  { src: B44 + 'd20931a7c_FlorimEtoileRenoirGlossy.jpg', alt: 'Florim Etoile Renoir Glossy — freestanding bath' },
  { src: B44 + 'c9d6ea5c0_FlorimOpalYamuna.webp', alt: 'Florim Opal Yamuna — warm stone shower room' },
  { src: B44 + '0dff66a82_FlorimRussetMatte.webp', alt: 'Florim Russet Matte — copper-toned double vanity' },
  { src: B44 + 'b6add6178_FlorimSageGlossy.webp', alt: 'Florim Sage Glossy — grand onyx bathroom suite' },
  { src: B44 + '0b38bfe0a_FlorimStonewoodMatteSoft.webp', alt: 'Florim Stonewood Matte Soft — minimalist shower' },
  ...range('bathrooms', nums(1, 30), 'Curate Tile bathroom installation'),
  ...['img-0477', 'img-0479', 'img-0480', 'img-0481'].map((n) => client(n, 'Curate Tile bathroom installation')),
  client('bath-breche-capraia-glossy-webp', 'Florim Breche Capraia Glossy — clawfoot tub on marble'),
  client('bath-cloudy-white-glossy-smoky-black-matte-ptv-png', 'Florim Cloudy White Glossy / Smoky Black Matte — shower detail'),
  client('bath-dove-grey-cannet-split-wall-dove-grey-jpg', 'Florim Dove Grey Cannete / Split Wall — lit shower niche'),
  client('bath-dove-grey-cannet-split-wall-dove-grey-2-jpg', 'Florim Dove Grey Cannete / Split Wall — walk-in shower'),
  client('bath-etoile-creme-glossy-jpg', 'Florim Etoile Creme Glossy — sunlit marble bathroom'),
  client('bath-etoile-illusion-glossy-jpg', 'Florim Etoile Illusion Glossy — emerald double vanity'),
  client('bath-etoile-renoir-glossy-webp', 'Florim Etoile Renoir Glossy — vessel sink and marble'),
  client('bath-flame-light-matter-flame-light-cannete-webp', 'Florim Flame Light Matte / Cannete — stone shower'),
  client('bath-heritagye-azure-glossy-webp', 'Florim Heritage Azure Glossy — blue marble vanity wall'),
  client('bath-opa-yamuna-webp', 'Florim Opal Yamuna — glass-enclosed shower'),
  client('bath-tesserae-platino-matte-arena-conchiglia-matte-webp', 'Florim Tesserae Platino / Arena Conchiglia Matte — rain shower'),
];

export const COMMERCIAL = [
  { src: B44 + '1edfd6348_FlorimAlmondGlossyCaramelGlossy.jpg', alt: 'Florim Almond Glossy / Caramel Glossy — luxury restaurant dining' },
  { src: B44 + '2b6dfdc6f_FlorimCaramelGlossyWhite.jpg', alt: 'Florim Caramel Glossy White — aerial lobby view' },
  { src: B44 + '84ff649c1_FlorimHeritageAqua.webp', alt: 'Florim Heritage Aqua — dramatic marble feature wall gallery' },
  { src: B44 + 'e345f27aa_FlorimMintGLOSSY.jpg', alt: 'Florim Mint Glossy — teal onyx luxury lounge' },
  { src: B44 + 'e68217164_FlorimRiceYamunaMatteSilkMokaYamunaMatte.webp', alt: 'Florim Rice Yamuna Matte — heritage barber shop' },
  { src: B44 + '5f7c420f0_SicisGemGlassCorundum.jpg', alt: 'Sicis Gem Glass Corundum — amethyst tabletop detail' },
  { src: B44 + 'c05ec7c2d_SicisGemGlassCrater.jpg', alt: 'Sicis Gem Glass Crater — malachite corridor by night' },
  { src: B44 + 'ef104408b_SicisGemGlassOnigem.jpg', alt: 'Sicis Gem Glass Onigem — backlit onyx bar' },
  { src: B44 + '45f4caf64_SicisGemGlassReef.jpg', alt: 'Sicis Gem Glass Reef — mosaic ceiling luxury boutique' },
  { src: B44 + '5c8556c0e_SicisMagma.jpg', alt: 'Sicis Magma — kaleidoscopic bar interior' },
  // commercial.jpg / -2 are pool photos and -5, -19, -21 repeat photos used elsewhere
  ...range('commercial', nums(3, 29, [5, 19, 21]), 'Curate Tile commercial installation'),
];

export const POOLS = [
  ...range('pools', nums(1, 11), 'Curate Tile pool installation'),
  client('pools-b', 'Curate Tile pool installation'),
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

export const LIVING = [
  client('living-heritage-flame-glossy-heritage-brown-glossy-png', 'Florim Heritage Flame / Brown Glossy — media wall'),
  client('living-stone-jura-matte-silk-marble-aubisque-matte-silk-webp', 'Florim Stone Jura / Marble Aubisque Matte Silk — great room'),
  client('living-mystere-tapis-matter-myst-re-matte-soft-png', 'Florim Mystère Tapis / Matte Soft — loft living space'),
  client('living-gold-travertine-matte-matte-silk-webp', 'Florim Gold Travertine Matte — modern lounge'),
  client('living-charem-matte-soft-ombre-matte-soft-png', 'Florim Charem / Ombre Matte Soft — fireplace and stair'),
  client('living-heritage-flame-glossy-heritage-brown-glossy-webp', 'Florim Heritage Flame / Brown Glossy — fireplace wall'),
  client('living-soap-stone-matte-soft-serizzo-stone-matte-webp', 'Florim Soap Stone / Serizzo Stone — indoor-outdoor living'),
  client('living-etoile-creme-glossy-png', 'Florim Etoile Creme Glossy — marble reading nook'),
  client('living-honey-yamuna-matte-silk-moak-yamuna-matte-silk-webp', 'Florim Honey Yamuna / Moka Yamuna Matte Silk — stone wall'),
  client('living-outback-flakes-dessert-ground-matte-ptv-webp', 'Florim Outback Flakes / Desert Ground — stair hall'),
  client('living-talc-matt-jpg', 'Florim Talc Matte — double-height living room'),
  client('living-stone-jura-matte-silk-marble-aubisque-matte-silk-2-webp', 'Florim Stone Jura / Marble Aubisque — fireplace detail'),
  client('living-iron-matte-jpg', 'Florim Iron Matte — mid-century lounge'),
  client('living-earl-grey-mix-glossy-liquorice-matte-ptv-webp', 'Florim Earl Grey Mix / Liquorice Matte — fireplace'),
  client('living-noir-grip-webp', 'Florim Noir Grip — dark stone living floor'),
  client('living-aged-white-webp', 'Florim Aged White — airy living room'),
  client('living-fog-ground-matterptv-webp', 'Florim Fog Ground Matte — floating stair'),
];
