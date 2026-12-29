// Galleria photos. Florim / Sicis images came from the original site;
// /images/client/ photos are Curate Tile's own installations.
const B44 = '/images/site/';
const client = (name, alt) => ({ src: `/images/client/${name}.jpg`, alt });
// Pages Wendy & Lesley picked from their SICIS PDFs (file = <pdf>-p<page>).
const sicis = (file, alt) => ({ src: `/images/client/sicis/${file}.jpg`, alt });
// New labeled photos from the shared Drive folder (Dec 2026).
const nw = (file, alt) => ({ src: `/images/client/new/${file}.jpg`, alt });
// Lesley's labeled photos from Dec 28.
const d28 = (file, alt) => ({ src: `/images/client/dec28/${file}.jpg`, alt });
const range = (prefix, nums, alt) => nums.map((n) => client(n === 1 ? prefix : `${prefix}-${n}`, alt));
const nums = (a, b, skip = []) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter((n) => !skip.includes(n));

export const BATHROOMS = [
  nw('025-bathrooms-toil-illusion-polished', "Étoile Illusion Polished — teal double vanity"),
  nw('083-gem-glass-mosaic-bathroom', "SICIS Gem Glass — gold mosaic powder room"),
  nw('014-bathrooms-patrimoine-azure', "Heritage Azure — freestanding bath"),
  nw('030-bathrooms-toil-reno-polished', "Étoile Renoir Polished — black bath and marble wall"),
  client('bathrooms-gem-glass-green', "Backlit green Gem Glass bath, shower and vanity"),
  nw('009-bathrooms-eux-cloudy-bianco-polished', "EUX Cloudy Bianco Polished — bath and shower"),
  client('bathrooms-gem-glass-0872', "Glass bathtub against a book-matched onyx wall"),
  nw('024-bathrooms-toil-crema-polished', "Étoile Crème Polished — double vanity"),
  sicis('bath-p22', "SICIS — purple mosaic bathroom"),
  sicis('bath-p41', "SICIS Gem Glass Boulder — backlit bath wall"),
  sicis('bath-p42', "SICIS Electric Marble Cal Gold — bathroom"),
  sicis('bath-p76', "SICIS Elisyan Bath Collection — vanity"),
  sicis('bath-p77', "SICIS Elisyan Bath Collection — blue onyx wall"),
  sicis('bath-p82', "SICIS Elisyan Bath Collection — bath"),
  sicis('bath-p135', "SICIS Orientale — mosaic dressing room"),
  sicis('bath-p139', "SICIS Papillons — butterfly mosaic bathroom"),
  d28('14-etec-deserto-fiocco-polished-bathroom-category', "Etech Deserto Fiocco Polished — bathroom"),
  d28('44-toil-symphonie-mat-bathroom-category', "Étoile Symphonie Mat — shower"),
];

export const COMMERCIAL = [
  nw('053-eux-caramel-commercial', "EUX Caramel — hotel lobby"),
  nw('039-commercial-eux-cloudy-white-polished', "EUX Cloudy Bianco — lobby"),
  client('commercial-11', "Curate Tile commercial — marble reception desk"),
  nw('036-commercial-eux-almond-mptv', "Almond — restaurant dining"),
  nw('051-etec-carbon-fiocco-commercial-install-photo-for-image-carous', "Etech Carbon Fiocco — lounge"),
  nw('041-commerical-patta-guyana', "Ghiaia and Pisé Melange — reception"),
  client('commercial-7', "Curate Tile commercial — hotel lobby"),
  nw('080-gem-glass-mosaics-commercial-photo', "SICIS Gem Glass — blue mosaic spa"),
  sicis('bath-p5', "SICIS Glimmer Watermelon — boutique"),
  sicis('bath-p13', "SICIS Glimmer Grapefruit — spa lounge"),
  sicis('bath-p97', "SICIS Natural Flamingo — butterfly mosaic"),
  sicis('bath-p141', "SICIS Vetrite Papiro Rust — lobby"),
  sicis('focal-p248', "SICIS Jakuchu — mosaic gallery hall"),
  sicis('com-p28', "SICIS Cosmati — mosaic floor"),
  d28('45-toil-symphonie-mat-install-photo-for-image-carousel-and-commercial', "Étoile Symphonie Mat — corridor"),
  d28('46-toil-symphonie-mat-install-photo-for-image-carousel-and-commercial-pho', "Étoile Symphonie Mat — patterned floor"),
  sicis('focal-p38', "SICIS Gem Glass mosaic — commercial"),
];

export const POOLS = [
  nw('088-gem-glass-mosaic-pool', "SICIS Gem Glass — skylit spa pool"),
  nw('124-pools-aux-travertine-oro', "Aux Travertine Oro — courtyard pool"),
  nw('089-gem-glass-mosaic-pools', "SICIS Gem Glass — daisy mosaic pool"),
  client('pools-8', "Curate Tile pool installation"),
  nw('095-gem-glass-slab-pool', "SICIS Gem Glass — outdoor pool"),
  client('pools', "Curate Tile pool installation"),
  client('pools-section', "Curate Tile pool installation"),
  client('pools-6', "Curate Tile pool installation"),
  sicis('bath-p101', "SICIS Flower Power — mosaic spa pool"),
  sicis('pool-p10', "SICIS marine installation — yacht pool"),
  d28('36-sen-brun-polvere-mat-install-photo-for-image-carousel-and-pool-categor', "Sen Brun Polvere Mat — indoor pool"),
];

export const STATEMENT_WALLS = [
  nw('086-gem-glass-mosaic-focal-wall', "SICIS Gem Glass — blue mosaic foyer wall"),
  nw('069-focal-walls-living-rooms-patrimoine-brown-flame', "Heritage Brown & Flame — living room feature wall"),
  nw('106-living-room-focal-walls-heritage-emerald', "Heritage Emerald — green stone feature wall"),
  nw('073-focal-wall-patrimoine-aqua', "Heritage Aqua — green-veined focal wall"),
  nw('071-focal-walls-perle-trav', "Pearl Travertine — focal wall"),
  client('sicoro-focal-wall', "Sicoro Breche Polished and Sicoro Poll Mat — dining room feature wall"),
  client('focal-wall-indo-steel', "Indo Steel Mat — curved-line feature wall"),
  nw('072-focal-walls-toil-symphonie', "Étoile Symphonie — marble focal wall"),
  sicis('focal-p31', "SICIS Art Couture — blue mosaic wall"),
  sicis('focal-p122', "SICIS Decorative Vetrite Decart — feature wall"),
  sicis('focal-p186', "SICIS Flower Power — floral mosaic wall"),
  sicis('focal-p190', "SICIS Flower Power — lily mosaic wall"),
  sicis('floor-p58', "SICIS Flower Power — orchid mosaic floor"),
  sicis('floor-p149', "SICIS Wonderful — patterned mosaic floor"),
  sicis('focal-p285', "SICIS mosaic — focal wall"),
  sicis('focal-p81', "SICIS slabs — focal wall"),
];

export const KITCHENS = [
  client('kitchens-terra-tundra', "Terra M Tundra Polished — kitchen counter and backsplash"),
  nw('100-kitchens-slabs-bianco-noir-breach-polished', "Gray and Breach — kitchen island"),
  sicis('kit-p5', "SICIS kitchen"),
  nw('101-kitchens-nat-forest-mptv', "Nat Forest — kitchen backsplash"),
  client('kitchen-indo-steel', "Indo Steel Mat — kitchen walls, island and floor"),
  sicis('kit-p12', "SICIS San Marco / Rialto kitchen"),
  nw('103-kitchen-aux-travertine-oro', "Aux Travertine Oro — dining niche"),
  nw('102-kitchens-yamuna', "Yamuna — kitchen counter and backsplash"),
  sicis('floor-p42', "SICIS Cosmati — dining room floor"),
  d28('07-btec-lap-grigio-mat-kitchen', "BTEC Lap Grigio Mat — kitchen island"),
  d28('05-btec-lap-grigio-mat-install-photo-for-image-carousel-and-dining-room-k', "BTEC Lap Grigio Mat — dining room"),
  d28('17-nat-river-mptv-install-photo-for-image-carousel-and-kitchens', "Nat River — kitchen"),
  sicis('focal-p150', "SICIS slabs — kitchen and dining"),
];

export const OUTDOOR = [
  { src: B44 + '87ff89546_FlorimArdoiseBlanc.jpg', alt: 'Florim Ardoise Blanc — Mediterranean terrace dining' },
  { src: B44 + '16b41db4f_FlorimChampagneMatteChampagneGrip.webp', alt: 'Florim Champagne Matte — infinity pool terrace with mountain view' },
  client('outdoor-indo-steel', 'Indo Steel Mat — stone-walled dining space'),
  { src: B44 + 'fb1443bf3_FlorimMetalBurnishedMatteCementLightGrayMatte.webp', alt: 'Florim Metal Burnished / Cement Light Gray Matte — architectural entrance' },
];

export const BEDROOMS = [
  nw('033-bedrooms-focal-walls-patta-bia-mat', "Pisé Sabbia Mat — bedroom feature wall"),
  client('sicoro-poll-mat-bedroom', "Sicoro Poll Mat — bedroom floor"),
  client('living-heritage-emerald-glossy-heritage-cloud-glossy-png', "Heritage Emerald / Heritage Cloud — bedroom feature wall"),
  nw('035-bedrooms-toil-trop-pol', "Étoile Tropical Polished — bath and bedroom suite"),
  client('living-ase-corallo-glossy-cemento-matter-webp', "Florim Corallo Glossy / Cemento Matte — statement bedroom wall"),
  nw('006-bathrooms-focal-walls-onice-blanche', "Onyx Blanche — bedroom feature wall"),
  nw('172-bedrooms-focal-walls', "Pisé Limo, Argilla and Sabbia — bedroom"),
  sicis('focal-p353', "SICIS Vetrite Pergamino Grey — bedroom"),
];

export const ART = [
  sicis('kit-p14', "SICIS mosaic art — San Marco / Rialto"),
  sicis('out-p33', "SICIS art installation — The One Marble"),
  nw('082-gem-glass-mosaic-art-category-bathroom', "SICIS Gem Glass — lotus mosaic"),
  nw('092-gem-glass-slab-art-category', "SICIS Gem Glass — jungle slab door panels"),
  sicis('focal-p38', "SICIS Art Couture — painted dome ceiling"),
  sicis('com-p28', "SICIS Cosmati — mosaic floor"),
  sicis('floor-p43', "SICIS Cosmati — mosaic floor and staircase"),
  sicis('focal-p190', "SICIS Flower Power — lily mosaic wall"),
  sicis('focal-p186', "SICIS Flower Power — floral mosaic wall"),
  sicis('focal-p81', "SICIS slabs — art wall"),
];

export const LIVING_ROOMS = [
  nw('110-living-rooms-great-room-toil-crema-polished', "Étoile Crème Polished — great room"),
  nw('112-living-room-eux-saggio-polished', "EUX Saggio Polished — living room"),
  nw('106-living-room-focal-walls-heritage-emerald', "Heritage Emerald — living room"),
  nw('113-living-room-solidate-bleu', "Sodalite Bleu — living room"),
  nw('111-living-room-calacatta', "Calacatta Altissimo Blanc — living room"),
  nw('104-living-room-focal-walls-aux-calcolo-city', "Aux Calcolo City and Stone Montpellier — living room"),
  nw('109-living-room-focal-wall-aux-bisque-silk', "Aubisque and Stone Jura — living room"),
  nw('105-living-room-focal-walls-aux-travertine-oro-mat', "Gold Travertine — living room"),
  sicis('focal-p68', "SICIS Gem Glass Boulder — living room"),
  sicis('focal-p81', "SICIS Electric Marble Cal Silver — living room"),
  sicis('focal-p150', "SICIS — dining room"),
  sicis('focal-p278', "SICIS — living room"),
  sicis('focal-p285', "SICIS — living room"),
  sicis('focal-p304', "SICIS Electric Marble Marquinia Black — living room"),
  sicis('focal-p420', "SICIS Wonderful — living room"),
  sicis('floor-p51', "SICIS Cosmati — living room floor"),
  sicis('floor-p101', "SICIS SiciStone — furnishings"),
  d28('39-tiers-grigio-mat-install-photo-for-image-carousel-and-living-room-cate', "Tiers Grigio Mat — great room"),
  sicis('focal-p122', "SICIS slabs — great room"),
];

export const STAIRS = [
  nw('162-stairs-eternal-gold-a-b', "Eternal Gold — staircase"),
  client('stairs-eux-f-fiocco-polished', "Etech Fiocco Polished — staircase"),
  client('stairs-sen-grigio-fossil', "Sen Grigio Fossil Mat — staircase"),
  sicis('focal-p90', "SICIS Gem Glass Cave — spiral staircase"),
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
