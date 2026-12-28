function uniqBy(n,t){const e=new Map;for(let r=0;r<n.length;r++){const o=n[r],s=t(o,r,n);e.has(s)||e.set(s,o)}return Array.from(e.values())}export{uniqBy};
