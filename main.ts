import{mkdirSync as md,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
import{join as jn}from'node:path';
const F='URFDLB',
CF=[[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]],
EF=[[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]],
CC=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'],
EC=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'],
BA=[
{cp:[3,0,1,2,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:[3,0,1,2,4,5,6,7,8,9,10,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]},
{cp:[4,1,2,0,7,5,6,3],co:[2,0,0,1,1,0,0,2],ep:[8,1,2,3,11,5,6,7,4,9,10,0],eo:[0,0,0,0,0,0,0,0,0,0,0,0]},
{cp:[1,5,2,3,0,4,6,7],co:[1,2,0,0,2,1,0,0],ep:[0,9,2,3,4,8,6,7,1,5,10,11],eo:[0,1,0,0,0,1,0,0,1,1,0,0]},
{cp:[0,1,2,3,5,6,7,4],co:[0,0,0,0,0,0,0,0],ep:[0,1,2,3,5,6,7,4,8,9,10,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]},
{cp:[0,2,6,3,4,1,5,7],co:[0,1,2,0,0,2,1,0],ep:[0,1,10,3,4,5,9,7,8,2,6,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]},
{cp:[0,1,3,7,4,5,2,6],co:[0,0,1,2,0,0,2,1],ep:[0,1,2,11,4,5,6,10,8,9,3,7],eo:[0,0,0,1,0,0,0,1,0,0,1,1]}
];
class C{
constructor(o){
this.cp=o?o.cp.slice():[0,1,2,3,4,5,6,7];this.co=o?o.co.slice():[0,0,0,0,0,0,0,0];
this.ep=o?o.ep.slice():[0,1,2,3,4,5,6,7,8,9,10,11];this.eo=o?o.eo.slice():[0,0,0,0,0,0,0,0,0,0,0,0];
}
mul(m){
const cp=Array(8),co=Array(8),ep=Array(12),eo=Array(12);
for(let i=0;i<8;i++){const f=m.cp[i];cp[i]=this.cp[f];co[i]=(this.co[f]+m.co[i])%3}
for(let i=0;i<12;i++){const f=m.ep[i];ep[i]=this.ep[f];eo[i]=this.eo[f]^m.eo[i]}
this.cp=cp;this.co=co;this.ep=ep;this.eo=eo;return this;
}
turn(m){const f=BA[(m/3)|0];for(let k=0;k<=m%3;k++)this.mul(f);return this}
str(){
const o=Array(54);for(let i=0;i<6;i++)o[9*i+4]=F[i];
for(let i=0;i<8;i++)for(let n=0;n<3;n++)o[CF[i][(n+this.co[i])%3]]=CC[this.cp[i]][n];
for(let i=0;i<12;i++)for(let n=0;n<2;n++)o[EF[i][(n+this.eo[i])%2]]=EC[this.ep[i]][n];
return o.join('');
}
static from(s){
const c=new C();
for(let i=0;i<8;i++){
let o=0;while(s[CF[i][o]]!=='U'&&s[CF[i][o]]!=='D')o++;
const a=s[CF[i][o]],b=s[CF[i][(o+1)%3]],d=s[CF[i][(o+2)%3]];
c.cp[i]=CC.findIndex(x=>x[0]===a&&x[1]===b&&x[2]===d);c.co[i]=o;
}
for(let i=0;i<12;i++){
const a=s[EF[i][0]],b=s[EF[i][1]];
let j=EC.findIndex(x=>x[0]===a&&x[1]===b),o=0;
if(j<0){j=EC.findIndex(x=>x[0]===b&&x[1]===a);o=1}
c.ep[i]=j;c.eo[i]=o;
}
return c;
}
}
const mn=m=>F[(m/3)|0]+['','2',"'"][m%3],
MV=Array.from({length:18},(_,m)=>new C().turn(m)),
MS=MV.map(c=>c.str()),
IM=Int32Array.from({length:18},(_,m)=>((m/3)|0)*3+(2-m%3)),
MEP=MV.map(c=>Int8Array.from(c.ep)),
rCW=p=>(p%3)*3+(2-((p/3)|0)),rCC=p=>(2-p%3)*3+((p/3)|0),r18=p=>8-p,flH=p=>((p/3)|0)*3+(2-p%3),idF=k=>k,
mkS=(fm,pm)=>{const p=new Int32Array(54),cm=Int32Array.from(fm);for(let f=0;f<6;f++)for(let k=0;k<9;k++)p[f*9+k]=fm[f]*9+pm[f](k);return{p,cm}},
cpS=(a,b)=>{const p=new Int32Array(54),cm=new Int32Array(6);for(let i=0;i<54;i++)p[i]=b.p[a.p[i]];for(let i=0;i<6;i++)cm[i]=b.cm[a.cm[i]];return{p,cm}},
apS=(sy,s)=>{const o=Array(54);for(let i=0;i<54;i++)o[sy.p[i]]=F[sy.cm[F.indexOf(s[i])]];return o.join('')},
ID=mkS([0,1,2,3,4,5],[idF,idF,idF,idF,idF,idF]),
SU4=mkS([0,2,4,3,5,1],[rCW,idF,idF,rCC,idF,idF]),
SF2=mkS([3,4,2,0,1,5],[r18,r18,r18,r18,r18,r18]),
SLR=mkS([0,4,2,3,1,5],[flH,flH,flH,flH,flH,flH]),
SU3=mkS([1,2,0,4,5,3],[r18,rCW,rCW,idF,rCC,rCW]),
SU32=cpS(SU3,SU3),AXS=[ID,SU3,SU32],S16=[];
for(let a=0;a<2;a++)for(let b=0;b<4;b++)for(let d=0;d<2;d++){let s=ID;if(a)s=cpS(s,SLR);for(let i=0;i<b;i++)s=cpS(s,SU4);if(d)s=cpS(s,SF2);S16.push(s)}
const SI=new Uint8Array(16),SM=new Uint8Array(256),sEq=(a,b)=>{for(let i=0;i<54;i++)if(a.p[i]!==b.p[i])return false;return true};
for(let i=0;i<16;i++)for(let j=0;j<16;j++){const k=S16.findIndex(x=>sEq(x,cpS(S16[i],S16[j])));SM[i*16+j]=k;if(!k)SI[i]=j}
const SMV=new Uint8Array(288);
for(let s=0;s<16;s++)for(let m=0;m<18;m++)SMV[s*18+m]=MS.indexOf(apS(S16[s],MS[m]));
const AXM=[Int32Array.from({length:18},(_,m)=>m),Int32Array.from({length:18},(_,m)=>MS.indexOf(apS(SU3,MS[m]))),Int32Array.from({length:18},(_,m)=>MS.indexOf(apS(SU32,MS[m])))],
AXIM=[AXM[0],AXM[2],AXM[1]],
Cnk=Array.from({length:13},()=>new Int32Array(13));
for(let n=0;n<=12;n++){Cnk[n][0]=1;for(let k=1;k<=n;k++)Cnk[n][k]=Cnk[n-1][k-1]+Cnk[n-1][k]}
const FA=[1,1,2,6,24,120,720,5040,40320],
gTw=c=>{let r=0;for(let i=0;i<7;i++)r=r*3+c.co[i];return r},
sTw=(c,t)=>{let p=0;for(let i=6;i>=0;i--){c.co[i]=t%3;p+=c.co[i];t=(t/3)|0}c.co[7]=(3-p%3)%3},
gFl=c=>{let r=0;for(let i=0;i<11;i++)r=(r<<1)|c.eo[i];return r},
sFl=(c,f)=>{let p=0;for(let i=10;i>=0;i--){c.eo[i]=f&1;p^=c.eo[i];f>>=1}c.eo[11]=p},
gSl=c=>{let s=0,x=0;for(let j=11;j>=0;j--)if(c.ep[j]>=8){s+=Cnk[11-j][x+1];x++}return s},
sSl=(c,s)=>{let x=4,o=0;for(let i=0;i<12;i++)if(s>=Cnk[11-i][x]){s-=Cnk[11-i][x];c.ep[i]=8+(4-x);x--}else c.ep[i]=o++},
p2i=(a,o,l)=>{let idx=0;for(let i=0;i<l;i++){let c=0;for(let j=i+1;j<l;j++)if(a[o+j]<a[o+i])c++;idx+=c*FA[l-1-i]}return idx},
i2p=(idx,a,o,l,bv=0)=>{const u=new Uint8Array(l);for(let i=0;i<l;i++){const f=FA[l-1-i];let q=(idx/f)|0;idx-=q*f;for(let v=0;v<l;v++)if(!u[v]){if(!q){a[o+i]=bv+v;u[v]=1;break}q--}}},
gSS=c=>{let s=0,x=0;const e4=new Int8Array(4);for(let j=11;j>=0;j--)if(c.ep[j]>=8){s+=Cnk[11-j][x+1];e4[3-x]=c.ep[j]-8;x++}return s*24+p2i(e4,0,4)},
sSS=(c,ss)=>{let s=(ss/24)|0;const e4=new Int8Array(4);i2p(ss-s*24,e4,0,4,8);let x=4,k=0,o=0;for(let i=0;i<12;i++)if(s>=Cnk[11-i][x]){s-=Cnk[11-i][x];c.ep[i]=e4[k++];x--}else c.ep[i]=o++},
invC=c=>{const r=new C();for(let i=0;i<8;i++){r.cp[c.cp[i]]=i;r.co[c.cp[i]]=(3-c.co[i])%3}for(let i=0;i<12;i++){r.ep[c.ep[i]]=i;r.eo[c.ep[i]]=c.eo[i]}return r},
CF0=[8,6,0,2,29,27,33,35],cMap=Array.from({length:16},()=>new Int8Array(8)),
EF0=[5,7,3,1,32,28,30,34,23,21,50,48],EF1=[10,19,37,46,16,25,43,52,12,41,39,14],
eMap=Array.from({length:16},()=>new Int8Array(12)),sOdd=new Uint8Array(16);
for(let s=0;s<16;s++){
sOdd[s]=(s>>1)&1;const sy=S16[s];
for(let i=0;i<8;i++)cMap[s][i]=CF0.indexOf(sy.p[CF0[i]]);
for(let i=0;i<12;i++){const p0=sy.p[EF0[i]],p1=sy.p[EF1[i]];for(let j=0;j<12;j++)if((EF0[j]===p0&&EF1[j]===p1)||(EF0[j]===p1&&EF1[j]===p0)){eMap[s][i]=j;break}}
}
const twM=new Uint16Array(2187*18),flM=new Uint16Array(2048*18),slM=new Uint16Array(495*18),
ssM=new Uint16Array(11880*18),twC=new Uint16Array(2187*16),slC=new Uint16Array(495*16),slMk=new Uint16Array(495);
{
const c=new C(),nco=new Int8Array(8),nep=new Int8Array(12),e4=new Int8Array(4);
for(let t=0;t<2187;t++){
sTw(c,t);
for(let m=0;m<18;m++){const mv=MV[m];let r=0;for(let i=0;i<7;i++)r=r*3+(c.co[mv.cp[i]]+mv.co[i])%3;twM[t*18+m]=r}
for(let s=0;s<16;s++){const mp=cMap[s],mr=s>=8;for(let i=0;i<8;i++)nco[mp[i]]=mr?(3-c.co[i])%3:c.co[i];let r=0;for(let i=0;i<7;i++)r=r*3+nco[i];twC[t*16+s]=r}
}
for(let f=0;f<2048;f++){sFl(c,f);for(let m=0;m<18;m++){const mv=MV[m];let r=0;for(let i=0;i<11;i++)r=(r<<1)|(c.eo[mv.ep[i]]^mv.eo[i]);flM[f*18+m]=r}}
for(let sl=0;sl<495;sl++){
sSl(c,sl);let mk=0;for(let i=0;i<12;i++)if(c.ep[i]>=8)mk|=1<<i;slMk[sl]=mk;
for(let m=0;m<18;m++){const mp=MEP[m];let s=0,x=0;for(let j=11;j>=0;j--)if(c.ep[mp[j]]>=8){s+=Cnk[11-j][x+1];x++}slM[sl*18+m]=s}
for(let s=0;s<16;s++){const mp=eMap[s];for(let i=0;i<12;i++)nep[mp[i]]=c.ep[i];let sv=0,x=0;for(let j=11;j>=0;j--)if(nep[j]>=8){sv+=Cnk[11-j][x+1];x++}slC[sl*16+s]=sv}
}
for(let ss=0;ss<11880;ss++){
sSS(c,ss);
for(let m=0;m<18;m++){const mp=MEP[m];let s=0,x=0;for(let j=11;j>=0;j--){const v=c.ep[mp[j]];if(v>=8){s+=Cnk[11-j][x+1];e4[3-x]=v-8;x++}}ssM[ss*18+m]=s*24+p2i(e4,0,4)}
}
}
const cFS=(sl,fl,s)=>{
const nSl=slC[sl*16+s];let e=0,p=0;
for(let i=0;i<11;i++){const b=(fl>>>(10-i))&1;e|=b<<i;p^=b}e|=p<<11;
if(sOdd[s])e^=(slMk[sl]^0xF00);
const mp=eMap[s];let ne=0;for(let i=0;i<12;i++)if(e&(1<<i))ne|=1<<mp[i];
let nf=0;for(let i=0;i<11;i++)nf=(nf<<1)|((ne>>>i)&1);return nSl*2048+nf;
},
r2s=new Int32Array(495*2048).fill(-1),s2r=new Int32Array(64430),sSy=new Uint16Array(64430);
let nSy=0;
for(let sl=0;sl<495;sl++)for(let fl=0;fl<2048;fl++){
const rw=sl*2048+fl;if(r2s[rw]!==-1)continue;
const cl=nSy++;s2r[cl]=rw;let mk=0;
for(let s=0;s<16;s++){const r2=cFS(sl,fl,s);if(r2===rw)mk|=1<<s;if(r2s[r2]===-1)r2s[r2]=(cl<<4)|SI[s]}
sSy[cl]=mk;
}
const fsM=new Int32Array(64430*18);
for(let cl=0;cl<64430;cl++){const rw=s2r[cl],sl=rw>>>11,fl=rw&2047,bs=cl*18;for(let m=0;m<18;m++)fsM[bs+m]=r2s[slM[sl*18+m]*2048+flM[fl*18+m]]}
const tmc=new Uint16Array(16*18*2187);
for(let s=0;s<16;s++)for(let m=0;m<18;m++){const o=(s*18+m)*2187;for(let t=0;t<2187;t++)tmc[o+t]=twC[twM[t*18+m]*16+s]}
const NS=64430*2187,pr4=new Uint8Array(NS>>>1).fill(0xAA),mPC=new Uint8Array(64430).fill(10),
gP=i=>(pr4[i>>>1]>>>((i&1)<<2))&15,
sP=(i,v)=>{const p=i>>>1;pr4[p]=(i&1)?((pr4[p]&15)|(v<<4)):((pr4[p]&240)|v)};
sP(0,0);mPC[0]=0;let qC=new Int32Array(1);qC[0]=0;const qB=new Int32Array(900000);
for(let d=0;d<=6;d++){
const nd=d+1;let qL=0;
for(let i=0;i<qC.length;i++){
const st=qC[i],cl=(st/2187)|0,t=st-cl*2187,mb=cl*18;
for(let m=0;m<18;m++){
const v=fsM[mb+m],nc=v>>>4,nt=tmc[((v&15)*18+m)*2187+t],no=nc*2187,ix=no+nt;
if(gP(ix)===10){
sP(ix,nd);if(nd<mPC[nc])mPC[nc]=nd;if(d<6)qB[qL++]=ix;
const ss=sSy[nc];if(ss!==1)for(let s=1;s<16;s++)if(ss&(1<<s)){const i2=no+twC[nt*16+s];if(gP(i2)===10){sP(i2,nd);if(d<6)qB[qL++]=i2}}
}
}
}
if(d<6)qC=qB.slice(0,qL);
}
const nCA=new Int32Array(18),nCI=new Int32Array(18),tOA=new Int32Array(18);
for(let d=7;d<=8;d++){
const nd=d+1;
for(let cl=0;cl<64430;cl++){
if(mPC[cl]>d)continue;
const co=cl*2187,mb=cl*18;let ld=0;
for(let t=0;t<2187;t++){
const i0=co+t;if(((pr4[i0>>>1]>>>((i0&1)<<2))&15)!==d)continue;
if(!ld){for(let m=0;m<18;m++){const v=fsM[mb+m],nc=v>>>4;nCI[m]=nc;nCA[m]=nc*2187;tOA[m]=((v&15)*18+m)*2187}ld=1}
for(let m=0;m<18;m++){
const no=nCA[m],nt=tmc[tOA[m]+t],ix=no+nt,p=ix>>>1,sh=(ix&1)<<2;
if(((pr4[p]>>>sh)&15)===10){
pr4[p]=(pr4[p]&(sh?15:240))|(nd<<sh);const nc=nCI[m];if(nd<mPC[nc])mPC[nc]=nd;
const ss=sSy[nc];if(ss!==1)for(let s=1;s<16;s++)if(ss&(1<<s)){const i2=no+twC[nt*16+s],p2=i2>>>1,s2=(i2&1)<<2;if(((pr4[p2]>>>s2)&15)===10)pr4[p2]=(pr4[p2]&(s2?15:240))|(nd<<s2)}
}
}
}
}
}
const P2M=[0,1,2,4,7,9,10,11,13,16],P2F=[0,0,0,1,2,3,3,3,4,5],
cpM=new Uint16Array(403200),udM=new Uint16Array(403200),spM=new Uint8Array(240),cp18=new Uint16Array(40320*18);
{
const c=new C(),nc=new Uint8Array(8),ne=new Uint8Array(8),ns=new Uint8Array(4);
for(let i=0;i<40320;i++){
i2p(i,c.cp,0,8,0);
for(let m=0;m<18;m++){const mv=MV[m];for(let k=0;k<8;k++)nc[k]=c.cp[mv.cp[k]];cp18[i*18+m]=p2i(nc,0,8)}
for(let j=0;j<10;j++)cpM[i*10+j]=cp18[i*18+P2M[j]];
}
for(let i=0;i<40320;i++){i2p(i,c.ep,0,8,0);for(let j=0;j<10;j++){const mp=MEP[P2M[j]];for(let k=0;k<8;k++)ne[k]=c.ep[mp[k]];udM[i*10+j]=p2i(ne,0,8)}}
for(let i=0;i<24;i++){i2p(i,c.ep,8,4,8);for(let j=0;j<10;j++){const mp=MEP[P2M[j]];for(let k=0;k<4;k++)ns[k]=c.ep[mp[8+k]];spM[i*10+j]=p2i(ns,0,4)}}
}
const bP2=ma=>{
const pr=new Uint8Array(40320*24).fill(255),q=new Int32Array(40320*24);pr[0]=0;q[0]=0;let h=0,t=1;
while(h<t){const st=q[h++],d=pr[st]+1,a=(st/24)|0,b=st-a*24,ao=a*10,bo=b*10;for(let j=0;j<10;j++){const ns=ma[ao+j]*24+spM[bo+j];if(pr[ns]===255){pr[ns]=d;q[t++]=ns}}}
return pr;
},cpP=bP2(cpM),epP=bP2(udM),cpP18=new Uint8Array(40320).fill(255);
{const q=new Int32Array(40320);cpP18[0]=0;q[0]=0;let h=0,t=1;while(h<t){const a=q[h++],d=cpP18[a]+1,ao=a*18;for(let m=0;m<18;m++){const na=cp18[ao+m];if(cpP18[na]===255){cpP18[na]=d;q[t++]=na}}}}
const MF=Int32Array.from({length:18},(_,m)=>(m/3)|0),
NGB=Array.from({length:7},(_,l1)=>{const l=l1-1,a=[];for(const m of[3,5,6,8,12,14,15,17]){const f=(m/3)|0;if(f!==l&&!(l>=3&&f===l-3))a.push(m)}return Int32Array.from(a)}),
MBL=Array.from({length:7},(_,l1)=>{const l=l1-1,a=[];for(let m=0;m<18;m++){const f=(m/3)|0;if(f!==l&&!(l>=3&&f===l-3))a.push(m)}return Int32Array.from(a)}),
PM0=[],PM1=[];
for(let a=0;a<18;a++){const fa=(a/3)|0;for(let b=0;b<18;b++){const fb=(b/3)|0;if(fb===fa||(fa>=3&&fb===fa-3))continue;PM0.push(a);PM1.push(b)}}
const NP=PM0.length,am1=AXM[1],am2=AXM[2],epA=new Int8Array(12),epB=new Int8Array(12),p1=new Int32Array(28),p2=new Int32Array(28),
gAC=c=>{const rs=r2s[gSl(c)*2048+gFl(c)],cl=rs>>>4,sy=rs&15;return{cl,sy,tw:twC[gTw(c)*16+sy]}};
function mkJob(cu){
const sts=[],bs=cu.str();
for(let ax=0;ax<3;ax++){
const cA=C.from(apS(AXS[ax],bs)),cI=invC(cA);
for(let iv=0;iv<2;iv++){
const c=iv?cI:cA,fs=c.str(),a0=gAC(c),a1=gAC(C.from(apS(SU3,fs))),a2=gAC(C.from(apS(SU32,fs))),d0=gP(a0.cl*2187+a0.tw);
sts.push({ax,iv,ep0:Int8Array.from(c.ep),c0:a0.cl,t0:a0.tw,s0:a0.sy,c1:a1.cl,t1:a1.tw,s1:a1.sy,c2:a2.cl,t2:a2.tw,s2:a2.sy,cp:p2i(c.cp,0,8),ss:gSS(c),d0,nD:d0,nP:0,nu:0});
}
}
sts.sort((a,b)=>a.d0-b.d0);
const lb=Math.max(gP(sts[0].c0*2187+sts[0].t0),gP(sts[0].c1*2187+sts[0].t1),gP(sts[0].c2*2187+sts[0].t2),cpP18[sts[0].cp]);
return{sts,best:null,bl:24,lb,tot:0,ex:false};
}
function sP2(cp,ep,sp,rem,lf,dp){
if(Math.max(cpP[cp*24+sp],epP[ep*24+sp])>rem)return false;
if(!rem)return true;
const co=cp*10,eo=ep*10,so=sp*10;
for(let j=0;j<10;j++){const f=P2F[j];if(f===lf||(lf>=3&&f===lf-3))continue;p2[dp]=P2M[j];if(sP2(cpM[co+j],udM[eo+j],spM[so+j],rem-1,f,dp+1))return true}
return false;
}
function runB(jb,bn){
const cap=Math.floor((jb.tot+bn)/6)+25000;let bu=0,cS,cD=0,stp=false;
function tL(st,cp,ss,d1,lf){
const m2=jb.bl-1-d1;if(m2<0)return;
const hc=cpP[cp*24+ss];if(hc>m2)return;
let sr=epA,ds=epB;sr.set(st.ep0);
for(let i=0;i<d1;i++){const mp=MEP[p1[i]];for(let k=0;k<12;k++)ds[k]=sr[mp[k]];const t=sr;sr=ds;ds=t}
const ep=p2i(sr,0,8),mn2=Math.max(hc,epP[ep*24+ss]);if(mn2>m2)return;
for(let d2=mn2;d2<=m2;d2++)if(sP2(cp,ep,ss,d2,lf,0)){
const sq=[];for(let i=0;i<d1;i++)sq.push(p1[i]);for(let i=0;i<d2;i++)sq.push(p2[i]);
let o=st.iv?sq.reverse().map(m=>IM[m]):sq;o=o.map(m=>AXIM[st.ax][m]);
jb.best=o;jb.bl=o.length;break;
}
}
function d1s(c0,t0,s0,cp,ss,rm,lf,dp){
if(rm===1){
bu++;cS.nu++;const sO=s0*18,cO=c0*18,ms=NGB[lf+1];
for(let k=0;k<ms.length;k++){
const m=ms[k],sm=SMV[sO+m],nx=fsM[cO+sm];if(nx>=16)continue;
if(tmc[(nx*18+sm)*2187+t0]!==0)continue;
p1[dp]=m;tL(cS,cp18[cp*18+m],ssM[ss*18+m],cD,MF[m]);if(cD>=jb.bl)return;
}
return;
}
if(++bu>bn||++cS.nu>cap){stp=true;return}
if(dp+cpP18[cp]>=jb.bl)return;
const sO=s0*18,cO=c0*18,pO=cp*18,xO=ss*18,nr=rm-1,ms=MBL[lf+1];
for(let k=0;k<ms.length;k++){
const m=ms[k],sm=SMV[sO+m],nx=fsM[cO+sm],nc=nx>>>4;
if(rm<=10&&mPC[nc]>=rm)continue;
const so=nx&15,nt=tmc[(so*18+sm)*2187+t0];
if(rm<=10){const i0=nc*2187+nt;if(((pr4[i0>>>1]>>>((i0&1)<<2))&15)>=rm)continue}
p1[dp]=m;d1s(nc,nt,SM[s0*16+so],cp18[pO+m],ssM[xO+m],nr,MF[m],dp+1);
if(stp||cD>=jb.bl)return;
}
}
function d3s(c0,t0,s0,c1,t1,s1,c2,t2,s2,cp,ss,rm,lf,dp){
const rt=jb.bl-1-dp;if(rm>rt)return;
if(rm===1){
bu++;cS.nu++;const sO=s0*18,cO=c0*18,nrt=rt-1,ms=NGB[lf+1];
for(let k=0;k<ms.length;k++){
const m=ms[k],sm=SMV[sO+m],nx=fsM[cO+sm];if(nx>=16)continue;
if(tmc[(nx*18+sm)*2187+t0]!==0)continue;
const ncp=cp18[cp*18+m],nss=ssM[ss*18+m];if(cpP[ncp*24+nss]>nrt)continue;
if(nrt<=9){
const m1=am1[m],sm1=SMV[s1*18+m1],nx1=fsM[c1*18+sm1],nc1=nx1>>>4;if(mPC[nc1]>nrt)continue;
const i1=nc1*2187+tmc[((nx1&15)*18+sm1)*2187+t1];if(((pr4[i1>>>1]>>>((i1&1)<<2))&15)>nrt)continue;
const m2=am2[m],sm2=SMV[s2*18+m2],nx2=fsM[c2*18+sm2],nc2=nx2>>>4;if(mPC[nc2]>nrt)continue;
const i2=nc2*2187+tmc[((nx2&15)*18+sm2)*2187+t2];if(((pr4[i2>>>1]>>>((i2&1)<<2))&15)>nrt)continue;
}
p1[dp]=m;tL(cS,ncp,nss,cD,MF[m]);if(cD>=jb.bl)return;
}
return;
}
if(++bu>bn||++cS.nu>cap){stp=true;return}
if(cpP18[cp]>rt)return;
const s0O=s0*18,c0O=c0*18,s1O=s1*18,c1O=c1*18,s2O=s2*18,c2O=c2*18,pO=cp*18,xO=ss*18,nr=rm-1,nrt=rt-1,ms=MBL[lf+1];
for(let k=0;k<ms.length;k++){
const m=ms[k],sm0=SMV[s0O+m],nx0=fsM[c0O+sm0],nc0=nx0>>>4;
if(rm<=10&&mPC[nc0]>=rm)continue;
const so0=nx0&15,nt0=tmc[(so0*18+sm0)*2187+t0];
if(rm<=10){const i0=nc0*2187+nt0;if(((pr4[i0>>>1]>>>((i0&1)<<2))&15)>=rm)continue}
const m1=am1[m],sm1=SMV[s1O+m1],nx1=fsM[c1O+sm1],nc1=nx1>>>4;
if(nrt<=9&&mPC[nc1]>nrt)continue;
const so1=nx1&15,nt1=tmc[(so1*18+sm1)*2187+t1];
if(nrt<=9){const i1=nc1*2187+nt1;if(((pr4[i1>>>1]>>>((i1&1)<<2))&15)>nrt)continue}
const m2=am2[m],sm2=SMV[s2O+m2],nx2=fsM[c2O+sm2],nc2=nx2>>>4;
if(nrt<=9&&mPC[nc2]>nrt)continue;
const so2=nx2&15,nt2=tmc[(so2*18+sm2)*2187+t2];
if(nrt<=9){const i2=nc2*2187+nt2;if(((pr4[i2>>>1]>>>((i2&1)<<2))&15)>nrt)continue}
p1[dp]=m;
d3s(nc0,nt0,SM[s0*16+so0],nc1,nt1,SM[s1*16+so1],nc2,nt2,SM[s2*16+so2],cp18[pO+m],ssM[xO+m],nr,MF[m],dp+1);
if(stp||cD>=jb.bl)return;
}
}
while(bu<bn){
let pk=null;
for(const st of jb.sts){if(st.nD>=jb.bl||st.nu>=cap)continue;if(!pk||st.nD<pk.nD||(st.nD===pk.nD&&st.nu<pk.nu))pk=st}
if(!pk)break;cS=pk;cD=pk.nD;stp=false;
if(cD===0){tL(pk,pk.cp,pk.ss,0,-1);pk.nD=1;pk.nP=0}
else if(cD<=2){d1s(pk.c0,pk.t0,pk.s0,pk.cp,pk.ss,cD,-1,0);pk.nD++;pk.nP=0}
else if(cD<=8){
while(pk.nP<18&&!stp&&cD<jb.bl){
const m0=pk.nP,sm0=SMV[pk.s0*18+m0],nx0=fsM[pk.c0*18+sm0],nc0=nx0>>>4,so0=nx0&15,nt0=tmc[(so0*18+sm0)*2187+pk.t0];
if(gP(nc0*2187+nt0)<cD){p1[0]=m0;d1s(nc0,nt0,SM[pk.s0*16+so0],cp18[pk.cp*18+m0],ssM[pk.ss*18+m0],cD-1,MF[m0],1)}
if(!stp)pk.nP++;
}
if(!stp&&pk.nP>=18){pk.nD++;pk.nP=0}
}else{
while(pk.nP<NP&&!stp&&cD<jb.bl){
const m0=PM0[pk.nP],m1=PM1[pk.nP],f1=MF[m1],
sm0a=SMV[pk.s0*18+m0],nx0a=fsM[pk.c0*18+sm0a],nc0a=nx0a>>>4,so0a=nx0a&15,nt0a=tmc[(so0a*18+sm0a)*2187+pk.t0];
if(cD>11||gP(nc0a*2187+nt0a)<cD){
const ns0a=SM[pk.s0*16+so0a],sm0b=SMV[ns0a*18+m1],nx0b=fsM[nc0a*18+sm0b],nc0b=nx0b>>>4,so0b=nx0b&15,nt0b=tmc[(so0b*18+sm0b)*2187+nt0a];
if(cD>12||gP(nc0b*2187+nt0b)<cD-1){
p1[0]=m0;p1[1]=m1;
const cp2=cp18[cp18[pk.cp*18+m0]*18+m1],ss2=ssM[ssM[pk.ss*18+m0]*18+m1];
if(cD<jb.bl-10)d1s(nc0b,nt0b,SM[ns0a*16+so0b],cp2,ss2,cD-2,f1,2);
else{
const a10=am1[m0],s1a=SMV[pk.s1*18+a10],x1a=fsM[pk.c1*18+s1a],c1a=x1a>>>4,o1a=x1a&15,t1a=tmc[(o1a*18+s1a)*2187+pk.t1],n1a=SM[pk.s1*16+o1a],
a11=am1[m1],s1b=SMV[n1a*18+a11],x1b=fsM[c1a*18+s1b],c1b=x1b>>>4,o1b=x1b&15,t1b=tmc[(o1b*18+s1b)*2187+t1a],
a20=am2[m0],s2a=SMV[pk.s2*18+a20],x2a=fsM[pk.c2*18+s2a],c2a=x2a>>>4,o2a=x2a&15,t2a=tmc[(o2a*18+s2a)*2187+pk.t2],n2a=SM[pk.s2*16+o2a],
a21=am2[m1],s2b=SMV[n2a*18+a21],x2b=fsM[c2a*18+s2b],c2b=x2b>>>4,o2b=x2b&15,t2b=tmc[(o2b*18+s2b)*2187+t2a];
d3s(nc0b,nt0b,SM[ns0a*16+so0b],c1b,t1b,SM[n1a*16+o1b],c2b,t2b,SM[n2a*16+o2b],cp2,ss2,cD-2,f1,2);
}
}
}
if(!stp)pk.nP++;
}
if(!stp&&pk.nP>=NP){pk.nD++;pk.nP=0}
}
}
jb.tot+=bu;let ad=true;for(const st of jb.sts)if(st.nD<jb.bl){ad=false;break}
jb.ex=ad||jb.bl<=jb.lb;return bu;
}
const jW=l=>l>=20?32:l===19?14:l===18?5:l===17?2:l===16?1:.4,
I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
ids=rd(I).sort(),jobs=ids.map(id=>mkJob(C.from(rf(jn(I,id,'cube.txt'),'utf8').trim()))),
GB=18000000;
let sp=0;
for(const j of jobs)sp+=runB(j,400000);
for(const j of jobs)if(!j.best){j.bl=28;for(const s of j.sts){s.nD=s.d0;s.nP=0;s.nu=0}j.ex=false;sp+=runB(j,1000000)}
while(sp<GB){
let pk=null,br=1e30;
for(const j of jobs){if(j.ex)continue;const r=j.tot/jW(j.bl);if(r<br){br=r;pk=j}}
if(!pk)break;const u=runB(pk,Math.min(600000,GB-sp));sp+=u;if(!u)pk.ex=true;
}
for(let i=0;i<ids.length;i++){
const d=jn(O,ids[i]);md(d,{recursive:true,mode:0o755});
wf(jn(d,'solution.txt'),(jobs[i].best??[]).map(mn).join(' ')+'\n',{mode:0o644});
}
