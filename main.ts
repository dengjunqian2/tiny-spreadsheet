import{readFileSync as R,writeFileSync as W,mkdirSync as M}from'fs';
const E=x=>({e:x}),e=v=>v&&v.e,K=(c,r)=>r*26+c;
const NR=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i;
const N=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v===null?0:e(v)?v:((s)=>NR.test(s)?+s.replace('%','')/(s.at(-1)=='%'?100:1):E('#VALUE!'))(v.trim());
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):e(v)?v:''+ +v.toPrecision(15);
const U=v=>e(v)?v:typeof v=='string'?(v=v.toLowerCase())=='true'?true:v=='false'?false:E('#VALUE!'):v===null?false:typeof v=='boolean'?v:v!==0;
const ck=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v.toLowerCase();
const C=(a,b)=>{const x=ck(a),y=ck(b);return x<y?-1:x>y?1:0};
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false,q=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const V=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const x=q(a),y=q(b);return x!=y?x<y?-1:1:C(a,b)};
const O=(o,c)=>({'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0})[o];
const J=s=>{s=s.replace(/\$/g,'');return K(s.charCodeAt(0)-65,+s.slice(1))};
const L=s=>{const t=[];let m;const re=/\s|"(?:[^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|\d+\.?\d*|\.\d+|<>|<=|>=|./g;while(m=re.exec(s)){const x=m[0];if(x<=' ')continue;if(x[0]=='"')t.push(['s',x.slice(1,-1).replaceAll('""','"')]);else if(/[\d.]/.test(x[0]))t.push(['n',+x]);else if(/\d/.test(x))t.push(['r',x.toUpperCase()]);else if(/[A-Za-z]/.test(x[0]))t.push(['w',x.toUpperCase()]);else t.push(['o',x])}return t};
const P=s=>{const t=L(s);let p=0;const k=()=>t[p],n=()=>t[p++],op=(...a)=>k()&&k()[0]=='o'&&a.includes(k()[1]);
 const pr=()=>{const x=n();if('ns'.includes(x[0]))return x;if(x[0]=='r'){const a=J(x[1]);if(op(':')){n();return['g',a,J(n()[1])]}return['r',a]}if(x[0]=='w'){const w=x[1];if(w=='TRUE'||w=='FALSE')return['b',+(w=='TRUE')];if(op('(')){n();const a=[];while(!op(')')){if(a.push(cm()),op(','))n();else break}n();return['c',w,a]}return['x']}if(x[0]=='o'&&x[1]=='('){const v=cm();n();return v}throw 0};
 const sg=()=>{let l=op('-','+')?['u',n()[1],sg()]:pr();while(op('%')){n();l=['%',l]}return l};
 const bl=(d,o)=>()=>{let l=d();while(k()&&k()[0]=='o'&&o.includes(k()[1][0])){const x=n()[1];l=['2',x,l,d()]}return l};
 const pw=bl(sg,'^'),mu=bl(pw,'*/'),ad=bl(mu,'+-'),ct=bl(ad,'&'),cm=bl(ct,'=<>');return cm()};
const S=n=>{if(n[0]!='g'&&n[0]!='r')return null;const a=n[1],b=n[0]=='r'?n[1]:n[2],p=a%26,q=(a/26)|0,u=b%26,v=(b/26)|0,c1=p<u?p:u,r1=q<v?q:v,c2=p>u?p:u,r2=q>v?q:v,o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(K(c,r));return[o,c1,r1,c2,r2]};
const Q=(v,vs,ty)=>{let b=-1,i=-1;for(const c of vs){i++;if(c===null||e(c)||typeof c!==typeof v)continue;const d=C(c,v);if(ty==0){if(d==0)return i}else if(d*ty<=0)b=i;else break}return b};
const H=(o,l,r)=>{if(o=='&'){const a=T(l),b=T(r);if(e(a))return a;return e(b)?b:a+b}if('=<>'.includes(o[0])){if(e(r))return r;return O(o,V(l,r))}const a=N(l),b=N(r);if(e(a))return a;if(e(b))return b;if(o=='/'&&b==0)return E('#DIV/0!');if(o=='^'&&a==0&&b<=0)return b==0?E('#NUM!'):E('#DIV/0!');const x=[a+b,a-b,a*b,a/b,Math.pow(a,b)]['+-*/^'.indexOf(o)];return isFinite(x)?x:E('#NUM!')};
const run=id=>{
 const cells={},forms=[];
 for(const ln of R('/input/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const p=ln.split('\t'),ct=p[1],k=J(p[0]);if(ct[0]=='='){cells[k]={f:ct.slice(1)};forms.push(k);continue}cells[k]={v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}}
 const fs=new Set(forms);for(const k of forms){const c=cells[k];c.a=P(c.f)}
 const X=(n,s)=>{const c=S(n);if(c){for(const x of c[0])if(fs.has(x))s.add(x);return}const t=n[0];if(t=='%')X(n[1],s);else if(t=='u')X(n[2],s);else if(t=='2'){X(n[2],s);X(n[3],s)}else if(t=='c')for(const a of n[2])X(a,s)};
 const cyc=new Set(),reach=(a,b,s)=>{const g=new Set();X(cells[a].a,g);for(const x of g){if(x==b)return 1;if(!s.has(x)){s.add(x);if(reach(x,b,s))return 1}}return 0};
 for(const k of forms)if(reach(k,k,new Set([k])))cyc.add(k);
 const memo={};
 const cv=k=>{const c=cells[k];if(!c)return null;if(c.f===undefined)return c.v;let v=memo[k];if(v===undefined){v=cyc.has(k)?E('#CIRC!'):ev(c.a);memo[k]=v}return v};
 const an=n=>{const v=ev(n);if(e(v))return v;return N(v)};
 const ai=n=>{const x=an(n);return e(x)?x:Math.trunc(x)};
 const ev=n=>{const t=n[0];if('bns'.includes(t))return t=='b'?!!n[1]:n[1];if(t=='r')return cv(n[1]);if(t=='g')return E('#VALUE!');if(t=='x')return E('#NAME?');if(t=='%'){const x=an(n[1]);return e(x)?x:x/100}if(t=='u'){if(n[1]=='+')return ev(n[2]);const x=an(n[2]);return e(x)?x:-x}if(t=='2'){const l=ev(n[2]);if(e(l))return l;return H(n[1],l,ev(n[3]))}return cl(n[1],n[2])};
 const cl=(f,a)=>{
  switch(f){
  case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':case 'COUNT':{let s=0,c=0,mn=1/0,mx=-1/0,n=0;const ad=x=>{s+=x;c++;n++;mn=x<mn?x:mn;mx=Math.max(mx,x)};for(const g of a){const cs=S(g);if(cs)for(const k of cs[0]){const v=cv(k);if(e(v)&&f[0]!='C')return v;if(typeof v=='number')ad(v)}else if(f=='COUNT'){const v=ev(g);if(v!==null&&!e(N(v)))n++}else{const x=an(g);if(e(x))return x;ad(x)}}if(f=='COUNT')return n;if(f=='SUM')return isFinite(s)?s:E('#NUM!');if(f=='AVERAGE'){if(!c)return E('#DIV/0!');const x=s/c;return isFinite(x)?x:E('#NUM!')}return c?f=='MIN'?mn:mx:0}
  case 'CONCAT':{let o='';for(const g of a){const cs=S(g),vs=cs?cs[0]:[g];for(const x of vs){const v=cs?cv(x):ev(x),t=T(v);if(e(t))return t;o+=t}}return o}
  case 'IF':{if(a.length<2||a.length>3)return E('#VALUE!');const c=ev(a[0]);if(e(c))return c;const b=U(c);if(e(b))return b;return b?ev(a[1]):a.length>2?ev(a[2]):false}
  case 'VLOOKUP':{if(a.length<3||a.length>4)return E('#VALUE!');const v=ev(a[0]);if(e(v))return v;if(v===null)return E('#N/A');const t=S(a[1]);if(!t)return E('#VALUE!');const cn=ai(a[2]);if(e(cn))return cn;const ap=a.length>3?U(ev(a[3])):true;if(e(ap))return ap;if(cn<1)return E('#VALUE!');const w=t[3]-t[1]+1;if(cn>w)return E('#REF!');const ix=Q(v,t[0].filter((_,i)=>!(i%w)).map(cv),ap?1:0);return ix<0?E('#N/A'):cv(K(t[1]+cn-1,t[2]+ix))}
  case 'INDEX':{if(a.length<2||a.length>3)return E('#VALUE!');const t=S(a[0]);if(!t)return E('#VALUE!');const h=t[4]-t[2]+1,w=t[3]-t[1]+1;const x=ai(a[1]);if(e(x))return x;let rv=x,cv2=a.length>2?ai(a[2]):1;if(e(cv2))return cv2;if(a.length==2&&h==1&&w>1){cv2=x;rv=1}if(rv<1||cv2<1)return E('#VALUE!');if(rv>h||cv2>w)return E('#REF!');return cv(K(t[1]+cv2-1,t[2]+rv-1))}
  case 'MATCH':{if(a.length<2||a.length>3)return E('#VALUE!');const v=ev(a[0]);if(e(v))return v;if(v===null)return E('#N/A');const t=S(a[1]);if(!t)return E('#VALUE!');const x=a.length>2?ai(a[2]):1;if(e(x))return x;const ty=x>0?1:x<0?-1:0,h=t[4]-t[2]+1,w=t[3]-t[1]+1;if(h>1&&w>1)return E('#N/A');const ix=Q(v,t[0].map(cv),ty);return ix<0?E('#N/A'):ix+1}
  case 'LEFT':case 'RIGHT':{if(a.length<1||a.length>2)return E('#VALUE!');const v=ev(a[0]);if(e(v))return v;const s=T(v);if(e(s))return s;const n=a.length>1?ai(a[1]):1;if(e(n))return n;if(n<0)return E('#VALUE!');return f=='LEFT'?s.slice(0,n):n==0?'':s.slice(-n)}
  case 'LEN':{if(a.length-1)return E('#VALUE!');const v=ev(a[0]);if(e(v))return v;const s=T(v);return e(s)?s:s.length}
  case 'DATE':{if(a.length-3)return E('#VALUE!');const y=ai(a[0]);if(e(y))return y;const m=ai(a[1]);if(e(m))return m;const d=ai(a[2]);if(e(d))return d;if(y<1900||y>9999)return E('#NUM!');const s=Date.UTC(y,m-1,d)/864e5+25569;return !isFinite(s)||s<61||s>2958465?E('#NUM!'):s}
  case 'YEAR':case 'MONTH':case 'DAY':{if(a.length-1)return E('#VALUE!');const v=ev(a[0]);if(e(v))return v;const n=N(v);if(e(n))return n;const s=Math.floor(n);if(s<61||s>2958465)return E('#NUM!');const q=new Date((s-25569)*864e5);return f=='YEAR'?q.getUTCFullYear():f=='MONTH'?q.getUTCMonth()+1:q.getUTCDate()}
  default:return E('#NAME?')}}
 const out=[];for(const k of forms){const v=cv(k);out.push(String.fromCharCode(65+k%26)+(k/26|0)+'\t'+(v===null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e))}
 const o='/output/'+id;M(o,{recursive:!!1});W(o+'/values.txt',out.join('\n')+'\n')};
for(let i=1;i<11;i++)run('i0'+(i<10?0:'')+i);
