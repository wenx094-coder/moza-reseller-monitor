const PRODUCTS = [
  // MOZA Racing products
  { id: 'r3-bundle',    name: 'R3 Bundle',            brand: 'Moza RS21' },
  { id: 'r3-xbox',      name: 'R3 Bundle Xbox',       brand: 'Moza RS21' },
  { id: 'r5-bundle',    name: 'R5 Bundle',            brand: 'Moza RS21' },
  { id: 'r9-bundle',    name: 'R9 Bundle',            brand: 'Moza RS21' },
  { id: 'r3-base',      name: 'R3 Wheel Base',        brand: 'Moza RS21' },
  { id: 'r5-base',      name: 'R5 Wheel Base',        brand: 'Moza RS21' },
  { id: 'r7-base',      name: 'R7 Wheel Base',        brand: 'Moza RS21' },
  { id: 'r9-base',      name: 'R9 Wheel Base',        brand: 'Moza RS21' },
  { id: 'r9-v3-base',   name: 'R9 V3 Wheel Base',     brand: 'Moza RS21' },
  { id: 'r11-base',     name: 'R11 Wheel Base',       brand: 'Moza RS21' },
  { id: 'r12-base',     name: 'R12 Wheel Base',       brand: 'Moza RS21' },
  { id: 'r16-base',     name: 'R16 Wheel Base',       brand: 'Moza RS21' },
  { id: 'r21-base',     name: 'R21 Wheel Base',       brand: 'Moza RS21' },
  { id: 'es-wheel',     name: 'ES Steering Wheel',    brand: 'Moza RS21' },
  { id: 'esx-wheel',    name: 'ESX Steering Wheel',   brand: 'Moza RS21' },
  { id: 'ks-wheel',     name: 'KS Steering Wheel',    brand: 'Moza RS21' },
  { id: 'ks-pro-wheel', name: 'KS Pro Steering Wheel',brand: 'Moza RS21' },
  { id: 'cs-wheel',     name: 'CS Steering Wheel',    brand: 'Moza RS21' },
  { id: 'cs-pro-wheel', name: 'CS Pro Steering Wheel',brand: 'Moza RS21' },
  { id: 'gs-wheel',     name: 'GS Steering Wheel',    brand: 'Moza RS21' },
  { id: 'gs-v2p-wheel', name: 'GS V2P Steering Wheel',brand: 'Moza RS21' },
  { id: 'rs-wheel',     name: 'RS Steering Wheel',    brand: 'Moza RS21' },
  { id: 'fsr2-wheel',   name: 'FSR2 Formula Wheel',   brand: 'Moza RS21' },
  { id: 'vision-gs',    name: 'Vision GS Wheel',      brand: 'Moza RS21' },
  { id: 'srp-pedals',   name: 'SR-P Pedals',          brand: 'Moza RS21' },
  { id: 'srp-lite',     name: 'SR-P Lite Pedals',     brand: 'Moza RS21' },
  { id: 'crp-pedals',   name: 'CRP Pedals',           brand: 'Moza RS21' },
  { id: 'crp2-pedals',  name: 'CRP2 Pedals',          brand: 'Moza RS21' },
  { id: 'hgp-shifter',  name: 'HGP Shifter',          brand: 'Moza RS21' },
  { id: 'handbrake',    name: 'Handbrake',            brand: 'Moza RS21' },
  { id: 'table-clamp',  name: 'Table Clamp',          brand: 'Moza RS21' },
  // MOZA Flight (飞模) products
  { id: 'ab6-bundle',   name: 'AB6 Flight Simulator', brand: 'Moza AS23' },
  { id: 'ab9-base',     name: 'AB9 FFB Base',         brand: 'Moza AS23' },
  { id: 'mhg-stick',    name: 'MHG Flightstick',      brand: 'Moza AS23' },
  { id: 'mh16-stick',   name: 'MH16 Flightstick',     brand: 'Moza AS23' },
  { id: 'ma3x-stick',   name: 'MA3X Side Stick',      brand: 'Moza AS23' },
  { id: 'ay210-yoke',   name: 'AY210 FFB Yoke Bundle',brand: 'Moza AS23' },
  { id: 'mtq-throttle', name: 'MTQ Throttle Quadrant',brand: 'Moza AS23' },
  { id: 'mtp-throttle', name: 'MTP Throttle',         brand: 'Moza AS23' },
  { id: 'mtlp-panel',   name: 'MTLP Panel',           brand: 'Moza AS23' },
  { id: 'mrp-pedals',   name: 'MRP Rudder Pedals',    brand: 'Moza AS23' },
  { id: 'mfy-yoke',     name: 'MFY Flight Yoke',      brand: 'Moza AS23' },
  // New products added May 2026
  { id: 'r21-ultra',    name: 'R21 Ultra Wheel Base', brand: 'Moza RS21' },
  { id: 'r25-ultra',    name: 'R25 Ultra Wheel Base', brand: 'Moza RS21' },
  { id: 'srp2-pedals',  name: 'SRP2 Load Cell Pedals',brand: 'Moza RS21' },
  { id: 'sgp-shifter',  name: 'SGP Sequential Shifter',brand: 'Moza RS21' },
  { id: 'es-formula-mod',name: 'ES Formula Wheel Mod', brand: 'Moza RS21' },
  { id: 'tsw-wheel',    name: 'TSW Truck Steering Wheel',brand: 'Moza RS21' },
  { id: 'universal-hub',name: 'Universal Hub Kit',    brand: 'Moza RS21' },
  { id: 'cm2-dash',     name: 'CM2 Racing Dash',      brand: 'Moza RS21' },
  { id: 'quick-release',name: 'Quick Release Adapter',brand: 'Moza RS21' },
  { id: 'multi-stalks', name: 'Multi-Function Stalks', brand: 'Moza RS21' },
  { id: 'z-axis',       name: 'Z-Axis Module',        brand: 'Moza RS21' },
  { id: 'extension-rod',name: 'Extension Rod',        brand: 'Moza RS21' },
  { id: 'clamp-truck',  name: 'Clamp for Truck Wheel', brand: 'Moza RS21' },
  { id: 'r5-truck',     name: 'R5 Truck Sim Bundle',  brand: 'Moza RS21' },
  { id: 'cs-v2p',       name: 'CS V2P Steering Wheel',brand: 'Moza RS21' },
  { id: 'lambo-revuelto',name: 'Lambo Revuelto Wheel', brand: 'Moza RS21' },
  // MOZA Flight products
  { id: 'flight-base-clamp', name: 'Flight Base Clamp', brand: 'Moza AS23' },
  { id: 'mrp-damper',   name: 'MRP Adjustable Damper',brand: 'Moza AS23' },
  { id: 'tqa',          name: 'TQA Throttle Module',  brand: 'Moza AS23' },
  { id: 'tqb',          name: 'TQB Throttle Module',  brand: 'Moza AS23' },
  // Best Buy-specific accessories
  { id: 'crp2-clutch',  name: 'CRP2 Load Cell Clutch Pedal', brand: 'Moza RS21' },
  { id: 'crp2-perf-kit',name: 'CRP2 Pedal Performance Kit', brand: 'Moza RS21' },
  { id: 'srp-lite-perf-kit', name: 'SR-P Lite Performance Kit', brand: 'Moza RS21' },
  // Newegg-specific products (Jul 2026)
  { id: 'r12-v2-base',  name: 'R12 V2 Wheel Base',     brand: 'Moza RS21' },
  { id: 'porsche-wheel',name: 'Porsche Mission R Wheel',brand: 'Moza RS21' },
];

const RETAILERS = [
  { id: 'bhphoto',     name: 'B&H Photo',         url: 'https://www.bhphotovideo.com',   country: 'US', currency: 'USD' },
  { id: 'microcenter', name: 'Micro Center',      url: 'https://www.microcenter.com',     country: 'US', currency: 'USD' },
  { id: 'simmotion-eu',name: 'Sim-Motion EU',     url: 'https://eu.sim-motion.com',       country: 'DE', currency: 'EUR' },
  { id: 'simmotion-us',name: 'Sim-Motion US',     url: 'https://us.sim-motion.com',       country: 'US', currency: 'USD' },
  { id: 'tracksvr',    name: 'TracksVR',          url: 'https://tracksvr.com',            country: 'CA', currency: 'CAD' },
  { id: 'apexsim',     name: 'Apex Sim Racing',   url: 'https://www.apexsimracing.com',   country: 'US', currency: 'USD' },
  { id: 'ricmotech',   name: 'Ricmotech',         url: 'https://ricmotech.com',           country: 'US', currency: 'USD' },
  { id: 'gtomega',     name: 'GT Omega',          url: 'https://gtomegaracing.com',       country: 'GB', currency: 'GBP' },
  { id: 'pagnian',     name: 'Pagnian',           url: 'https://pagnianimports.com.au',   country: 'AU', currency: 'AUD' },
  { id: 'abruzzi',     name: 'Abruzzi',           url: 'https://www.abruzzi-official.co.uk', country: 'GB', currency: 'GBP' },
  { id: 'vr-hub',      name: 'Virtual Racing Hub', url: 'https://www.virtualracinghub.com', country: 'IN', currency: 'INR' },
  { id: 'noxgaming',   name: 'NOX Gaming',        url: 'https://noxgaming.ca',            country: 'CA', currency: 'CAD' },
  { id: 'kfire',       name: 'KFire Racing',      url: 'https://kfireracing.com.br',      country: 'BR', currency: 'BRL' },
  { id: 'simufy',      name: 'Simufy',            url: 'https://simufy.com',               country: 'ES', currency: 'EUR' },
  { id: 'son-video',   name: 'Son-Video',          url: 'https://www.son-video.com',        country: 'FR', currency: 'EUR' },
  { id: 'caseking',    name: 'Caseking',           url: 'https://www.caseking.de',          country: 'DE', currency: 'EUR' },
  { id: 'gomotorsports', name: 'GO Motorsports',   url: 'https://gomotorsportsshop.com',    country: 'US', currency: 'USD' },
  { id: 'simracingpros',name: 'Sim Racing Pros',   url: 'https://www.simracingpros.com',    country: 'US', currency: 'USD' },
  { id: 'racegear',     name: 'RaceGear',           url: 'https://www.racegear.eu',          country: 'NL', currency: 'EUR' },
  { id: 'electronicscrazy', name: 'ElectronicsCrazy', url: 'https://www.electronicscrazy.sg', country: 'SG', currency: 'SGD' },
  { id: 'demontweeks',     name: 'Demon Tweeks',        url: 'https://www.demon-tweeks.com',         country: 'GB', currency: 'GBP' },
  { id: 'advancedsimracing', name: 'Advanced Sim Racing', url: 'https://www.advancedsimracing.com',   country: 'CA', currency: 'CAD' },
  { id: 'maxgaming',       name: 'MaxGaming',            url: 'https://www.maxgaming.se',             country: 'SE', currency: 'SEK' },
  { id: 'simline',         name: 'Simline',              url: 'https://simline.eu',                   country: 'PL', currency: 'PLN' },
  { id: 'simracewebshop',  name: 'SimRace Webshop',      url: 'https://www.simracewebshop.com',        country: 'NL', currency: 'EUR' },
  { id: 'gamergeardirect', name: 'Gamer Gear Direct',    url: 'https://www.gamergeardirect.com.au',    country: 'AU', currency: 'AUD' },
  { id: 'player1simgear',  name: 'Player1 Sim Gear',     url: 'https://www.p1simgear.com.au',          country: 'AU', currency: 'AUD' },
  { id: 'thegamesmen',     name: 'The Gamesmen',         url: 'https://www.gamesmen.com.au',           country: 'AU', currency: 'AUD' },
  { id: 'jbhifi',          name: 'JB Hi-Fi',             url: 'https://www.jbhifi.com.au',             country: 'AU', currency: 'AUD' },
  { id: 'alternate',       name: 'Alternate',            url: 'https://www.alternate.de',              country: 'DE', currency: 'EUR' },
  { id: 'kjellcompany',    name: 'Kjell & Company',      url: 'https://www.kjell.com',                 country: 'SE', currency: 'SEK' },
  // Batch 2: High-value dealers (May 2026)
  { id: 'overclockersuk',  name: 'Overclockers UK',      url: 'https://www.overclockers.co.uk',         country: 'GB', currency: 'GBP' },
  { id: 's5tech',          name: 'S5 Technology',        url: 'https://s5tech.cc',                     country: 'SG', currency: 'SGD' },
  { id: 'simsolution',     name: 'SimSolution',          url: 'https://www.simsolution.co.il',          country: 'IL', currency: 'ILS' },
  { id: 'simracingstore',  name: 'SimRacing Store',      url: 'https://www.simracingstore.cl',          country: 'CL', currency: 'CLP' },
  { id: 'speednation',     name: 'Speednation',          url: 'https://speednation.co.nz',              country: 'NZ', currency: 'NZD' },
  { id: 'befastracing',    name: 'Be Fast Racing',       url: 'https://www.befastracing.com',           country: 'MX', currency: 'USD' },
  { id: 'simking',         name: 'SimKing',              url: 'https://simking.eu',                     country: 'FR', currency: 'EUR' },
  { id: 'simhubpro',       name: 'SIMHUB.PRO',           url: 'https://simhub.pro',                     country: 'PL', currency: 'PLN' },
  { id: 'milestone',       name: 'Milestone Japan',      url: 'https://www.milestone-net.co.jp',        country: 'JP', currency: 'JPY' },
  { id: 'mozakorea',       name: 'MOZA Korea',           url: 'https://mozaracing.co.kr',               country: 'KR', currency: 'KRW' },
  { id: 'simulatorcave',   name: 'Simulator Cave',       url: 'https://simulatorcave.com',              country: 'ZA', currency: 'ZAR' },
  { id: 'sdeal',           name: 'SDeal',                url: 'https://www.sdeal.com.my',               country: 'MY', currency: 'MYR' },
  { id: 'yoho',            name: 'YOHO 友和',             url: 'https://www.yohohongkong.com',           country: 'HK', currency: 'HKD' },
  { id: 'pchome',          name: 'PChome 24h',           url: 'https://24h.pchome.com.tw',              country: 'TW', currency: 'TWD' },
  { id: 'delenordic',      name: 'DELE Nordic',          url: 'https://www.delenordic.com',             country: 'DK', currency: 'EUR' },
  // Batch 3: New dealers (May 2026)
  { id: 'simracer',        name: 'SimRacer Austria',      url: 'https://simracer.at',                          country: 'AT', currency: 'EUR' },
  { id: 'simultimate',     name: 'SimUltimate',            url: 'https://simultimate.ch',                      country: 'CH', currency: 'CHF' },
  { id: 'arcteam',         name: 'ARC-Team Italy',         url: 'https://moza.arc-team.it',                    country: 'IT', currency: 'EUR' },
  // Batch 4: New dealers (May 2026) — previously Instagram-only
  { id: 'focussimracing',  name: 'Focus Sim Racing',       url: 'https://focussimracing.com',                  country: 'US', currency: 'USD' },
  { id: 'vipcbuilder',     name: 'VI PC Builder & Games',  url: 'https://vipcbuilder.ca',                      country: 'CA', currency: 'CAD' },
  { id: 'pitlanesimracing',name: 'Pit Lane Sim Racing',    url: 'https://pitlanesimracing.com',                country: 'CA', currency: 'CAD' },
  // Batch 5: Philippine expansion (May 2026)
  { id: 'gameone',         name: 'Game One PH',            url: 'https://gameone.ph',                          country: 'PH', currency: 'PHP' },
  // Batch 6: SE Asia & global expansion (May 2026)
  { id: 'thinkofsim',      name: 'Think of Sim',           url: 'https://www.thinkofsim.com',                  country: 'TH', currency: 'THB' },
  { id: 'ggksimracing',    name: 'GGK Simracing',          url: 'https://guidegamingkits.com',                 country: 'TH', currency: 'THB' },
  { id: 'megabikeplus',    name: 'Megabike Plus',          url: 'https://www.megabikeplus.cz',                 country: 'CZ', currency: 'CZK' },
  // Batch 7: SE Asia expansion (May 2026)
  { id: 'simplesimracing',  name: 'Simple Sim Racing',     url: 'https://simplesim.racing',                    country: 'TH', currency: 'THB' },
  // Batch 8: New dealer expansion (May 2026)
  { id: 'computerlounge',   name: 'Computer Lounge',        url: 'https://computerlounge.co.nz',                country: 'NZ', currency: 'NZD' },
  { id: 'gameshopmy',       name: 'GameShop Malaysia',      url: 'https://www.gameshop.my',                    country: 'MY', currency: 'MYR' },
  { id: 'plecomau',         name: 'PLE Computers',          url: 'https://www.ple.com.au',                     country: 'AU', currency: 'AUD' },
  { id: 'simpanzee',        name: 'Simpanzee',              url: 'https://simpanzee.com',                      country: 'PK', currency: 'PKR' },
  // Batch 9: US major retailers (Jun 2026)
  { id: 'bestbuy',          name: 'Best Buy',               url: 'https://www.bestbuy.com',                    country: 'US', currency: 'USD' },
  { id: 'centralcomputer',  name: 'Central Computers',      url: 'https://www.centralcomputer.com',             country: 'US', currency: 'USD' },
  // Batch 10: Poland expansion (Jun 2026)
  { id: 'mediak',           name: 'Mediak',                 url: 'https://mediak.pl',                          country: 'PL', currency: 'PLN' },
  // Batch 10: Argentina expansion (Jun 2026)
  { id: 'simustop',         name: 'SIMUSTOP',               url: 'https://simustop.com.ar',                       country: 'AR', currency: 'USD' },
  // Batch 11: Philippines + Greece expansion (Jun 2026)
  { id: 'gameline',        name: 'GAMELINE',              url: 'https://gameline.ph',                           country: 'PH', currency: 'PHP' },
  { id: 'simgear',         name: 'SIM Gear Greece',       url: 'https://simgear.gr',                           country: 'GR', currency: 'EUR' },
  // Batch 12: Vietnam + Colombia expansion (Jun 2026)
  { id: 'apshop',          name: 'APSHOP.VN',             url: 'https://apshop.vn',                            country: 'VN', currency: 'VND' },
  { id: 'noba',            name: 'Noba Racing Store',     url: 'https://nobaracingstore.com',                  country: 'CO', currency: 'COP' },
  // Batch 14: New dealers (Jun 2026)
  { id: 'pbtech',          name: 'PB Tech',               url: 'https://www.pbtech.com/pacific',               country: 'NZ', currency: 'NZD' },
  { id: 'prosimtech',      name: 'ProSimTech',            url: 'https://www.prosimtech.com',                   country: 'PT', currency: 'EUR' },
  // Batch 15: US major retailer (Jul 2026)
  { id: 'newegg',          name: 'Newegg',                url: 'https://www.newegg.com',                       country: 'US', currency: 'USD' },
];

const PRODUCT_URLS = {
  'simmotion-eu': {
    'r9-v3-base': 'https://eu.sim-motion.com/moza-r9-v3-wheel-base',
    'ks-pro-wheel': 'https://eu.sim-motion.com/moza-ks-pro-steering-wheel',
    'gs-v2p-wheel': 'https://eu.sim-motion.com/moza-gs-v2p-steering-wheel',
    'cs-pro-wheel': 'https://eu.sim-motion.com/MOZA-CS-Pro-Lenkrad',
    'crp2-pedals': 'https://eu.sim-motion.com/moza-crp2-load-cell-pedals',
    'hgp-shifter': 'https://eu.sim-motion.com/moza-hgp-shifter',
    'handbrake': 'https://eu.sim-motion.com/moza-hbp-handbrake',
    'srp-pedals': 'https://eu.sim-motion.com/moza-srp-2-pedal-set',
  },
  tracksvr: {
    'r3-bundle':    'https://tracksvr.com/products/moza-r3-bundle',
    'r3-xbox':      'https://tracksvr.com/products/moza-r3-bundle-for-xbox',
    'r5-bundle':    'https://tracksvr.com/products/moza-r5-bundle',
    'r5-truck':     'https://tracksvr.com/products/moza-r5-truck-driving-simulator-bundle-rs071',
    'r9-v3-base':   'https://tracksvr.com/products/moza-r9-v3-wheel-base',
    'r12-base':     'https://tracksvr.com/products/moza-r12-wheel-base-copy',
    'r16-base':     'https://tracksvr.com/products/moza-r16-v2-wheel-base',
    'r21-ultra':    'https://tracksvr.com/products/moza-r21-wheel-base-ultra',
    'r25-ultra':    'https://tracksvr.com/products/moza-r21-ultra-wheel-base-copy',
    'ks-wheel':     'https://tracksvr.com/products/moza-ks-steering-wheel',
    'ks-pro-wheel': 'https://tracksvr.com/products/moza-ks-pro-steering-wheel',
    'cs-pro-wheel': 'https://tracksvr.com/products/moza-cs-pro-steering-wheel',
    'cs-v2p':       'https://tracksvr.com/products/moza-cs-v2p-steering-wheel',
    'gs-v2p-wheel': 'https://tracksvr.com/products/moza-gs-v2p-gt-wheel',
    'rs-wheel':     'https://tracksvr.com/products/moza-rs-v2-steering-wheel',
    'fsr2-wheel':   'https://tracksvr.com/products/moza-fsr-formula-wheel',
    'vision-gs':    'https://tracksvr.com/products/moza-fsr-formula-wheel-copy',
    'esx-wheel':    'https://tracksvr.com/products/moza-esx-steering-wheel',
    'tsw-wheel':    'https://tracksvr.com/products/moza-tsw-truck-wheel',
    'srp-pedals':   'https://tracksvr.com/products/moza-sr-p-pedal',
    'crp2-pedals':  'https://tracksvr.com/products/moza-crp-pedals-copy',
    'hgp-shifter':  'https://tracksvr.com/products/moza-hgp-shifter',
    'sgp-shifter':  'https://tracksvr.com/products/moza-sgp-shifter',
    'handbrake':    'https://tracksvr.com/products/moza-hbp-handbrake',
    'table-clamp':  'https://tracksvr.com/products/moza-table-clamp',
    'quick-release':'https://tracksvr.com/products/moza-quick-release-adapter',
    'universal-hub':'https://tracksvr.com/products/moza-universal-hub-kit',
  },
  'simmotion-us': {
    'r3-bundle': 'https://us.sim-motion.com/products/moza-racing-r3-sim-racing-bundle',
    'r5-bundle': 'https://us.sim-motion.com/products/moza-racing-r5-sim-racing-bundle',
    'r12-base': 'https://us.sim-motion.com/products/moza-racing-r12-v2-direct-drive-base',
    'ks-wheel': 'https://us.sim-motion.com/products/moza-racing-ks-steering-wheel',
    'cs-wheel': 'https://us.sim-motion.com/products/moza-racing-cs-v2p-steering-wheel',
    'rs-wheel': 'https://us.sim-motion.com/products/moza-racing-rs-gt-wheel',
    'crp2-pedals': 'https://us.sim-motion.com/products/moza-racing-crp2-pedals',
    'srp-pedals': 'https://us.sim-motion.com/products/moza-racing-srp-pedals',
    'hgp-shifter': 'https://us.sim-motion.com/products/moza-racing-hgp-shifter',
    'handbrake': 'https://us.sim-motion.com/products/moza-racing-hbp-handbrake',
    // MOZA Flight
    'ab9-base':     'https://us.sim-motion.com/products/moza-flight-ab9-base',
  },
  ricmotech: {
    'r12-base': 'https://www.ricmotech.com/moza-r12-.html',
    'r16-base': 'https://www.ricmotech.com/moza-r16-direct-drive-wheel-base.html',
    'r21-base': 'https://www.ricmotech.com/MOZA-R21-Direct-Drive-Wheelbase_p_613.html',
    'ks-wheel': 'https://www.ricmotech.com/moza-ks-steering-wheel.html',
    'gs-v2p-wheel': 'https://www.ricmotech.com/MOZA-GS-V2P-Steering-Wheel_p_652.html',
    'cs-wheel': 'https://www.ricmotech.com/moza-cs-v2-steering-wheel.html',
    'fsr2-wheel': 'https://www.ricmotech.com/moza-fsr-steering-wheel.html',
    'srp-pedals': 'https://www.ricmotech.com/moza-sr-p-pedal.html',
    'crp2-pedals': 'https://www.ricmotech.com/-MOZA-CRP2-Throttle-and-Brake-Pedals_p_715.html',
  },
  noxgaming: {
    'r3-bundle': 'https://www.noxgaming.ca/product/moza-r3-bundle-steering-wheel-pedals-wheelbase-xbox-pc/',
    'r12-base': 'https://www.noxgaming.ca/product/moza-r12-v2-wheelbase/',
    'r21-base': 'https://www.noxgaming.ca/product/moza-r21-v2-direct-drive-wheelbase/',
    'cs-pro-wheel': 'https://www.noxgaming.ca/product/moza-cs-pro-round-sim-racing-steering-wheel/',
    'ks-pro-wheel': 'https://www.noxgaming.ca/product/moza-ks-pro-steering-wheel/',
  },
  abruzzi: {
    'r5-bundle': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-bundles/moza-r5-bundle-dd-r5-wheelbase-es-steering-wheel-sr-p-lite-pedals-r5-table-clamp/',
    'r9-v3-base': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheelbases/moza-r9-v3-direct-drive-wheelbase/',
    'r12-base': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheelbases/moza-r12-v2-wheelbase/',
    'r21-base': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheelbases/moza-r21-ultra-wheelbase/',
    'esx-wheel': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheels/moza-esx-steering-wheel-for-xbox/',
    'ks-wheel': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheels/ks-wheel/',
    'ks-pro-wheel': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheels/moza-ks-pro-wheel/',
    'cs-wheel': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheels/moza-cs-v2p-round-wheel/',
    'cs-pro-wheel': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheels/moza-cs-pro-wheel/',
    'gs-v2p-wheel': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheels/moza-gs-v2p-steering-wheel/',
    'rs-wheel': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheels/moza-rs-v2-sterring-wheel/',
    'fsr2-wheel': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-wheels/moza-fsr2-wheel/',
    'srp-pedals': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-pedals/srp2-load-cell-pedals/',
    'crp2-pedals': 'https://www.abruzzi-official.co.uk/shop/sim-racing/moza-pedals/moza-crp2-pedals/',
    'hgp-shifter': 'https://www.abruzzi-official.co.uk/shop/sim-racing/sim-racing-accessories/moza-hgp-h-pattern-shifter/',
    'handbrake': 'https://www.abruzzi-official.co.uk/shop/sim-racing/sim-racing-accessories/mozahbphandbrake/',
    'table-clamp': 'https://www.abruzzi-official.co.uk/shop/sim-racing/sim-racing-accessories/moza-r9-r12-r16-r21-table-mounting-bracket/',
  },
  gtomega: {
    'r3-bundle': 'https://www.gtomega.co.uk/products/moza-racing-r3-bundle',
    'r5-bundle': 'https://www.gtomega.co.uk/products/moza-r5-bundle-kit',
    'r9-v3-base': 'https://www.gtomega.co.uk/products/moza-r9-wheel-base',
    'r12-base': 'https://www.gtomega.co.uk/products/moza-racing-r12-wheel-base',
    'r21-base': 'https://www.gtomega.co.uk/products/moza-r21-ultra',
    'esx-wheel': 'https://www.gtomega.co.uk/products/moza-racing-esx-steering-wheel-for-pc-xbox',
    'ks-wheel': 'https://www.gtomega.co.uk/products/moza-racing-ks-steering-wheel',
    'ks-pro-wheel': 'https://www.gtomega.co.uk/products/moza-ks-pro-wheel',
    'cs-wheel': 'https://www.gtomega.co.uk/products/moza-cs-wheel-v2p',
    'cs-pro-wheel': 'https://www.gtomega.co.uk/products/moza-cs-pro-wheel',
    'gs-v2p-wheel': 'https://www.gtomega.co.uk/products/moza-racing-gs-v2p-gt-wheel',
    'rs-wheel': 'https://www.gtomega.co.uk/products/moza-racing-rs-wheel',
    'fsr2-wheel': 'https://www.gtomega.co.uk/products/moza-fsr2-wheel',
    'srp-pedals': 'https://www.gtomega.co.uk/products/moza-srp-two-pedals',
    'crp2-pedals': 'https://www.gtomega.co.uk/products/moza-racing-crp2-pedals',
    'hgp-shifter': 'https://www.gtomega.co.uk/products/moza-racing-hgp-shifter',
    'handbrake': 'https://www.gtomega.co.uk/products/moza-racing-hbp-handbrake',
    'table-clamp': 'https://www.gtomega.co.uk/products/r9-table-clamp',
    // MOZA Flight
    'ab9-base':     'https://www.gtomega.co.uk/products/moza-flight-ab9-base',
    'mh16-stick':   'https://www.gtomega.co.uk/products/moza-flight-mh16-flightstick',
    'mtp-throttle': 'https://www.gtomega.co.uk/products/moza-flight-mtp-throttle-panel',
    'mtq-throttle': 'https://www.gtomega.co.uk/products/moza-mtq-throttle-panel',
    'mtlp-panel':   'https://www.gtomega.co.uk/products/moza-flight-mtp-take-off-panel',
  },
  apexsim: {
    'r3-bundle':    'https://www.apexsimracing.com/products/moza-racing-pc-sim-racing-bundle-3-9nm',
    'r3-xbox':      'https://www.apexsimracing.com/products/r3-xbox-sim-racing-bundle-direct-drive-wheel-base',
    'r5-bundle':    'https://www.apexsimracing.com/products/r5-sim-racing-bundle-5-5nm',
    'r5-truck':     'https://www.apexsimracing.com/products/moza-racing-trucking-bundle',
    'r9-v3-base':   'https://www.apexsimracing.com/products/moza-racing-r9-v3-wheel-base-9nm',
    'r12-base':     'https://www.apexsimracing.com/products/moza-racing-r12-wheel-base-12nm',
    'r21-ultra':    'https://www.apexsimracing.com/products/moza-racing-r21-ultra-wheelbase-21nm',
    'r25-ultra':    'https://www.apexsimracing.com/products/moza-racing-r25-ultra-wheelbase-25nm',
    'esx-wheel':    'https://www.apexsimracing.com/products/moza-racing-esx-steering-wheel',
    'ks-wheel':     'https://www.apexsimracing.com/products/ks-steering-wheel',
    'ks-pro-wheel': 'https://www.apexsimracing.com/products/moza-ks-pro-steering-wheel',
    'cs-pro-wheel': 'https://www.apexsimracing.com/products/moza-cs-pro-steering-wheel',
    'cs-v2p':       'https://www.apexsimracing.com/products/moza-racing-cs-v2p-steering-wheel',
    'gs-v2p-wheel': 'https://www.apexsimracing.com/products/moza-racing-gs-v2p-steering-wheel',
    'rs-wheel':     'https://www.apexsimracing.com/products/moza-racing-rs-v2-steering-wheel',
    'fsr2-wheel':   'https://www.apexsimracing.com/products/moza-racing-fsr2-formula-wheel',
    'tsw-wheel':    'https://www.apexsimracing.com/products/tsw-truck-wheel',
    'lambo-revuelto':'https://www.apexsimracing.com/products/moza-racing-lamborghini-revuelto-sim-wheel',
    'srp-pedals':   'https://www.apexsimracing.com/products/moza-racing-sr-p-sim-racing-pedals-2-pedal-set',
    'srp2-pedals':  'https://www.apexsimracing.com/products/moza-racing-srp2-pedals',
    'crp2-pedals':  'https://www.apexsimracing.com/products/moza-racing-crp2-load-cell-pedals',
    'hgp-shifter':  'https://www.apexsimracing.com/products/moza-racing-hgp-shifter',
    'sgp-shifter':  'https://www.apexsimracing.com/products/moza-racing-sgp-sequential-shifter',
    'handbrake':    'https://www.apexsimracing.com/products/hbp-handbrake',
    'table-clamp':  'https://www.apexsimracing.com/products/moza-racing-wheelbase-table-clamp',
    'quick-release':'https://www.apexsimracing.com/products/quick-release',
    'universal-hub':'https://www.apexsimracing.com/products/universal-hub-kit',
    'multi-stalks': 'https://www.apexsimracing.com/products/moza-racing-multi-function-stalk',
    'extension-rod':'https://www.apexsimracing.com/products/extension-rod-moza-wheelbase-only-1',
    'es-formula-mod':'https://www.apexsimracing.com/products/moza-racing-es-formula-wheel-mod',
    'clamp-truck':  'https://www.apexsimracing.com/products/clamp-for-truck-wheel',
    'cm2-dash':     'https://www.apexsimracing.com/products/moza-cm2-hd-racing-dash',
    'z-axis':       'https://www.apexsimracing.com/products/moza-racing-flight-sim-z-axis',
    'ab9-base':     'https://www.apexsimracing.com/products/moza-racing-flight-sim-ab9',
    'ab6-bundle':   'https://www.apexsimracing.com/products/moza-racing-flight-sim-ab6-bundle',
    'mh16-stick':   'https://www.apexsimracing.com/products/moza-racing-flight-sim-mh16-flight-stick',
    'ma3x-stick':   'https://www.apexsimracing.com/products/moza-racing-ma3x-flight-sim-side-stick',
    'mhg-stick':    'https://www.apexsimracing.com/products/moza-racing-mhg-flight-stick',
    'ay210-yoke':   'https://www.apexsimracing.com/products/moza-ay210-force-feedback-yoke',
    'mfy-yoke':     'https://www.apexsimracing.com/products/moza-mfy-yoke',
    'mrp-pedals':   'https://www.apexsimracing.com/products/moza-mrp-rudder-pedals',
    'mrp-damper':   'https://www.apexsimracing.com/products/moza-mrp-adjustable-damper',
    'mtp-throttle': 'https://www.apexsimracing.com/products/moza-mtp-throttle-panel',
    'mtlp-panel':   'https://www.apexsimracing.com/products/moza-mtlp-take-off-landing-panel',
    'mtq-throttle': 'https://www.apexsimracing.com/products/moza-mtq-throttle-panel',
    'tqb':          'https://www.apexsimracing.com/products/moza-tqb-throttle-module',
    'flight-base-clamp':'https://www.apexsimracing.com/products/moza-ba1-table-clamp',
  },
  kfire: {
    'r9-v3-base': 'https://www.kfireracing.com.br/base-moza-r9-v2/p',
    'r12-base': 'https://www.kfireracing.com.br/base-moza-r12/p',
    'r21-base': 'https://www.kfireracing.com.br/base-moza-r21-671a8afb04544/p',
    'ks-wheel': 'https://www.kfireracing.com.br/volante-moza-ks/p',
    'gs-v2p-wheel': 'https://www.kfireracing.com.br/volante-moza-gs-v2/p',
    'fsr2-wheel': 'https://www.kfireracing.com.br/volante-moza-fsr2-formula/p',
    'srp-pedals': 'https://www.kfireracing.com.br/pedal-srp/p',
    'crp2-pedals': 'https://www.kfireracing.com.br/pedal-moza-crp2/p',
    'handbrake': 'https://www.kfireracing.com.br/freio-de-mao-moza-hbp/p',
  },
  pagnian: {
    'r3-bundle': 'https://pagnianimports.com.au/products/moza-r3-bundle-for-pc',
    'r5-bundle': 'https://pagnianimports.com.au/products/moza-steering-wheel-r5',
    'r9-v3-base': 'https://pagnianimports.com.au/products/moza-r9-v3-direct-drive-wheel-base',
    'r12-base': 'https://pagnianimports.com.au/products/moza-r12-v2-direct-drive-wheelbase',
    'r16-base': 'https://pagnianimports.com.au/products/moza-r16-v2-direct-drive-wheel-base',
    'r21-base': 'https://pagnianimports.com.au/products/moza-r21-v2-direct-drive-wheel-base',
    'esx-wheel': 'https://pagnianimports.com.au/products/moza-esx',
    'ks-wheel': 'https://pagnianimports.com.au/products/moza-ks-steering-wheel',
    'ks-pro-wheel': 'https://pagnianimports.com.au/products/moza-ks-pro-steering-wheel',
    'cs-wheel': 'https://pagnianimports.com.au/products/moza-cs-v2p-steering-wheel',
    'cs-pro-wheel': 'https://pagnianimports.com.au/products/moza-cs-pro-steering-wheel',
    'gs-v2p-wheel': 'https://pagnianimports.com.au/products/moza-gs-v2p-steering-wheel-microfiber-leather-version',
    'rs-wheel': 'https://pagnianimports.com.au/products/moza-rs-racing-wheel-round-leather',
    'fsr2-wheel': 'https://pagnianimports.com.au/products/moza-fsr2-formula-wheel',
    'srp-pedals': 'https://pagnianimports.com.au/products/moza-srp-pedal',
    'crp2-pedals': 'https://pagnianimports.com.au/products/moza-crp2-pedals-throttle-brake',
    'hgp-shifter': 'https://pagnianimports.com.au/products/moza-hgp-shifter',
    'handbrake': 'https://pagnianimports.com.au/products/moza-hbp-handbrake',
    'table-clamp': 'https://pagnianimports.com.au/products/moza-table-clamp-for-r9-wheel-base',
    // MOZA Flight
    'ab6-bundle':   'https://pagnianimports.com.au/products/moza-ab6-flight-simulator',
    'mh16-stick':   'https://pagnianimports.com.au/products/moza-mh16-flightstick',
  },
  'vr-hub': {
    'r3-bundle': 'https://www.virtualracinghub.com/products/moza-r3-bundle',
    'r5-bundle': 'https://www.virtualracinghub.com/products/moza-r5-bundle-in-india',
    'r9-v3-base': 'https://www.virtualracinghub.com/products/moza-racing-r9-v3',
    'r12-base': 'https://www.virtualracinghub.com/products/moza-racing-r12v2',
    'r16-base': 'https://www.virtualracinghub.com/products/moza-r16-v2-direct-drive-wheel-base',
    'r21-base': 'https://www.virtualracinghub.com/products/moza-r21-ultra',
    'esx-wheel': 'https://www.virtualracinghub.com/products/es-steering-wheel-india',
    'ks-wheel': 'https://www.virtualracinghub.com/products/moza-racing-ks-wheel-india',
    'ks-pro-wheel': 'https://www.virtualracinghub.com/products/moza-ks-pro-steering-wheel',
    'cs-wheel': 'https://www.virtualracinghub.com/products/moza-racing-cs-steering-wheel',
    'cs-pro-wheel': 'https://www.virtualracinghub.com/products/moza-cs-pro-steering-wheel',
    'gs-v2p-wheel': 'https://www.virtualracinghub.com/products/moza-racing-gs-wheel-india',
    'rs-wheel': 'https://www.virtualracinghub.com/products/rs-v2-steering-wheel-india',
    'fsr2-wheel': 'https://www.virtualracinghub.com/products/moza-fsr2-formula-wheel',
    'crp2-pedals': 'https://www.virtualracinghub.com/products/moza-crp2-pedals',
    'hgp-shifter': 'https://www.virtualracinghub.com/products/moza-hgp-shifter-india',
    'handbrake': 'https://www.virtualracinghub.com/products/moza-hbp-handbrake-india',
    'table-clamp': 'https://www.virtualracinghub.com/products/moza-table-fixed-clamp-india',
  },
  simufy: {
    'r3-bundle':    'https://simufy.com/en/products/pack-dd-r3-moza-solo-pc',
    'r5-bundle':    'https://simufy.com/en/products/pack-dd-r5-moza',
    'r9-bundle':    'https://simufy.com/en/products/copia-de-pack-dd-r9-moza',
    'r9-v3-base':   'https://simufy.com/en/products/base-direct-drive-r9-v3-moza',
    'r12-base':     'https://simufy.com/en/products/base-direct-drive-r12-v2-moza',
    'r21-base':     'https://simufy.com/en/products/base-direct-drive-r21-ultra',
    'esx-wheel':    'https://simufy.com/en/products/volante-es-moza',
    'ks-wheel':     'https://simufy.com/en/products/volante-ks-moza',
    'ks-pro-wheel': 'https://simufy.com/en/products/volante-moza-ks-pro',
    'cs-pro-wheel': 'https://simufy.com/en/products/volante-cs-pro-moza',
    'gs-v2p-wheel': 'https://simufy.com/en/products/volante-gs-v2p-moza',
    'rs-wheel':     'https://simufy.com/en/products/volante-moza-rs-v2',
    'fsr2-wheel':   'https://simufy.com/en/products/volante-fsr2-moza',
    'vision-gs':    'https://simufy.com/en/products/volante-vgs-moza',
    'srp-pedals':   'https://simufy.com/en/products/pedales-moza-srp2',
    'crp2-pedals':  'https://simufy.com/en/products/pedales-crp2-moza',
    'hgp-shifter':  'https://simufy.com/en/products/shifter-hgp-h-moza',
    'handbrake':    'https://simufy.com/en/products/freno-de-mano-hbp-moza',
    'table-clamp':  'https://simufy.com/en/products/moza-r9-table-clamp',
    'ab9-base':     'https://simufy.com/en/products/base-moza-ab9',
  },
  'son-video': {
    'r5-bundle':    'https://www.son-video.com/article/370-volants-gaming/moza-racing/moza-racing-r5-bundle-base-plus-volant-pedales',
    'r9-v3-base':   'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/r9-v3-rs080',
    'r12-base':     'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/r12-v2-rs081',
    'r16-base':     'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/r16',
    'r21-base':     'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/r21',
    'esx-wheel':    'https://www.son-video.com/article/370-volants-gaming/moza-racing/esx-rs052',
    'ks-wheel':     'https://www.son-video.com/article/370-volants-gaming/moza-racing/ks',
    'ks-pro-wheel': 'https://www.son-video.com/article/370-volants-gaming/moza-racing/ks-pro-rs095',
    'cs-wheel':     'https://www.son-video.com/article/370-volants-gaming/moza-racing/cs-v2p-rs057',
    'cs-pro-wheel': 'https://www.son-video.com/article/370-volants-gaming/moza-racing/cs-pro-rs093',
    'gs-v2p-wheel': 'https://www.son-video.com/article/370-volants-gaming/moza-racing/gs-v2p-gt',
    'rs-wheel':     'https://www.son-video.com/article/370-volants-gaming/moza-racing/volant-cuir-rs',
    'fsr2-wheel':   'https://www.son-video.com/article/370-volants-gaming/moza-racing/fsr2-rs068',
    'vision-gs':    'https://www.son-video.com/article/370-volants-gaming/moza-racing/vision-gs',
    'srp-pedals':   'https://www.son-video.com/article/369-pedaliers-gaming/moza-racing/sr-p',
    'crp2-pedals':  'https://www.son-video.com/article/369-pedaliers-gaming/moza-racing/crp2',
    'hgp-shifter':  'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/hgp',
    'handbrake':    'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/hbp',
    'table-clamp':  'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/r9',
    'ab6-bundle':   'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/ab6-flight-simulator-bundle',
    'ab9-base':     'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/ab9-ffb-base',
    'mh16-stick':   'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/mh16-flightstick-as002',
    'ma3x-stick':   'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/ma3x-side-stick-as005',
    'mtq-throttle': 'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/mtq-as014',
    'mtp-throttle': 'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/mtp-throttle-panel-as008',
    'mtlp-panel':   'https://www.son-video.com/article/348-accessoires-gaming/moza-racing/mtlp-take-off-landing-panel-as009',
    'mrp-pedals':   'https://www.son-video.com/article/369-pedaliers-gaming/moza-racing/mrp-rudder-pedals-as019',
  },
  caseking: {
    'r3-bundle':    'https://www.caseking.de/en/moza-r3-racing-set-xbox-pc/GAJO-545.html',
    'r5-bundle':    'https://www.caseking.de/en/moza-r5-racing-set-r5-dd-wheelbase-es-wheel-sr-p-lite-pedals-table-mount/GAJO-379.html',
    'r3-base':      'https://www.caseking.de/en/moza-r3-racing-wheel-and-pedals-for-pc/GAJO-904.html',
    'r9-v3-base':   'https://www.caseking.de/en/moza-r9-v3-direct-drive-wheelbase-9-nm/GAJO-1007.html',
    'r12-base':     'https://www.caseking.de/en/moza-r12-v2-direct-drive-wheelbase-12-nm/GAJO-1008.html',
    'ks-wheel':     'https://www.caseking.de/en/moza-ks-gt-steering-wheel-30-cm/GAJO-536.html',
    'cs-wheel':     'https://www.caseking.de/en/moza-cs-v2p-lenkrad/GAJO-652.html',
    'gs-v2p-wheel': 'https://www.caseking.de/en/moza-gs-v2p-steering-wheel/GAJO-568.html',
    'rs-wheel':     'https://www.caseking.de/en/moza-rs-v2-steering-wheel-round-leather-33-cm/GAJO-410.html',
    'fsr2-wheel':   'https://www.caseking.de/en/moza-fsr2-high-end-formula-steering-wheel-28-cm/GAJO-905.html',
    'vision-gs':    'https://www.caseking.de/en/moza-vision-gs-simracing-steering-wheel/GAJO-849.html',
    'srp-pedals':   'https://www.caseking.de/en/moza-sr-p-load-cell-pedals/GAJO-384.html',
    'hgp-shifter':  'https://www.caseking.de/en/moza-hgp-h-shifter/GAJO-463.html',
    'handbrake':    'https://www.caseking.de/en/moza-hbp-handbrake/GAJO-453.html',
    'table-clamp':  'https://www.caseking.de/en/moza-table-clamp-for-r5-r9-and-r12/GAJO-394.html',
    'ab6-bundle':   'https://www.caseking.de/en/moza-ab6-flight-simulator-bundle-6nm-force-feedback-argb-black/GAJO-1229.html',
    'mh16-stick':   'https://www.caseking.de/en/moza-mh16-flightstick/GAJO-856.html',
    'ma3x-stick':   'https://www.caseking.de/en/moza-ma3x-sidestick-black/GAJO-935.html',
    'mtp-throttle': 'https://www.caseking.de/en/moza-mtp-throttle-panel/GAJO-990.html',
    'mtlp-panel':   'https://www.caseking.de/en/moza-mtlp-take-off-landing-panel/GAJO-991.html',
    'mrp-pedals':   'https://www.caseking.de/en/moza-mrp-rudder-pedals/GAJO-1307.html',
  },
  gomotorsports: {
    'r3-bundle':    'https://gomotorsportsshop.com/products/moza-r3-pc-xbox-bundle',
    'r5-bundle':    'https://gomotorsportsshop.com/products/moza-r5-bundle',
    'r9-bundle':    'https://gomotorsportsshop.com/products/moza-r9-v3-wheel-base-packages',
    'r9-v3-base':   'https://gomotorsportsshop.com/products/moza-r9-v2-wheel-base',
    'r12-base':     'https://gomotorsportsshop.com/products/moza-r12-wheel-base-v2',
    'r21-base':     'https://gomotorsportsshop.com/products/moza-r21-ultra-direct-drive-wheel-base',
    'esx-wheel':    'https://gomotorsportsshop.com/products/moza-esx-steering-wheel',
    'ks-wheel':     'https://gomotorsportsshop.com/products/moza-ks-steering-wheel',
    'cs-wheel':     'https://gomotorsportsshop.com/products/moza-cs-v2p-steering-wheel',
    // cs-pro-wheel: removed — URL points to "MOZA CS Pro Steering Wheel Paddle add on" ($45 add-on part, not the full wheel)
    'gs-v2p-wheel': 'https://gomotorsportsshop.com/products/moza-gs-v2p-gt-wheel',
    'fsr2-wheel':   'https://gomotorsportsshop.com/products/moza-fsr-formula-wheel',
    'vision-gs':    'https://gomotorsportsshop.com/products/moza-vision-gs-wheel',
    'srp-pedals':   'https://gomotorsportsshop.com/products/moza-sr-p-pedal',
    'crp2-pedals':  'https://gomotorsportsshop.com/products/moza-crp2-load-cell-pedals',
    'hgp-shifter':  'https://gomotorsportsshop.com/products/moza-hgp-shifter',
    'handbrake':    'https://gomotorsportsshop.com/products/moza-hbp-handbrake',
    'table-clamp':  'https://gomotorsportsshop.com/products/moza-table-mounting-bracket',
  },
  simracingpros: {
    'r5-bundle':    'https://www.simracingpros.com/products/moza-r5-bundle',
    'r12-base':     'https://www.simracingpros.com/products/moza-r12-base-pre-order',
    'esx-wheel':    'https://www.simracingpros.com/products/esx-steering-wheel-for-pc-xbox',
    'ks-wheel':     'https://www.simracingpros.com/products/moza-ks-wheel-pre-order-estimated-arrival-early-august',
    'vision-gs':    'https://www.simracingpros.com/products/moza-vision-gs-wheel-pre-order',
    'srp-pedals':   'https://www.simracingpros.com/products/moza-sr-p-pedal-no-clutch',
    // crp2-pedals: removed — .json returns $99 pre-order placeholder (MSRP $549)
    // 'crp2-pedals':  'https://www.simracingpros.com/products/moza-crp2-load-cell-pedals',
    'hgp-shifter':  'https://www.simracingpros.com/products/moza-hgp-shifter-pre-order',
    'handbrake':    'https://www.simracingpros.com/products/moza-hbp-handbrake-pre-order',
    'table-clamp':  'https://www.simracingpros.com/products/moza-r9-table-clamp',
    'ab9-base':     'https://www.simracingpros.com/products/moza-ab9-ffb-base',
  },
  racegear: {
    'r5-bundle':    'https://www.racegear.eu/en/wheelbases/83-moza-r5-bundle-for-pc-rs20-0723497239493.html',
    'r9-v3-base':   'https://www.racegear.eu/en/wheelbases/150-moza-r9-v3-direct-drive-wheelbase-rs080-6973137270810.html',
    'ks-wheel':     'https://www.racegear.eu/en/steering-wheels/123-moza-ks-steering-wheel-for-pc-rs047-0723497239752.html',
    'cs-wheel':     'https://www.racegear.eu/en/steering-wheels/153-moza-cs-v2p-steering-wheel-rs057-0723497239905.html',
    'fsr2-wheel':   'https://www.racegear.eu/en/steering-wheels/200-moza-fsr2-280mm-formula-wheel-with-touchscreen-rs068-demo-6973137270599.html',
    'srp-lite':     'https://www.racegear.eu/en/sim-racing-pedals/122-moza-sr-p-lite-clutch-pedal-rs19-0723497239486.html',
    'table-clamp':  'https://www.racegear.eu/en/accessories-for-steering-wheels/86-moza-r5r9-table-clamp-rs12-0723497239325.html',
  },
  // electronicscrazy: srp-pedals removed (HTTP 404, product no longer listed)
  electronicscrazy: {
    'crp2-pedals':  'https://www.electronicscrazy.sg/moza-racing-crp2-pedal-set-rs066-3-pedal-system-for-sim-racing-pc/',
    'mtlp-panel':   'https://www.electronicscrazy.sg/moza-racing-as009-mtlp-panel-pro-sim-racing-multi-function-control-module/',
  },
  // demontweeks: blocked by anti-bot (HTTP 403), kept in Instagram monitoring only
  advancedsimracing: {
    'r5-bundle':    'https://www.advancedsimracing.com/products/moza-r5-racing-simulator-bundle',
    'r9-v3-base':   'https://www.advancedsimracing.com/products/moza-r9-direct-drive-wheel-base',
    'r12-base':     'https://www.advancedsimracing.com/products/moza-racing-r12-direct-drive-wheel-base',
    'r16-base':     'https://www.advancedsimracing.com/products/moza-r16-direct-drive-wheel-base',
    'r21-base':     'https://www.advancedsimracing.com/products/moza-racing-r21-ultra-wheel-base',
    'ks-wheel':     'https://www.advancedsimracing.com/products/moza-racing-ks-steering-wheel',
    'ks-pro-wheel': 'https://www.advancedsimracing.com/products/moza-racing-ks-pro-steering-wheel',
    'cs-wheel':     'https://www.advancedsimracing.com/products/moza-racing-cs-steering-wheel',
    'gs-v2p-wheel': 'https://www.advancedsimracing.com/products/moza-gs-gt-wheel',
    'rs-wheel':     'https://www.advancedsimracing.com/products/moza-rs-wheel',
    'fsr2-wheel':   'https://www.advancedsimracing.com/products/moza-racing-fsr2-formula-wheel',
    'esx-wheel':    'https://www.advancedsimracing.com/products/moza-racing-esx-wheel-for-xbox',
    'srp-pedals':   'https://www.advancedsimracing.com/products/moza-racing-srp-pedals',
    'crp2-pedals':  'https://www.advancedsimracing.com/products/moza-racing-crp-2-pedals',
    'hgp-shifter':  'https://www.advancedsimracing.com/products/moza-hgp-shifter',
    'handbrake':    'https://www.advancedsimracing.com/products/moza-racing-hbp-handbrake',
    'table-clamp':  'https://www.advancedsimracing.com/products/moza-racing-r5-r9-table-clamp',
  },
  maxgaming: {
    'r5-bundle':    'https://www.maxgaming.se/sv/pc-rattar/r5-racing-simulator-r5-wheel-base-es-steering-wheel-sr-p-lite-pedals-bundle',
    'r9-v3-base':   'https://www.maxgaming.se/sv/pc-rattar/r9-v3-direct-drive-wheelbase-svart-servomotor-rattbas',
    'r12-base':     'https://www.maxgaming.se/sv/pc-rattar/r12-v2-direct-drive-wheelbase-svart-servomotor-rattbas',
    'ks-wheel':     'https://www.maxgaming.se/sv/pc-rattar/ks-steering-wheel-300mm-butterfly-style-gt-wheel-ratt-for-racing',
    'ks-pro-wheel': 'https://www.maxgaming.se/sv/pc-rattar/moza-racing-ks-pro-racing-ratt',
    'cs-wheel':     'https://www.maxgaming.se/sv/pc-rattar/cs-v2p-leather-steering-wheel-33cm-ratt-for-racing',
    'rs-wheel':     'https://www.maxgaming.se/sv/pc-rattar/rs-v2-steering-wheel-round-leather-33cm-ratt-for-racing',
    'fsr2-wheel':   'https://www.maxgaming.se/sv/pc-rattar/moza-fsr2-formula-wheel',
    'vision-gs':    'https://www.maxgaming.se/sv/pc-rattar/moza-racing-vision-gs-wheel',
    'esx-wheel':    'https://www.maxgaming.se/sv/xbox-x-ratt/moza-racing-esx-steering-wheel',
    'srp-pedals':   'https://www.maxgaming.se/sv/pc-rattar/sr-p-two-pedals-throttle-and-brake-pedalsett-gas-broms',
    'crp2-pedals':  'https://www.maxgaming.se/sv/pc-rattar/moza-crp2-load-cell-pedals',
    'hgp-shifter':  'https://www.maxgaming.se/sv/pc-rattar/hgp-h-shifter-vaxelspak',
    'handbrake':    'https://www.maxgaming.se/sv/pc-rattar/hbp-handbroms-pc-rattbas',
    'table-clamp':  'https://www.maxgaming.se/sv/pc-rattar/table-clamp-bordsklamma-till-rattbas-r9-r5',
  },
  simline: {
    'r5-bundle':    'https://simline.eu/en/simracing-bundles/moza-r5-bundle',
    'r9-v3-base':   'https://simline.eu/en/moza-direct-drive-bases/moza-r9-v3',
    'r12-base':     'https://simline.eu/en/moza-direct-drive-bases/moza-r12-v2',
    'r21-base':     'https://simline.eu/en/moza-direct-drive-bases/moza-r21',
    'ks-wheel':     'https://simline.eu/en/moza-wheels/moza-ks',
    'ks-pro-wheel': 'https://simline.eu/en/moza-wheels/moza-ks-pro',
    'cs-wheel':     'https://simline.eu/en/moza-wheels/moza-cs-v2p',
    'cs-pro-wheel': 'https://simline.eu/en/moza-wheels/moza-cs-pro',
    'gs-v2p-wheel': 'https://simline.eu/en/moza-wheels/moza-gs-v2p',
    'rs-wheel':     'https://simline.eu/en/moza-wheels/moza-rs-v2',
    'fsr2-wheel':   'https://simline.eu/en/moza-wheels/moza-fsr2',
    'vision-gs':    'https://simline.eu/en/moza-wheels/moza-vision-gs',
    'esx-wheel':    'https://simline.eu/en/moza-wheels/moza-esx',
    'srp-pedals':   'https://simline.eu/en/moza-pedals/moza-srp2',
    'crp2-pedals':  'https://simline.eu/en/moza-pedals/moza-crp2',
    'hgp-shifter':  'https://simline.eu/en/moza-handbrakes-shifters/moza-hgp-h-shifter',
    'handbrake':    'https://simline.eu/en/simracing-shifters/moza-hbp-handbrake',
    'table-clamp':  'https://simline.eu/en/accessories/moza-table-clamp',
  },
  simracewebshop: {
    'r5-bundle':    'https://www.simracewebshop.com/products/moza-racing-r5-direct-drive-simulator-bundle',
    'r9-v3-base':   'https://www.simracewebshop.com/products/moza-racing-r9-direct-drive-wheel-base-v3',
    'r12-base':     'https://www.simracewebshop.com/products/moza-racing-r12-direct-drive-wheel-base-v2',
    'ks-wheel':     'https://www.simracewebshop.com/products/moza-racing-ks-steering-wheel',
    'srp-pedals':   'https://www.simracewebshop.com/products/moza-racing-sr-p-pedals',
  },
  gamergeardirect: {
    'r5-bundle':    'https://www.gamergeardirect.com.au/products/moza-racing-r5-bundle',
    'r9-v3-base':   'https://www.gamergeardirect.com.au/products/moza-r9-v3-wheelbase',
    'r12-base':     'https://www.gamergeardirect.com.au/products/moza-r12-v2-wheelbase',
    'ks-wheel':     'https://www.gamergeardirect.com.au/products/moza-ks-formula-racing-wheel',
    'srp-pedals':   'https://www.gamergeardirect.com.au/products/moza-sr-p-pedals',
    'crp2-pedals':  'https://www.gamergeardirect.com.au/products/moza-crp2-load-cell-pedals',
    'hgp-shifter':  'https://www.gamergeardirect.com.au/products/moza-hgp-shifter',
    'handbrake':    'https://www.gamergeardirect.com.au/products/moza-hbp-handbrake',
    'table-clamp':  'https://www.gamergeardirect.com.au/products/moza-table-clamp',
  },
  player1simgear: {
    'r3-bundle':    'https://p1simgear.com.au/products/moza-r3-direct-drive-racing-bundle-pc',
    'r9-v3-base':   'https://p1simgear.com.au/products/moza-racing-r9-v3-direct-drive-wheel-base',
    'r12-base':     'https://p1simgear.com.au/products/moza-r12-v2-wheel-base',
    'r21-base':     'https://p1simgear.com.au/products/moza-r21-ultra-true-torque-direct-drive-wheel-base',
    'ks-wheel':     'https://p1simgear.com.au/products/moza-ks-steering-wheel',
    'ks-pro-wheel': 'https://p1simgear.com.au/products/moza-ks-pro-steering-wheel',
    'cs-wheel':     'https://p1simgear.com.au/products/moza-cs-steering-wheel',
    'cs-pro-wheel': 'https://p1simgear.com.au/products/moza-cs-pro-steering-wheel',
    'fsr2-wheel':   'https://p1simgear.com.au/products/moza-fsr-v2-formula-wheel',
    'srp-pedals':   'https://p1simgear.com.au/products/moza-srp-set-of-2-pedals-no-clutch',
    'crp2-pedals':  'https://p1simgear.com.au/products/moza-crp2-pedals',
    'hgp-shifter':  'https://p1simgear.com.au/products/moza-hgp-shifter',
    'handbrake':    'https://p1simgear.com.au/products/moza-hbp-handbrake',
  },
  jbhifi: {
    'r5-bundle':    'https://www.jbhifi.com.au/products/moza-r5-racing-bundle-for-pc',
    'r9-v3-base':   'https://www.jbhifi.com.au/products/moza-r9-v3-direct-drive-wheel-base',
    'r12-base':     'https://www.jbhifi.com.au/products/moza-r12-v2-direct-drive-wheel-base',
    'r21-base':     'https://www.jbhifi.com.au/products/moza-r21-ultra-direct-drive-wheel-base',
    'ks-wheel':     'https://www.jbhifi.com.au/products/moza-ks-steering-wheel',
    'ks-pro-wheel': 'https://www.jbhifi.com.au/products/moza-ks-pro-steering-wheel',
    'cs-pro-wheel': 'https://www.jbhifi.com.au/products/moza-cs-pro-steering-wheel',
    'hgp-shifter':  'https://www.jbhifi.com.au/products/moza-hgp-shifter',
    'handbrake':    'https://www.jbhifi.com.au/products/moza-hbp-handbrake',
  },
  // thegamesmen: blocked by anti-bot (HTTP 403), kept in Instagram monitoring only
  alternate: {
    'r5-bundle':    'https://www.alternate.de/MOZA/R5-Bundle-Lenkrad/html/product/1912680',
    'r9-v3-base':   'https://www.alternate.de/MOZA/R9-V3-Wheel-Base-Lenkradbasis/html/product/100121863',
    'r12-base':     'https://www.alternate.de/MOZA/R12-V2-Wheel-Base-Lenkradbasis/html/product/100121864',
    'r21-base':     'https://www.alternate.de/MOZA/R21-Ultra-DD-Lenkradbasis/html/product/100167208',
    'ks-wheel':     'https://www.alternate.de/MOZA/KS-Steering-Wheel-Austausch-Lenkrad/html/product/100003165',
    'ks-pro-wheel': 'https://www.alternate.de/MOZA/KS-Pro-Steering-Wheel-Austausch-Lenkrad/html/product/100177838',
    'cs-wheel':     'https://www.alternate.de/MOZA/CS-V2P-Steering-Wheel-Austausch-Lenkrad/html/product/100032059',
    'cs-pro-wheel': 'https://www.alternate.de/MOZA/CS-Pro-Steering-Wheel-Austausch-Lenkrad/html/product/100177828',
    'gs-v2p-wheel': 'https://www.alternate.de/MOZA/GS-V2P-GT-Wheel-Microfiber-Leather-Austausch-Lenkrad/html/product/100032058',
    'esx-wheel':    'https://www.alternate.de/MOZA/ESX-Steering-Wheel-fuer-Xbox-Austausch-Lenkrad/html/product/100032057',
    'rs-wheel':     'https://www.alternate.de/MOZA/RS-V2-Steering-Wheel-Austausch-Lenkrad/html/product/1912674',
    'fsr2-wheel':   'https://www.alternate.de/MOZA/FSR2-Formula-Wheel-Austausch-Lenkrad/html/product/100077819',
    'srp-pedals':   'https://www.alternate.de/MOZA/SR-P-Pedal-Set-of-2-Pedale/html/product/1912677',
    'crp2-pedals':  'https://www.alternate.de/MOZA/CRP2-Load-Cell-Gaspedal-plus-Bremse-Pedale/html/product/100077820',
    'hgp-shifter':  'https://www.alternate.de/MOZA/HGP-Shifter-Schalthebel/html/product/1912700',
    'handbrake':    'https://www.alternate.de/MOZA/HBP-Handbrake-Handbremse/html/product/1912696',
    'table-clamp':  'https://www.alternate.de/MOZA/Table-Clamp-Halterung/html/product/1912694',
  },
  // Batch 2: Shopify stores
  speednation: {
    'r5-bundle':    'https://speednation.co.nz/products/moza-racing-r5',
    'r9-v3-base':   'https://speednation.co.nz/products/moza-r9-v3-direct-drive-wheel-base',
    'ks-wheel':     'https://speednation.co.nz/products/moza-racing-ks-steering-wheel',
    'srp-pedals':   'https://speednation.co.nz/products/moza-racing-srp-2-pedals-set',
    'srp-lite':     'https://speednation.co.nz/products/moza-sr-p-lite-clutch-pedal',
    'table-clamp':  'https://speednation.co.nz/products/moza-racing-r9-table-clamp',
  },
  simhubpro: {
    'r3-bundle':    'https://simhub.pro/products/moza-r3-bundle-for-pc',
    'r5-bundle':    'https://simhub.pro/products/moza-r5-bundle',
    'r9-v3-base':   'https://simhub.pro/products/moza-r9-v3-direct-drive-wheelbase',
    'r12-base':     'https://simhub.pro/products/moza-r12-v2-direct-drive-wheelbase',
    'ks-wheel':     'https://simhub.pro/products/moza-ks',
    'cs-wheel':     'https://simhub.pro/products/moza-cs-v2p-dual-clutch',
    'gs-v2p-wheel': 'https://simhub.pro/products/moza-gs-v2p-microfiber-leather',
    'rs-wheel':     'https://simhub.pro/products/moza-rs-v2-leather',
    'fsr2-wheel':   'https://simhub.pro/products/moza-fsr2-formula-wheel',
    'vision-gs':    'https://simhub.pro/products/moza-vision-gs',
    'esx-wheel':    'https://simhub.pro/products/moza-esx-for-xbox',
    'srp-pedals':   'https://simhub.pro/products/moza-sr-p-dual',
    'crp2-pedals':  'https://simhub.pro/products/moza-crp2',
    'hgp-shifter':  'https://simhub.pro/products/moza-hgp-shifter',
    'handbrake':    'https://simhub.pro/products/moza-hbp-handbrake',
    'ab9-base':     'https://simhub.pro/products/moza-ab9',
    'mh16-stick':   'https://simhub.pro/products/moza-mh16-flightstick',
    'ma3x-stick':   'https://simhub.pro/products/moza-ma3x-sidestick',
    'mtp-throttle': 'https://simhub.pro/products/moza-mtp-throttle-panel',
  },
  // delenordic.com redirects to apex300.com (Shopify CDN)
  delenordic: {
    'gs-v2p-wheel': 'https://apex300.com/products/moza-gs-v2p-formula-wheel',
    'vision-gs':    'https://apex300.com/products/moza-racing-vision-gs-wheel',
    'hgp-shifter':  'https://apex300.com/products/moza-hgp-shifter',
    'crp2-pedals':  'https://apex300.com/products/moza-crp-load-cell-three-pedals-with-base',
  },
  simulatorcave: {
    'r3-bundle':    'https://simulatorcave.com/product/moza-r3-racing-wheel-and-pedals-for-xbox/',
    'r5-bundle':    'https://simulatorcave.com/product/moza-r5-bundle/',
  },
  sdeal: {
    'r3-bundle':    'https://www.sdeal.com.my/moza-racing/2026-moza-racing-r3-direct-drive-dd-complete-set-2-3-pedals-with-steering-wheel',
    'r5-bundle':    'https://www.sdeal.com.my/moza-racing/moza-racing-r5-direct-drive-dd-complete-set-2-3-pedals-with-steering-wheel',
    'r9-v3-base':   'https://www.sdeal.com.my/moza-racing/moza-r9-direct-drive-base',
    'r12-base':     'https://www.sdeal.com.my/moza-racing/moza-racing-r12-direct-drive-12nm-base-only',
    'r16-base':     'https://www.sdeal.com.my/moza-racing/moza-r16-direct-base',
    'ks-wheel':     'https://www.sdeal.com.my/moza-racing/new-pre-order-moza-racing-ks-gt-racing-wheel',
    'gs-v2p-wheel': 'https://www.sdeal.com.my/moza-racing/moza-racing-gs-gt-wheel-300mm-wheel',
    'rs-wheel':     'https://www.sdeal.com.my/moza-racing/moza-racing-rsv2-13-inch-round-wheel',
    'fsr2-wheel':   'https://www.sdeal.com.my/moza-racing/moza-racing-fsr-formula-steering-wheel',
    'vision-gs':    'https://www.sdeal.com.my/moza-racing/moza-vision-gs-wheel',
    'es-wheel':     'https://www.sdeal.com.my/moza-racing/standalone-es-steering-wheel',
    'hgp-shifter':  'https://www.sdeal.com.my/moza-racing/moza-racing-hgp-cnc-8-speed-shifter',
    'handbrake':    'https://www.sdeal.com.my/moza-racing/moza-hbp-loadcell-handbrake',
    'srp-pedals':   'https://www.sdeal.com.my/moza-racing/moza-srp-pedal-clutch',
    'crp2-pedals':  'https://www.sdeal.com.my/moza-racing/moza-r16-crp-racing-pedals',
  },
  // Batch 3: New dealers (May 2026)
  simracer: {
    'r3-bundle':    'https://simracer.at/products/moza-r3-racing-set-fur-pc',
    'r5-bundle':    'https://simracer.at/products/moza-r5-racing-set-r5-direct-drive-wheelbase-es-lenkrad-sr-p-lite-pedale',
    'r9-v3-base':   'https://simracer.at/products/moza-r9-v3-direct-drive-wheelbase-9-nm',
    'r12-base':     'https://simracer.at/products/moza-r12-v2-direct-drive-wheelbase-12-nm',
    'r21-base':     'https://simracer.at/products/moza-r21-ultra-dd-wheelbase-21nm',
    'esx-wheel':    'https://simracer.at/products/moza-esx-steering-wheel-fur-xbox',
    'ks-wheel':     'https://simracer.at/products/moza-ks-gt-lenkrad',
    'ks-pro-wheel': 'https://simracer.at/products/moza-ks-pro-wheel',
    'cs-wheel':     'https://simracer.at/products/moza-racing-csv2p-racing-wheel',
    'cs-pro-wheel': 'https://simracer.at/products/moza-cs-pro-lenkrad',
    'gs-v2p-wheel': 'https://simracer.at/products/moza-racing-gs-gt-v2p-wheel',
    'rs-wheel':     'https://simracer.at/products/moza-rs-v2-lenkrad-rund-33-cm',
    'fsr2-wheel':   'https://simracer.at/products/moza-fsr2-formel-lenkrad-highend',
    'vision-gs':    'https://simracer.at/products/moza-vision-gs-wheel',
    'srp-pedals':   'https://simracer.at/products/moza-srp2-pedal-set',
    'crp2-pedals':  'https://simracer.at/products/moza-crp2-load-cell-pedals',
    'hgp-shifter':  'https://simracer.at/products/moza-racing-hgp-h-shifter',
    'handbrake':    'https://simracer.at/products/moza-hbp-handbremse',
    'table-clamp':  'https://simracer.at/products/moza-tischklemme-fur-r9',
    'ab9-base':     'https://simracer.at/products/moza-ab9-ffb-base',
    'mh16-stick':   'https://simracer.at/products/moza-mh16-flightstick',
    'ma3x-stick':   'https://simracer.at/products/moza-max3-side-stick',
    'mrp-pedals':   'https://simracer.at/products/moza-mrp-ruder-pedale',
  },
  simultimate: {
    'r3-bundle':    'https://simultimate.ch/produkt/moza-r3-racing-set-39-nm/',
    'r5-bundle':    'https://simultimate.ch/produkt/moza-r5-racing-set-55-nm/',
    'r9-v3-base':   'https://simultimate.ch/produkt/moza-r9-v3-direct-drive-wheel-base-9-nm/',
    'r12-base':     'https://simultimate.ch/produkt/moza-r12-v2-direct-drive-wheel-base-12-nm/',
    'r21-base':     'https://simultimate.ch/produkt/moza-r21-ultra-dd-wheel-base-21-nm/',
    'esx-wheel':    'https://simultimate.ch/produkt/moza-esx-steering-wheel/',
    'ks-wheel':     'https://simultimate.ch/produkt/moza-ks-steering-wheel/',
    'ks-pro-wheel': 'https://simultimate.ch/produkt/moza-ks-pro-steering-wheel/',
    'cs-wheel':     'https://simultimate.ch/produkt/moza-cs-v2p-steering-wheel/',
    'cs-pro-wheel': 'https://simultimate.ch/produkt/moza-cs-pro-steering-wheel/',
    'gs-v2p-wheel': 'https://simultimate.ch/produkt/moza-gs-v2p-gt-wheel/',
    'rs-wheel':     'https://simultimate.ch/produkt/moza-rs-v2-steering-wheel/',
    'fsr2-wheel':   'https://simultimate.ch/produkt/moza-fsr2-formula-wheel/',
    'vision-gs':    'https://simultimate.ch/produkt/moza-vision-gs-wheel/',
    // 'srp-pedals':   'https://simultimate.ch/produkt/moza-srp2-brake-throttle/', // SRP2 brake+throttle, not SRP pedals
    'crp2-pedals':  'https://simultimate.ch/produkt/moza-crp2-pedalset/',
    'hgp-shifter':  'https://simultimate.ch/produkt/moza-hgp-h-shifter/',
    'handbrake':    'https://simultimate.ch/produkt/moza-hbp-handbrake/',
    'table-clamp':  'https://simultimate.ch/produkt/moza-table-clamp/',
    'ab9-base':     'https://simultimate.ch/produkt/moza-ab9-base-12-nm/',
    'mh16-stick':   'https://simultimate.ch/produkt/moza-mh16-flight-stick/',
    'ma3x-stick':   'https://simultimate.ch/produkt/moza-ma3x-side-stick/',
    'mrp-pedals':   'https://simultimate.ch/produkt/moza-mrp-rudder-pedals/',
    'mtp-throttle': 'https://simultimate.ch/produkt/moza-mtp-throttle/',
    'mtlp-panel':   'https://simultimate.ch/produkt/moza-mtlp-panel/',
    'mtq-throttle': 'https://simultimate.ch/produkt/moza-mtq-throttle-quadrant/',
  },
  arcteam: {
    'r5-bundle':    'https://moza.arc-team.it/volante-sim-racing-moza-racing-r5',
    'r9-v3-base':   'https://moza.arc-team.it/volante-sim-racing-moza-racing-r9',
    'r16-base':     'https://moza.arc-team.it/moza-racing/r16-base-direct-drive',
    'r21-base':     'https://moza.arc-team.it/moza-racing/r21-moza-base-direct-drive',
    'cs-wheel':     'https://moza.arc-team.it/volante-cs-moza',
    'gs-v2p-wheel': 'https://moza.arc-team.it/volante-moza-gs',
    'rs-wheel':     'https://moza.arc-team.it/volante-rs-moza',
    'fsr2-wheel':   'https://moza.arc-team.it/volante-moza-fsr',
    'srp-pedals':   'https://moza.arc-team.it/pedaliera-sim-racing-moza-sr-p',
    'hgp-shifter':  'https://moza.arc-team.it/cambio-ad-h-moza-hgp',
    'handbrake':    'https://moza.arc-team.it/freno-a-mano-moza-hbp',
  },
  // Batch 4: Focus Sim Racing (Shopify, USD) — previously Instagram-only
  focussimracing: {
    'r5-bundle':    'https://focussimracing.com/products/moza-r5-bundle',
    'r9-v3-base':   'https://focussimracing.com/products/moza-r9-v3-direct-drive-wheel-base',
    'r12-base':     'https://focussimracing.com/products/moza-r12-v2-wheel-base',
    'r16-base':     'https://focussimracing.com/products/moza-r16-wheel-base-copy',
    'r21-base':     'https://focussimracing.com/products/moza-r16-wheel-base-v2-copy',
    'ks-wheel':     'https://focussimracing.com/products/moza-ks-steering-wheel',
    'cs-wheel':     'https://focussimracing.com/products/cs-v2p-steering-wheel',
    'cs-pro-wheel': 'https://focussimracing.com/products/moza-cs-pro-steering-wheel',
    'fsr2-wheel':   'https://focussimracing.com/products/fsr2-formula-wheel',
    'vision-gs':    'https://focussimracing.com/products/moza-vision-gs-wheel',
    'srp-pedals':   'https://focussimracing.com/products/moza-sr-p-pedal',
    'crp2-pedals':  'https://focussimracing.com/products/moza-crp2-pedals',
    'hgp-shifter':  'https://focussimracing.com/products/moza-hgp-shifter',
    'handbrake':    'https://focussimracing.com/products/moza-hbp-handbrake',
    'table-clamp':  'https://focussimracing.com/products/moza-table-clamp',
  },
  // Batch 4: VI PC Builder & Games (Shopify, CAD) — previously Instagram-only
  vipcbuilder: {
    'r5-bundle':    'https://vipcbuilder.ca/products/moza-racing-gm-rs20-r5-bundle-racing-simulator-retail',
    'r9-v3-base':   'https://vipcbuilder.ca/products/moza-racing-gm-rs080-r9-v3-direct-drive-wheel-base-retail',
    'r12-base':     'https://vipcbuilder.ca/products/moza-racing-gm-rs081-r12-v2-direct-drive-wheel-base-retail',
    'r21-base':     'https://vipcbuilder.ca/products/moza-racing-gm-rs033-r21-direct-drive-wheel-base-retail',
    'ks-wheel':     'https://vipcbuilder.ca/products/moza-racing-gm-rs047-ks-steering-wheel-retail',
    'cs-wheel':     'https://vipcbuilder.ca/products/moza-racing-gm-rs057-cs-v2p-steering-wheel-retail',
    'fsr2-wheel':   'https://vipcbuilder.ca/products/moza-racing-game-rs068-fsr-v2-formula-wheel-280mm-standard-4-3-display-retail',
    'srp-pedals':   'https://vipcbuilder.ca/products/moza-racing-gm-rs11-sr-p-two-pedals-retail',
    'hgp-shifter':  'https://vipcbuilder.ca/products/moza-racing-gm-rs039-hgp-shifter-retail-1',
    'handbrake':    'https://vipcbuilder.ca/products/moza-racing-gm-rs31-hbp-handbrake-retail-1',
  },
  // Batch 4: Pit Lane Sim Racing (Shopify, CAD) — previously Instagram-only
  pitlanesimracing: {
    'r5-bundle':    'https://pitlanesimracing.com/products/moza-racing-r5-sim-bundle-5-5-nm-torque-dd-and-srp-lite-pedals',
    'r9-v3-base':   'https://pitlanesimracing.com/products/moza-racing-r9-9-nm-direct-drive-wheel-base',
    'r12-base':     'https://pitlanesimracing.com/products/moza-racing-r12-12-nm-torque-direct-drive-wheel-base',
    'ks-wheel':     'https://pitlanesimracing.com/products/moza-racing-ks-steering-wheel',
    'gs-v2p-wheel': 'https://pitlanesimracing.com/products/moza-gs-v2p-gt-wheel',
    'fsr2-wheel':   'https://pitlanesimracing.com/products/moza-racing-fsr-formula-steering-wheel',
    'crp2-pedals':  'https://pitlanesimracing.com/products/moza-racing-crp2-2-pedal-set',
    'hgp-shifter':  'https://pitlanesimracing.com/products/moza-racing-hgp-shifter',
    'handbrake':    'https://pitlanesimracing.com/products/moza-racing-hbp-handbrake',
    'esx-wheel':    'https://pitlanesimracing.com/products/moza-racing-esx-steering-wheel',
    'table-clamp':  'https://pitlanesimracing.com/products/moza-racing-r9-wheel-table-clamp',
  },
  // Batch 5: Philippine expansion (May 2026) — Game One PH (Magento, PHP)
  gameone: {
    'r3-bundle':    'https://gameone.ph/moza-racing-r3-racing-wheel-and-pedals-for-pc-rs074.html',
    'r3-xbox':      'https://gameone.ph/moza-racing-r3-racing-wheel-and-pedals-for-xbox-series-x-s-xbox-one-windows-10-11-rs053.html',
    'r5-bundle':    'https://gameone.ph/moza-r5-racing-simulator-set-r5-dd-wheelbase-es-wheel-sr-p-lite-pedals-table-mount-rs20.html',
    'r5-truck':     'https://gameone.ph/moza-racing-r5-truck-driving-simulator-set-for-pc-rs071.html',
    'r9-v3-base':   'https://gameone.ph/moza-racing-r9-v3-direct-drive-wheel-base-rs080.html',
    'r12-base':     'https://gameone.ph/moza-racing-r12-v2-direct-drive-sim-racing-wheelbase.html',
    'cs-pro-wheel': 'https://gameone.ph/moza-racing-cs-pro-steering-wheel-rs093.html',
    'ks-pro-wheel': 'https://gameone.ph/moza-racing-ks-pro-steering-wheel-rs095.html',
    'ks-wheel':     'https://gameone.ph/moza-racing-ks-formula-steering-wheel-rs047.html',
    'rs-wheel':     'https://gameone.ph/moza-racing-rs-v2-steering-wheel-leather-rs25.html',
    'srp-pedals':   'https://gameone.ph/moza-racing-sr-p-racing-pedals-with-base-rs11.html',
    'crp2-pedals':  'https://gameone.ph/moza-crp2-racing-pedal-for-sim-racing-driving-video-games-rs066.html',
    'hgp-shifter':  'https://gameone.ph/moza-racing-hgp-shifter-rs039.html',
    'handbrake':    'https://gameone.ph/moza-racing-hbp-handbrake-rs31.html',
    'table-clamp':  'https://gameone.ph/moza-racing-table-mounting-bracket-rs12.html',
  },
  befastracing: {
    'r5-bundle':    'https://www.befastracing.com/products/r5-bundle-moza',
    'r12-base':     'https://www.befastracing.com/products/base-r12-moza',
    'ks-wheel':     'https://www.befastracing.com/products/volante-ks-moza',
    'srp-pedals':   'https://www.befastracing.com/products/pedales-sr-p-moza',
    'crp2-pedals':  'https://www.befastracing.com/products/crp2-pedals',
    'hgp-shifter':  'https://www.befastracing.com/products/palanca-hgp-shifter-h-7-r',
    'handbrake':    'https://www.befastracing.com/products/freno-de-mano-hbp-moza',
    'table-clamp':  'https://www.befastracing.com/products/table-clamp-moza',
  },
  // Batch 6: SE Asia & global expansion (May 2026) — Think of Sim (Shopify, THB)
  thinkofsim: {
    'r3-bundle':    'https://www.thinkofsim.com/products/moza-r3-racing-wheel-and-pedals-for-pc-only',
    'r3-xbox':      'https://www.thinkofsim.com/products/moza-r3-racing-wheel-and-pedals-for-xbox-pc',
    'r5-bundle':    'https://www.thinkofsim.com/products/moza-r5-es-wheel-bundle-with-srp-2-pedal',
    'r9-v3-base':   'https://www.thinkofsim.com/products/moza-r9-v3-wheel-base',
    'r12-base':     'https://www.thinkofsim.com/products/moza-r12-v2-direct-drive-wheel-base',
    'r21-base':     'https://www.thinkofsim.com/products/moza-r21-v2-wheel-base',
    'ks-wheel':     'https://www.thinkofsim.com/products/moza-ks-steering-wheel',
    'cs-v2p':       'https://www.thinkofsim.com/products/moza-cs-v2-steering-wheel',
    'gs-v2p-wheel': 'https://www.thinkofsim.com/products/moza-gs-v2-steering-wheel-leather-version',
    'rs-wheel':     'https://www.thinkofsim.com/products/moza-rs-v2-steering-wheel-leather',
    'vision-gs':    'https://www.thinkofsim.com/products/moza-rs064-vision-gs-wheel-streering',
    'fsr2-wheel':   'https://www.thinkofsim.com/products/moza-fsr2-formula-wheel',
    'esx-wheel':    'https://www.thinkofsim.com/products/moza-rs052-esx-steering-wheel-for-xbox',
    'tsw-wheel':    'https://www.thinkofsim.com/products/moza-tsw-truck-wheel',
    'srp-pedals':   'https://www.thinkofsim.com/products/moza-sr-p-2-pedal-with-base-plate',
    'crp2-pedals':  'https://www.thinkofsim.com/products/moza-moza-rs066-crp-2-pedals',
    'hgp-shifter':  'https://www.thinkofsim.com/products/moza-racing-hgp-shifter',
    'sgp-shifter':  'https://www.thinkofsim.com/products/moza-racing-sgp-sequential-shifter',
    'handbrake':    'https://www.thinkofsim.com/products/moza-hbp-handbrake',
    'table-clamp':  'https://www.thinkofsim.com/products/moza-rs12-table-clamp',
    // MOZA Flight
    'ab9-base':     'https://www.thinkofsim.com/products/moza-ab9-base',
    'mhg-stick':    'https://www.thinkofsim.com/products/moza-mhg-flightstick',
    'mh16-stick':   'https://www.thinkofsim.com/products/moza-mh16-flight-stick',
    'ma3x-stick':   'https://www.thinkofsim.com/products/moza-flight-ma3x-sidestick',
  },
  demontweeks: {
    'r3-bundle':    'https://www.demon-tweeks.com/uk/moza-r3-racing-wheel-and-pedal-for-pc-mzars074/',
    'r9-v3-base':   'https://www.demon-tweeks.com/uk/moza-r9-v3-direct-drive-wheel-base-mzars080/',
    'r12-base':     'https://www.demon-tweeks.com/uk/moza-r12-v2-direct-drive-wheel-base-mzars081/',
    'cs-wheel':     'https://www.demon-tweeks.com/uk/moza-cs-v2p-sim-racing-steering-wheel-mzars057/',
    'cs-pro-wheel': 'https://www.demon-tweeks.com/uk/moza-cs-pro-steering-wheel-mzars093/',
    'ks-pro-wheel': 'https://www.demon-tweeks.com/uk/moza-ks-pro-steering-wheel-mzars095/',
    'crp2-pedals':  'https://www.demon-tweeks.com/uk/moza-crp2-load-cell-sim-racing-pedals-mzars066/',
    'hgp-shifter':  'https://www.demon-tweeks.com/uk/moza-hgp-shifter-mzars039/',
    'handbrake':    'https://www.demon-tweeks.com/uk/moza-hpb-handbrake-mzars31/',
  },
  // Batch 6: SE Asia & global expansion — GGK Simracing (WooCommerce, THB)
  ggksimracing: {
    'r3-bundle':    'https://guidegamingkits.com/product/moza-racing-r3-bundle-set-%e0%b8%8a%e0%b8%b8%e0%b8%94%e0%b8%88%e0%b8%ad%e0%b8%a2%e0%b8%9e%e0%b8%a7%e0%b8%87%e0%b8%a1%e0%b8%b2%e0%b8%a5%e0%b8%b1%e0%b8%a2%e0%b8%a3%e0%b8%b0%e0%b8%9a%e0%b8%9a-direct-driv/',
    'r5-bundle':    'https://guidegamingkits.com/product/moza-racing-r5-simracing-moza-r5/',
    'r9-v3-base':   'https://guidegamingkits.com/product/moza-r9-v3-%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b8%81%e0%b8%b1%e0%b8%99%e0%b8%a8%e0%b8%b9%e0%b8%99%e0%b8%a2%e0%b9%8c%e0%b9%84%e0%b8%97%e0%b8%a2-1-%e0%b8%9b%e0%b8%b5-direct-drive-9-nm-wheelbase-%e0%b8%88/',
    'r12-base':     'https://guidegamingkits.com/product/moza-racing-r12-direct-drive-wheelbase-%e0%b9%81%e0%b8%a3%e0%b8%87%e0%b8%9a%e0%b8%b4%e0%b8%94-12-nm-%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b8%81%e0%b8%b1%e0%b8%99%e0%b8%a8%e0%b8%b9%e0%b8%99%e0%b8%a2%e0%b9%8c/',
    'r16-base':     'https://guidegamingkits.com/product/moza-r16-direct-drive-wheel-base-%e0%b8%88%e0%b8%ad%e0%b8%a2%e0%b8%9e%e0%b8%a7%e0%b8%87%e0%b8%a1%e0%b8%b2%e0%b8%a5%e0%b8%b1%e0%b8%a2-16-nm/',
    'r21-base':     'https://guidegamingkits.com/product/moza-r21-direct-drive-wheelbase-%e0%b8%88%e0%b8%ad%e0%b8%a2%e0%b8%9e%e0%b8%a7%e0%b8%87%e0%b8%a1%e0%b8%b2%e0%b8%a5%e0%b8%b1%e0%b8%a2-direct-drive-21-nm/',
    'r21-ultra':    'https://guidegamingkits.com/product/r21ultra/',
    'ks-wheel':     'https://guidegamingkits.com/product/moza-racing-ks-steering-wheel-%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b8%81%e0%b8%b1%e0%b8%99%e0%b8%a8%e0%b8%b9%e0%b8%99%e0%b8%a2%e0%b9%8c-1-%e0%b8%9b%e0%b8%b5/',
    'cs-pro-wheel': 'https://guidegamingkits.com/product/moza-racing-cs-pro-steering-wheel/',
    'ks-pro-wheel': 'https://guidegamingkits.com/product/moza-racing-ks-pro-steering-wheel/',
    'gs-v2p-wheel': 'https://guidegamingkits.com/product/moza-gs-v2-steering-wheel/',
    'rs-wheel':     'https://guidegamingkits.com/product/moza-rsv2-steering-wheel-leather/',
    'vision-gs':    'https://guidegamingkits.com/product/moza-vision-gs-wheel-streering-%e0%b8%88%e0%b8%ad%e0%b8%a2%e0%b8%9e%e0%b8%a7%e0%b8%87%e0%b8%a1%e0%b8%b2%e0%b8%a5%e0%b8%b1%e0%b8%a2/',
    'tsw-wheel':    'https://guidegamingkits.com/product/moza-racing-tsw-truck-wheel-%e0%b8%9e%e0%b8%a7%e0%b8%87%e0%b8%a1%e0%b8%b2%e0%b8%a5%e0%b8%b1%e0%b8%a2%e0%b8%a3%e0%b8%96%e0%b8%9a%e0%b8%a3%e0%b8%a3%e0%b8%97%e0%b8%b8%e0%b8%81-%e0%b9%83%e0%b8%8a%e0%b9%89/',
    'srp-pedals':   'https://guidegamingkits.com/product/moza-sr-p-double-pedals/',
    // crp2-pedals: removed — URL pointed to CRP clutch pedal (add-on), not full CRP2 set
    'hgp-shifter':  'https://guidegamingkits.com/product/moza-hgp-shifter-%e0%b9%80%e0%b8%81%e0%b8%b5%e0%b8%a2%e0%b8%a3%e0%b9%8c-8-speed-7r-%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b8%81%e0%b8%b1%e0%b8%99%e0%b8%a8%e0%b8%b9%e0%b8%99%e0%b8%a2%e0%b9%8c%e0%b9%84/',
    'sgp-shifter':  'https://guidegamingkits.com/product/moza-racing-sgp-sequential-shifter-%e0%b9%80%e0%b8%81%e0%b8%b5%e0%b8%a2%e0%b8%a3%e0%b9%8c-%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b8%81%e0%b8%b1%e0%b8%99%e0%b8%a8%e0%b8%b9%e0%b8%99%e0%b8%a2%e0%b9%8c-1/',
    'handbrake':    'https://guidegamingkits.com/product/moza-racing-hbp-handbrake-%e0%b9%80%e0%b8%9a%e0%b8%a3%e0%b8%84%e0%b8%a1%e0%b8%b7%e0%b8%ad-analog-%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b8%81%e0%b8%b1%e0%b8%99%e0%b8%a8%e0%b8%b9%e0%b8%99%e0%b8%a2%e0%b9%8c/',
    // table-clamp: removed — URL pointed to Yoke Table Clamp (AY210 flight), not standard R5/R9 table clamp
    // MOZA Flight
    'ab9-base':     'https://guidegamingkits.com/product/moza-ab9-base/',
    'mh16-stick':   'https://guidegamingkits.com/product/moza-mh16-flightstick-flight-sim-grip-%e0%b9%82%e0%b8%a5%e0%b8%ab%e0%b8%b0-27-%e0%b8%9b%e0%b8%b8%e0%b9%88%e0%b8%a1-%e0%b9%81%e0%b8%ae%e0%b8%97-8%e2%80%91%e0%b8%97%e0%b8%b4%e0%b8%a8-alumi/',
  },
  // Batch 7: SE Asia expansion (May 2026) — Simple Sim Racing (PHP CMS, THB)
  simplesimracing: {
    'r3-bundle':   'https://simplesim.racing/products-detail.php?id=456',
    'r3-xbox':     'https://simplesim.racing/products-detail.php?id=457',
    'r5-bundle':   'https://simplesim.racing/products-detail.php?id=458',
    'r5-truck':    'https://simplesim.racing/products-detail.php?id=460',
    'r9-v3-base':  'https://simplesim.racing/products-detail.php?id=462',
    'r12-base':    'https://simplesim.racing/products-detail.php?id=464',
    'r21-ultra':   'https://simplesim.racing/products-detail.php?id=466',
    'r25-ultra':   'https://simplesim.racing/products-detail.php?id=468',
    'esx-wheel':   'https://simplesim.racing/products-detail.php?id=469',
    'cs-v2p':      'https://simplesim.racing/products-detail.php?id=470',
    'ks-wheel':    'https://simplesim.racing/products-detail.php?id=471',
    'tsw-wheel':   'https://simplesim.racing/products-detail.php?id=472',
    'rs-wheel':    'https://simplesim.racing/products-detail.php?id=473',
    'gs-v2p-wheel':'https://simplesim.racing/products-detail.php?id=474',
    'fsr2-wheel':  'https://simplesim.racing/products-detail.php?id=475',
    'vision-gs':   'https://simplesim.racing/products-detail.php?id=476',
    'srp-pedals':  'https://simplesim.racing/products-detail.php?id=478',
    'crp2-pedals': 'https://simplesim.racing/products-detail.php?id=480',
    'hgp-shifter': 'https://simplesim.racing/products-detail.php?id=486',
    'sgp-shifter': 'https://simplesim.racing/products-detail.php?id=487',
    'handbrake':   'https://simplesim.racing/products-detail.php?id=488',
    'table-clamp': 'https://simplesim.racing/products-detail.php?id=489',
    'quick-release':'https://simplesim.racing/products-detail.php?id=492',
  },
  overclockersuk: {
    'r16-base':     'https://www.overclockers.co.uk/moza-racing-r16-v2-direct-drive-wheel-base-gam-moz-04850.html',
    'r21-base':     'https://www.overclockers.co.uk/moza-racing-r21-v2-direct-drive-wheel-base-gam-moz-04851.html',
    'rs-wheel':     'https://www.overclockers.co.uk/moza-racing-rs-v2-steering-wheel-round-leather-33-cm-rs25-gc-00t-mr.html',
    'srp-pedals':   'https://www.overclockers.co.uk/moza-racing-sr-p-load-cell-two-pedal-set-throttle-and-brake-black-rs11-gc-00a-mr.html',
    'vision-gs':    'https://www.overclockers.co.uk/moza-racing-vision-gs-steering-wheel-rs064-gam-moz-02864.html',
  },
  // Batch 6: Global expansion — SimRacing Store Chile (WooCommerce, CLP)
  simracingstore: {
    'r3-bundle':   'https://www.simracingstore.cl/tienda/bundle/kits-gama-entrada/volante-moza-r3-direct-drive-pc-b/',
    'r3-xbox':     'https://www.simracingstore.cl/tienda/bundle/kits-gama-entrada/volante-moza-r3-direct-drive-xbox-pc-b/',
    'r5-bundle':   'https://www.simracingstore.cl/tienda/bundle/kits-gama-entrada/bundle-volante-moza-r5-direct-drive-b/',
    'r5-truck':    'https://www.simracingstore.cl/tienda/bundle/kits-gama-entrada/simulador-de-camiones-moza-r5-b/',
    'r9-v3-base':  'https://www.simracingstore.cl/tienda/volantes/bases/base-direct-drive-moza-r9-v3-b/',
    'r12-base':    'https://www.simracingstore.cl/tienda/volantes/bases/volante-direct-drive-moza-r12-v2-b/',
    'ks-wheel':    'https://www.simracingstore.cl/tienda/volantes/manubrios/volante-formula-gt-moza-ks-b/',
    'cs-v2p':      'https://www.simracingstore.cl/tienda/volantes/manubrios/volante-moza-cs-v2p-b/',
    'gs-v2p-wheel':'https://www.simracingstore.cl/tienda/volantes/manubrios/volante-manubrio-para-pc-moza-gs-v2-b/',
    'rs-wheel':    'https://www.simracingstore.cl/tienda/volantes/manubrios/volante-manubrio-moza-rs-v2-b/',
    'fsr2-wheel':  'https://www.simracingstore.cl/tienda/volantes/manubrios/volante-formula-1-moza-fsr2-b/',
    'esx-wheel':   'https://www.simracingstore.cl/tienda/volantes/manubrios/manubrio-xbox-pc-moza-esx-b/',
    'tsw-wheel':   'https://www.simracingstore.cl/tienda/volantes/manubrios/volante-camion-moza-tsw-b/',
    'table-clamp': 'https://www.simracingstore.cl/tienda/volantes/bases/soporte-para-mesa-o-escritorio-moza-r9/',
    'ab9-base':    'https://www.simracingstore.cl/tienda/volantes/bases/base-direct-drive-moza-ab9-b/',
    'mfy-yoke':    'https://www.simracingstore.cl/tienda/simulador-de-vuelo/volante-vuelo-moza-mfy-yoke/',
    'ay210-yoke':  'https://www.simracingstore.cl/tienda/volantes/bases/base-direct-drive-ay210-vuelo/',
    'cm2-dash':    'https://www.simracingstore.cl/tienda/otros-accesorios/diplays-botoneras/pantalla-moza-dash-cm2-hd/',
  },
  // Batch 6: Global expansion — Megabike Plus Czech (WooCommerce, CZK)
  megabikeplus: {
    'r3-bundle':   'https://www.megabikeplus.cz/volanty/moza-r3-kompletni-sada/',
    'r5-bundle':   'https://www.megabikeplus.cz/volanty/moza-r5-kompletni-sada/',
    'r9-v3-base':  'https://www.megabikeplus.cz/volanty/moza-r9-v3/',
    'r12-base':    'https://www.megabikeplus.cz/volanty/moza-r12/',
    'r16-base':    'https://www.megabikeplus.cz/volanty/moza-r16-v2/',
    'r21-base':    'https://www.megabikeplus.cz/volanty/moza-r21/',
    'ks-wheel':    'https://www.megabikeplus.cz/volanty/moza-ks/',
    'cs-v2p':      'https://www.megabikeplus.cz/volanty/moza-cs-v2/',
    'gs-v2p-wheel':'https://www.megabikeplus.cz/volanty/moza-gs-v2/',
    'rs-wheel':    'https://www.megabikeplus.cz/volanty/moza-rs-v2/',
    'fsr2-wheel':  'https://www.megabikeplus.cz/volanty/moza-fsr2/',
    'srp-pedals':  'https://www.megabikeplus.cz/volanty/moza-sr-p/',
    'hgp-shifter': 'https://www.megabikeplus.cz/volanty/moza-hgp/',
    'handbrake':   'https://www.megabikeplus.cz/volanty/moza-hbp/',
  },
  // Batch 8: Computer Lounge NZ (Shopify, NZD) — May 2026
  computerlounge: {
    'r3-bundle':    'https://computerlounge.co.nz/products/moza-r3-direct-drive-wheel-and-pedals-bundle-pc',
    'r3-xbox':      'https://computerlounge.co.nz/products/moza-r3-bundle-xbox-pc',
    'r5-bundle':    'https://computerlounge.co.nz/products/moza-r5-bundle',
    'r9-v3-base':   'https://computerlounge.co.nz/products/moza-r9-v3-direct-drive-wheelbase',
    'r12-base':     'https://computerlounge.co.nz/products/moza-r12-v2-direct-drive-wheel-base',
    'r16-base':     'https://computerlounge.co.nz/products/moza-r16-v2-direct-drive-wheel-base',
    'r21-base':     'https://computerlounge.co.nz/products/moza-r21-v2-direct-drive-wheel-base',
    'r21-ultra':    'https://computerlounge.co.nz/products/moza-r21-ultra-direct-drive-wheelbase',
    'r25-ultra':    'https://computerlounge.co.nz/products/moza-r25-ultra-true-torque-direct-drive-wheelbase',
    'es-wheel':     'https://computerlounge.co.nz/products/moza-es-steering-wheel-for-xbox-pc',
    'esx-wheel':    'https://computerlounge.co.nz/products/moza-es-steering-wheel-for-xbox-pc', // same page (ES is also Xbox-compatible)
    'ks-wheel':     'https://computerlounge.co.nz/products/moza-ks-steering-wheel',
    'ks-pro-wheel': 'https://computerlounge.co.nz/products/moza-ks-pro-hd-display-butterfly-style-steering-wheel',
    'cs-wheel':     'https://computerlounge.co.nz/products/moza-cs-v2p-steering-wheel',
    'cs-pro-wheel': 'https://computerlounge.co.nz/products/moza-cs-pro-hd-display-round-steering-wheel',
    'gs-v2p-wheel': 'https://computerlounge.co.nz/products/moza-gs-v2p-steering-wheel',
    'rs-wheel':     'https://computerlounge.co.nz/products/moza-rs-v2-steering-wheel',
    'fsr2-wheel':   'https://computerlounge.co.nz/products/moza-fsr-v2-formula-wheel',
    'vision-gs':    'https://computerlounge.co.nz/products/moza-vision-vgs-steering-wheel',
    'srp-pedals':   'https://computerlounge.co.nz/products/moza-srp-double-racing-pedals',
    'crp2-pedals':  'https://computerlounge.co.nz/products/moza-crp2-load-cell-pedals-throttle-and-brake',
    'hgp-shifter':  'https://computerlounge.co.nz/products/moza-hgp-shifter',
    'sgp-shifter':  'https://computerlounge.co.nz/products/moza-sgp-sequential-shifter',
    'handbrake':    'https://computerlounge.co.nz/products/moza-hbp-handbrake',
    'table-clamp':  'https://computerlounge.co.nz/products/moza-r9-table-clamp',
    'tsw-wheel':    'https://computerlounge.co.nz/products/moza-tsw-truck-steering-wheel',
    'universal-hub':'https://computerlounge.co.nz/products/moza-universal-hub-kit',
    'quick-release':'https://computerlounge.co.nz/products/moza-quick-release-adapter',
    'cm2-dash':     'https://computerlounge.co.nz/products/moza-cm2-racing-dash',
    'multi-stalks': 'https://computerlounge.co.nz/products/moza-multi-function-stalks',
    'z-axis':       'https://computerlounge.co.nz/products/moza-z-axis-module',
    'extension-rod':'https://computerlounge.co.nz/products/moza-extension-rod-200mm',
    'clamp-truck':  'https://computerlounge.co.nz/products/moza-clamp-for-truck-wheel',
    'r5-truck':     'https://computerlounge.co.nz/products/moza-r5-direct-drive-truck-driving-simulator-bundle',
    'lambo-revuelto':'https://computerlounge.co.nz/products/moza-lamboghini-revuelto-steering-wheel',
    'es-formula-mod':'https://computerlounge.co.nz/products/moza-r5-formula-wheel',
    // MOZA Flight
    'ab6-bundle':   'https://computerlounge.co.nz/products/moza-ab6-force-feedback-flight-simulator',
    'ab9-base':     'https://computerlounge.co.nz/products/moza-ab9-active-force-feedback-base',
    'mhg-stick':    'https://computerlounge.co.nz/products/moza-mhg-flight-stick',
    'mh16-stick':   'https://computerlounge.co.nz/products/moza-mh16-flightstick',
    'ma3x-stick':   'https://computerlounge.co.nz/products/moza-ma3x-side-stick',
    'ay210-yoke':   'https://computerlounge.co.nz/products/moza-ay210-force-feedback-yoke-base',
    'mtq-throttle': 'https://computerlounge.co.nz/products/moza-mtq-throttle-quadrant',
    'mtp-throttle': 'https://computerlounge.co.nz/products/moza-mtp-throttle-panel',
    'mrp-pedals':   'https://computerlounge.co.nz/products/moza-mrp-rudder-pedals-1',
    'tqa':          'https://computerlounge.co.nz/products/moza-tqa-airbus-style-throttle-module',
    'tqb':          'https://computerlounge.co.nz/products/moza-tqb-boeing-style-throttle-module',
    'mrp-damper':   'https://computerlounge.co.nz/products/moza-mrp-adjustable-damper',
    'flight-base-clamp':'https://computerlounge.co.nz/products/moza-flight-base-table-clamp',
  },
  // Batch 8: GameShop Malaysia (Shopify, MYR) — May 2026
  gameshopmy: {
    'r3-bundle':    'https://www.gameshop.my/products/moza-racing-r3-racing-bundle-for-pc',
    'r3-xbox':      'https://www.gameshop.my/products/moza-racing-r3-bundle-for-xbox-and-pc',
    'r5-bundle':    'https://www.gameshop.my/products/moza-racing-r5-bundle-for-pc',
    'r9-v3-base':   'https://www.gameshop.my/products/moza-racing-r9-v3-direct-drive-wheel-base',
    'r12-base':     'https://www.gameshop.my/products/moza-racing-r12-v2-direct-drive-wheel-base',
    'r21-base':     'https://www.gameshop.my/products/moza-racing-r21-v2-direct-drive-wheel-base',
    'r21-ultra':    'https://www.gameshop.my/products/moza-racing-r21-ultra-direct-drive-wheel-base',
    'es-wheel':     'https://www.gameshop.my/products/moza-racing-es-steering-wheel-12inch',
    'esx-wheel':    'https://www.gameshop.my/products/moza-racing-esx-steering-wheel-for-xbox-pc',
    'ks-wheel':     'https://www.gameshop.my/products/moza-racing-ks-steering-wheel',
    'ks-pro-wheel': 'https://www.gameshop.my/products/moza-ks-pro-steering-wheel',
    'cs-wheel':     'https://www.gameshop.my/products/moza-racing-cs-v2p-steering-wheel',
    'cs-pro-wheel': 'https://www.gameshop.my/products/moza-cs-pro-steering-wheel',
    'gs-v2p-wheel': 'https://www.gameshop.my/products/moza-racing-gsv2p-gt-steering-wheel',
    'rs-wheel':     'https://www.gameshop.my/products/moza-racing-rs-v2-steering-wheel',
    'fsr2-wheel':   'https://www.gameshop.my/products/moza-racing-fsr2-formula-steering-wheel',
    'vision-gs':    'https://www.gameshop.my/products/moza-racing-vgs-steering-wheel',
    'srp-pedals':   'https://www.gameshop.my/products/moza-racing-sr-p-2-pedals',
    'crp2-pedals':  'https://www.gameshop.my/products/moza-racing-crp2-pedals-throttle-and-brake',
    'hgp-shifter':  'https://www.gameshop.my/products/moza-racing-hgp-shifter',
    'sgp-shifter':  'https://www.gameshop.my/products/moza-racing-sgp-sequential-shifter',
    'handbrake':    'https://www.gameshop.my/products/moza-racing-hbp-handbrake',
    'table-clamp':  'https://www.gameshop.my/products/moza-racing-table-clamp',
    'tsw-wheel':    'https://www.gameshop.my/products/moza-racing-tsw-truck-steering-wheel',
    'universal-hub':'https://www.gameshop.my/products/moza-racing-universal-hub-bundle',
    'multi-stalks': 'https://www.gameshop.my/products/moza-racing-multi-function-stalks-for-truck',
    'clamp-truck':  'https://www.gameshop.my/products/moza-racing-clamp-for-truck-wheel',
    'z-axis':       'https://www.gameshop.my/products/moza-racing-z-axis-module',
    'extension-rod':'https://www.gameshop.my/products/moza-racing-extension-rod',
    'r5-truck':     'https://www.gameshop.my/products/moza-racing-r5-truck-driving-simulator',
    'lambo-revuelto':'https://www.gameshop.my/products/moza-racing-lamboghini-revuelto-sim-racing-steering-wheel',
    'es-formula-mod':'https://www.gameshop.my/products/moza-racing-es-formula-wheel-mod',
    // MOZA Flight
    'ab6-bundle':   'https://www.gameshop.my/products/moza-ab6-flight-simulator',
    'ab9-base':     'https://www.gameshop.my/products/moza-racing-ab9-base',
    'mhg-stick':    'https://www.gameshop.my/products/moza-mhg-flight-stick',
    'mh16-stick':   'https://www.gameshop.my/products/moza-racing-mh16-grip',
    'ma3x-stick':   'https://www.gameshop.my/products/moza-racing-ma3x-side-stick',
    'mtq-throttle': 'https://www.gameshop.my/products/moza-mtq-throttle-panel',
    'mtp-throttle': 'https://www.gameshop.my/products/moza-racing-mtp-throttle-panel',
    'mtlp-panel':   'https://www.gameshop.my/products/moza-racing-mtlp-take-off-landing-panel',
    'mrp-pedals':   'https://www.gameshop.my/products/moza-mrp-rudder-pedals',
    'mrp-damper':   'https://www.gameshop.my/products/moza-mrp-adjustable-damper',
    'flight-base-clamp':'https://www.gameshop.my/products/moza-racing-flight-base-table-clamp',
    'tqa':          'https://www.gameshop.my/products/moza-tqa-throttle-module',
    'tqb':          'https://www.gameshop.my/products/moza-tqb-throttle-module',
  },
  // PLE Computers: all 12 product URLs removed (HTTP 404 — PLE may have dropped MOZA or changed site platform)
  // plecomau: { },
  // Batch 8: Simpanzee UAE (WooCommerce, AED) — May 2026
  simpanzee: {
    'r3-xbox':      'https://simpanzee.com/product/moza-r3-bundle-for-xbox/',
    'ks-wheel':     'https://simpanzee.com/product/moza-ks-steering-wheel/',
    'cs-wheel':     'https://simpanzee.com/product/moza-cs-v2p-steering-wheel/',
    'gs-v2p-wheel': 'https://simpanzee.com/product/moza-gs-v2p-steering-wheel/',
    'vision-gs':    'https://simpanzee.com/product/moza-gs-vision-wheel/',
    'es-wheel':     'https://simpanzee.com/product/moza-es-steering-wheel/',
    'hgp-shifter':  'https://simpanzee.com/product/moza-hgp-shifter/',
    'handbrake':    'https://simpanzee.com/product/moza-hbp-handbrake/',
    'cm2-dash':     'https://simpanzee.com/product/moza-cm2-hd-racing-dash/',
    'quick-release':'https://simpanzee.com/product/moza-quick-release/',
    'es-formula-mod':'https://simpanzee.com/product/moza-es-formula-wheel-mod/',
    'universal-hub':'https://simpanzee.com/product/moza-universal-mounting-plate/',
    'clamp-truck':  'https://simpanzee.com/product/moza-clamp-for-trucking-wheel/',
    // 'multi-stalks': 'https://simpanzee.com/product/multi-function-stalks-adapter-plate/', // adapter plate, not stalks
  },
  // Batch 9: US major retailers (Jun 2026) — Best Buy (anti-bot, uses headless)
  bestbuy: {
    'r3-bundle':      'https://www.bestbuy.com/product/moza-racing-r3-direct-drive-sim-racing-bundle-with-3-9nm-of-force-for-windows-pedals-wheelbase-wheel-black/J3R84PHW67',
    'r3-xbox':        'https://www.bestbuy.com/product/moza-racing-r3-direct-drive-sim-racing-bundle-with-3-9nm-force-for-xbox-one-xbox-series-xs-and-pc-pedals-wheelbase-wheel-black/J3R84PHTFH',
    'r5-bundle':      'https://www.bestbuy.com/product/moza-racing-r5-direct-drive-sim-racing-bundle-with-5-5nm-of-force-for-windows-pedals-wheelbase-steering-wheel-black/J3R84PHT5S',
    'r5-truck':       'https://www.bestbuy.com/product/moza-racing-truck-simulator-sim-racing-bundle-for-windows-pedals-wheelbase-steering-wheel-black/J3R84PHWPZ',
    'r9-v3-base':     'https://www.bestbuy.com/product/moza-racing-r9-v3-direct-drive-sim-racing-wheelbase-for-windows-black/J3R84PHWHV',
    'r12-base':       'https://www.bestbuy.com/product/moza-racing-r12-v2-direct-drive-sim-racing-wheelbase-for-windows-black/J3R84PHWT8',
    'r21-ultra':      'https://www.bestbuy.com/product/moza-racing-r21-ultra-direct-drive-sim-racing-wheelbase-for-windows/J3R84PHWFY',
    'r25-ultra':      'https://www.bestbuy.com/product/moza-racing-r25-ultra-direct-drive-sim-racing-wheelbase-for-windows/J3R84PHWFH',
    'ks-wheel':       'https://www.bestbuy.com/product/moza-racing-ks-sim-racing-gt-style-steering-wheel-for-windows-black/J3R84PHTK7',
    'cs-pro-wheel':   'https://www.bestbuy.com/product/moza-racing-cs-pro-sim-racing-steering-wheel-for-windows-black/J3R84PHWVQ',
    'cs-v2p':         'https://www.bestbuy.com/product/moza-racing-cs-v2p-sim-racing-steering-wheel-for-windows-black/J3R84PHTW9',
    'gs-v2p-wheel':   'https://www.bestbuy.com/product/moza-racing-gs-v2p-sim-racing-formula-steering-wheel-for-windows-black/J3R84PHTTZ',
    'rs-wheel':       'https://www.bestbuy.com/product/moza-racing-rs-v2-sim-racing-steering-wheel-for-windows-black/J3R84PHTT6',
    'fsr2-wheel':     'https://www.bestbuy.com/product/moza-racing-fsr-v2-formula-sim-racing-steering-wheel-for-windows-black/J3R84PHWG6',
    'vision-gs':      'https://www.bestbuy.com/product/moza-vision-gs-sim-racing-steering-wheel-2-85-in-hd-touchscreen-72-programmable-inputs-aluminum-carbon-fiber-build-black/J3R84PHTKV',
    'esx-wheel':      'https://www.bestbuy.com/product/moza-racing-esx-sim-racing-steering-wheel-for-xbox-one-xbox-series-xs-and-windows-black/J3R84PHTFY',
    'hgp-shifter':    'https://www.bestbuy.com/product/moza-racing-hgp-sim-racing-stick-shifter-for-windows/J3R84PHWCQ',
    'srp2-pedals':    'https://www.bestbuy.com/product/moza-racing-srp2-sim-racing-pedals-throttle-brake-for-windows-and-xbox/J3R84PHKCL',
    'crp2-clutch':    'https://www.bestbuy.com/product/moza-racing-crp2-load-cell-clutch-pedal-for-windows/J3R84PHWGZ',
    'crp2-perf-kit':  'https://www.bestbuy.com/product/moza-racing-crp2-sim-racing-pedal-performance-kit-for-windows/J3R84PHWYQ',
    'srp-lite-perf-kit':'https://www.bestbuy.com/product/moza-racing-sr-p-lite-sim-racing-pedal-performance-kit-for-windows/J3R84PHW7X',
    'ab9-base':       'https://www.bestbuy.com/product/moza-racing-ab9-ffb-flight-sim-stick-base-for-windows/J3R84PHW84',
    'ab6-bundle':     'https://www.bestbuy.com/product/moza-racing-ab6-flight-simulator-bundle-for-windows-black/J3R84PHW5P',
    'ay210-yoke':     'https://www.bestbuy.com/product/moza-racing-ay210-flight-sim-yoke-force-feedback-base-for-windows/J3R84PHWQW',
  },
  // Batch 9: Central Computers US (Magento, USD) — Jun 2026
  centralcomputer: {
    'r3-bundle':    'https://www.centralcomputer.com/moza-rs053-r3-racing-wheel-and-pedals-black.html',
    'r5-bundle':    'https://www.centralcomputer.com/moza-rs20-r5-bundle-racing-simulator.html',
  },
  // Batch 10: Mediak Poland (WooCommerce, PLN) — Jun 2026
  mediak: {
    'r9-v3-base':   'https://mediak.pl/p/baza-kierownicy-moza-racing-r9-v3-direct-drive-wheelbase-rs080/',
    'r12-base':     'https://mediak.pl/p/baza-kierownicy-moza-r12-v2-direct-drive-wheelbase-rs081/',
    'r16-base':     'https://mediak.pl/p/baza-kierownicy-moza-r16-v2-direct-drive-wheel-base-rs084/',
    'r21-base':     'https://mediak.pl/p/baza-kierownicy-moza-racing-r21-direct-drive-rs033/',
    'r21-ultra':    'https://mediak.pl/p/baza-kierownicy-moza-r21-ultra-direct-drive-rs090/',
    'r25-ultra':    'https://mediak.pl/p/baza-kierownicy-moza-r25-ultra-direct-drive-rs091/',
    'es-wheel':     'https://mediak.pl/p/obrecz-moza-es-steering-wheel-rs035-oem/',
    'esx-wheel':    'https://mediak.pl/p/kierownica-moza-esx-rs052-do-xbox-pc/',
    'ks-wheel':     'https://mediak.pl/p/obrecz-moza-racing-ks-wheel-rs047/',
    'ks-pro-wheel': 'https://mediak.pl/p/kierownica-moza-ks-pro-gt-rs095/',
    'cs-wheel':     'https://mediak.pl/p/obrecz-moza-cs-v2-p-steering-wheel-rs057/',
    'cs-pro-wheel': 'https://mediak.pl/p/kierownica-moza-cs-pro-rs093/',
    'gs-v2p-wheel': 'https://mediak.pl/p/kierownica-moza-gs-v2p-steering-wheel-rs056/',
    'rs-wheel':     'https://mediak.pl/p/obrecz-moza-racing-rs-v2-kierownica-rs25/',
    'fsr2-wheel':   'https://mediak.pl/p/kierownica-moza-racing-fsr2-formula-wheel-rs068/',
    'vision-gs':    'https://mediak.pl/p/kierownica-moza-racing-vision-gs-rs064/',
    'tsw-wheel':    'https://mediak.pl/p/kierownica-moza-tsw-truck-wheel-rs060/',
    'lambo-revuelto':'https://mediak.pl/p/kierownica-moza-lamboghini-revuelto-rs096/',
    'srp-pedals':   'https://mediak.pl/p/moza-sr-p-rs11-zestaw-dwupedalowy/',
    'srp-lite':     'https://mediak.pl/p/moza-racing-pedal-sprzegla-sr-p-lite-rs19/',
    'crp-pedals':   'https://mediak.pl/p/moza-crp-zestaw-pedalow-z-load-cell-rs04/',
    'crp2-pedals':  'https://mediak.pl/p/moza-crp2-zestaw-2-pedalow-z-load-cell-rs066/',
    'srp2-pedals':  'https://mediak.pl/p/moza-srp2-zestaw-dwupedalowy-rs098/',
    'hgp-shifter':  'https://mediak.pl/p/moza-hgp-shifter-skrzynia-biegow-rs039/',
    'sgp-shifter':  'https://mediak.pl/p/moza-racing-sgp-shifter-skrzynia-sekwencyjna-rs059/',
    'handbrake':    'https://mediak.pl/p/moza-racing-hbp-handbrake-rs31-hamulec-reczny/',
    'multi-stalks': 'https://mediak.pl/p/zestaw-manetek-kolumny-kierowniczej-moza-rs065/',
    'universal-hub':'https://mediak.pl/p/uniwersalna-plyta-montazowa-moza-racing-universal-mounting-plate-rs089/',
    'cm2-dash':     'https://mediak.pl/p/moza-cm2-hd-racing-dash-rs072-wyswietlacz-dotykowy/',
    'es-formula-mod':'https://mediak.pl/p/obrecz-12-305mm-moza-racing-wheel-mod-rs046-do-obreczy-es/',
    'z-axis':       'https://mediak.pl/p/modul-osi-z-drazka-sterowniczego-moza-flight-z-axis-module-as003/',
    // MOZA Flight
    'ab6-bundle':   'https://mediak.pl/p/symulator-lotu-moza-ab6-zestaw-as017-baza-6-nm-drazek-mhg/',
    'ab9-base':     'https://mediak.pl/p/baza-steru-moza-flight-ab9-ffb-base/',
    'mhg-stick':    'https://mediak.pl/p/drazek-sterowniczy-joystick-moza-mhg-flightstick-as018/',
    'mh16-stick':   'https://mediak.pl/p/drazek-sterowniczy-joistick-moza-flight-mh16-flightstick/',
    'ma3x-stick':   'https://mediak.pl/p/joystick-moza-ma3x-side-stick-as005/',
    'ay210-yoke':   'https://mediak.pl/p/baza-lotnicza-moza-ay210-as011/',
    'mfy-yoke':     'https://mediak.pl/p/wolant-moza-mfy-yoke-as012/',
    'mtq-throttle': 'https://mediak.pl/p/przepustnica-moza-mtq-throttle-quadrant-as014/',
    'mtp-throttle': 'https://mediak.pl/p/przepustnica-moza-mtp-as008/',
    'mrp-pedals':   'https://mediak.pl/p/pedaly-moza-mrp-rudder-pedals-as019/',
    'mrp-damper':   'https://mediak.pl/p/amortyzator-do-pedalow-moza-mrp-adjustable-damper-as020/',
    'tqa':          'https://mediak.pl/p/modul-przepustnicy-moza-tqa-throttle-module-airbus-czarny-as016/',
    'tqb':          'https://mediak.pl/p/modul-przepustnicy-moza-tqb-throttle-module-boeing-bialy-as015/',
    'flight-base-clamp':'https://mediak.pl/p/adapter-montazowy-podstawy-lotu-moza-as006/',
  },
  // Batch 10: SIMUSTOP Argentina (Tiendanube, USD) — Jun 2026
  simustop: {
    'r3-bundle':    'https://simustop.com.ar/productos/moza-r3-bundle/',
    'r5-bundle':    'https://simustop.com.ar/productos/moza-r5-bundle/',
    'r9-v3-base':   'https://simustop.com.ar/productos/base-moza-r9-v3/',
    'ks-wheel':     'https://simustop.com.ar/productos/volante-moza-ks/',
    'cs-wheel':     'https://simustop.com.ar/productos/volante-moza-cs-v2p/',
    'srp-pedals':   'https://simustop.com.ar/productos/pedales-moza-sr-p/',
    'crp2-pedals':  'https://simustop.com.ar/productos/pedales-moza-crp2/',
    'hgp-shifter':  'https://simustop.com.ar/productos/palanca-moza-hgp-mf46a/',
    'handbrake':    'https://simustop.com.ar/productos/freno-de-mano-moza-hbp/',
    'table-clamp':  'https://simustop.com.ar/productos/moza-table-clamp/',
  },
  // Batch 11: Philippines expansion (Jun 2026) — GAMELINE (Shopify, PHP)
  gameline: {
    'ks-pro-wheel': 'https://gameline.ph/products/moza-ks-pro-rs095',
    'cs-pro-wheel': 'https://gameline.ph/products/moza-cs-pro-rs093',
    'ay210-yoke':   'https://gameline.ph/products/moza-ay210-yoke-base',
    'mrp-pedals':   'https://gameline.ph/products/moza-mrp-rudder-pedals-as019',
    'tqa':          'https://gameline.ph/products/moza-tqa-throttle-module-as016',
    'mtq-throttle': 'https://gameline.ph/products/moza-mtq-throttle-panel-as014',
    'ab6-bundle':   'https://gameline.ph/products/moza-ab6-flight-simulator-as017',
    // 'mtp-throttle': 'https://gameline.ph/products/moza-mtp-take-off-landing-panel-as009', // add-on panel, not MTP throttle
  },
  // Batch 11: Greece expansion (Jun 2026) — SIM Gear Greece (OpenCart, EUR)
  simgear: {
    'r3-xbox':      'https://simgear.gr/moza-r3-bundle-pc-xbox',
    'r5-bundle':    'https://simgear.gr/moza-r5-bundle-pc',
    'r5-base':      'https://simgear.gr/moza-r5-direct-drive-wheel-base',
    'r9-v3-base':   'https://simgear.gr/moza-r9-v3-wheelbase',
    'r12-base':     'https://simgear.gr/moza-r12-wheel-base',
    'r5-truck':     'https://simgear.gr/moza-trucking-bundle',
    'es-wheel':     'https://simgear.gr/moza-es-steering-wheel',
    'es-formula-mod':'https://simgear.gr/moza-racing-es-formula-wheel',
    'cs-v2p':       'https://simgear.gr/moza-cs-v2p-steering-wheel',
    'rs-wheel':     'https://simgear.gr/moza-rs-v2-steering-wheel',
    'fsr2-wheel':   'https://simgear.gr/moza-fsr2-formula-wheel',
    'tsw-wheel':    'https://simgear.gr/moza-tsw-truck-wheel',
    'srp-pedals':   'https://simgear.gr/moza-sr-p-pedals-2-set-no-clutch',
    'crp-pedals':   'https://simgear.gr/moza-crp-pedals-2-set-no-clutch',
    'crp2-pedals':  'https://simgear.gr/moza-crp2-pedals',
    'hgp-shifter':  'https://simgear.gr/moza-racing-hgp-shifter',
    'sgp-shifter':  'https://simgear.gr/moza-sgp-sequential-shifter',
    'table-clamp':  'https://simgear.gr/moza-table-clamp',
    'universal-hub':'https://simgear.gr/moza-racing-universal-hub',
    'cm2-dash':     'https://simgear.gr/moza-cm2-hd-racing-dash',
    'quick-release':'https://simgear.gr/moza-racing-quick-release-adapter',
    'multi-stalks': 'https://simgear.gr/moza-multi-function-stalks',
    'extension-rod':'https://simgear.gr/moza-racing-extension-rod-200mm',
    'clamp-truck':  'https://simgear.gr/moza-racing-handbrake-shifter-clamp',
    // MOZA Flight
    'ma3x-stick':   'https://simgear.gr/moza-ma3x-side-stick',
    'mh16-stick':   'https://simgear.gr/moza-mh16-flightstick',
  },
  // Batch 12: Vietnam — APSHOP (Haravan platform, VND)
  apshop: {
    // Wheel Bases & Bundles
    'r3-bundle':    'https://apshop.vn/products/vo-lang-moza-r3-racing-wheel-and-pedals-for-pc',
    'r5-bundle':    'https://apshop.vn/products/bo-vo-lang-moza-r5-bundle',
    'r5-truck':     'https://apshop.vn/products/bo-vo-lang-moza-r5-trucking-bundle',
    'r9-v3-base':   'https://apshop.vn/products/base-vo-lang-moza-r9-v3-direct-drive-9-nm',
    'r12-base':     'https://apshop.vn/products/de-vo-lang-moza-r12-v2-wheel-base-12nm',
    'r16-base':     'https://apshop.vn/products/bo-dong-co-gan-vo-lang-moza-r16-wheel-base',
    'r21-base':     'https://apshop.vn/products/bo-dong-co-gan-vo-lang-moza-r21-wheel-base',
    'r21-ultra':    'https://apshop.vn/products/de-vo-lang-moza-r21-ultra-21nm',
    'r25-ultra':    'https://apshop.vn/products/de-vo-lang-moza-r25-ultra-true-torque-25nm',
    // Steering Wheels
    'esx-wheel':    'https://apshop.vn/products/vo-lang-moza-esx-steering-wheel-for-xbox',
    'ks-wheel':     'https://apshop.vn/products/vo-lang-moza-ks-steering-wheel',
    'ks-pro-wheel': 'https://apshop.vn/products/vanh-vo-lang-moza-ks-pro-steering-wheel',
    'cs-pro-wheel': 'https://apshop.vn/products/vanh-vo-lang-moza-cs-pro-steering-wheel',
    'cs-v2p':       'https://apshop.vn/products/vo-lang-moza-cs-v2p-steering-wheel',
    'gs-v2p-wheel': 'https://apshop.vn/products/vo-lang-moza-gs-v2p-gt-wheel',
    'rs-wheel':     'https://apshop.vn/products/vo-lang-moza-rs-v2-steering-wheel',
    'fsr2-wheel':   'https://apshop.vn/products/banh-lai-moza-fsr2-formula-wheel',
    'vision-gs':    'https://apshop.vn/products/vo-lang-moza-vision-gs-wheel',
    'tsw-wheel':    'https://apshop.vn/products/vo-lang-moza-tsw-truck-wheel',
    'lambo-revuelto':'https://apshop.vn/products/vanh-vo-lang-moza-x-automobili-lamborghini-revuelto-rs096',
    'es-formula-mod':'https://apshop.vn/products/vo-lang-moza-es-formula-wheel-mod',
    // Pedals
    'srp2-pedals':  'https://apshop.vn/products/bo-pedal-moza-srp2-pedals-rs098',
    'crp-pedals':   'https://apshop.vn/products/pedals-vo-lang-moza-crp-pedals',
    'crp2-pedals':  'https://apshop.vn/products/moza-crp2-pedals',
    // Shifters & Handbrake
    'hgp-shifter':  'https://apshop.vn/products/can-so-vo-lang-moza-hgp-shifter',
    'sgp-shifter':  'https://apshop.vn/products/can-so-tuan-tu-moza-sgp-sequential-shifter',
    'handbrake':    'https://apshop.vn/products/phanh-tay-vo-lang-moza-hbp-handbrake',
    // Accessories
    'table-clamp':  'https://apshop.vn/products/kep-ban-vo-lang-moza-table-clamp-su-dung-cho-r5-r9-r12',
    'cm2-dash':     'https://apshop.vn/products/man-hinh-moza-cm2-hd-racing-dash',
    'quick-release':'https://apshop.vn/products/bo-thao-lap-nhanh-moza-quick-release-adapter',
    'universal-hub':'https://apshop.vn/products/bo-trung-tam-vo-lang-da-nang-moza-universal-hub-kit',
    'multi-stalks': 'https://apshop.vn/products/moza-multi-function-stalks',
    'z-axis':       'https://apshop.vn/products/moza-z-axis-module',
    'extension-rod':'https://apshop.vn/products/moza-extension-rod',
    'clamp-truck':  'https://apshop.vn/products/kep-vo-lang-moza-clamp-for-truck-wheel',
    // MOZA Flight
    'ab6-bundle':   'https://apshop.vn/products/bo-dieu-khien-moza-ab6-flight-simulator-as017',
    'ab9-base':     'https://apshop.vn/products/de-can-lai-may-bay-moza-ab9-base',
    'ma3x-stick':   'https://apshop.vn/products/can-lai-may-bay-moza-ma3x-side-stick',
    'mh16-stick':   'https://apshop.vn/products/tay-cam-lai-may-bay-moza-mh16',
    'mhg-stick':    'https://apshop.vn/products/can-dieu-khien-moza-mhg-flightstick-as018',
    'mfy-yoke':     'https://apshop.vn/products/moza-mfy-yoke',
    'ay210-yoke':   'https://apshop.vn/products/de-can-lai-may-bay-moza-ay210-yoke-base',
    'flight-base-clamp':'https://apshop.vn/products/moza-flight-base-table-clamp',
    'mtp-throttle': 'https://apshop.vn/products/buom-ga-moza-mtp-throttle',
    'mtlp-panel':   'https://apshop.vn/products/bang-dieu-khien-moza-mtlp',
  },
  // Batch 12: Colombia — Noba Racing Store (Shopify, COP)
  noba: {
    'r3-bundle':    'https://nobaracingstore.com/products/combo-r3-pc',
    'r5-bundle':    'https://nobaracingstore.com/products/combo-r5',
    'r5-truck':     'https://nobaracingstore.com/products/combo-r5-camionero',
    'r12-base':     'https://nobaracingstore.com/products/base-r12',
    'r21-ultra':    'https://nobaracingstore.com/products/base-r21ultra',
    'r25-ultra':    'https://nobaracingstore.com/products/base-r25-ultra',
    'ks-wheel':     'https://nobaracingstore.com/products/ks',
    'ks-pro-wheel': 'https://nobaracingstore.com/products/ks-pro',
    'cs-pro-wheel': 'https://nobaracingstore.com/products/cs-pro',
    'cs-v2p':       'https://nobaracingstore.com/products/cs-v2p',
    'gs-v2p-wheel': 'https://nobaracingstore.com/products/gs-v2p',
    'rs-wheel':     'https://nobaracingstore.com/products/rsv2',
    'fsr2-wheel':   'https://nobaracingstore.com/products/fsr2',
    'esx-wheel':    'https://nobaracingstore.com/products/esx',
    'tsw-wheel':    'https://nobaracingstore.com/products/tsw',
    'lambo-revuelto':'https://nobaracingstore.com/products/lamborghini-revuelto',
    'es-formula-mod':'https://nobaracingstore.com/products/mod-formula-aro-es-esx',
    'srp2-pedals':  'https://nobaracingstore.com/products/srp-2-pedales',
    'crp2-pedals':  'https://nobaracingstore.com/products/pedales-crp-2',
    'hgp-shifter':  'https://nobaracingstore.com/products/caja-en-h',
    'sgp-shifter':  'https://nobaracingstore.com/products/secuencial-sgp',
    'handbrake':    'https://nobaracingstore.com/products/freno-de-mano-hbp',
    'table-clamp':  'https://nobaracingstore.com/products/table-clamp',
    'cm2-dash':     'https://nobaracingstore.com/products/pantalla-tactil-cm2',
    'multi-stalks': 'https://nobaracingstore.com/products/palancas-multifuncion',
    'clamp-truck':  'https://nobaracingstore.com/products/abrazadera-para-camiones',
  },
  // Batch 14: PB Tech (NZD, custom .NET platform)
  // Use .com/pacific subdomain (no anti-bot, prices inc GST). .co.nz returns 403 for automated requests.
  pbtech: {
    // Bundles
    'r3-bundle':    'https://www.pbtech.com/pacific/product/GAMMZA70711',
    'r3-xbox':      'https://www.pbtech.com/pacific/product/GAMMZA39738',
    'r5-truck':     'https://www.pbtech.com/pacific/product/GAMMZA70667',
    // Wheel Bases
    'r12-base':     'https://www.pbtech.com/pacific/product/GAMMZA70827',
    'r21-ultra':    'https://www.pbtech.com/pacific/product/GAMMZA71350',
    'r25-ultra':    'https://www.pbtech.com/pacific/product/GAMMZA71343',
    // Steering Wheels
    'ks-wheel':     'https://www.pbtech.com/pacific/product/GAMMZA39752',
    'ks-pro-wheel': 'https://www.pbtech.com/pacific/product/GAMMZA71282',
    'cs-pro-wheel': 'https://www.pbtech.com/pacific/product/GAMMZA71329',
    'gs-v2p-wheel': 'https://www.pbtech.com/pacific/product/GAMMZA39899',
    'vision-gs':    'https://www.pbtech.com/pacific/product/GAMMZA70278',
    'tsw-wheel':    'https://www.pbtech.com/pacific/product/GAMMZA39943',
    'esx-wheel':    'https://www.pbtech.com/pacific/product/GAMMZA70360',
    'es-formula-mod':'https://www.pbtech.com/pacific/product/GAMMZA39622',
    // Pedals
    'crp2-pedals':  'https://www.pbtech.com/pacific/product/GAMMZA70575',
    'srp2-pedals':  'https://www.pbtech.com/pacific/product/GAMMZA71251',
    // Shifters & Accessories
    'hgp-shifter':  'https://www.pbtech.com/pacific/product/GAMMZA39721',
    'sgp-shifter':  'https://www.pbtech.com/pacific/product/GAMMZA39936',
    'multi-stalks': 'https://www.pbtech.com/pacific/product/GAMMZA70551',
    'mtlp-panel':   'https://www.pbtech.com/pacific/product/GAMMZA70766',
    'extension-rod':'https://www.pbtech.com/pacific/product/GAMMZA39875',
    'quick-release':'https://www.pbtech.com/pacific/product/GAMMZA70470',
    // Flight Sim
    'ab9-base':     'https://www.pbtech.com/pacific/product/GAMMZA70568',
    'ab6-bundle':   'https://www.pbtech.com/pacific/product/GAMMZA70957',
    'mh16-stick':   'https://www.pbtech.com/pacific/product/GAMMZA70605',
    'ay210-yoke':   'https://www.pbtech.com/pacific/product/GAMMZA70780',
    'mtp-throttle': 'https://www.pbtech.com/pacific/product/GAMMZA70742',
    'flight-base-clamp':'https://www.pbtech.com/pacific/product/GAMMZA70629',
  },
  // Batch 14: ProSimTech (EUR, PrestaShop)
  prosimtech: {
    'r3-bundle':    'https://www.prosimtech.com/en/sim-racing/315-moza-racing-r3-bundle.html',
    'r5-bundle':    'https://www.prosimtech.com/en/racing-wheels/237-moza-racing-r5-bundle--0723497239493.html',
    'r12-base':     'https://www.prosimtech.com/en/sim-racing/438-moza-racing-r12-direct-drive-wheel-base.html',
    'r16-base':     'https://www.prosimtech.com/en/racing-wheels/437-moza-racing-r16-direct-drive-wheel-base--0743791914841.html',
    'r21-base':     'https://www.prosimtech.com/en/racing-wheels/217-moza-racing-r21-direct-drive-wheel-base-0743791914926.html',
    'esx-wheel':    'https://www.prosimtech.com/en/racing-wheels/440-moza-racing-esx-steering-wheel-rs052-0743791914933.html',
    'ks-wheel':     'https://www.prosimtech.com/en/sim-racing/266-moza-racing-ks-steering-wheel.html',
    'cs-v2p':       'https://www.prosimtech.com/en/racing-wheels/229-moza-racing-cs-v2p-steering-wheel-0723497239332.html',
    'gs-v2p-wheel': 'https://www.prosimtech.com/en/racing-wheels/221-moza-racing-gs-steering-wheel-0743791914933.html',
    'rs-wheel':     'https://www.prosimtech.com/en/racing-wheels/219-moza-racing-rs-steering-wheel.html',
    'fsr2-wheel':   'https://www.prosimtech.com/en/racing-wheels/236-moza-racing-fsr2-steering-wheel-rs068.html',
    'vision-gs':    'https://www.prosimtech.com/en/sim-racing/305-moza-racing-vgs-steering-wheel.html',
    'srp-pedals':   'https://www.prosimtech.com/en/racing-pedals/232-moza-racing-sr-p-2-pedals-0723497239349.html',
    'crp2-pedals':  'https://www.prosimtech.com/en/racing-pedals/311-moza-racing-crp2-load-cell-2-pedals.html',
    'hgp-shifter':  'https://www.prosimtech.com/en/sim-racing/260-moza-racing-hgp-shifter.html',
    'sgp-shifter':  'https://www.prosimtech.com/en/sim-racing/288-moza-racing-sgp-sequencial-shifter.html',
    'handbrake':    'https://www.prosimtech.com/en/hand-brakes/246-moza-racing-hbp-handbrake.html',
    'table-clamp':  'https://www.prosimtech.com/en/sim-racing/238-moza-racing-table-clamp-0723497239325.html',
    'cm2-dash':     'https://www.prosimtech.com/en/sim-racing/347-moza-racing-cm2-digital-dash-0723497239417.html',
    'quick-release':'https://www.prosimtech.com/en/sim-racing/234-moza-quick-release-adapter.html',
    'universal-hub':'https://www.prosimtech.com/en/sim-racing/299-moza-universal-hub-kit.html',
    'multi-stalks': 'https://www.prosimtech.com/en/sim-racing/349-moza-racing-multi-function-stalks-rs065.html',
    'es-formula-mod':'https://www.prosimtech.com/en/racing-wheels/247-moza-racing-es-formula-wheel-rim.html',
    'tsw-wheel':    'https://www.prosimtech.com/en/sim-racing/290-moza-racing-truck-wheel.html',
    'z-axis':       'https://www.prosimtech.com/en/flight-sim/319-moza-racing-z-axis-module.html',
    'ab9-base':     'https://www.prosimtech.com/en/flight-sim/316-moza-racing-ab9-ffb-base.html',
    'ma3x-stick':   'https://www.prosimtech.com/en/flight-sim/317-moza-racing-ma3x-side-stick.html',
    'mh16-stick':   'https://www.prosimtech.com/en/flight-sim/318-moza-racing-mh16-flightstick.html',
    'flight-base-clamp':'https://www.prosimtech.com/en/flight-sim/320-moza-racing-flight-base-table-clamp.html',
    'clamp-truck':  'https://www.prosimtech.com/en/sim-racing/314-moza-racing-truck-wheel-support.html',
  },
  // Batch 15: simsolution.co.il (ILS, WooCommerce Store API)
  simsolution: {
    // Bundles
    'r3-bundle':    'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123650',
    'r3-xbox':      'https://www.simsolution.co.il/wp-json/wc/store/v1/products/121940',
    'r5-bundle':    'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118727',
    'r5-truck':     'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123645',
    'r9-bundle':    'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123241',
    'ab6-bundle':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125136',
    // Wheelbases
    'r9-v3-base':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118573',
    'r12-base':     'https://www.simsolution.co.il/wp-json/wc/store/v1/products/120770',
    'r21-base':     'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118629',
    'r25-ultra':    'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125131',
    // Steering Wheels
    'ks-wheel':     'https://www.simsolution.co.il/wp-json/wc/store/v1/products/120752',
    'ks-pro-wheel': 'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125530',
    'cs-v2p':       'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118655',
    'cs-pro-wheel': 'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125536',
    'gs-v2p-wheel': 'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118666',
    'rs-wheel':     'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118659',
    'fsr2-wheel':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118675',
    'esx-wheel':    'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123160',
    'tsw-wheel':    'https://www.simsolution.co.il/wp-json/wc/store/v1/products/121436',
    // Pedals
    'srp-pedals':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118646',
    'crp2-pedals':  'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123065',
    'mrp-pedals':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125524',
    // Shifters & Handbrake
    'hgp-shifter':  'https://www.simsolution.co.il/wp-json/wc/store/v1/products/120127',
    'sgp-shifter':  'https://www.simsolution.co.il/wp-json/wc/store/v1/products/121347',
    'handbrake':    'https://www.simsolution.co.il/wp-json/wc/store/v1/products/120135',
    // Accessories
    'table-clamp':  'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118696',
    'cm2-dash':     'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123850',
    'quick-release':'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118716',
    'universal-hub':'https://www.simsolution.co.il/wp-json/wc/store/v1/products/119664',
    'extension-rod':'https://www.simsolution.co.il/wp-json/wc/store/v1/products/118712',
    // 'multi-stalks': 'https://www.simsolution.co.il/wp-json/wc/store/v1/products/124386', // adapter, not stalks
    'es-formula-mod':'https://www.simsolution.co.il/wp-json/wc/store/v1/products/119669',
    'z-axis':       'https://www.simsolution.co.il/wp-json/wc/store/v1/products/122684',
    // Flight
    'ab9-base':     'https://www.simsolution.co.il/wp-json/wc/store/v1/products/122665',
    'mh16-stick':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/122670',
    'ma3x-stick':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/122679',
    'mhg-stick':    'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125142',
    'mfy-yoke':     'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123824',
    'ay210-yoke':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123819',
    'mtp-throttle': 'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123828',
    'mtlp-panel':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/123833',
    'mtq-throttle': 'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125148',
    'tqa':          'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125158',
    'tqb':          'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125153',
    'flight-base-clamp':'https://www.simsolution.co.il/wp-json/wc/store/v1/products/122693',
    'mrp-damper':   'https://www.simsolution.co.il/wp-json/wc/store/v1/products/125560',
  },
  // Batch 15: Newegg (US)
  newegg: {
    'r3-xbox':      'https://www.newegg.com/p/N82E16874961028',
    'r5-bundle':    'https://www.newegg.com/p/N82E16874961042',
    'r12-base':     'https://www.newegg.com/p/232-0173-00013',
    'r12-v2-base':  'https://www.newegg.com/p/N82E16874961031',
    'r16-base':     'https://www.newegg.com/p/N82E16874961006',
    'r21-ultra':    'https://www.newegg.com/p/N82E16874961044',
    'ks-wheel':     'https://www.newegg.com/p/N82E16874961017',
    'ks-pro-wheel': 'https://www.newegg.com/p/N82E16874961046',
    'gs-v2p-wheel': 'https://www.newegg.com/p/N82E16874961007',
    'rs-wheel':     'https://www.newegg.com/p/232-0173-00020',
    'crp2-pedals':  'https://www.newegg.com/p/N82E16874961015',
    'srp2-pedals':  'https://www.newegg.com/p/N82E16879940001',
    'porsche-wheel':'https://www.newegg.com/p/N82E16874961047',
  },
};

function buildUrlEntries() {
  var entries = [];
  for (var retailerId in PRODUCT_URLS) {
    var products = PRODUCT_URLS[retailerId];
    for (var productId in products) {
      entries.push({ url: products[productId], retailerId: retailerId, productId: productId });
    }
  }
  return entries;
}

// MSRP in USD from MOZA official store (mozaracing.com)
const MSRP_MAP = {
  'r3-bundle':    299,
  'r3-xbox':    399,
  'r5-bundle':    439,
  'r5-truck':    549,
  'r9-bundle':    799,
  'r9-v3-base':    349,
  'r12-base':    469,
  'r16-base':    659,
  'r21-base':    999,
  'r21-ultra':    699,
  'r25-ultra':    899,
  'es-wheel':    99,
  'esx-wheel':    139,
  'ks-wheel':    279,
  'ks-pro-wheel':    329,
  'cs-wheel':    249,
  'cs-pro-wheel':    329,
  'cs-v2p':    279,
  'gs-v2p-wheel':    399,
  'rs-wheel':    439,
  'fsr2-wheel':    649,
  'vision-gs':    749,
  'srp-lite':    79,
  'srp-pedals':    139,
  'crp-pedals':    349,
  'crp2-pedals':    399,
  'hgp-shifter':    149,
  'handbrake':    99,
  'table-clamp':    49,
  'cm2-dash':    199,
  'quick-release':    59,
  'universal-hub':    39,
  'multi-stalks':    199,
  'sgp-shifter':    129,
  'tsw-wheel':    299,
  'z-axis':    89,
  'extension-rod':    119,
  'clamp-truck':    49,
  'srp2-pedals':    149,
  'lambo-revuelto':    399,
  // MOZA Flight (飞模)
  'ab6-bundle':    399,
  'ab9-base':    549,
  'mhg-stick':    99,
  'mh16-stick':    169,
  'ma3x-stick':    79,
  'ay210-yoke':    828,
  'mtq-throttle':    199,
  'mtp-throttle':    329,
  'mtlp-panel':    149,
  'mrp-pedals':    349,
  'mfy-yoke':    129,
  'es-formula-mod':    39,
  'tqa':    39,
  'tqb':    39,
  'mrp-damper':    65,
  'flight-base-clamp':    59,
};






















































































































































































































module.exports = { PRODUCTS, RETAILERS, PRODUCT_URLS, MSRP_MAP, buildUrlEntries };
