// ─────────────────────────────────────────────────────────────
// Ocean Drilling & Trading — site data
// All content sourced from oceandrilling.co.uk (fetched July 2026)
// ─────────────────────────────────────────────────────────────

export const company = {
  name: 'Ocean Drilling & Trading',
  short: 'Ocean Drilling',
  tagline: 'From surface to source.',
  email: 'info@oceandrilling.co.uk',
  phone: '+357 977 53 878',
  mobiles: ['+353 87 170 2860', '+213 541 21 54 88'],
  address: 'Faneromenis 148, 3rd floor, Office 301, 6035 Larnaca, Cyprus',
  addressShort: 'Larnaca · Cyprus',
  mapsQuery: 'Faneromenis 148, 6035 Larnaca, Cyprus',
  social: {
    facebook: 'https://www.facebook.com/ocean.drilling',
    twitter: 'https://twitter.com/OceanDrilling',
    linkedin: 'https://www.linkedin.com/in/ocean-drilling-382789155/',
    instagram: 'https://www.instagram.com/ocean.drilling/',
    youtube: 'https://www.youtube.com/channel/UCSR9sanE8NIHQcjHmtEutGA',
  },
}

// 13 categories — exactly as listed on the live site
export const categories = [
  { id: 'oilfield',     name: 'Oilfield Equipment',                 note: 'Cementers, slickline & N₂ units' },
  { id: 'rigs',         name: 'Drill Rigs',                         note: 'T4W · RD20 · DrilTech · Schramm' },
  { id: 'compressors',  name: 'Air & Booster Compressors',          note: 'High-pressure air packages' },
  { id: 'mudpumps',     name: 'Mud Pumps & Systems',                note: 'Gardner Denver & spares' },
  { id: 'engines',      name: 'Engines & Generator Sets',           note: 'CAT · Cummins · rebuilt units' },
  { id: 'hammers',      name: 'DTH Hammers & Bits',                 note: 'Tricone · TCI · hammer bits' },
  { id: 'components',   name: 'Components for Drills',              note: 'Top heads, masts, drawworks' },
  { id: 'tooling',      name: 'Drilling Equipment & Tooling',       note: 'Drill pipe, subs & crossovers' },
  { id: 'construction', name: 'Construction Equipment & Machinery', note: 'Excavators & wheel loaders' },
  { id: 'trucks',       name: 'Trucks — Pump Hoist, Service & Water', note: 'Field & support fleet' },
  { id: 'parts',        name: 'Parts',                              note: 'Hard-to-find OEM spares' },
  { id: 'agriculture',  name: 'Agriculture Equipment',              note: 'Irrigation & farm machinery' },
  { id: 'general',      name: 'General Products & Equipment',       note: 'Consumables & site supply' },
]

// Featured equipment — real listings + real metadata from the live catalogue
export const products = [
  { img: '/images/products/p1.jpg',  cat: 'rigs',    tag: 'Drill Rig',  title: 'Drilling Rig — Oil 750 HP',  meta: 'Rotary rig, field-ready package.',            price: 'Request price', forRent: true },
  { img: '/images/products/p8.jpg',  cat: 'rigs',    tag: 'Drill Rig',  title: 'Drilling Rig 2000 HP',        meta: 'Heavy rotary spread for deep wells.',          price: 'Request price', forRent: true },
  { img: '/images/products/p2.jpg',  cat: 'rigs',    tag: 'Drill Rig',  title: 'Drilling Rig 550 HP',         meta: 'Water-well & workover class.',                 price: 'Request price', forRent: true },
  { img: '/images/products/p9.jpg',  cat: 'hammers', tag: 'Bits',       title: 'TCI Bits — New / Used',       meta: 'Available in Peshawar, Pakistan.',             price: '€800',          forRent: false },
  { img: '/images/products/p10.jpg', cat: 'hammers', tag: 'Bits',       title: 'Tricone Drill Bits',          meta: 'Excellent range of sizes in stock.',           price: 'Request price', forRent: false },
  { img: '/images/products/p11.jpg', cat: 'tooling', tag: 'Tooling',    title: 'Drill Pipe',                  meta: 'Supplied & exported worldwide.',               price: 'Request price', forRent: false },
  { img: '/images/products/p12.jpg', cat: 'tooling', tag: 'Tooling',    title: 'Pipe Stock — Bulk',           meta: 'Length 9 m · Ø 2.5″ – 18.5″.',                 price: 'Request price', forRent: false },
  { img: '/images/products/p5.jpg',  cat: 'rigs',    tag: 'Drill Rig',  title: 'Drilling Rig — Oil 750 HP',   meta: 'Model 2016 · complete package.',               price: 'Request price', forRent: true },
  { img: '/images/products/p7.jpg',  cat: 'rigs',    tag: 'Drill Rig',  title: 'Drilling Rig 750 HP',         meta: 'Truck-mounted, ready to mobilise.',            price: 'Request price', forRent: true },
  { img: '/images/products/p6.jpg',  cat: 'rigs',    tag: 'Drill Rig',  title: 'Drilling Rig — Oil 550 HP',   meta: 'Inspected & load-tested.',                     price: 'Request price', forRent: true },
  { img: '/images/products/p3.jpg',  cat: 'rigs',    tag: 'Drill Rig',  title: 'Drilling Rig — Oil 550 HP',   meta: 'Full documentation on request.',               price: 'Request price', forRent: true },
  { img: '/images/products/p4.jpg',  cat: 'rigs',    tag: 'Drill Rig',  title: 'Drilling Rig — Oil 750 HP',   meta: 'Export packing & shipping arranged.',          price: 'Request price', forRent: true },
]

// Brands that appear across the live catalogue listings
export const brands = [
  'Ingersoll Rand', 'Atlas Copco', 'DrilTech', 'Schramm', 'Gardner Denver',
  'Epiroc', 'Halliburton', 'Caterpillar', 'Cummins', 'Speed Star', 'Gefco',
  'DANDO', 'NOV', 'New Holland', 'Failing',
]

export const services = [
  {
    id: 'drilling',
    no: '01',
    name: 'Drilling Services',
    depth: '−1,200 m',
    lead: 'Crews and rigs for water-well and oilfield programmes.',
    body: 'We mobilise rotary and DTH spreads for water wells, workover and shallow oil programmes across the Middle East and Africa — rig, crew, mud system and consumables arriving as one package, so your programme starts on the date in the contract, not the date the last part clears customs.',
    points: ['Water-well & workover drilling', 'Rig mobilisation & site setup', 'Mud systems & downhole consumables', 'Experienced multilingual crews'],
  },
  {
    id: 'trading',
    no: '02',
    name: 'Trading & Sourcing',
    depth: '−2,400 m',
    lead: 'The hard-to-find part, found — and delivered to site.',
    body: 'Factory-authorised distributor for international brands, with a full joinery, electrical and fabrication workshop behind us. Send the part number or a photo of the worn component; we quote from live stock across Cyprus, the Gulf and North Africa and handle export packing, documents and freight to your site.',
    points: ['New & used rigs, pumps and compressors', 'OEM and aftermarket spare parts', 'Export documentation & freight', 'Inspection reports before you pay'],
  },
  {
    id: 'rental',
    no: '03',
    name: 'Equipment Rental',
    depth: '−3,200 m',
    lead: 'Our fleet on your site — for the weeks you actually need it.',
    body: 'Rigs, boosters, mud pumps and support trucks available on short and long-term hire. Every unit is load-tested before dispatch and backed by our parts stock, so a seal failure on day 40 is a phone call, not a three-week standstill.',
    points: ['Short & long-term rig hire', 'Compressors, pumps & gen-sets', 'Load-tested before every dispatch', 'Spare parts backup during hire'],
  },
]

// Vision & mission values — verbatim themes from the live site, rewritten tight
export const values = [
  { k: 'Customer Focus',      v: 'Every job is scoped around what saves the client time and money — not what clears our yard.' },
  { k: 'Integrity',           v: 'The condition report you read is the condition of the machine you receive.' },
  { k: 'Teamwork',            v: 'One crew, one goal — clear communication from first enquiry to final commissioning.' },
  { k: 'People & Partners',   v: 'We back the people we work with, regardless of position, nationality or background.' },
  { k: 'Competency',          v: 'Pooled technical knowledge across rigs, pumps and power — detail is the job.' },
  { k: 'Responsibility',      v: 'We operate as citizens of the places we drill, and give back where we work.' },
]

export const stats = [
  { n: 13,  suffix: '',   label: 'Equipment categories' },
  { n: 190, suffix: '+',  label: 'Machines & parts listed' },
  { n: 15,  suffix: '+',  label: 'Global brands supplied' },
  { n: 3,   suffix: '',   label: 'Continents served' },
]

export const partners = [
  '/images/partners/partner1.png',
  '/images/partners/partner2.png',
  '/images/partners/partner3.png',
  '/images/partners/partner4.png',
]

export const timeline = [
  { y: 'Cyprus HQ',  t: 'Based in Larnaca', d: 'Trading office and logistics hub at the crossroads of Europe, the Middle East and Africa.' },
  { y: 'Workshop',   t: 'Fabrication in-house', d: 'Full joinery, electrical and fabrication workshop for refits, repairs and custom tooling.' },
  { y: 'Distributor',t: 'Factory-authorised', d: 'Authorised distributor for international drilling and equipment brands.' },
  { y: 'Worldwide',  t: 'Export anywhere', d: 'Packing, documentation and freight handled door-to-door — Middle East, Africa and beyond.' },
]
