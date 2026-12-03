function stringifyLocale(r){return Array.isArray(r)?r.map(r=>stringifyLocale(r)).join(","):null==r?"":String(r)}export{stringifyLocale as s};
export{stringifyLocale as "stringifyLocale"};