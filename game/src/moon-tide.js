'use strict';
/* The moon drags the sweet water sideways every cast: read the tide or fish empty water. */
function moonTideShift(castsDone, owned){ const raw=((castsDone%5)-2)*7; return owned&&owned.moonstone?Math.round(raw/2):raw; }
function sweetZoneFor(spotDef, castsDone, owned){
  const shift=moonTideShift(castsDone,owned), wide=owned&&owned.compass?5:0;
  return [Math.max(2,spotDef.sweet[0]+shift-wide), Math.min(98,spotDef.sweet[1]+shift+wide)];
}
function moonTideLabel(castsDone, owned){ const sh=moonTideShift(castsDone,owned);
  return sh===0?'MOON TIDE slack — sweet water holds still':('MOON TIDE '+(sh>0?'dragging the sweet water FAR +'+sh:'pulling the sweet water NEAR '+sh)); }
