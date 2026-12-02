import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[_V,_D,_N,_R,_A,_M,_C]=['#VALUE!','#DIV/0!','#NUM!','#REF!','#N/A','#NAME?','#CIRC!'].map(Object);
const P=s=>{let m=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(s);return m?m[2]*32+m[1].charCodeAt()-65:0};
let G,F,Y,t,p;
const e=v=>v instanceof String;
const D=v=>Array.isArray(v)?v.length==1?V(v[0]):_V:v;
const N=v=>{v=D(v);if(typeof v!='string')return v==null?0:e(v)?v:+v;let s=v.trim(),d=s.endsWith('%');if(d)s=s.slice(0,-1).trim();return/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)?d?+s/100:+s:_V};
const T=v=>{v=D(v);return v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':e(v)?v:''+ +v.toPrecision(15)};
const B=v=>{v=D(v);if(typeof v!='string')return v==null?false:e(v)?v:!!v;let s=v.toLowerCase();return s=='true'?true:s=='false'?false:_V};
const R=v=>v==null?0:'nsb'.indexOf((typeof v)[0])+1;
const C=(a,b)=>{a=D(a);b=D(b);if(e(a))return a;if(e(b))return b;let x=R(a),y=R(b);if(!x)x=y,a=y==1?0:y==2?'':false;if(!y)y=x,b=x==1?0:x==2?'':false;if(x!=y)return x<y?-1:1;if(x==2)a=a.toLowerCase(),b=b.toLowerCase();return x==3?a==b?0:a?1:-1:a<b?-1:a>b?1:0};
const V=k=>{let c=G.get(k);if(typeof c!='function')return c;let v=Y.has(k)?_C:D(c());G.set(k,v);return v};
const cellsOf=d=>{let o=[];if(d.length<2)return d;for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)o.push(r*32+c);return o};
const RG=(r,s)=>{let a=r%32,b=r>>5,c=s%32,d=s>>5;return[a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d]};
const L=(v,ks,y)=>{let b=-1;for(let i=0;i<ks.length;i++){let w=V(ks[i]);if(w==null||e(w)||typeof w!=typeof v)continue;let c=C(w,v);if(!y){if(!c)return i}else{if(c*y>0)break;b=i}}return b};
const agg=(a,i,f,g)=>{let s=i,c=0;for(let x of a){let v=x();if(Array.isArray(v)){for(let k of cellsOf(v)){let w=V(k);if(e(w))return w;if(typeof w=='number')s=f(s,w),c++}}else{let n=N(v);if(e(n))return n;s=f(s,n),c++}}return g(s,c)};
const CNT=a=>{let n=0;for(let x of a){let v=x();if(Array.isArray(v)){for(let k of cellsOf(v))if(typeof V(k)=='number')n++}else if(v!=null&&!e(N(v)))n++}return n};
const CC=a=>{let s='',w;for(let x of a){let v=x();if(Array.isArray(v)){for(let k of cellsOf(v)){w=T(V(k));if(e(w))return w;s+=w}}else{w=T(v);if(e(w))return w;s+=w}}return s};
const IA=(a,i)=>{let n=N(a[i]());return e(n)?n:Math.trunc(n)};
const DM=t=>t.length==1?[1,1,t[0]%32,t[0]>>5]:[t[3]-t[1]+1,t[2]-t[0]+1,t[0],t[1]];
const LR=(a,d)=>{if(a.length>2||!a.length)return _V;let s=T(a[0]());if(e(s))return s;let n=a.length>1?IA(a,1):1;if(e(n))return n;if(n<0)return _V;return d?s.slice(Math.max(0,s.length-n)):s.slice(0,n)};
const YMD=(a,w)=>{if(a.length!=1)return _V;let n=N(a[0]());if(e(n))return n;if(n<61||n>2958465)return _N;let d=new Date(-2209161600000+(n|0)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][w]};
const FD={
SUM:a=>agg(a,0,(x,y)=>x+y,(s,c)=>isFinite(s)?s:_N),
AVERAGE:a=>agg(a,0,(x,y)=>x+y,(s,c)=>c?isFinite(s)?s/c:_N:_D),
MIN:a=>agg(a,Infinity,Math.min,(s,c)=>c?s:0),
MAX:a=>agg(a,-Infinity,Math.max,(s,c)=>c?s:0),
COUNT:CNT,
CONCAT:CC,
IF:a=>{if(a.length<2||a.length>3)return _V;let b=B(a[0]());if(e(b))return b;if(b)return D(a[1]());return a.length>2?D(a[2]()):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return _V;let v=D(a[0]());if(e(v))return v;if(v==null)return _A;let tb=a[1]();if(!Array.isArray(tb))return _V;let c=IA(a,2);if(e(c))return c;let ap=a.length>3?B(a[3]()):true;if(e(ap))return ap;if(c<1)return _V;let[h,w,c1,r1]=DM(tb);if(c>w)return _R;let f=cellsOf([c1,r1,c1,r1+h-1]),i=L(v,f,ap?1:0);if(i<0)return _A;return V(f[i]-f[i]%32+c1+c-1)},
INDEX:a=>{if(a.length<2||a.length>3)return _V;let tb=a[0]();if(!Array.isArray(tb))return _V;let[h,w,c1,r1]=DM(tb),r=1,cc=1;if(a.length==2){let n=IA(a,1);if(e(n))return n;if(h==1&&w>1)cc=n;else r=n}else{r=IA(a,1);if(e(r))return r;cc=IA(a,2);if(e(cc))return cc}if(r<1||cc<1)return _V;if(r>h||cc>w)return _R;return V((r1+r-1)*32+c1+cc-1)},
MATCH:a=>{if(a.length<2||a.length>3)return _V;let v=D(a[0]());if(e(v))return v;if(v==null)return _A;let tb=a[1]();if(!Array.isArray(tb))return _V;let ty=a.length>2?IA(a,2):1;if(e(ty))return ty;ty=ty>0?1:ty<0?-1:0;let[h,w]=DM(tb);if(h>1&&w>1)return _A;let i=L(v,cellsOf(tb),ty);return i<0?_A:i+1},
LEFT:a=>LR(a,0),
RIGHT:a=>LR(a,1),
LEN:a=>{if(a.length!=1)return _V;let s=T(a[0]());if(e(s))return s;return s.length},
DATE:a=>{if(a.length!=3)return _V;let v=[IA(a,0),IA(a,1),IA(a,2)];for(let n of v)if(e(n))return n;if(v[0]<1900||v[0]>9999)return _N;let s=(Date.UTC(v[0],v[1]-1,v[2])+2209161600000)/864e5;if(s<61||s>2958465)return _N;return s},
YEAR:a=>YMD(a,0),
MONTH:a=>YMD(a,1),
DAY:a=>YMD(a,2)};
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const OP=(o,x,y)=>{let a,b;if(o=='&')return e(a=T(x))?a:e(b=T(y))?b:a+b;if(PR[o]==1)return e(a=C(x,y))?a:{'=':a==0,'<>':a!=0,'<':a<0,'>':a>0,'<=':a<=0,'>=':a>=0}[o];a=N(x);b=N(y);if(e(a))return a;if(e(b))return b;if(o=='/')return!b?_D:isFinite(a/b)?a/b:_N;if(o=='^')return!a?!b?_N:b<0?_D:0:isNaN(b=Math.pow(a,b))||!isFinite(b)?_N:b;return isFinite(a=o=='+'?a+b:o=='-'?a-b:a*b)?a:_N};
const X=m=>{let l=U();while(t[p]){let o=t[p],q=PR[o];if(q==null||q<m)break;p++;l=((a,b)=>()=>OP(o,a(),b()))(l,X(q+1))}return l};
const U=()=>{let o=t[p],n;if(o=='-'||o=='+'){p++;let a=U();return o=='+'?a:()=>e(n=N(a()))?n:n?-n:0}return Q()};
const Q=()=>{let a=A(),n;while(t[p]=='%'){p++;let b=a;a=()=>e(n=N(b()))?n:n/100}return a};
const A=()=>{let o=t[p++];if(o=='('){let a=X(1);p++;return a}if(o[0]=='"')return ()=>o.slice(1,-1).replaceAll('""','"');if(!isNaN(+o))return ()=>+o;let u=o.toUpperCase();if(u=='TRUE'||u=='FALSE')return ()=>u=='TRUE';let r=P(o);if(r){if(t[p]==':'){p++;let s=P(t[p++]);return()=>RG(r,s)}return ()=>[r]}if(t[p]=='('){p++;let a=[];for(;t[p]!=')';){a.push(X(1));if(t[p]==',')p++}p++;return()=>FD[u]?FD[u](a):_M}return ()=>_M};
const deps=()=>{let s=new Set();for(let i=0;i<t.length;i++){let r=P(t[i]);if(!r)continue;if(t[i+1]==':'&&P(t[i+2])){for(let k of cellsOf(RG(r,P(t[i+2]))))if(F.has(k))s.add(k);i+=2}else if(F.has(r))s.add(r)}return s};
const fmt=v=>v==null?'0':typeof v=='number'||e(v)?''+v:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v);
const tok=f=>f.match(/"([^"]|"")*"|\d+(?:\.\d+)?|\$?\w+\$?\d*|<=|>=|<>|[()&+\-*/^%,:=<>]/g)||[];
for(const id of fs.readdirSync(I).sort()){
G=new Map(),F=new Set(),Y=new Set();
let ord=[];
for(let l of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;let j=l.indexOf('\t'),ref=l.slice(0,j),ct=l.slice(j+1),k=P(ref);
G.set(k,ct[0]=='='?(F.add(k),ord.push(ref),ct.slice(1)):ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)}
for(let k of F){t=tok(G.get(k));p=0;let f=X(1);f.d=deps();G.set(k,f)}
for(let k of F){let seen=new Set(),st=[...G.get(k).d],f=false;while(st.length){let x=st.pop();if(x==k){f=true;break}if(seen.has(x))continue;seen.add(x);st.push(...G.get(x).d)}if(f)Y.add(k)}
let o='';
for(let ref of ord)o+=ref+'\t'+fmt(V(P(ref)))+'\n';
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',o)}
