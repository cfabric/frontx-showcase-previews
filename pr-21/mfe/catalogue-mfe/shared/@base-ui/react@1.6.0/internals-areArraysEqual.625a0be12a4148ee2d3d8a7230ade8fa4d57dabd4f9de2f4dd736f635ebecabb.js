function areArraysEqual(r,e,a=(r,e)=>r===e){return r.length===e.length&&r.every((r,n)=>a(r,e[n]))}export{areArraysEqual};
