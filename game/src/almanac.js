'use strict';
/* Moonlit Creel almanac: 3 spots, 24 species x 5 rarities, 8 tackle. */
/* ---------------- the lake, the fish, the tackle ---------------- */
const SPOTS = [
  {id:'reeds', name:'Reed Shallows', key:'1', x:430, sweet:[34,58], bite:[0.9,2.2], rare:0.0,
   blurb:'Quick bites, small fish, kind water.'},
  {id:'pier',  name:'Sunken Pier',   key:'2', x:590, sweet:[48,72], bite:[1.4,3.2], rare:0.6,
   blurb:'Old piles, mixed fish, honest fights.'},
  {id:'deep',  name:'Deep Channel',  key:'3', x:750, sweet:[66,92], bite:[2.2,4.6], rare:1.5,
   blurb:'Slow, dark, and something big lives there.'},
];
const RARITY = {
  common:   {label:'Common',    color:'#b8c7d9', mult:1},
  uncommon: {label:'Uncommon',  color:'#7fd8a4', mult:2},
  rare:     {label:'Rare',      color:'#6fc3ff', mult:4},
  epic:     {label:'Epic',      color:'#c99aff', mult:8},
  legendary:{label:'Legendary', color:'#ffd166', mult:16},
  junk:     {label:'Junk',      color:'#9a8f7a', mult:0},
};
const SPECIES = [
  {name:'Pebble Minnow',    rarity:'common',   spots:{reeds:30,pier:14,deep:4},  kg:[0.08,0.3],  value:4,   strength:0.35, body:'#a9bfd4', fin:'#7e97ad'},
  {name:'Reed Perch',       rarity:'common',   spots:{reeds:26,pier:18,deep:6},  kg:[0.3,0.9],   value:8,   strength:0.5,  body:'#8fb573', fin:'#e0a458'},
  {name:'Mud Goby',         rarity:'common',   spots:{reeds:18,pier:16,deep:10}, kg:[0.2,0.7],   value:7,   strength:0.45, body:'#8a7a5c', fin:'#6d5f45'},
  {name:'Silver Dace',      rarity:'uncommon', spots:{reeds:10,pier:16,deep:10}, kg:[0.4,1.2],   value:16,  strength:0.65, body:'#d7e6f2', fin:'#9fc6de'},
  {name:'Lantern Trout',    rarity:'uncommon', spots:{reeds:5,pier:14,deep:14},  kg:[0.8,2.4],   value:26,  strength:0.8,  body:'#e8b26a', fin:'#c96f4a', glow:true},
  {name:'Brine Carp',       rarity:'uncommon', spots:{reeds:8,pier:12,deep:12},  kg:[1.2,3.6],   value:24,  strength:0.95, body:'#b08d57', fin:'#8a6a3e'},
  {name:'Velvet Koi',       rarity:'rare',     spots:{reeds:2,pier:6,deep:7},    kg:[1.5,4.2],   value:55,  strength:1.05, body:'#f2e3d5', fin:'#d95f4b', patches:true},
  {name:'Storm Pike',       rarity:'rare',     spots:{reeds:1,pier:6,deep:9},    kg:[2.0,5.5],   value:62,  strength:1.3,  body:'#5f7f8c', fin:'#3e5a66', long:true},
  {name:'Moonfin Sturgeon', rarity:'epic',     spots:{reeds:0,pier:2,deep:5},    kg:[4.0,9.0],   value:130, strength:1.55, body:'#7d8fb0', fin:'#e8eefc', glow:true, long:true},
  {name:'Dusk Leviathan',   rarity:'legendary',spots:{reeds:0,pier:0,deep:1.2},  kg:[9.0,16.0],  value:320, strength:1.9,  body:'#4a5a8c', fin:'#ffd166', glow:true, long:true},
  {name:'Cinder Eel',       rarity:'uncommon', spots:{reeds:2,pier:8,deep:12},  kg:[0.6,1.8],   value:30,  strength:0.9,  body:'#4a3a4a', fin:'#ff8a5c', glow:true, long:true},
  {name:'Glass Smelt',      rarity:'common',   spots:{reeds:20,pier:12,deep:5},  kg:[0.1,0.4],   value:6,   strength:0.4,  body:'#cfe8f2', fin:'#8fc3d9'},
  {name:'Bell Catfish',     rarity:'rare',     spots:{reeds:0,pier:5,deep:8},    kg:[2.5,6.0],   value:72,  strength:1.25, body:'#5a6a8c', fin:'#ffd166'},
  {name:'Aurora Salmon',    rarity:'epic',     spots:{reeds:0,pier:3,deep:6},    kg:[3.0,7.5],   value:150, strength:1.45, body:'#7fd8c3', fin:'#c99aff', glow:true},
  {name:'Thornback Ray',    rarity:'rare',     spots:{reeds:1,pier:4,deep:8},    kg:[2.0,5.0],   value:68,  strength:1.15, body:'#6a7a6a', fin:'#3e4a3e'},
  {name:'Copper Bream',     rarity:'common',   spots:{reeds:16,pier:16,deep:8},  kg:[0.4,1.1],   value:10,  strength:0.55, body:'#c98a4a', fin:'#8a5a2e'},
  {name:'Mist Herring',     rarity:'common',   spots:{reeds:14,pier:18,deep:9},  kg:[0.2,0.6],   value:7,   strength:0.45, body:'#b8c7d9', fin:'#7e97ad'},
  {name:'Starlight Gar',    rarity:'epic',     spots:{reeds:0,pier:2,deep:5},    kg:[3.5,8.0],   value:165, strength:1.6,  body:'#3a4a7a', fin:'#ffe9b0', glow:true, long:true},
  {name:'Amber Ide',        rarity:'uncommon', spots:{reeds:7,pier:13,deep:11},  kg:[0.9,2.6],   value:28,  strength:0.85, body:'#e0a458', fin:'#b85c5e'},
  {name:'Frost Perch',      rarity:'uncommon', spots:{reeds:6,pier:12,deep:13},  kg:[0.7,2.0],   value:27,  strength:0.8,  body:'#a8d8f0', fin:'#5a8cb8'},
  {name:'Gilded Tench',     rarity:'rare',     spots:{reeds:2,pier:5,deep:6},    kg:[1.8,4.5],   value:80,  strength:1.1,  body:'#d9b84a', fin:'#8a6a1e', patches:true},
  {name:'Eclipse Koi',      rarity:'legendary',spots:{reeds:0,pier:1,deep:1.0},  kg:[6.0,12.0],  value:380, strength:1.85, body:'#2a2a4a', fin:'#ffd166', glow:true, patches:true},
  {name:'Old Boot',         rarity:'junk',     spots:{reeds:5,pier:5,deep:3},    kg:[0.6,0.9],   value:1,   strength:0.25, body:'#6d5540', fin:'#54402e', junk:'boot'},
  {name:'Sunken Locket',    rarity:'junk',     spots:{reeds:1,pier:2,deep:2},    kg:[0.05,0.1],  value:45,  strength:0.2,  body:'#ffd166', fin:'#c9962e', junk:'locket'},
];
const SHOP = [
  {id:'shrimp', name:'River Shrimp', price:30,  desc:'Bites sooner, rarer fish notice you. (bait)'},
  {id:'glow',   name:'Glow Lure',    price:75,  desc:'The deep fish cannot resist it. (bait)'},
  {id:'line',   name:'Braided Line', price:55,  desc:'Tension builds 35% slower. Fewer snaps.'},
  {id:'rod',    name:'Supple Rod',   price:65,  desc:'Reels 40% faster, gentler on the line.'},
  {id:'charm',  name:'Lucky Charm',  price:90,  desc:'Rare fish are drawn to your hook.'},
  {id:'net',    name:'Landing Net',  price:60,  desc:'Lands a tired fish from 6 m out. No last-second slips.'},
  {id:'compass',name:'Tide Compass', price:70,  desc:'Reads the moon tide: the sweet water runs wider.'},
  {id:'moonstone',name:'Moonstone',  price:110, desc:'Halves the moon tide drag. Legends notice you.'},
];
