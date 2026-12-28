import{useState,useCallback}from"react";function useForcedRerendering(){const[,e]=useState({});return useCallback(()=>{e({})},[])}export{useForcedRerendering};
