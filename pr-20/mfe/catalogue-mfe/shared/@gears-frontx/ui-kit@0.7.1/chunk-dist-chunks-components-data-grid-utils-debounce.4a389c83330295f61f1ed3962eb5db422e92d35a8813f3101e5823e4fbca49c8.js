function d(e,o){let t,i,n;function u(){const o=i;return t=void 0,i=void 0,o&&(n=e(...o)),n}function r(...e){return i=e,clearTimeout(t),t=setTimeout(u,o),n}return r.cancel=()=>{clearTimeout(t),t=void 0,i=void 0},r.flush=()=>void 0===t?n:(clearTimeout(t),u()),r}export{d};
export{d as debounce};
