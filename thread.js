/* Floatlight: an interlacement matrix has 1 = warp above and 0 = weft above.
   A long run of either value in either axis is a float for one of the faces. */
'use strict';
function assertMatrix(a,k) {
 if(!Number.isInteger(k)||k<3||k>8||!Array.isArray(a)||!a.length||!a[0].length||
  a.some(row=>!Array.isArray(row)||row.length!==a[0].length||row.some(x=>x!==0&&x!==1))) throw new Error('Use a rectangular binary draft and a 3–8 thread limit.');
}
function lines(a,k) {
 assertMatrix(a,k);
 const m=a.length,n=a[0].length,out=[];
 for(let dir=0;dir<=1;dir++) for(let j=0;j<(dir?n:m);j++){
  let u=0, prev=-1;
  for(let i=0;i<=(dir?m:n);i++){
   const v=dir?a[i]?.[j]:a[j]?.[i];
   if(v!==prev){
    if(i-u>k)out.push({dir,j,u,end:i,v:prev,len:i-u});
    u=i;prev=v;
   }
  }
 }
 return out;
}
function affected(a,y,x,k){
 for(const [dy,dx] of [[0,1],[1,0]]){
  let run=1;
  for(const step of [1,-1])for(let i=1;a[y+step*dy*i]?.[x+step*dx*i]===a[y][x];i++)run++;
  if(run>k)return true;
 }
 return false;
}
function repair(a,k){
 assertMatrix(a,k);
 const m=a.length,n=a[0].length,p=2*Math.floor((k+1)/2);
 if(!lines(a,k).length)return a.map(r=>r.slice());
 let best,score=Infinity;
 const order=Array.from({length:m*n},(_,i)=>[Math.floor(i/n),i%n]);
 // Via even-period paired guard rails every p-long section contains both values.
 for(let sy=0;sy<p;sy++)for(let sx=0;sx<p;sx++)for(let bit=0;bit<2;bit++)for(let pass=0;pass<2;pass++){
   const b=a.map((r,y)=>r.map((v,x)=>(x+sx)%p<2||(y+sy)%p<2?(x+y+bit)%2:v));
   const flip=order.filter(([y,x])=>b[y][x]!==a[y][x]);let delta=flip.length;
   if(pass)flip.reverse();
   for(const [y,x] of flip){
    b[y][x]=a[y][x];
    if(affected(b,y,x,k))b[y][x]^=1;else delta--;
   }
   if(delta<score){score=delta;best=b;}
 }
 // Never offer a repair without the independent scanner passing.
 if(lines(best,k).length)throw new Error('Repair failed its independent float scan.');
 return best;
}
function glyph(name,N=20){
 return Array.from({length:N},(_,y)=>Array.from({length:N},(_,x)=>{
   const u=(x+.5)*2/N-1,v=(y+.5)*2/N-1;
   if(name==='Braid')return +(Math.cos((x-y)*.81)*Math.sin((x+y)*.51)>.03);
   if(name==='Hills')return +(v>.32*Math.sin(7*u)+.21*Math.sin(3*u)&&v<.7||Math.hypot(u-.38,v+.56)<.24);
   if(name==='Plain')return (x+y)%2;
   const s=(Math.abs(u)+Math.abs(v));
   return +(s<.28||s>.43&&s<.82||s>1.04&&s<1.22||s>1.57);
 }));
}
if(typeof module!=='undefined')module.exports={lines,repair,glyph};
