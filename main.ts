import{mkdirSync as K,readdirSync as L,readFileSync as F,writeFileSync as W}from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const ER=c=>({e:c}),V=ER('#VALUE!'),N=ER('#N/A'),U=ER('#NUM!'),M=ER('#NAME?'),H=ER('#DIV/0!'),Y=ER('#REF!');
const isE=v=>v?.e,fin=x=>Number.isFinite(x)?x:U;
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){let t=[...s.matchAll(TK)],i=0;
const is=v=>t[i]?.[5]==v;
const ops=['= <> < > <= >=','&','+ -','* /','^'].map(s=>s.split(' '));
const ex=d=>{let a=d<5?ex(d+1):pc();while(d<5&&ops[d].includes(t[i]?.[5]))a=['b',t[i++][5],a,ex(d+1)];return a;};
const pr=()=>{let x=t[i++];if(!x)throw 0;
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let[a,b]=x[3].replace(/\$/g,'').split(':').map(q=>[q.charCodeAt(0)-64,+q.slice(1)]);
return b?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['g',...a,...a];}
if(x[4]){let w=x[4].toUpperCase();
if(is('(')){i++;let g=[];while(!is(')')){g.push(ex(0));if(!is(','))break;i++;}i++;return['f',w,g];}
return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w];}
if(x[5]=='('){let e=ex(0);i++;return e;}
throw 0;};
const un=()=>is('-')||is('+')?['u',t[i++][5],un()]:pr();
const pc=()=>{let a=un();while(is('%')){i++;a=['p','%',a];}return a;};
return ex(0);}

const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v=='number'?v:v==null?0:isE(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v));
const tx=v=>typeof v=='string'?v:v==null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:isE(v)?v:v==null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:V)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{a=a??B[rk(b)];b=b??B[rk(a)];let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const B=[0,'',false];
let S=new Map();
const cv=(c,r)=>{let x=S.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.z)return ER('#CIRC!');if(x.v===undefined){let v=ev(x.a);x.v=v===null?0:v;}return x.v;};
const rc=a=>a[0]=='g'?a:null;
const cellsOf=(q,e=q[3])=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=e;c++)o.push(cv(c,r));return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||isE(x)||rk(x)!=rk(v))continue;let o=ord(x,v);if(t==0){if(!o)return k;}else if(o*t<=0)f=k;else break;}return f;};
const gi=x=>{let v=tn(ev(x));return isE(v)?v:Math.trunc(v);};
const cnt=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const nums=a=>{let o=[];for(let x of a){let q=rc(x);if(q)for(let v of cellsOf(q)){if(isE(v))return v;typeof v=='number'&&o.push(v);}else{let v=tn(ev(x));if(isE(v))return v;o.push(v);}}return o;};
const sd=(a,l)=>{if(!cnt(a,1,2))return V;let t=tx(ev(a[0]));if(isE(t))return t;let n=a.length==2?gi(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{if(!cnt(a,1,1))return V;let n=tn(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k];};

const rs=x=>x.reduce((s,y)=>s+y,0);
const mm=(a,h)=>{let x=nums(a);if(isE(x))return x;let m=x.length?x[0]:0;for(let y of x)if(h?y>m:y<m)m=y;return m;};
const FN={
SUM:a=>{let x=nums(a);return isE(x)?x:fin(rs(x));},
AVERAGE:a=>{let x=nums(a);return isE(x)?x:x.length?fin(rs(x)/x.length):H;},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cellsOf(q))typeof v=='number'&&n++;continue;}let v=ev(x);if(v===+v||typeof v=='boolean')n++;else if(typeof v=='string'&&tn(v)!==V)n++;}return n;},
IF:a=>{if(!cnt(a,2,3))return V;let c=tb(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(!cnt(a,3,4))return V;let v=ev(a[0]);if(isE(v))return v;if(v==null)return N;let q=rc(a[1]);if(!q)return V;let c=gi(a[2]);if(isE(c))return c;let p=a.length==4?tb(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return Y;let k=lk(v,cellsOf(q,q[1]),p?1:0);return k<0?N:cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(!cnt(a,2,3))return V;let q=rc(a[0]);if(!q)return V;let r=gi(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=gi(a[2]);if(isE(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Y;return cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(!cnt(a,2,3))return V;let v=ev(a[0]);if(isE(v))return v;if(v==null)return N;let q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=gi(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return N;let k=lk(v,cellsOf(q),t);return k<0?N:k+1;},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?cellsOf(q):[ev(x)]){let t=tx(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cnt(a,1,1))return V;let t=tx(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{if(!cnt(a,3,3))return V;let p=a.map(gi);for(let v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return U;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:U;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{
if(o=='&'){let s=tx(a);if(isE(s))return s;let t=tx(b);return isE(t)?t:s+t;}
if('<=>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;let r=ord(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0;}
let x=tn(a);if(isE(x))return x;let y=tn(b);if(isE(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);
if(o=='/')return y==0?H:fin(x/y);
if(x==0)return y==0?U:y<0?H:0;
let p=Math.pow(x,y);return p!=p?U:fin(p);};
const ev=n=>{let k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[1]==n[3]&&n[2]==n[4]?cv(n[1],n[2]):V;
if(k=='n')return M;
if(k=='u'){let v=ev(n[2]);if(n[1]=='+')return v;let x=tn(v);return isE(x)?x:x==0?0:-x;}
if(k=='p'){let x=tn(ev(n[2]));return isE(x)?x:x/100;}
if(k=='f')return(FN[n[1]]||(()=>M))(n[2]);
return bn(n[1],ev(n[2]),ev(n[3]));};
const cl=(n,o)=>{let k=n[0];
if(k=='g'){for(let g of S.values())if(g.a&&g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);}
else if(k=='b'){cl(n[2],o);cl(n[3],o);}
else if(k=='u'||k=='p')cl(n[2],o);
else if(k=='f')for(let a of n[2])cl(a,o);};
function wb(t){S=new Map();
let o=[];
for(let l of t.split('\n')){if(!l)continue;let[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r};
if(s[0]=='='){x.a=P(s.slice(1));o.push([f,c,r]);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S.set(r*32+c,x);}
for(let f of S.values()){if(!f.a)continue;let s=new Set();cl(f.a,s);f.dp=s;}
for(let f of S.values()){if(!f.dp)continue;let s=new Set(f.dp),q=[...s];while(q.length){let v=q.pop();for(let w of v.dp)if(!s.has(w))s.add(w),q.push(w);}if(s.has(f))f.z=1;}
return o.map(([f,c,r])=>f+'\t'+fm(cv(c,r))+'\n').join('');}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v==0?0:v);
for(let d of L(I)){let p=O+'/'+d;K(p,{recursive:true}),W(p+'/values.txt',wb(F(I+'/'+d+'/workbook.txt','utf8')));}
