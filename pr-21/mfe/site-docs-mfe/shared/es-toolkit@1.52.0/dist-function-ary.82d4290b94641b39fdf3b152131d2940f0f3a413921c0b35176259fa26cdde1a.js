function ary(r,n){return function(...t){return r.apply(this,t.slice(0,n))}}export{ary};
