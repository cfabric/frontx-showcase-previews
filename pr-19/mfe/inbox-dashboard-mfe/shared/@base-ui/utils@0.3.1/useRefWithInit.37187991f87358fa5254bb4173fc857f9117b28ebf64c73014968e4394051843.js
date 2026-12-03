import{useRef}from"react";const UNINITIALIZED={};function useRefWithInit(I,e){const t=useRef(UNINITIALIZED);return t.current===UNINITIALIZED&&(t.current=I(e)),t}export{useRefWithInit};
