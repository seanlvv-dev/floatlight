const {lines,repair,glyph}=require('./thread.js'),assert=require('node:assert/strict');
let q=271828;
const rand=()=>((q=(Math.imul(q,1664525)+1013904223)>>>0)/2**32);
function independent(a,k){
 const run=RegExp('0{'+(k+1)+',}|1{'+(k+1)+',}');
 return !a.concat(a[0].map((_,i)=>a.map(r=>r[i]))).some(r=>run.test(r.join('')));
}
let tests=0;
for(let k=3;k<=8;k++)for(let p=0;p<38;p++){
 const w=1+(rand()*21|0),h=1+(rand()*21|0);
 const a=p<4?glyph(['Plain','Braid','Hills','Star'][p]):Array.from({length:h},()=>Array.from({length:w},()=>+(p===4||p!==5&&rand()<.38)));
 const initial=JSON.stringify(a),b=repair(a,k);
 assert.equal(!lines(a,k).length,independent(a,k));
 assert.ok(independent(b,k));assert.equal(initial,JSON.stringify(a));assert.deepEqual(repair(b,k),b);
 assert.equal(b[0].length,a[0].length);assert.equal(b.length,a.length);tests++;
}
assert.throws(()=>repair([[0,1],[0]],4));assert.throws(()=>repair([[1,1]],2));
assert.equal(lines([[0,0,0,0]],3).length,1);assert.equal(lines([[1],[1],[1],[1]],3).length,1);
const g=glyph('Star'),b=repair(g,4);
console.log('PASS',tests,'seeded and preset drafts; two malformed inputs rejected; exact boundary/axis tests passed.');
console.log('Star / 4:',lines(g,4).length,'runs before;',lines(b,4).length,'after;',b.flat().filter((x,i)=>g.flat()[i]!==x).length,'cells changed.');
