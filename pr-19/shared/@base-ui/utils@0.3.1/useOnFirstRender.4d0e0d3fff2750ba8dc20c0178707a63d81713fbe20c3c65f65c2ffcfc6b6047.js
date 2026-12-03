import{useRef}from"react";function useOnFirstRender(e){const r=useRef(!0);r.current&&(r.current=!1,e())}export{useOnFirstRender};
