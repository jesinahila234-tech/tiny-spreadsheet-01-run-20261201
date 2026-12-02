const F=require('node:fs'),g=process.env.MAKEFUN_INPUT_DIR||'/input',h=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const[DV,VL,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
let b;
const e=v=>v&&typeof v=='object'&&typeof v.e=='string';
const J=x=>{if(isFinite(x))return x;throw NU};
const K=Math.trunc;
const Y=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!='string')return typeof v=='number'?v:v===null?0:+v;const m=Y.exec(v);if(!m)throw VL;return+m[1]/(m[2]?100:1)};
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const B=v=>{if(typeof v!='string')return typeof v=='boolean'?v:v===null?false:v!==0;v=v.toUpperCase();if(v!=='TRUE'&&v!=='FALSE')throw VL;return v==='TRUE'};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const O=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const c=R(a),d=R(b);if(c!==d)return c<d?-1:1;if(c===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||R(x)!==R(v))continue;const o=O(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(!t)return k;f=k}else if(t)break}return f};
const G=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const k=s=>{const o=[];let i=0;while(i<s.length){G.lastIndex=i;const m=G.exec(s);if(!m)break;i=G.lastIndex;if(m[1])o.push(+m[1]);else if(m[2])o.push(m[2].slice(1,-1).replaceAll('""','"'));else if(m[3]){const p=m[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);o.push(p[1]?[1,p[0][0],p[0][1],p[1][0],p[1][1]]:[0,...p[0]])}else if(m[4])o.push([2,m[4].toUpperCase()]);else o.push([5,m[5]])}return o};
const P=s=>{const T=k(s);let i=0;const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];const op=v=>T[i]&&T[i][0]===5&&T[i][1]===v&&(i++,1);const prim=()=>{const t=T[i++];if(typeof t!='object')return t;if(t[0]<2)return t;if(t[0]===2){if(op('(')){const a=[];if(!op(')')){do a.push(lv(0));while(op(','))}if(!op(')'))throw Error();return[3,t[1],a]}return t[1]==='TRUE'?true:t[1]==='FALSE'?false:t}if(t[1]==='('){const e=lv(0);if(!op(')'))throw Error();return e}};const un=()=>{if(op('-')||op('+'))return[5,T[i-1][1],un()];return prim()};const lv=d=>{let a=d===5?un():lv(d+1);if(d===5){while(op('%'))a=[6,a]}else while(T[i]&&T[i][0]===5&&LV[d].includes(T[i][1])){const o=T[i++][1];a=[4,o,a,lv(d+1)]}return a};return lv(0)};
const V=(c,r)=>{const x=b.get(r*32+c);if(!x)return null;if(!x.ast||x.i)return x.i?CI:x.v;if(x.v==null){try{x.v=E(x.ast)??0}catch(err){x.v=err.e?err:VL}}return x.v};
const w=(c,r)=>{const v=V(c,r);if(e(v))throw v;return v};
const y=n=>n&&typeof n=='object'&&n[0]<2?(n[0]?[n[1],n[2],n[3],n[4]]:[n[1],n[2],n[1],n[2]]):null;
const X=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const E=n=>{if(typeof n!='object')return n;switch(n[0]){case 0:return w(n[1],n[2]);case 1:throw VL;case 2:throw NM;case 3:{const f=A[n[1]];if(typeof f!='function')throw NM;return f(n[2])}case 4:return Z(n[1],E(n[2]),E(n[3]));case 5:{const v=E(n[2]);return n[1]==='+'?v:-N(v)||0}case 6:return N(E(n[1]))/100}};
const Z=(o,a,b)=>{if(o==='&')return T(a)+T(b);if(o.length>1||o==='='||o==='<'||o==='>'){const c=O(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}const u=N(a),w=N(b);if(o==='/'){if(!w)throw DV;return J(u/w)}if(o==='^'){if(!u&&!w)throw NU;if(!u&&w<0)throw DV;return J(Math.pow(u,w))}return J({'+':u+w,'-':u-w,'*':u*w}[o])};
const M=a=>{const o=[];for(const g of a){const q=y(g);if(q){for(const v of X(q)){if(e(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(N(E(g)))}return o};
const j=(a,l,h)=>{if(a.length<l||a.length>h)throw VL};
const s=(a,l)=>{j(a,1,2);const t=T(E(a[0]));const n=a.length===2?K(N(E(a[1]))):1;if(n<0)throw VL;return l?t.slice(0,n):t.slice(-n||1e9)};
const p=(a,k)=>{j(a,1,1);let n=Math.floor(N(E(a[0])));if(n<61||n>2958465)throw NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const A={
SUM:a=>J(M(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=M(a);if(!x.length)throw DV;return J(x.reduce((s,v)=>s+v,0)/x.length)},
MIN:a=>{const x=M(a);return x.length?x.reduce((s,v)=>s<v?s:v):0},
MAX:a=>{const x=M(a);return x.length?x.reduce((s,v)=>s>v?s:v):0},
COUNT:a=>{let n=0;for(const g of a){const q=y(g);if(q){for(const v of X(q))if(typeof v=='number')n++}else{let v;try{v=E(g)}catch{continue}if(typeof v!='string'&&v!==null)n++;else if(typeof v=='string'&&Y.test(v))n++}}return n},
IF:a=>{j(a,2,3);const c=B(E(a[0]));return c?E(a[1]):a.length===3?E(a[2]):false},
VLOOKUP:a=>{j(a,3,4);const v=E(a[0]);if(v===null)throw NA;const q=y(a[1]);if(!q)throw VL;const col=K(N(E(a[2])));const ap=a.length===4?B(E(a[3])):true;if(col<1)throw VL;if(col>q[2]-q[0]+1)throw RF;const k=L(v,X([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)throw NA;return w(q[0]+col-1,q[1]+k)},
INDEX:a=>{j(a,2,3);const q=y(a[0]);if(!q)throw VL;let row=K(N(E(a[1])));let col=1;if(a.length===3)col=K(N(E(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)throw VL;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)throw RF;return w(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{j(a,2,3);const v=E(a[0]);if(v===null)throw NA;const q=y(a[1]);if(!q)throw VL;const t=a.length===3?Math.sign(K(N(E(a[2])))):1;if(q[1]!==q[3]&&q[0]!==q[2])throw NA;const k=L(v,X(q),t);if(k<0)throw NA;return k+1},
CONCAT:a=>{let s='';for(const g of a){const q=y(g);for(const v of q?X(q):[E(g)]){if(e(v))throw v;s+=T(v)}}return s},
LEFT:a=>s(a,1),
RIGHT:a=>s(a,0),
LEN:a=>{j(a,1,1);return T(E(a[0])).length},
DATE:a=>{j(a,3,3);const p=[];for(const g of a)p.push(K(N(E(g))));const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)throw NU;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw NU;return s},
YEAR:a=>p(a,0),
MONTH:a=>p(a,1),
DAY:a=>p(a,2)};
const d=(t,Fm)=>{const s=new Set();const w=n=>{if(typeof n!='object')return;if(n[0]===0){const g=b.get(n[2]*32+n[1]);if(g&&g.ast)s.add(g)}else if(n[0]===1){for(const g of Fm)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g)}else for(const x of n)w(x)};w(t);return[...s]};
const H=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const u=v=>e(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):String(v??0);
for(let n=1;n<=10;n++){const id=n<10?'i00'+n:'i010';let out='';try{const txt=F.readFileSync(g+'/'+id+'/workbook.txt')+'';const cells=[];b=new Map();for(const line of txt.split('\n')){if(!line)continue;const[ref,ct]=line.split('\t');const c=ref.charCodeAt(0)-64,r=+ref.slice(1),f=ct[0]==='=';const cell={c,r,ref};if(f)cell.ast=P(ct.slice(1));else cell.v=H(ct);cells.push(cell);b.set(r*32+c,cell)}const Fm=cells.filter(x=>x.ast);for(const f of Fm)f.dp=d(f.ast,Fm);for(const f of Fm){const seen=new Set([f]),st=[...f.dp];while(st.length){const x=st.pop();if(x===f){f.i=true;break}if(!seen.has(x)){seen.add(x);st.push(...x.dp)}}}for(const cell of cells)if(cell.ast)out+=cell.ref+'\t'+u(V(cell.c,cell.r))+'\n'}catch{}F.mkdirSync(h+'/'+id,{recursive:true});F.writeFileSync(h+'/'+id+'/values.txt',out)}
