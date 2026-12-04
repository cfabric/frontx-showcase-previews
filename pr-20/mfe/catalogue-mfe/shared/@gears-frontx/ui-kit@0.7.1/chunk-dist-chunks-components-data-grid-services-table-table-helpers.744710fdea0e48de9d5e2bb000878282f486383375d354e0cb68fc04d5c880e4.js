function o(n){return"function"==typeof n?n():n}function i(n,t){return t.split(".").reduce((n,t)=>{if(null!=n&&"object"==typeof n)return n[t]},n)}function u(n,t){if(n.render||n.component)return;const r=n.key??n.id,e=r.includes(".")?i(t,r):t[r];return n.formatter?n.formatter(e):null!=e?String(e):""}export{i,o,u};
export{i as getNestedValue,u as resolveCellDisplayValue,o as resolveLabel};
