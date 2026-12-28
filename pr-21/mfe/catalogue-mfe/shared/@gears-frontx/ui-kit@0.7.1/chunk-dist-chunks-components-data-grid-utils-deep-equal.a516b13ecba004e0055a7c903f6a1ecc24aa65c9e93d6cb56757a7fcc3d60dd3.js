function n(n){return n===Object(n)}function i(t,e){if(t===e)return!0;if(!n(t)||!n(e))return t===e;if(Object.keys(t).length!==Object.keys(e).length)return!1;for(const n in t)if(!(n in e)||!i(t[n],e[n]))return!1;return!0}export{i};
export{i as isDeepEqual};
