function mergeCleanups(...e){return()=>{for(let n=0;n<e.length;n+=1){const r=e[n];r&&r()}}}export{mergeCleanups};
