import{globSync as d,readFileSync as r,writeFileSync as w}from'fs'
let[f]=d('/input/*'),k=s=>s.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))
w(f.replace(/in/g,'out'),(''+r(f)).match(/.+/g).sort((a,b)=>(k(a)>k(b))-(k(a)<k(b))).join`\n`+'\n')
