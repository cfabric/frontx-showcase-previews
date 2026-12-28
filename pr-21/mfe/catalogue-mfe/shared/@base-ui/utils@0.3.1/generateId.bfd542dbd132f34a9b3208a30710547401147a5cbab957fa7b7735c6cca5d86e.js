let counter=0;function generateId(e){return counter+=1,`${e}-${Math.random().toString(36).slice(2,6)}-${counter}`}export{generateId};
