import test from 'node:test';
import assert from 'node:assert/strict';
import {schemeCategory10,schemeSet3,schemePastel1,schemeBlues,schemeRdBu,schemePiYG,schemeSpectral,interpolateViridis,interpolatePlasma} from 'd3-scale-chromatic';
test('gallery palette cardinalities and interpolators',()=>{
 assert.deepEqual([schemeCategory10.length,schemeSet3.length,schemePastel1.length],[10,12,9]);
 for(const p of [schemeBlues,schemeRdBu,schemePiYG,schemeSpectral])assert.equal(p[7].length,7);
 for(const p of [interpolateViridis,interpolatePlasma])assert.notEqual(p(0),p(1));
});
