function flatten(t,r=1){const n=[],o=Math.floor(r),e=(t,r)=>{for(let a=0;a<t.length;a++){const f=t[a];Array.isArray(f)&&r<o?e(f,r+1):n.push(f)}};return e(t,0),n}export{flatten};
