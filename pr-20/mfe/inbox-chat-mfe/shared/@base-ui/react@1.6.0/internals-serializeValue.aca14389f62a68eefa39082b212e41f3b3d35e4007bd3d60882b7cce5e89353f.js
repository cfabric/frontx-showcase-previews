function serializeValue(r){if(null==r)return"";if("string"==typeof r)return r;try{return JSON.stringify(r)}catch{return String(r)}}export{serializeValue};
