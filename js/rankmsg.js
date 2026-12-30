const g="\u{1F3E0}",d=["\u{1F947}","\u{1F948}","\u{1F949}"],x=t=>String(Math.round(+t||0)).replace(/\B(?=(\d{3})+(?!\d))/g,","),u=t=>String(t||"").replace(/[\s　]+/g,"");function B(t,e,o){const r=new Set(t&&t.members||[]),c=[];return(e||[]).filter(i=>i&&i.staff&&!i.retired&&r.has(i.uid)).forEach(i=>{const a=u(o&&o[i.uid])||u(i.nick);a&&!c.includes(a)&&c.push(a)}),c}const S=t=>(t||[]).map(u).filter(Boolean).map(e=>"@"+e).join(" "),k=t=>d[(t|0)-1]||"",E=(t,e)=>(t||[]).filter(o=>o.rank!=null&&o.rank<=e);function F({day:t,teams:e,people:o,staffOf:r,note:c,top:i}){const a=i||3,s=[];s.push(g+"\u5411\u4E0A\u30CF\u30A6\u30B9"+(t>0?t+"\u65E5\u76EE":"")+g);const l=E(e,a);l.length&&(s.push("\u25CB\u30C1\u30FC\u30DF\u30E9\u30F3\u30AD\u30F3\u30B0"),l.forEach(n=>s.push([k(n.rank)+n.team.name,S(r?r(n.team):[]),"\u4E00\u4EBA\u5F53\u305F\u308A\u30D4\u30B3 "+x(n.per)+"p"].filter(Boolean).join(`
`))));const m=E(o,a);m.length&&(s.push("\u25CB\u500B\u4EBA\u30E9\u30F3\u30AD\u30F3\u30B0"),m.forEach(n=>s.push([k(n.rank)+(n.nick||"\uFF08\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u306A\u3057\uFF09")+(n.team?"("+n.team.name+")":""),x(n.earned)+"p",S(r&&n.team?r(n.team):[])].filter(Boolean).join(`
`))));const p=String(c||"").trim();p&&s.push(p);let h="";return s.forEach((n,f)=>{h+=(f===0?"":n.startsWith("\u25CB")?`

`:s[f-1].startsWith("\u25CB")?`
`:`

`)+n}),h}function j(t,e,o){let r=String(t||"").replace(/\s+$/,"");return e=String(e||"").trim(),o=String(o||"").trim(),e&&r.endsWith(e)&&(r=r.slice(0,-e.length).replace(/\s+$/,"")),o?r+`

`+o:r}export{g as HOUSE,d as MEDAL,F as buildRankMessage,u as cleanName,x as fmtPico,S as mentionLine,B as staffNames,j as swapNote};
