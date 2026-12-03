import{useState}from"react";function usePreviousValue(e){const[r,u]=useState({current:e,previous:null});return e!==r.current&&u({current:e,previous:r.current}),r.previous}export{usePreviousValue};
