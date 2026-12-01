(function(root){
const clamp=x=>Math.max(0,Math.min(255,x));
const matrices={normal:[[1,0,0],[0,1,0],[0,0,1]],gray:[[.2126,.7152,.0722],[.2126,.7152,.0722],[.2126,.7152,.0722]],deutan:[[.367,.861,-.228],[.280,.673,.047],[-.012,.043,.969]],protan:[[.152,1.053,-.205],[.115,.786,.099],[-.004,-.048,1.052]]};
function transform(rgb,mode){return matrices[mode].map(row=>Math.round(clamp(row.reduce((s,v,i)=>s+v*rgb[i],0))))}
function distance(a,b){return Math.hypot(...a.map((v,i)=>v-b[i]))/441.673}
function features(a,b){return ['normal','gray','deutan','protan'].map(m=>distance(transform(a,m),transform(b,m)))}
function rng(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
function data(seed,n){const r=rng(seed);return Array.from({length:n},()=>{const a=Array.from({length:3},()=>Math.floor(r()*256)),b=Array.from({length:3},()=>Math.floor(r()*256));const x=features(a,b),label= Math.min(...x.slice(1))<.13?1:0;return {a,b,x,label}})}
const sigmoid=z=>1/(1+Math.exp(-z));
function train(rows){let w=[0,0,0,0,0];for(let e=0;e<180;e++){let g=[0,0,0,0,0];for(const {x,label} of rows){const v=[1,...x],err=sigmoid(v.reduce((s,t,i)=>s+t*w[i],0))-label;v.forEach((t,i)=>g[i]+=err*t)}w=w.map((v,i)=>v-1.4*g[i]/rows.length)}return w}
const w=train(data(981,1500));
function predict(x){return sigmoid([1,...x].reduce((s,v,i)=>s+v*w[i],0))}
function benchmark(){let tp=0,tn=0,fp=0,fn=0;const rows=data(92017,300);for(const row of rows){const p=predict(row.x)>=.5;if(p&&row.label)tp++;else if(p)fp++;else if(row.label)fn++;else tn++}return {tp,tn,fp,fn,n:rows.length,accuracy:(tp+tn)/rows.length,recall:tp/(tp+fn),precision:tp/(tp+fp)}}
function checkText(q,options,key){const result=[];const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ');const vals=options.filter(v=>v.trim()).map(norm);if(q.trim().length<12)result.push('Soru metni eksik veya çok kısa.');if(new Set(vals).size!==vals.length)result.push('Tekrarlanan seçenekler var.');if(vals.length<2)result.push('En az iki seçenek gerekli.');if(key<1||key>options.length||!options[key-1]?.trim())result.push('Cevap anahtarı geçerli bir seçeneği göstermiyor.');if(/(yukarıdaki|aşağıdaki|şekilde|grafikte|tablodaki|above|below|figure|diagram)/i.test(q))result.push('Görsel veya tablo referansını öğretmen doğrulamalı.');if(/(her zaman|asla|always|never)/i.test(q))result.push('Mutlak ifade: istisnaları kontrol edin.');return result}
const api={transform,features,predict,benchmark,checkText};if(typeof module!=='undefined')module.exports=api;else root.FairExam=api;
})(globalThis);
