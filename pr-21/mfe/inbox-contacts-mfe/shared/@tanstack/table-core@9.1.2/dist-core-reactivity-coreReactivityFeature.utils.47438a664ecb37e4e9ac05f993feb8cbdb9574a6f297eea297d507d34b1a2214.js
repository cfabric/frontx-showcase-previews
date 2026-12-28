function atomToStore(t){const e=t;return Object.defineProperty(t,"state",{get:()=>t.get()}),"set"in t&&(e.setState=t.set.bind(t)),e}export{atomToStore};
