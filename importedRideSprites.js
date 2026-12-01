/* Runtime renderers imported from the supplied ride sprite previews. */
const IMPORTED_RIDE_SPRITE_PACKS = (() => {
  const coasters = {
    mine_train: (() => {


/* ===== ARROW-STYLE MINE TRAIN (low, twisty, two hex tiles, animated train) ===== */
const MT_ACCENT='#b3262d',MT_TRAIN='#8a5a2b',MT_SUPPORT='#8f9aab';
function mtShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const MT_TH=Math.PI/3;
function mtControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  const H=(cu,cv,r,th0,deg,z0,z1,n,t0,t1,bk)=>{for(let k=1;k<=n;k++){const t=k/n,th=(th0+deg*t)*Math.PI/180,env=Math.min(1,Math.sin(Math.PI*t)*5);add(cu+r*Math.cos(th),cv+r*Math.sin(th),z0+(z1-z0)*t,bk*env,k===1?t0:k===n?t1:null);}};
  /* hourglass: both lanes pinch to a tight waist at the tile junction (u=0) and swell out into each tile */
  add(1.42,-0.48,0.05,0,'stA');add(1.10,-0.48,0.05);add(0.80,-0.48,0.05,0,'stB');
  add(0.58,-0.46,0.07,0,'lift0');add(0.38,-0.38,0.14);add(0.18,-0.28,0.22);add(-0.02,-0.19,0.30);add(-0.22,-0.17,0.35);add(-0.38,-0.20,0.38,0,'lift1');
  add(-0.56,-0.28,0.38);add(-0.72,-0.35,0.35,0,'crest');
  /* first drop: a wide one-and-a-half-turn helix filling the west tile */
  H(-1.02,-0.04,0.35,-90,-540,0.30,0.08,60,'h1a','h1b',42);
  /* out into the corners of the west tile over a long hill, then pinching back through the waist */
  add(-0.84,0.40,0.10);add(-0.66,0.62,0.17);add(-0.46,0.66,0.22);add(-0.28,0.52,0.17);add(-0.12,0.30,0.11);add(0.02,0.16,0.09);
  /* east tile: swing out over a hill, then a small full-turn helix, then around the end into the station */
  add(0.20,0.22,0.12);add(0.40,0.46,0.18);add(0.60,0.50,0.17);add(0.74,0.30,0.11);
  H(1.12,0.30,0.32,-90,360,0.11,0.07,40,'h2a','h2b',-40);
  add(1.36,0.14,0.08);add(1.54,0.06,0.08);
  add(1.62,0.0,0.08,0,'fturn0');add(1.70,-0.20,0.07);add(1.64,-0.38,0.06);add(1.52,-0.47,0.05,0,'fturn1');
  return{pts:C,tags:T};}
function mtSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n],t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function mtLayout(mode,dir){mtLayout._c=mtLayout._c||{};const key=mode+dir;if(mtLayout._c[key])return mtLayout._c[key];
  const th=mode==='side'?0:MT_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=mtControl(),raw=mtSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  /* local frames */
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  /* auto plan-curvature bank on top of the base roll */
  const out=[];
  for(let i=0;i<N;i++){const W6=5,t=T3[i],t2=T3[(i+W6)%N],t0=T3[(i-W6+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(2*W6*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-1.2,Math.min(1.2,kap*0.23))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),gw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[gw[0],gw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const hexes=mode==='side'?[[-0.866,0],[0.866,0]]:[[-0.433,-0.75],[0.433,0.75]];
  return mtLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:hexes.map(h=>[(mir?-h[0]:h[0]),h[1]]),mapV};}
/* ---- ride cycle ---- */
function mtCycle(){if(mtCycle._c)return mtCycle._c;const L=mtLayout('side','NW-SE'),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=tg.stA+5;for(let i=tg.stA;i<N;i++)if(S[i].u<=0.97){stop=i;break;}
  const O=j=>(stop+j)%N,jc=(tg.lift1-stop+N)%N,zc=S[O(jc)].Z,vl=0.30,vc=0.30,g=2.0,vs=0.10,ab=0.8,aa=0.45,v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;if(j<jc)sp=Math.min(vl,Math.sqrt(2*aa*(j+1)*ds+0.0025));
    else{const fr=(j-jc)/(N-jc),Eh=Math.max(0,vc*vc+2*g*(zc-o.Z)*(1-0.5*fr));sp=Math.max(Math.sqrt(Eh),0.30);}
    sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*(N-j)*ds));v[j]=Math.max(0.05,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.2,total=tm[N]+dwell;
  const names=[[0,tg.lift0,'Departing'],[tg.lift0,tg.lift1,'Chain lift hill'],[tg.lift1,tg.h1a,'Crest and drop'],[tg.h1a,tg.h1b+1,'Spiral helix'],[tg.h1b+1,tg.h2a,'Swerving turns'],[tg.h2a,tg.h2b+1,'Small helix'],[tg.h2b+1,tg.fturn0,'Low hills'],[tg.fturn0,N,'Turn into the station']];
  const stateAt=i=>{for(const[a,b,n] of names)if(i>=a&&i<b)return n;return'Turn into the station';};
  return mtCycle._c={N,stop,total,dwell,tm,stateAt};}
function mtSample(time){const C=mtCycle(),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding'};
  const tt=t-C.dwell;let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:C.stateAt(Math.floor(head))};}

function mtBuild(R,mode,dir,accent,SUP){mtBuild._c=mtBuild._c||{};const key=[mode,dir,R,accent,SUP].join('|');if(mtBuild._c[key])return mtBuild._c[key];let ctx=null;
  const L=mtLayout(mode,dir),N=L.N,S=L.S,hw=0.0165,thk=0.014,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const line=(a,b,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();};
  const poly=(pts,fill,stroke,lw)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=0.7;ctx.stroke();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||R*0.006;ctx.stroke();}};
  const P=i=>{const o=S[(i+N)%N];return sc(o.X,o.Y,o.Z);},Gd=i=>{const o=S[(i+N)%N];return[o.X*R,0.58*o.Y*R];};
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const SB={u0:0.92,u1:1.42,v0:-0.65,v1:-0.56};   /* station platform + roof behind the track */
  const ED=S.map(o=>{const Lx=o.L,Nn=o.N,e=(s,w,n)=>sc(o.X+Lx[0]*hw*w*s+Nn[0]*n,o.Y+Lx[1]*hw*w*s+Nn[1]*n,o.Z+Lx[2]*hw*w*s+Nn[2]*n);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:sc(o.X,o.Y,o.Z),E1:e(1,1,0),E2:e(-1,1,0),R1:e(1,0.78,0.0065),R2:e(-1,0.78,0.0065),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const items=[],sup=SUP,steel=mtShade(sup,-0.30),steelH=mtShade(sup,0.40),steelD=mtShade(sup,-0.5);
  const lifts=i=>i>=L.tg.lift0&&i<L.tg.lift1;
  const foot=(g)=>{ctx.fillStyle='rgba(20,28,40,.30)';ctx.beginPath();ctx.ellipse(g[0],g[1]+R*0.003,R*0.026,R*0.010,0,0,7);ctx.fill();ctx.fillStyle=steelD;ctx.beginPath();ctx.ellipse(g[0],g[1],R*0.016,R*0.007,0,0,7);ctx.fill();};
  const tube=(a,b,w)=>{line(a,b,steel,w);line([a[0]-w*0.2,a[1]],[b[0]-w*0.2,b[1]],steelH,w*0.45);};
  /* ---- supports: low tubular steel bents (A-frame legs, one cross brace) at a loose spacing, a single post under the very low track ---- */
  {let acc=0,lastG=null;
   for(let i=0;i<N;i++){const q=S[i];acc+=L.ds;const lift=lifts(i),sp=lift?0.17:q.Z>0.2?0.18:0.24;
    if(acc<sp||q.Z<0.045)continue;if(q.u>SB.u0-0.05&&q.u<SB.u1+0.12&&q.v<-0.3&&q.Z<0.08)continue;
    const G=Gd(i);if(lastG&&Math.hypot(G[0]-lastG[0],G[1]-lastG[1])<R*0.09)continue;acc=0;lastG=G;
    const o=ED[i],top=[o.p[0],o.p[1]+thk*R*1.3],Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],sg=R*(0.022+0.05*Math.min(1,q.Z/0.3)),kk=0.58*q.Y+q.Z*0.05-0.003;
    items.push({k:kk,f:()=>{
      if(q.Z<0.11){foot(G);tube(G,top,R*0.016);line([top[0]-lu[0]*R*0.035,top[1]-lu[1]*R*0.035],[top[0]+lu[0]*R*0.035,top[1]+lu[1]*R*0.035],steelH,R*0.009);return;}
      const legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg,G[1]+lu[1]*s*sg],t:[top[0]+lu[0]*s*R*0.012,top[1]+lu[1]*s*R*0.012]}));
      legs.forEach(l=>foot(l.b));legs.forEach(l=>tube(l.b,l.t,R*0.015));
      const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(p(legs[0],0.2),p(legs[1],0.62),steelD,R*0.0055);line(p(legs[1],0.2),p(legs[0],0.62),steelD,R*0.0055);
      line([top[0]-lu[0]*R*0.04,top[1]-lu[1]*R*0.04],[top[0]+lu[0]*R*0.04,top[1]+lu[1]*R*0.04],steelH,R*0.009);}});}}
  /* ---- track: open steel ladder track, two tube rails and dark timber-look cross ties ---- */
  const railD=mtShade(accent,-0.55),tie='#5a3b24',tieH='#7a5535';
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],o=S[i],key=0.58*o.Y+o.Z*0.05,lift=lifts(i);
    items.push({k:key,f:()=>{const off=ei.off;
      if(ei.vis){
        if(i%2===0){line(ei.E1,ei.E2,tie,R*0.0062);line([ei.E1[0],ei.E1[1]-R*0.0018],[ei.E2[0],ei.E2[1]-R*0.0018],tieH,R*0.0022);}
        line([ei.p[0]+off[0]*0.9,ei.p[1]+off[1]*0.9],[ej.p[0]+off[0]*0.9,ej.p[1]+off[1]*0.9],railD,R*0.0085);
        line(ei.R1,ej.R1,railD,R*0.0078);line(ei.R2,ej.R2,railD,R*0.0078);line(ei.R1,ej.R1,accent,R*0.0056);line(ei.R2,ej.R2,accent,R*0.0056);line(ei.R1,ej.R1,'rgba(255,255,255,.38)',R*0.002);line(ei.R2,ej.R2,'rgba(255,255,255,.38)',R*0.002);
        if(lift&&i%3===0)line(ei.E1,ei.E2,'#141a28',R*0.005);}
      else{if(i%2===0)line(ei.E1,ei.E2,'#3b2616',R*0.0055);line(ei.R1,ej.R1,railD,R*0.0062);line(ei.R2,ej.R2,railD,R*0.0062);line(ei.R1,ej.R1,mtShade(accent,-0.25),R*0.0038);line(ei.R2,ej.R2,mtShade(accent,-0.25),R*0.0038);}}});}
  /* ---- station: boarding platform and a roof (land colour) behind the track ---- */
  const face=(pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);if(n[1]+0.58*nrm[2]<=0.02)return;poly(pts3.map(p=>W(p[0],p[1],p[2])),col,mtShade(col,-0.35),R*0.005);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*bm[1]-0.03,f:()=>{const {u0,u1,v0,v1}=SB,zb=0.15,zf=0.105;
    poly([W(u0,v0,0.05),W(u1,v0,0.05),W(u1,v1,0.05),W(u0,v1,0.05)],'#cdb892','#8f7650',R*0.005);
    face([[u0,v1,0],[u1,v1,0],[u1,v1,0.05],[u0,v1,0.05]],[0,1,0],'#8f7650');
    /* back wall (wood), then posts and a sloping shed roof in the land colour */
    face([[u0,v0,0.05],[u1,v0,0.05],[u1,v0,zb],[u0,v0,zb]],[0,1,0],'#a88a63');face([[u1,v0,0.05],[u1,v1,0.05],[u1,v1,zf],[u1,v0,zb]],[1,0,0],'#8f7650');face([[u0,v0,0.05],[u0,v1,0.05],[u0,v1,zf],[u0,v0,zb]],[-1,0,0],'#8f7650');
    [u0+0.02,(u0+u1)/2,u1-0.02].forEach(u=>line(W(u,v1-0.005,0.05),W(u,v1-0.005,zf),'#a88a63',R*0.008));
    poly([W(u0-0.025,v0-0.02,zb+0.006),W(u1+0.025,v0-0.02,zb+0.006),W(u1+0.025,v1+0.035,zf),W(u0-0.025,v1+0.035,zf)],mtShade(SUP,0.3),mtShade(SUP,-0.2),R*0.006);
    poly([W(u0-0.025,v1+0.035,zf),W(u1+0.025,v1+0.035,zf),W(u1+0.025,v1+0.035,zf-0.02),W(u0-0.025,v1+0.035,zf-0.02)],mtShade(SUP,-0.25));}});
  items.sort((a,b)=>a.k-b.k);return mtBuild._c[key]={items,L,setCtx:c=>{ctx=c;}};}

function mtCars(L,head,count){const N=L.N,spc=0.074/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function mtDrawCar(c,R,cr,col){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.031,hw2=0.023,h0=0.010,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],mtShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],mtShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],col],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],mtShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],mtShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],mtShade(col,-0.18)]];
  const vv=m=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,mtShade(fc,-0.35),R*0.003);});
  [-0.011,0.014].forEach(a=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.003);c.fillStyle='#2a1a10';c.beginPath();c.ellipse(b[0],b[1],R*0.0068,R*0.0038,0,0,7);c.fill();});});
}
function mtRender(ctx,cx,cy,R,mode,dir,o){o=o||{};const acc=o.accent||MT_ACCENT,B=mtBuild(R,mode,dir,acc,o.support||MT_SUPPORT),L=B.L,train=o.train||MT_TRAIN;B.setCtx(ctx);
  const cars=o.head==null?[]:mtCars(L,o.head,5).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){mtDrawCar(ctx,R,cars[ci].cr,train);ci++;}it.f();}
  while(ci<cars.length){mtDrawCar(ctx,R,cars[ci].cr,train);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Two-hex ride. (cx,cy) = midpoint of the two hex centres; R = hex radius in px. Ride only (no ground), live-animated train.
   drawMineTrainSide(ctx,cx,cy,R,{accent,support,train,head})
   drawMineTrainDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent,support,train,head})
   head = float sample index of the lead car (use mineTrainSample(seconds).head), omit for no train. */
function drawMineTrainSide(ctx,cx,cy,R,o){o=o||{};mtRender(ctx,cx,cy,R,'side','NW-SE',o);}
function drawMineTrainDiag(ctx,cx,cy,R,o){o=o||{};mtRender(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o);}
function mineTrainSample(t){return mtSample(t);}
const MT_COLORWAYS=[['#b3262d','#8f9aab','#8a5a2b','Red track, grey steel, brown cars'],['#2563eb','#f3f0e8','#1e3a8a','Blue rails'],['#16a34a','#f3f0e8','#14532d','Green rails'],['#f59e0b','#f3f0e8','#7c2d12','Amber rails'],['#7c3aed','#f3f0e8','#3b0764','Purple rails'],['#334155','#f3f0e8','#b91c1c','Charcoal rails, red train']];
const MT_BAKE={};
function bakeMineTrain(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||MT_ACCENT,s=opts.support||MT_SUPPORT,tr=opts.train||MT_TRAIN,hd=opts.head==null?mtCycle().stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(MT_BAKE[key])return MT_BAKE[key];
  const W=Math.ceil(R*6*pr),H=Math.ceil(R*5*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE';mtRender(c,ax/pr,ay/pr,R,mode,dir,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return MT_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawMineTrainBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
function mineTrainCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=mtLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawMineTrainSide, diag: drawMineTrainDiag, sample: mineTrainSample };
    })(),
    classic_wood: (() => {

/* ===== CLASSIC WOODEN COASTER (out-and-back, two hexes, static) ===== */
const CW_ACCENT='#d9342b';
function cwShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const CW_TH=Math.PI/3;
const CY_U=0.82,CY_V0=0.56,CY_V1=0.86;
function cwControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  /* Cyclone layout: station at the east end, a long straight lift, a steep first drop into a big second hill, a tall banked west turnaround,
     a run of diminishing camelbacks back along the front lane, then a wide east turnaround with an inner dip before the brake run */
  add(1.20,-0.38,0.06,0,'stA');add(0.98,-0.38,0.06);add(0.74,-0.38,0.06,0,'stB');
  add(0.52,-0.38,0.10,0,'lift0');add(0.30,-0.38,0.28);add(0.08,-0.38,0.46);add(-0.10,-0.38,0.64);add(-0.26,-0.38,0.78);add(-0.36,-0.38,0.82,0,'lift1');
  add(-0.46,-0.38,0.76);add(-0.60,-0.38,0.40);add(-0.74,-0.38,0.14);add(-0.92,-0.38,0.34);add(-1.08,-0.38,0.58);add(-1.24,-0.38,0.50);add(-1.36,-0.38,0.30,0,'west0');
  add(-1.52,-0.30,0.40);add(-1.66,-0.14,0.45);add(-1.68,0.08,0.42);add(-1.56,0.28,0.36);add(-1.36,0.38,0.28,0,'west1');
  add(-1.10,0.38,0.14);add(-0.84,0.38,0.50);add(-0.56,0.38,0.16);add(-0.30,0.38,0.42);add(-0.04,0.38,0.12);add(0.22,0.38,0.34);add(0.48,0.38,0.12);add(0.78,0.38,0.22);
  add(1.14,0.38,0.34);add(1.40,0.30,0.42);add(1.60,0.12,0.30);add(1.62,-0.08,0.40);add(1.50,-0.28,0.22);add(1.32,-0.37,0.08);
  /* tighten: shorter overall, lanes pinched together at the tile junction and opening toward the tile centres, ends kept off the hex edges */
  C.forEach(c=>{c[0]*=CY_U;const f=CY_V0+(CY_V1-CY_V0)*Math.min(1,Math.pow(Math.abs(c[0])/1.2,1.5));c[1]*=f;});
  return{pts:C,tags:T};}
function cwSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n],t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function cwLayout(mode,dir){cwLayout._c=cwLayout._c||{};const key=mode+dir;if(cwLayout._c[key])return cwLayout._c[key];
  const th=mode==='side'?0:CW_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=cwControl(),raw=cwSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  /* local frames */
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  /* auto plan-curvature bank on top of the base roll */
  const out=[];
  for(let i=0;i<N;i++){const W6=5,t=T3[i],t2=T3[(i+W6)%N],t0=T3[(i-W6+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(2*W6*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-1.2,Math.min(1.2,kap*0.23))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const hexes=mode==='side'?[[-0.866,0],[0.866,0]]:[[-0.433,-0.75],[0.433,0.75]];
  return cwLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:hexes.map(h=>[(mir?-h[0]:h[0]),h[1]]),mapV};}


/* ---- ride cycle: station dwell, chain lift, gravity-driven run (speed from height), brake run into the station ---- */
function cwCycle(mode,dir){const L=cwLayout(mode,dir);if(L.cyc)return L.cyc;
  const N=L.N,S=L.S,ds=L.ds,stop=((L.tg.stB-Math.round(0.07/ds))%N+N)%N,li0=L.tg.lift0,li1=L.tg.lift1,G=1.5,VL=0.30,FR=0.035,AB=0.55,DW=5.0,dt=0.02;
  /* total course length in samples is N; head index runs stop -> stop+N */
  const dist=(a,b)=>((b-a)%N+N)%N;let t=0,pos=0,v=0.0,phase='dwell',tp=0;const keys=[],Ztop=S[li1%N].Z;let vE2=VL*VL;
  keys.push([0,0]);
  while(t<120){t+=dt;const i=(stop+Math.floor(pos))%N,z=S[i].Z;
    if(phase==='dwell'){tp+=dt;if(tp>=DW){phase='go';tp=0;v=0.05;}}
    else{const rel=dist(stop,(stop+pos)%N),relLi0=dist(stop,li0),relLi1=dist(stop,li1);
      if(rel<relLi0){v=Math.min(VL,v+0.35*dt);vE2=v*v;}
      else if(rel<relLi1){v=VL;vE2=v*v;}
      else{vE2=Math.max(0.05*0.05,vE2-2*FR*dt*v);const e=vE2+2*G*(Ztop-z);v=Math.sqrt(Math.max(0.0025,e));
        const rem=(N-pos)*ds;if(rem<1.1){v=Math.min(v,Math.sqrt(2*AB*Math.max(0,rem))+0.04);}}
      pos+=v*dt/ds;
      if(pos>=N-0.5){pos=N;phase='done';}}
    keys.push([t,pos]);if(phase==='done'){break;}}
  const P=t+0.0;L.cyc={stop,period:P,at(sec){const tt=((sec%P)+P)%P;let lo=0,hi=keys.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(keys[m][0]<=tt)lo=m;else hi=m;}const a=keys[lo],b=keys[Math.min(keys.length-1,lo+1)],u=b[0]>a[0]?(tt-a[0])/(b[0]-a[0]):0;return stop+a[1]+(b[1]-a[1])*u;}};
  return L.cyc;}
function cwDraw(ctx,cx,cy,R,mode,dir,accent,heads){
  const L=cwLayout(mode,dir),N=L.N,S=L.S,hw=0.0165,thk=0.014,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';
  const line=(a,b,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();};
  const poly=(pts,fill,stroke,lw)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=0.7;ctx.stroke();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||R*0.006;ctx.stroke();}};
  const P=i=>{const o=S[(i+N)%N];return sc(o.X,o.Y,o.Z);},Gd=i=>{const o=S[(i+N)%N];return[o.X*R,0.58*o.Y*R];};
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const SB={u0:0.56,u1:0.98,v0:-0.53,v1:-0.43};   /* station platform + roof behind the track */
  const ED=S.map(o=>{const Lx=o.L,Nn=o.N,e=(s,w,n)=>sc(o.X+Lx[0]*hw*w*s+Nn[0]*n,o.Y+Lx[1]*hw*w*s+Nn[1]*n,o.Z+Lx[2]*hw*w*s+Nn[2]*n);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:sc(o.X,o.Y,o.Z),E1:e(1,1,0),E2:e(-1,1,0),R1:e(1,0.78,0.0065),R2:e(-1,0.78,0.0065),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const items=[],woodL='#fbfaf5',woodD='#7a828c',lev=R*0.042;
  /* ---- lattice trestle under the whole track: ledgers (chunked so they depth-sort), posts, X-bracing ---- */
  const maxZ=Math.max(...S.map(o=>o.Z))*R,Mlev=Math.floor(maxZ/lev),CH=22,step=Math.max(3,Math.round(0.046/L.ds));
  for(let c0=0;c0<N;c0+=CH){const c1=Math.min(N,c0+CH+1);let sy=0,sz=0,n=0;for(let i=c0;i<c1;i++){const o=S[i%N];sy+=0.58*o.Y;sz+=o.Z;n++;}const kk=sy/n+sz/n*0.02-0.012;
    items.push({k:kk-0.004,f:()=>{ctx.beginPath();for(let i=c0;i<c1;i++){const q=Gd(i);i===c0?ctx.moveTo(q[0],q[1]):ctx.lineTo(q[0],q[1]);}for(let i=c1-1;i>=c0;i--){const q=Gd(i);ctx.lineTo(q[0],q[1]-S[i%N].Z*R);}ctx.closePath();ctx.fillStyle='rgba(245,245,248,0.05)';ctx.fill();}});
    items.push({k:kk,f:()=>{for(let m=1;m<=Mlev;m++){const hz=m*lev;let pen=false;ctx.beginPath();for(let i=c0;i<c1;i++){const q=Gd(i),zi=S[i%N].Z*R;if(zi>=hz+R*0.012){pen?ctx.lineTo(q[0],q[1]-hz):ctx.moveTo(q[0],q[1]-hz);pen=true;}else pen=false;}
      ctx.strokeStyle='rgba(70,80,95,.35)';ctx.lineWidth=R*0.0055;ctx.save();ctx.translate(R*0.002,R*0.0025);ctx.stroke();ctx.restore();ctx.strokeStyle=woodL;ctx.lineWidth=R*0.0045;ctx.stroke();}}});}
  for(let i=0;i<N;i+=step){const j=(i+step)%N,oi=S[i],oj=S[j],zi=oi.Z*R,zj=oj.Z*R;if(Math.max(zi,zj)<R*0.05)continue;const gi=Gd(i),gj=Gd(j);if(Math.hypot(gi[0]-gj[0],gi[1]-gj[1])>R*0.2)continue;const kk=(gi[1]+gj[1])/2+(zi+zj)/2*0.02-0.01;
    items.push({k:kk/R,f:()=>{ctx.strokeStyle=woodD;ctx.globalAlpha=0.4;ctx.lineWidth=R*0.0065;ctx.beginPath();ctx.moveTo(gi[0]+R*0.002,gi[1]+R*0.002);ctx.lineTo(gi[0]+R*0.002,gi[1]-zi+R*0.012);ctx.stroke();ctx.globalAlpha=1;line(gi,[gi[0],gi[1]-zi+R*0.012],'#f0eee6',R*0.0048);
      const lo=Math.min(zi,zj)-R*0.012,nm=Math.floor(lo/lev);for(let m=0;m<nm;m++){const za=m*lev,zb=(m+1)*lev;line([gi[0],gi[1]-za],[gj[0],gj[1]-zb],'#f4f2ea',R*0.0042);line([gj[0],gj[1]-za],[gi[0],gi[1]-zb],'#f4f2ea',R*0.0042);}
      const top=nm*lev;if(zj-R*0.012>top+R*0.01)line([gi[0],gi[1]-top],[gj[0],gj[1]-Math.min(zj-R*0.012,top+lev)],'#f4f2ea',R*0.0042);if(zi-R*0.012>top+R*0.01)line([gj[0],gj[1]-top],[gi[0],gi[1]-Math.min(zi-R*0.012,top+lev)],'#f4f2ea',R*0.0042);}});}
  /* ---- track: laminated wood deck, steel rails in the land colour ---- */
  const liftA=L.tg.lift0,liftB=L.tg.lift1,railD=cwShade(accent,-0.55);
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],o=S[i];if(o.u>SB.u0&&o.u<SB.u1&&false)continue;const key=0.58*o.Y+o.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:key,f:()=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly([ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],'#18181c');
        poly([ei.E1,ej.E1,ej.E2,ei.E2],'#2b2b31');
        line(ei.R1,ej.R1,railD,R*0.0085);line(ei.R2,ej.R2,railD,R*0.0085);line(ei.R1,ej.R1,accent,R*0.006);line(ei.R2,ej.R2,accent,R*0.006);
        if(lift&&i%3===0)line(ei.E1,ei.E2,'#0c0c0f',R*0.0045);}
      else{poly([ei.E1,ej.E1,ej.E2,ei.E2],'#202026');line(ei.R1,ej.R1,railD,R*0.005);line(ei.R2,ej.R2,railD,R*0.005);line(ei.R1,ej.R1,cwShade(accent,-0.2),R*0.0032);line(ei.R2,ej.R2,cwShade(accent,-0.2),R*0.0032);}}});}
  /* ---- station: boarding platform and a roof (land colour) behind the track ---- */
  const face=(pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);if(n[1]+0.58*nrm[2]<=0.02)return;poly(pts3.map(p=>W(p[0],p[1],p[2])),col,cwShade(col,-0.35),R*0.005);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*bm[1]-0.03,f:()=>{const {u0,u1,v0,v1}=SB,zb=0.15,zf=0.105;
    poly([W(u0,v0,0.05),W(u1,v0,0.05),W(u1,v1,0.05),W(u0,v1,0.05)],'#d8d4c6','#8f8a7a',R*0.005);
    face([[u0,v1,0],[u1,v1,0],[u1,v1,0.05],[u0,v1,0.05]],[0,1,0],'#9a9585');
    /* back wall (wood), then posts and a sloping shed roof in the land colour */
    face([[u0,v0,0.05],[u1,v0,0.05],[u1,v0,zb],[u0,v0,zb]],[0,1,0],'#d9d5c7');face([[u1,v0,0.05],[u1,v1,0.05],[u1,v1,zf],[u1,v0,zb]],[1,0,0],'#9a9585');face([[u0,v0,0.05],[u0,v1,0.05],[u0,v1,zf],[u0,v0,zb]],[-1,0,0],'#9a9585');
    [u0+0.02,(u0+u1)/2,u1-0.02].forEach(u=>line(W(u,v1-0.005,0.05),W(u,v1-0.005,zf),'#d9d5c7',R*0.008));
    poly([W(u0-0.025,v0-0.02,zb+0.006),W(u1+0.025,v0-0.02,zb+0.006),W(u1+0.025,v1+0.035,zf),W(u0-0.025,v1+0.035,zf)],cwShade(accent,0.08),cwShade(accent,-0.35),R*0.006);
    poly([W(u0-0.025,v1+0.035,zf),W(u1+0.025,v1+0.035,zf),W(u1+0.025,v1+0.035,zf-0.02),W(u0-0.025,v1+0.035,zf-0.02)],cwShade(accent,-0.32));}});
  /* ---- trains: GCI-style cars (two seats across, padded lap bars), one on the lift and one in the station ---- */
  const car=(i,lead)=>{const o=S[(i+N)%N],t=o.T,l=o.L,lx=0.030,wy=0.021,pz=o.Z+0.014,mk=(a,b,dz)=>sc(o.X+t[0]*a+l[0]*b,o.Y+t[1]*a+l[1]*b,pz+t[2]*a+l[2]*b+dz);
    items.push({k:0.58*o.Y+o.Z*0.05+0.01,f:()=>{const q=(a,b,dz)=>mk(a,b,dz||0),nn=o.N,top=nn[1]+0.58*nn[2]>0;
      poly([q(-lx,wy,-0.014),q(lx,wy,-0.014),q(lx,wy,0.004),q(-lx,wy,0.004)],cwShade(accent,-0.35));
      poly([q(-lx,-wy,0.004),q(lx,-wy,0.004),q(lx,wy,0.004),q(-lx,wy,0.004)],lead?cwShade(accent,0.12):accent);
      poly([q(-lx,-wy,0.004),q(-lx*0.3,-wy,0.004),q(-lx*0.3,wy,0.004),q(-lx,wy,0.004)],'#2a1a10');
      [-0.5,0.5].forEach(d=>{const h=q(lx*0.05,d*wy,0.014);ctx.fillStyle='#fde4c8';ctx.beginPath();ctx.arc(h[0],h[1],R*0.0085,0,7);ctx.fill();ctx.fillStyle=['#3b82f6','#f59e0b','#22c55e','#ef4444'][(i+(d>0?1:0))%4];ctx.fillRect(h[0]-R*0.0065,h[1]+R*0.007,R*0.013,R*0.009);});}});};
  const spc=Math.round(0.062/L.ds);
  (heads||[L.tg.stB-Math.round(0.07/L.ds),L.tg.lift0+Math.round(0.85/L.ds)]).forEach(ih=>{ih=Math.round(ih);for(let q=0;q<5;q++)car(ih-q*spc,q===0);});
  items.sort((a,b)=>a.k-b.k).forEach(it=>it.f());ctx.restore();}

/* ===== PACK API ===== */
/* Two-hex ride. (cx,cy) = midpoint of the two hex centres; R = hex radius in px.
   drawClassicWoodSide(ctx,cx,cy,R,{accent})                       horizontal pair
   drawClassicWoodDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent})   diagonal pair
   Ride only (no ground); static; the track, the station roof and the train trim take the land accent colour.
   Same track and support style and the same scale as the giga and hyper coasters. */
function drawClassicWoodSide(ctx,cx,cy,R,o){o=o||{};cwDraw(ctx,cx,cy,R,'side','NW-SE',o.accent||CW_ACCENT,o.heads);}
function drawClassicWoodDiag(ctx,cx,cy,R,o){o=o||{};cwDraw(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o.accent||CW_ACCENT,o.heads);}
/* Live animation: heads = array of lead-car sample indices. cyloneTrains(kind, seconds) returns heads for two trains (one half a cycle behind the other, so one is always in the station while the other runs) */
function cycloneCycle(kind){const mode=kind==='side'?'side':'diag';return cwCycle(mode,kind==='diag-nesw'?'NE-SW':'NW-SE');}
function cycloneTrains(kind,sec){const c=cycloneCycle(kind),p=c.period;return[c.at(sec),c.at(sec+p/2)];}
const CW_LANDS={"Wild West":"#c8742e","Jungle":"#2f8a4a","Frontier":"#d9342b","Medieval":"#7a4aa8","Gothic":"#5a4a78","Bavarian":"#2a78c8","Fiesta":"#e0308a","Space":"#2fb8c4","Nordic":"#3a7ab8","Alpine":"#c0392b","Classic midway":"#e0a020","Tiki":"#1f8a7a","Retro-Future":"#2f9bd8","Caribbean":"#f06a8a","Americana":"#c43a30","Unthemed":"#d9342b"};
const CW_BAKE={};
function cwDrawKind(ctx,cx,cy,R,kind,o){if(kind==='side')drawClassicWoodSide(ctx,cx,cy,R,o);else drawClassicWoodDiag(ctx,cx,cy,R,Object.assign({},o,{dir:kind==='diag-nesw'?'NE-SW':'NW-SE'}));}
/* bakeClassicWood(kind, R, {accent, pixelRatio}) -> {canvas, ox, oy, w, h, bbox}; kind = 'side' | 'diag-nwse' | 'diag-nesw'; (ox,oy) = the pair midpoint inside the sprite */
function bakeClassicWood(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,acc=opts.accent||CW_ACCENT,key=[kind,R,acc,pr].join('|');if(CW_BAKE[key])return CW_BAKE[key];
  const W=Math.ceil(R*6*pr),H=Math.ceil(R*5*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);cwDrawKind(c,ax/pr,ay/pr,R,kind,{accent:acc,heads:[cwLayout(kind==='side'?'side':'diag',kind==='diag-nesw'?'NE-SW':'NW-SE').tg.stB-Math.round(0.07/cwLayout(kind==='side'?'side':'diag',kind==='diag-nesw'?'NE-SW':'NW-SE').ds)]});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return CW_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawClassicWoodBaked(ctx,cx,cy,sprite){ctx.drawImage(sprite.canvas,cx-sprite.ox,cy-sprite.oy,sprite.w,sprite.h);}
function classicWoodFootprint(kind,R,opts){return bakeClassicWood(kind,R,opts).bbox;}
/* ground footprint for scenery avoidance: circles (tile-local px) under the track and the station */
function classicWoodCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=cwLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawClassicWoodSide, diag: drawClassicWoodDiag, trains: cycloneTrains };
    })(),
    wild_mouse: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.68,ry:0.42};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.55;if(y>=-R*0.12)return h==='mid'||ax>0.60;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.92))lo=m;else hi=m;}const t=0.62+rnd()*((tmax||1)-0.62);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.94:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== WILD MOUSE COASTER (1-HEX SINGLE TILE) =====
 * Modeled after Maurer Söhne & Mack Rides Wild Mouse coasters:
 *   - Fits cleanly onto ONE single pointy-top isometric hex tile (hexes = [[0, 0]], ry = 0.58 * R).
 *   - Multi-story vertical steel lattice grid structure with horizontal tie-beams & diagonal X-bracing.
 *   - Front-left boarding station with canopy roof.
 *   - Straight inclined chain lift hill along back-left perimeter (z = 0.08 -> 0.62) with
 *     right-side maintenance catwalk, yellow safety handrail, and "WILD MOUSE" crest marquee arch.
 *   - 4 stacked, flat-banked 180° zig-zag hairpin switchbacks terraced across the upper tier
 *     (z = 0.62 -> 0.56 -> 0.50 -> 0.44) delivering crisp lateral hairpin snap.
 *   - 3 steep mouse drops & bunny-hop dip hills (z = 0.44 -> 0.14, z = 0.34 -> 0.11, z = 0.24 -> 0.09)
 *     leading into a straight yellow-fin magnetic brake run back into the boarding station.
 *   - Operates a SINGLE 4-passenger compact Wild Mouse tub car (2x2 seating).
 */

// Flags:
//   0 = normal Wild Mouse box/tubular track
//   1 = straight chain lift hill (catwalk + yellow handrail)
//   2 = stacked 180° zig-zag hairpin switchbacks (upper terraced deck)
//   3 = steep mouse drops & bunny-hop dip hills
//   4 = final straight magnetic brake run with yellow fins
function buildWildMouseWaypoints() {
  const W = [];
  // Local tile coords (u, v) in [-1, 1] mapped into the single hex tile via (A, B)
  // v > 0 is toward front-bottom of tile; v < 0 is toward back-top of tile
  const add = (u, v, z, flag = 0) => W.push([u, v, z, flag]);

  // 0..2: Compact Boarding Station along front-left hex edge
  add(-0.62,  0.56, 0.080, 0);
  add(-0.36,  0.64, 0.080, 0);
  add(-0.12,  0.66, 0.080, 0);

  // 3..4: Tight front-right approach curve to lift base
  add( 0.08,  0.52, 0.085, 0);
  add(-0.08,  0.34, 0.095, 1);

  // 5..7: Straight Chain Lift Hill rising to upper-back crest (z = 0.62)
  add(-0.34,  0.04, 0.280, 1);
  add(-0.56, -0.22, 0.460, 1);
  add(-0.74, -0.44, 0.620, 1); // Lift crest with WILD MOUSE marquee arch

  // 8..23: 4 STACKED ZIG-ZAG 180° HAIRPIN SWITCHBACKS (UPPER TERRACED DECK)
  // Hairpin #1 (highest tier, z = 0.62 -> 0.59)
  add(-0.42, -0.58, 0.615, 2);
  add( 0.18, -0.58, 0.605, 2);
  add( 0.34, -0.48, 0.595, 2); // 180° Hairpin Turn #1 apex
  add( 0.16, -0.38, 0.585, 2);

  // Hairpin #2 (tier 2, z = 0.58 -> 0.54)
  add(-0.44, -0.36, 0.570, 2);
  add(-0.58, -0.25, 0.560, 2); // 180° Hairpin Turn #2 apex
  add(-0.42, -0.15, 0.550, 2);

  // Hairpin #3 (tier 3, z = 0.54 -> 0.49)
  add( 0.32, -0.16, 0.525, 2);
  add( 0.48, -0.05, 0.515, 2); // 180° Hairpin Turn #3 apex
  add( 0.30,  0.05, 0.505, 2);

  // Hairpin #4 (tier 4, z = 0.49 -> 0.44)
  add(-0.36,  0.04, 0.475, 2);
  add(-0.50,  0.14, 0.460, 2); // 180° Hairpin Turn #4 apex
  add(-0.30,  0.22, 0.445, 2);

  // 24..34: 3 STEEP MOUSE DROPS, BUNNY HOPS & LOWER TURNAROUND
  // Drop #1 (steep plunge off upper hairpin deck: z = 0.445 -> 0.140)
  add( 0.22,  0.22, 0.430, 3);
  add( 0.52,  0.14, 0.260, 3);
  add( 0.72, -0.02, 0.140, 3); // Bottom of Drop #1

  // Bunny-Hop Hill & Drop #2 (z = 0.140 -> 0.340 -> 0.110)
  add( 0.78, -0.24, 0.340, 3); // Airtime crest #2
  add( 0.62, -0.44, 0.190, 3);
  add( 0.38, -0.52, 0.110, 3); // Bottom of Drop #2

  // Tight lower back-left turnaround & Drop #3 dip (z = 0.240 -> 0.090)
  add(-0.08, -0.48, 0.125, 3);
  add(-0.62, -0.34, 0.240, 3); // Airtime crest #3
  add(-0.82, -0.06, 0.130, 3);
  add(-0.84,  0.24, 0.090, 3); // Bottom of Drop #3

  // 35..36: Straight Yellow-Fin Magnetic Brake Run -> Station #0
  add(-0.82,  0.42, 0.083, 4);
  add(-0.74,  0.52, 0.080, 4);

  return W;
}

const WILD_MOUSE_ANCHORS = buildWildMouseWaypoints();

function wmLayout(R, mode) {
  wmLayout._c = wmLayout._c || {};
  const key = mode + '|' + R;
  if (wmLayout._c[key]) return wmLayout._c[key];

  const N = 1100;
  // Single-tile pointy-top isometric hex semi-axes: horizontal radius 0.866*R, vertical radius 0.58*R
  const A = 0.76 * R;
  const B = 0.50 * R;
  const zsc = 0.96;
  const k = 1.0;

  // Orientation transforms inside the single hex tile (rot120 rotates by +120 deg in isometric plane)
  const rotAng = mode === 'rot120' ? (Math.PI * 2) / 3 : 0;
  const cosR = Math.cos(rotAng), sinR = Math.sin(rotAng);
  const ax = [cosR, sinR * 0.58];
  const lt = [-sinR, cosR * 0.58];
  const hexes = [[0, 0]];

  const W = WILD_MOUSE_ANCHORS, m = W.length, dense = [];
  const getPt = idx => W[((idx % m) + m) % m];

  // Tight tension Catmull-Rom (tau = 0.36) so hairpin switchbacks stay crisp and geometric
  const tau = 0.36;
  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 28;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => {
        const m1 = tau * (v2 - v0);
        const m2 = tau * (v3 - v1);
        return (2 * t3 - 3 * t2 + 1) * v1 + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * v2 + (t3 - t2) * m2;
      };
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.06, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        flag: p1[3],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  const heading = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const mLen = Math.hypot(dx, dy) || 1;
    dx /= mLen; dy /= mLen;
    n.push([-dy, dx]);
    heading.push(Math.atan2(dy, dx));
  }

  // Signed curvature for lateral car snap around the 180° hairpin switchbacks
  const rawCurv = new Float64Array(N);
  const win = 8;
  for (let i = 0; i < N; i++) {
    const h0 = heading[(i + N - win) % N];
    const h1 = heading[(i + win) % N];
    let dh = h1 - h0;
    while (dh > Math.PI) dh -= Math.PI * 2;
    while (dh < -Math.PI) dh += Math.PI * 2;
    rawCurv[i] = dh / (2 * win * (Lt / N));
  }
  const curv = new Float64Array(N);
  const blur = 6;
  for (let i = 0; i < N; i++) {
    let sum = 0;
    for (let b = -blur; b <= blur; b++) sum += rawCurv[(i + N + b) % N];
    curv[i] = sum / (2 * blur + 1);
  }

  return (wmLayout._c[key] = { N, g, z, n, curv, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Single-car Wild Mouse cycle profile:
//   1. Boarded / Dwell (~2.0s) — single 4-rider car stopped in station
//   2. Dispatching (~0.35x) — rolls out to chain lift base
//   3. Chain Lift (~0.32x) — steady climb up the back-left lift hill
//   4. Hairpin Switchbacks! (~0.88x) — brisk traverse across the 4 stacked 180° zig-zag turns
//   5. Mouse Drops! (~1.30x) — fast gravity plunges down the 3 drops & bunny hops
//   6. Magnetic Brakes — smooth stop back into the boarding station
function buildWildMouseCycleProfile() {
  if (buildWildMouseCycleProfile._cache) return buildWildMouseCycleProfile._cache;
  const L = wmLayout(100, 'std');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.0);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Hairpin Switchbacks!';

    if (seg >= 0.0 && seg < 4.2) {
      const tOut = smoothstep(1.0, 4.2, seg);
      spd = 0.24 + 0.14 * tOut;
      label = 'Dispatching';
    } else if (flg === 1 || (seg >= 4.2 && seg < 7.8)) {
      spd = 0.32;
      label = 'Chain Lift';
    } else if (flg === 2 || (seg >= 7.8 && seg < 21.0)) {
      spd = 0.88;
      label = 'Hairpin Switchbacks!';
    } else if (flg === 4 || seg >= 30.8) {
      const rem = seg >= 30.8 ? (33.0 - seg) / 2.2 : (1.0 - seg) / 2.2;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.18 + 0.72 * (tBrake * tBrake);
      label = 'Magnetic Brakes';
    } else {
      spd = 1.05 + 0.42 * (1 - zNorm);
      label = 'Mouse Drops!';
    }

    vArr[u] = Math.max(0.16, spd);
    stateArr[u] = label;
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 12.6 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.0;
  const totalSec = dwellSec + rawT[N];

  return (buildWildMouseCycleProfile._cache = { N, stCenter, rawT, vArr, stateArr, dwellSec, totalSec });
}

function sampleWildMouseCycle(cycleSec) {
  const C = buildWildMouseCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell', speed: 0 };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo], speed: C.vArr[lo] };
}

function wmDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#dc2626';
  const supCol  = op.support || '#e2e8f0';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const curSpd  = typeof op.speed === 'number' ? op.speed : 1.0;
  const L       = wmLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const hw      = R * 0.0155 * k;
  const spD     = R * 0.0145 * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  // Flat-banked Wild Mouse track geometry
  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i];
    const R1 = [p[0] + n[0] * hw, p[1] + n[1] * hw];
    const R2 = [p[0] - n[0] * hw, p[1] - n[1] * hw];
    const SP = [p[0], p[1] + spD];
    ED.push({ p, R1, R2, SP, lx: n[0], ly: n[1] });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.036, R * 0.024);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.24, y = p[1] + z * 0.12; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.20)';
  ctx.lineWidth = R * 0.044 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const isLightSup = (() => {
    if (!supCol || supCol[0] !== '#') return false;
    const n = parseInt(supCol.slice(1), 16);
    const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return lum > 0.62;
  })();

  const supHi   = isLightSup ? '#ffffff' : shade(supCol, 0.34);
  const supMid  = supCol;
  const supDark = isLightSup ? '#94a3b8' : shade(supCol, -0.42);
  const spDark  = shade(accent, -0.45);
  const spMid   = accent;
  const spLight = shade(accent, 0.36);

  const drawLatticePost = (foot, topPt, rCol) => {
    const fw = rCol * 1.45, fh = rCol * 0.68;
    poly([
      [foot[0] - fw, foot[1]],
      [foot[0], foot[1] + fh],
      [foot[0] + fw, foot[1]],
      [foot[0], foot[1] - fh]
    ], '#94a3b8');
    line(foot, topPt, supDark, rCol * 1.85);
    line([foot[0] - rCol * 0.3, foot[1]], [topPt[0] - rCol * 0.3, topPt[1]], supMid, rCol * 1.25);
    line([foot[0] - rCol * 0.5, foot[1]], [topPt[0] - rCol * 0.5, topPt[1]], supHi, rCol * 0.55);
  };

  // =========================================================================
  // 2. SIGNATURE MAURER / MACK MULTI-STORY STEEL LATTICE SUPPORT GRID
  // =========================================================================
  // Dense vertical steel lattice columns + multi-tier horizontal ledger beams & diagonal X-bracing
  // supporting the stacked hairpin switchback deck and drops inside the single hex tile
  const gridCols = [];
  let acc = 0;
  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const zi = L.z[i];
    const sg = L.segIdx[i];
    if (sg < 2.6 || sg > 32.2) continue; // Keep station & brake approach clean
    const spacing = (zi > R * 0.36 ? R * 0.135 : R * 0.165) * k;
    if (acc < spacing || zi < R * 0.08) continue;
    acc = 0;

    const gPt = L.g[i], spPt = ED[i].SP;
    gridCols.push({ gPt, spPt, zi, i });

    items.push({ k: gPt[1] + zi * 0.04 - 0.006, f: () => {
      drawLatticePost(gPt, spPt, R * 0.0085 * k);
    }});
  }

  // Add horizontal ledger tie-beams & diagonal X-bracing between adjacent tall lattice posts
  for (let a = 0; a < gridCols.length; a++) {
    for (let b = a + 1; b < gridCols.length; b++) {
      const cA = gridCols[a], cB = gridCols[b];
      const dist = Math.hypot(cA.gPt[0] - cB.gPt[0], cA.gPt[1] - cB.gPt[1]);
      if (dist > R * 0.14 && dist < R * 0.34 && cA.zi > R * 0.24 && cB.zi > R * 0.24) {
        const minZ = Math.min(cA.zi, cB.zi);
        const tiers = minZ > R * 0.42 ? 2 : 1;
        const key = Math.min(cA.gPt[1], cB.gPt[1]) + minZ * 0.03 - 0.008;

        items.push({ k: key, f: () => {
          for (let t = 1; t <= tiers; t++) {
            const hFrac = (t / (tiers + 0.35));
            const hA = cA.gPt[1] - minZ * hFrac;
            const hB = cB.gPt[1] - minZ * hFrac;
            const hA0 = cA.gPt[1] - minZ * ((t - 1) / (tiers + 0.35));
            const hB0 = cB.gPt[1] - minZ * ((t - 1) / (tiers + 0.35));
            // Horizontal ledger beam
            line([cA.gPt[0], hA], [cB.gPt[0], hB], supDark, R * 0.0052 * k);
            line([cA.gPt[0], hA], [cB.gPt[0], hB], supHi,   R * 0.0024 * k);
            // Diagonal X-bracing
            line([cA.gPt[0], hA0], [cB.gPt[0], hB],  supMid,  R * 0.0032 * k);
            line([cB.gPt[0], hB0], [cA.gPt[0], hA],  supDark, R * 0.0032 * k);
          }
        }});
      }
    }
  }

  // =========================================================================
  // 3. WILD MOUSE BOX-TRUSS TRACK RAILS, LIFT CATWALK & CREST MARQUEE ARCH
  // =========================================================================
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05;

    items.push({ k: key, f: () => {
      // Lower central box-truss spine
      line(ei.SP, ej.SP, spDark, R * 0.0115 * k);
      line([ei.SP[0] - R * 0.0015, ei.SP[1] - R * 0.0015], [ej.SP[0] - R * 0.0015, ej.SP[1] - R * 0.0015], spMid, R * 0.0075 * k);

      // Closely spaced Wild Mouse cross-tie web frames
      if (i % 2 === 0) {
        line(ei.SP, ei.R1, spDark,  R * 0.0044 * k);
        line(ei.SP, ei.R2, spDark,  R * 0.0044 * k);
        line(ei.R1, ei.R2, spDark,  R * 0.0044 * k);
        line(ei.R1, ei.R2, spLight, R * 0.0022 * k);
      }

      // Twin tubular steel running rails
      line(ei.R1, ej.R1, spDark,  R * 0.0064 * k);
      line(ei.R2, ej.R2, spDark,  R * 0.0064 * k);
      line(ei.R1, ej.R1, spMid,   R * 0.0045 * k);
      line(ei.R2, ej.R2, spMid,   R * 0.0045 * k);
      line(ei.R1, ej.R1, spLight, R * 0.0020 * k);
      line(ei.R2, ej.R2, spLight, R * 0.0020 * k);

      // Straight chain lift hill: central chain + maintenance catwalk + yellow safety handrail
      if (flg === 1) {
        line(ei.p, ej.p, '#1e293b', R * 0.0044 * k);
        const cw1 = [ei.R2[0] - ei.lx * hw * 1.15, ei.R2[1] - ei.ly * hw * 1.15];
        const cw2 = [ej.R2[0] - ei.lx * hw * 1.15, ej.R2[1] - ej.ly * hw * 1.15];
        line(cw1, cw2, '#475569', R * 0.0095 * k);
        const railH = R * 0.015 * k;
        if (i % 2 === 0) {
          line(ei.R2, cw1, '#64748b', R * 0.0035 * k);
          line(cw1, [cw1[0], cw1[1] - railH], '#facc15', R * 0.0024 * k);
        }
        line([cw1[0], cw1[1] - railH], [cw2[0], cw2[1] - railH], '#facc15', R * 0.0028 * k);
      }

      // Final magnetic brake run with dual catwalks & yellow brake fins
      if (flg === 4) {
        const cwL1 = [ei.R1[0] + ei.lx * hw * 1.05, ei.R1[1] + ei.ly * hw * 1.05];
        const cwL2 = [ej.R1[0] + ei.lx * hw * 1.05, ej.R1[1] + ej.ly * hw * 1.05];
        const cwR1 = [ei.R2[0] - ei.lx * hw * 1.05, ei.R2[1] - ei.ly * hw * 1.05];
        const cwR2 = [ej.R2[0] - ei.lx * hw * 1.05, ej.R2[1] - ej.ly * hw * 1.05];
        line(cwL1, cwL2, '#475569', R * 0.0080 * k);
        line(cwR1, cwR2, '#475569', R * 0.0080 * k);
        if (i % 2 === 0) {
          line(ei.p, ej.p, '#facc15', R * 0.0062 * k);
        }
      }
    }});
  }

  // Classic "WILD MOUSE" Marquee Arch Sign at the top of the Lift Hill Crest (seg ~ 7.3)
  let crestI = 0, bestCrest = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 7.3);
    if (d < bestCrest) { bestCrest = d; crestI = i; }
  }
  const cEd = ED[crestI];
  items.push({ k: L.g[crestI][1] + L.z[crestI] * 0.05 + 0.012, f: () => {
    const archH = R * 0.068 * k;
    const postL0 = [cEd.R1[0] + cEd.lx * hw * 0.6, cEd.R1[1] + cEd.ly * hw * 0.6];
    const postR0 = [cEd.R2[0] - cEd.lx * hw * 0.6, cEd.R2[1] - cEd.ly * hw * 0.6];
    const postL1 = [postL0[0], postL0[1] - archH];
    const postR1 = [postR0[0], postR0[1] - archH];

    line(postL0, postL1, supDark, R * 0.007 * k);
    line(postR0, postR1, supDark, R * 0.007 * k);
    const signH = R * 0.024 * k;
    poly([
      postL1,
      postR1,
      [postR1[0], postR1[1] - signH],
      [postL1[0], postL1[1] - signH]
    ], '#facc15', '#dc2626', R * 0.004 * k);
    // Carnival marquee bulb dots
    for (let b = 0; b <= 4; b++) {
      const t = b / 4;
      const bx = postL1[0] + (postR1[0] - postL1[0]) * t;
      const by = postL1[1] + (postR1[1] - postL1[1]) * t - signH * 0.5;
      ctx.fillStyle = b % 2 ? '#ffffff' : '#dc2626';
      ctx.beginPath();
      ctx.arc(bx, by, R * 0.0032 * k, 0, 7);
      ctx.fill();
    }
  }});

  // =========================================================================
  // 4. COMPACT WILD MOUSE BOARDING STATION (FRONT-LEFT EDGE)
  // =========================================================================
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.12) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.88) < 0.08) stI1 = i;
  }
  const g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const stN = L.n[Math.round((stI0 + stI1) / 2)];
  const pf = (gx, off, up) => [gx[0] + stN[0] * off, gx[1] + stN[1] * off - up];
  const wBack = Rk * 0.064, wFront = -Rk * 0.066;
  const zDeck = Rk * 0.020, zEave = Rk * 0.128, zPeak = Rk * 0.164;

  items.push({ k: stMinY - Rk * 0.06, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#334155');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.005);
    [0.10, 0.5, 0.90].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, zDeck), pf(gx, wBack * 0.9, zEave), '#94a3b8', Rk * 0.009);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.24, f: () => {
    [0.10, 0.5, 0.90].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, zDeck), pf(gx, wFront * 0.9, zEave), '#cbd5e1', Rk * 0.009);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], '#cbd5e1', '#64748b', Rk * 0.005);
    poly([rB0, rF0, rM0], '#64748b');
    poly([rB1, rF1, rM1], '#94a3b8');
    poly([rM0, rM1, rF1, rF0], '#f8fafc', '#64748b', Rk * 0.006);
    line(rF0, rF1, accent, Rk * 0.010);
    line(rM0, rM1, '#facc15', Rk * 0.008);
  }});

  // =========================================================================
  // 5. SINGLE 4-RIDER COMPACT WILD MOUSE CAR (2x2 SEATING TUB)
  // =========================================================================
  const drawWildMouseCar = i => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];

    // Subtle lateral hairpin lean/snap on sharp turns
    const lean = Math.max(-0.24, Math.min(0.24, L.curv[idx] * (R * 0.14) * curSpd));
    const lx = Rk * 0.025, wy = Rk * 0.023;
    const c = [p[0] + ei.lx * lean * wy, p[1] + ei.ly * lean * wy - Rk * 0.006];

    const q = (a, bb, dz) => [
      c[0] + tx * a + ei.lx * bb,
      c[1] + ty * a + ei.ly * bb - dz
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.018, f: () => {
      // Dark undercarriage wheel bogie & safety bumper wrap
      poly([
        q(-lx * 1.12, -wy * 1.05, 0),
        q( lx * 1.18, -wy * 0.96, 0),
        q( lx * 1.18,  wy * 0.96, 0),
        q(-lx * 1.12,  wy * 1.05, 0)
      ], '#1e293b', '#0f172a', Rk * 0.003);

      // Classic Wild Mouse sculpted fiberglass tub body (two-tone accent + yellow/white stripe)
      const hBody = Rk * 0.013;
      poly([
        q(-lx * 1.02, -wy * 0.94, hBody),
        q( lx * 1.10, -wy * 0.84, hBody),
        q( lx * 1.10,  wy * 0.84, hBody),
        q(-lx * 1.02,  wy * 0.94, hBody)
      ], accent, '#f8fafc', Rk * 0.0028);

      // Rounded front hood & mouse-ear / headlamp detail
      poly([
        q( lx * 0.45, -wy * 0.84, hBody + Rk * 0.002),
        q( lx * 1.14, -wy * 0.72, hBody),
        q( lx * 1.14,  wy * 0.72, hBody),
        q( lx * 0.45,  wy * 0.84, hBody + Rk * 0.002)
      ], '#facc15', '#334155', Rk * 0.0024);

      // 4 Riders in classic 2x2 Wild Mouse seating (back row + front row)
      [
        [-lx * 0.52, -wy * 0.44, 0],
        [-lx * 0.52,  wy * 0.44, 1],
        [ lx * 0.14, -wy * 0.44, 2],
        [ lx * 0.14,  wy * 0.44, 3]
      ].forEach(([rx, ry, rIdx]) => {
        const torso = q(rx, ry, hBody + Rk * 0.004);
        const head  = q(rx + lx * 0.04, ry, hBody + Rk * 0.012);
        ctx.fillStyle = ['#38bdf8', '#f43f5e', '#22c55e', '#a855f7'][(idx + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], Rk * 0.0068, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], Rk * 0.0060, 0, 7);
        ctx.fill();
      });
    }});
  };

  const carIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  drawWildMouseCar(carIdx);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function wildMouseSprite(R, mode, dir, accent, support, pFrac, speed, scale) {
  wildMouseSprite._c = wildMouseSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#e2e8f0';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const sQuant = Math.round((speed || 0) * 100);
  const key = [mode, dir, R, accent, sup, pQuant, sQuant, sc].join('|');
  if (wildMouseSprite._c[key]) return wildMouseSprite._c[key];

  const W = Math.ceil(2.35 * R);
  const H = Math.ceil(2.65 * R);
  const oy = 1.75 * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  wmDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000, speed: sQuant / 100 }, mode);
  g.restore();

  const keys = Object.keys(wildMouseSprite._c);
  if (keys.length > 180) delete wildMouseSprite._c[keys[0]];
  return (wildMouseSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawWildMouseCoaster(ctx, cx, cy, R, o) {
  o = o || {};
  const mode = o.mode || 'std';
  const dir  = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = wildMouseSprite(R, mode, dir, o.accent || '#dc2626', o.support || '#e2e8f0', o.phase || 0, o.speed || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function wildMouseFootprint(R, mode, dir) {
  const L = wmLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 6) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.095 });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { draw: drawWildMouseCoaster, sample: sampleWildMouseCycle };
    })(),
    classic_looper: (() => {


/* ===== LOOPING COASTER (Arrow Dynamics style, two hexes, animated train) =====
 * Layout (local frame, u along the hex pair, v toward the viewer): station on the back lane (east), straight chain lift west along the
 * back wall, a banked crest turn, a steep first drop heading east, a vertical loop, an airtime hill, two back-to-back corkscrews,
 * and a banked U-turn on the east hex into the station brake run. */
const LC_ACCENT='#2563eb',LC_SUPPORT='#f4f6fa',LC_TRAIN='#dc2626';
function lcShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const LC_TH=Math.PI/3;
function lcLoop(P,a,r,shift,fwd,n,z0){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,f=r*Math.sin(ph)+fwd*t;out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),0]);}return out;}
function lcCork(P,a,rc,fwd,n,z0,sg){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,env=Math.min(1,3.0*Math.sin(Math.PI*t)),r=rc*env,f=fwd*t,lat=sg*r*Math.sin(ph);
    out.push([P[0]+d[0]*f+l[0]*lat,P[1]+d[1]*f+l[1]*lat,z0+r*(1-Math.cos(ph)),(sg*ph*180/Math.PI)%360]);}return out;}
function lcControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};const all=(a,t0,t1)=>{a.forEach((p,i)=>{C.push(p);if(i===0&&t0)T[t0]=C.length-1;if(i===a.length-1&&t1)T[t1]=C.length-1;});};
  add(1.02,-0.46,0.06,0,'stA');add(0.76,-0.46,0.06);add(0.52,-0.46,0.06,0,'stB');
  add(0.28,-0.46,0.07,0,'lift0');add(0.05,-0.46,0.16);add(-0.2,-0.46,0.30);add(-0.5,-0.47,0.48);add(-0.8,-0.47,0.66);add(-1.05,-0.47,0.79);add(-1.25,-0.47,0.88,0,'lift1');
  add(-1.42,-0.45,0.93,0,'crest0');add(-1.56,-0.34,0.94);add(-1.60,-0.17,0.94);add(-1.54,0.0,0.94);add(-1.40,0.10,0.93);add(-1.24,0.13,0.90,0,'dropTop');
  add(-1.14,0.13,0.81);add(-1.04,0.13,0.66);add(-0.95,0.13,0.48);add(-0.86,0.13,0.31);add(-0.78,0.13,0.18);add(-0.70,0.13,0.10);add(-0.60,0.13,0.06,0,'dropEnd');
  all(lcLoop([-0.58,0.13],-0.22,0.35,0.17,0.38,26,0.06),'loop0','loop1');
  add(0.03,0.23,0.12);add(0.16,0.23,0.19,0,'hill');add(0.29,0.23,0.15);add(0.40,0.23,0.08);
  all(lcCork([0.40,0.23],-0.12,0.15,0.37,28,0.08,1),'cork0');
  all(lcCork([0.76,0.19],-0.12,0.15,0.37,28,0.08,1),null,'cork1');
  add(1.26,0.20,0.06,0,'turn0');add(1.40,0.10,0.06);add(1.46,-0.08,0.06);add(1.40,-0.28,0.06);add(1.25,-0.42,0.06,0,'turn1');
  return{pts:C,tags:T};}
/* centripetal Catmull-Rom with shortest-angle interpolation of the bank (4th) component */
function lcSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p1=P[i],un=p=>{const q=p.slice();q[3]+=360*Math.round((p1[3]-p[3])/360);return q;},p0=un(P[(i-1+n)%n]),p2=un(P[(i+1)%n]),p3=un(P[(i+2)%n]),t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function lcLayout(mode,dir){lcLayout._c=lcLayout._c||{};const key=mode+dir;if(lcLayout._c[key])return lcLayout._c[key];
  const th=mode==='side'?0:LC_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=lcControl(),raw=lcSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  const out=[];
  for(let i=0;i<N;i++){const t=T3[i],t2=T3[(i+2)%N],t0=T3[(i-2+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(4*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-0.95,Math.min(0.95,kap*0.2))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const hexes=mode==='side'?[[-0.866,0],[0.866,0]]:[[-0.433,-0.75],[0.433,0.75]];
  return lcLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:hexes.map(h=>[(mir?-h[0]:h[0]),h[1]]),mapV};}
/* ---- ride cycle: speed profile along the circuit, head = float sample index of the lead car ---- */
function lcCycle(){if(lcCycle._c)return lcCycle._c;const L=lcLayout('side','NW-SE'),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=0;for(let i=0;i<N;i++)if(S[i].ci>=0.45+2.0&&S[i].u<0.60){stop=i;break;}
  stop=tg.stB+Math.round(0.06/ds);const O=j=>(stop+j)%N,jc=(tg.crest0-stop+N)%N,zc=S[O(jc)].Z,vl=0.34,vc=0.28,g=1.25,vs=0.10,ab=0.9,aa=0.45;
  const v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;
    if(j<jc){sp=Math.min(vl,Math.sqrt(2*aa*(j+1)*ds+0.0025));}
    else{const fr=(j-jc)/(N-jc),Eh=Math.max(0,vc*vc+2*g*(zc-o.Z)*(1-0.30*fr));sp=Math.sqrt(Eh);sp=Math.max(sp,0.30);}
    const dst=(N-j)*ds;sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*dst));v[j]=Math.max(0.05,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.2,total=tm[N]+dwell;
  const names=[[tg.stB,tg.lift0,'Departing'],[tg.lift0,tg.crest0,'Chain lift hill'],[tg.crest0,tg.dropEnd,'Crest and first drop'],[tg.dropEnd,tg.loop1,'Vertical loop'],[tg.loop1,tg.cork0,'Airtime hill'],[tg.cork0,tg.cork1,'Double corkscrew'],[tg.cork1,tg.turn1,'Banked turn'],[tg.turn1,N+tg.stB,'Brake run']];
  const stateAt=i=>{for(const[a,b,n] of names){if(i>=a&&i<b)return n;if(b>N&&i+N>=a&&i+N<b)return n;}return'Departing';};
  return lcCycle._c={N,stop,total,dwell,tm,stateAt,L:{N,ds}};}
function lcSample(time){const C=lcCycle(),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding',frac:t/C.total};
  const tt=t-C.dwell;let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:t>C.total-0.6&&0?'Boarding':C.stateAt(Math.floor(head)),frac:t/C.total};}

/* static layer (track, supports, station) cached as a depth-sorted item list; the train is merged in per frame */
function lcBuild(R,mode,dir,o){lcBuild._c=lcBuild._c||{};const key=[mode,dir,R,o.accent,o.support].join('|');if(lcBuild._c[key])return lcBuild._c[key];
  const accent=o.accent,sup=o.support,L=lcLayout(mode,dir),N=L.N,S=L.S,hw=0.0175,thk=0.012,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const ctx0=null;const items=[];
  const line=(c,a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
  const poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=0.7;c.stroke();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||R*0.006;c.stroke();}};
  const P=i=>{const q=S[(i+N)%N];return sc(q.X,q.Y,q.Z);};
  const ED=S.map(q=>{const c=sc(q.X,q.Y,q.Z),Lx=q.L,Nn=q.N,e=(s,w)=>sc(q.X+Lx[0]*hw*w*s,q.Y+Lx[1]*hw*w*s,q.Z+Lx[2]*hw*w*s);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:c,E1:e(1,1),E2:e(-1,1),R1:e(1,0.8),R2:e(-1,0.8),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const rail=lcShade(accent,0.28),dk=lcShade(accent,-0.45),mid=lcShade(accent,-0.25);
  const liftA=L.tg.lift0,liftB=L.tg.lift1;
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],q=S[i],kk=0.58*q.Y+q.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:kk,f:c=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly(c,[ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],dk);
        line(c,[ei.p[0]+off[0]*0.6,ei.p[1]+off[1]*0.6],[ej.p[0]+off[0]*0.6,ej.p[1]+off[1]*0.6],mid,R*0.0095);
        poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],accent);
        if(i%3===0)line(c,ei.E1,ei.E2,dk,R*0.0042);
        line(c,ei.R1,ej.R1,rail,R*0.0072);line(c,ei.R2,ej.R2,rail,R*0.0072);line(c,ei.R1,ej.R1,'rgba(255,255,255,.45)',R*0.0022);line(c,ei.R2,ej.R2,'rgba(255,255,255,.45)',R*0.0022);
        if(lift&&i%4===0)line(c,ei.E1,ei.E2,'#141a28',R*0.005);}
      else{poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],dk);line(c,ei.R1,ej.R1,mid,R*0.0068);line(c,ei.R2,ej.R2,mid,R*0.0068);}}});}
  /* supports: white tubular bents */
  const tubeC=lcShade(sup,-0.38),tubeH=lcShade(sup,0.45),braceC=lcShade(sup,-0.18);
  const tube=(c,a,b,w)=>{line(c,a,b,tubeC,w);line(c,[a[0]-w*0.2,a[1]],[b[0]-w*0.2,b[1]],tubeH,w*0.5);};
  const foot=(c,g)=>{c.fillStyle='rgba(20,28,40,.30)';c.beginPath();c.ellipse(g[0],g[1]+R*0.003,R*0.028,R*0.011,0,0,7);c.fill();c.fillStyle=lcShade(sup,-0.5);c.beginPath();c.ellipse(g[0],g[1],R*0.017,R*0.0075,0,0,7);c.fill();};
  const crest0=L.tg.crest0,holdI=L.tg.dropTop,l0=L.tg.loop0,l1=L.tg.loop1;
  let apex=l0,az=0;for(let i=l0;i<=l1;i++)if(S[i].Z>az){az=S[i].Z;apex=i;}
  const SB={u0:0.50,u1:0.98,v0:-0.58,v1:-0.36};
  const inSB=q=>q.u>SB.u0-0.02&&q.u<SB.u1+0.02&&q.v>SB.v0&&q.v<SB.v1+0.04&&q.Z<0.12;
  let acc=0,lastG=null,bent=0;
  for(let i=0;i<N;i++){const q=S[i];acc+=L.ds;const inCrest=i>=crest0-10&&i<=holdI+4,sl=q.slope,lift=i>=L.tg.lift0&&i<L.tg.lift1,inLoop=i>=l0&&i<=l1,isApex=i===apex;
    const sp=isApex?0:inCrest?0.17:sl>0.7?0.24:lift?0.27:inLoop?0.22:q.Z>0.3?0.40:0.62;
    if((!isApex&&(acc<sp||q.Z<0.08))||inSB(q))continue;
    const G=sc(q.X,q.Y,0);if(!isApex&&lastG&&Math.hypot(G[0]-lastG[0],G[1]-lastG[1])<R*(inCrest?0.11:lift?0.14:0.17))continue;acc=0;lastG=G;bent++;
    const H=ED[i].p,top=[H[0],H[1]+thk*R*1.2],kk=0.58*q.Y+q.Z*0.05-0.002,Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],Tv=[q.T[0],0.58*q.T[1]],tm=Math.hypot(Tv[0],Tv[1])||1,tu=[Tv[0]/tm,Tv[1]/tm],zf=Math.min(1,q.Z/0.9),par=bent%2?1:-1;
    items.push({k:kk,f:c=>{
      if(isApex){/* tall loop columns */
        const sg=R*0.06,st=R*0.018;const legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg,G[1]+lu[1]*s*sg],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
        legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*0.027));
        [[0.18,0.5],[0.52,0.82]].forEach(([f0,f1])=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.008);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.008);});
        line(c,[top[0]-lu[0]*R*0.07,top[1]-lu[1]*R*0.07],[top[0]+lu[0]*R*0.07,top[1]+lu[1]*R*0.07],tubeH,R*0.013);return;}
      const sg=R*(0.026+(inCrest?0.05:0.07)*zf),ln=R*(inCrest?0.03:0.05)*zf*par,st=R*0.016,legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg+tu[0]*ln,G[1]+lu[1]*s*sg+tu[1]*ln],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
      if(q.Z<0.32&&!inCrest){foot(c,G);tube(c,G,[(G[0]+top[0])/2,(G[1]+top[1])/2],R*0.02);tube(c,[(G[0]+top[0])/2,(G[1]+top[1])/2],top,R*0.014);line(c,[top[0]-lu[0]*R*0.04,top[1]-lu[1]*R*0.04],[top[0]+lu[0]*R*0.04,top[1]+lu[1]*R*0.04],tubeH,R*0.009);return;}
      legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*(0.015+0.007*zf)));
      const X=(f0,f1)=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.0065);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.0065);};
      if(q.Z>0.2)X(0.12,0.46);if(q.Z>0.5)X(0.52,0.86);
      line(c,[top[0]-lu[0]*R*0.045,top[1]-lu[1]*R*0.045],[top[0]+lu[0]*R*0.045,top[1]+lu[1]*R*0.045],tubeH,R*0.01);}});}
  /* lift chain cogs / catwalk rungs */
  for(let i=L.tg.lift0+4;i<L.tg.lift1;i+=7){const q=S[i];items.push({k:0.58*q.Y+q.Z*0.05+0.003,f:c=>{const a=sc(q.X+q.L[0]*hw*1.25,q.Y+q.L[1]*hw*1.25,q.Z),b=sc(q.X+q.L[0]*hw*2.9,q.Y+q.L[1]*hw*2.9,q.Z);line(c,a,b,lcShade(sup,-0.1),R*0.0045);}});}
  /* station: open-front platform hall (back wall, posts, roof), platform slab in front */
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const face=(c,pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);const vis=n[1]+0.58*nrm[2]>0.02;if(!vis)return;poly(c,pts3.map(p=>W(p[0],p[1],p[2])),col,lcShade(col,-0.3),R*0.004);};
  const box=(c,u0,u1,v0,v1,z0,z1,top,fr,sd)=>{face(c,[[u0,v1,z0],[u1,v1,z0],[u1,v1,z1],[u0,v1,z1]],[0,1,0],fr);face(c,[[u1,v0,z0],[u1,v1,z0],[u1,v1,z1],[u1,v0,z1]],[1,0,0],sd);face(c,[[u0,v0,z0],[u0,v1,z0],[u0,v1,z1],[u0,v0,z1]],[-1,0,0],sd);face(c,[[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],[0,0,1],top);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v0);
  items.push({k:0.58*bm[1]+0.001,f:c=>{box(c,SB.u0,SB.u1,SB.v0,SB.v0+0.03,0,0.13,'#dfe4ee','#cfd6e2','#b3bccb');
    for(let q=0;q<4;q++){const u=SB.u0+0.03+q*(SB.u1-SB.u0-0.06)/3;box(c,u-0.007,u+0.007,-0.545,-0.53,0,0.13,'#e8ecf4','#d6dce8','#b3bccb');}
    box(c,SB.u0-0.025,SB.u1+0.025,-0.60,-0.50,0.13,0.15,'#e4e8f0',accent,lcShade(accent,-0.3));}});
  const pm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*pm[1]+0.04,f:c=>{box(c,SB.u0-0.02,SB.u1+0.02,-0.42,-0.33,0,0.03,'#c9c2b2','#b0a995','#968f7c');
    for(let q=0;q<5;q++){const u=SB.u0+0.02+q*(SB.u1-SB.u0-0.04)/4;box(c,u-0.004,u+0.004,-0.352,-0.344,0.03,0.07,'#e8ecf4','#d6dce8','#b3bccb');}
    face(c,[[SB.u0,-0.344,0.062],[SB.u1,-0.344,0.062],[SB.u1,-0.344,0.07],[SB.u0,-0.344,0.07]],[0,1,0],'#aab3c4');}});
  /* load/brake fins (little signs) */
  items.sort((a,b)=>a.k-b.k);
  return lcBuild._c[key]={items,L,sc};}
/* train: 4 cars, 2 rows x 2 seats each; car box in the track frame */
function lcCars(L,head,count){const N=L.N,spc=0.092/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function lcDrawCar(c,R,cr,col,accent){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.036,hw2=0.027,h0=0.008,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],lcShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],lcShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],lcShade(col,0.0)],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],lcShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],lcShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],lcShade(col,-0.18)]];
  const vv=(m)=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  /* wheel carriage / underframe */
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  poly([pt(-hl*0.8,-hw2*0.6,0),pt(hl*0.8,-hw2*0.6,0),pt(hl*0.8,hw2*0.6,0),pt(-hl*0.8,hw2*0.6,0)].map(p=>p),'#2a3144');
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,lcShade(fc,-0.35),R*0.0035);});
  /* seat rows: two seat backs with riders' heads, lap bars */
  if(vv([0,0,1])>-0.3||true){[-0.019,0.019].forEach((a,ri)=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.004),hd=pt(a-0.006,s*hw2*0.5,h1+0.024);
    c.fillStyle='#2a3144';c.beginPath();c.ellipse(b[0],b[1],R*0.0075,R*0.0042,0,0,7);c.fill();});});}
  const noseA=pt(hl,0,h1-0.012),noseB=pt(hl,0,h1);c.strokeStyle=lcShade(col,0.5);c.lineWidth=R*0.003;c.beginPath();c.moveTo(noseA[0],noseA[1]);c.lineTo(noseB[0],noseB[1]);c.stroke();
}
function lcRender(ctx,cx,cy,R,mode,dir,o){o=o||{};const op={accent:o.accent||LC_ACCENT,support:o.support||LC_SUPPORT},B=lcBuild(R,mode,dir,op),L=B.L,train=o.train||LC_TRAIN;
  const cars=o.head==null||o.noTrain?[]:lcCars(L,o.head,4).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){lcDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}it.f(ctx);}
  while(ci<cars.length){lcDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Two-hex ride. (cx,cy) = midpoint of the two hex centres; R = hex radius in px. Ride only (no ground), live-animated train.
   drawLoopingCoasterSide(ctx,cx,cy,R,{accent,support,train,head})
   drawLoopingCoasterDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent,support,train,head})
   head = float sample index of the lead car (use loopingCoasterSample(seconds).head), omit for no train. */
function drawLoopingCoasterSide(ctx,cx,cy,R,o){o=o||{};lcRender(ctx,cx,cy,R,'side','NW-SE',o);}
function drawLoopingCoasterDiag(ctx,cx,cy,R,o){o=o||{};lcRender(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o);}
function loopingCoasterSample(t){return lcSample(t);}
const LC_COLORWAYS=[['#2563eb','#f4f6fa','#dc2626','Corkscrew (blue track, white supports, red train)'],['#dc2626','#1e293b','#f8fafc','Red track, charcoal supports'],['#16a34a','#f4f6fa','#facc15','Green track, yellow train'],['#7c3aed','#e2e8f0','#f97316','Purple track, orange train'],['#ea580c','#f4f6fa','#1d4ed8','Orange track, blue train'],['#0f172a','#cbd5e1','#ef4444','Black track, silver supports']];
const LC_BAKE={};
function bakeLoopingCoaster(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||LC_ACCENT,s=opts.support||LC_SUPPORT,tr=opts.train||LC_TRAIN,hd=opts.head==null?lcCycle().stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(LC_BAKE[key])return LC_BAKE[key];
  const W=Math.ceil(R*6*pr),H=Math.ceil(R*5*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE';lcRender(c,ax/pr,ay/pr,R,mode,dir,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return LC_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawLoopingCoasterBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
function loopingCoasterCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=lcLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawLoopingCoasterSide, diag: drawLoopingCoasterDiag, sample: loopingCoasterSample };
    })(),
    classic_hyper: (() => {


/* ===== LOOPING COASTER (Arrow Dynamics style, two hexes, animated train) =====
 * Layout (local frame, u along the hex pair, v toward the viewer): station on the back lane (east), straight chain lift west along the
 * back wall, a banked crest turn, a steep first drop heading east, a vertical loop, an airtime hill, two back-to-back corkscrews,
 * and a banked U-turn on the east hex into the station brake run. */
const CH_ACCENT='#c81e1e',CH_SUPPORT='#e8ecf2',CH_TRAIN='#1f2937';
function chShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const CH_TH=Math.PI/3;
function chLoop(P,a,r,shift,fwd,n,z0){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,f=r*Math.sin(ph)+fwd*t;out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),0]);}return out;}
function chCork(P,a,rc,fwd,n,z0,sg){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,env=Math.min(1,3.0*Math.sin(Math.PI*t)),r=rc*env,f=fwd*t,lat=sg*r*Math.sin(ph);
    out.push([P[0]+d[0]*f+l[0]*lat,P[1]+d[1]*f+l[1]*lat,z0+r*(1-Math.cos(ph)),(sg*ph*180/Math.PI)%360]);}return out;}
function chHills(C,u0,u1,v,hs,z0,n){/* chain of smooth airtime hills between u0 and u1 (any direction) with peak heights hs */
  const m=hs.length;for(let k=0;k<m;k++)for(let q=1;q<=n;q++){const t=q/n,a=u0+(u1-u0)*(k+t)/m,z=z0+hs[k]*(1-Math.cos(2*Math.PI*t))/2;C.push([a,v(a),z,0]);}}
function chControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  /* station on the back lane at the west end (heading east), then a straight chain lift */
  add(-1.30,-0.40,0.06,0,'stA');add(-1.02,-0.40,0.06);add(-0.74,-0.40,0.06,0,'stB');
  add(-0.52,-0.40,0.09,0,'lift0');add(-0.30,-0.40,0.22);add(-0.08,-0.40,0.38);add(0.12,-0.40,0.54);add(0.26,-0.40,0.64);add(0.36,-0.40,0.69,0,'lift1');
  /* crest and the first drop, then one big airtime hill out */
  add(0.46,-0.40,0.700,0,'crest');add(0.56,-0.40,0.66);add(0.66,-0.40,0.52);add(0.76,-0.40,0.34);add(0.86,-0.40,0.18);add(0.96,-0.40,0.09);add(1.00,-0.40,0.09,0,'dropEnd');
  /* hammerhead: climb a tall hill and flip through a tight overbanked turn at the top, then drop back the way we came */
  add(1.10,-0.40,0.17);add(1.22,-0.39,0.31);add(1.34,-0.36,0.45);add(1.44,-0.30,0.52,0,'turn0');add(1.52,-0.20,0.55);add(1.54,-0.08,0.56);add(1.50,0.04,0.55);add(1.42,0.12,0.50,0,'turn1');
  add(1.30,0.15,0.36);add(1.18,0.17,0.21);add(1.06,0.18,0.10);add(0.96,0.19,0.06);
  /* return run: airtime hills heading west on a gentle S-curve across the front of the hexes */
  chHills(C,0.90,-1.20,u=>{const t=Math.max(0,Math.min(1,(0.9-u)/2.1));return 0.19+0.21*(0.5-0.5*Math.cos(Math.PI*t));},[0.34,0.32,0.30,0.22],0.06,6);T.ret1=C.length-1;
  /* final banked turn on the west hex into the station */
  add(-1.34,0.40,0.07,0,'fturn0');add(-1.50,0.30,0.07);add(-1.62,0.12,0.07);add(-1.64,-0.08,0.07);add(-1.56,-0.27,0.07);add(-1.42,-0.38,0.06,0,'fturn1');
  return{pts:C,tags:T};}
/* centripetal Catmull-Rom with shortest-angle interpolation of the bank (4th) component */
function chSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p1=P[i],un=p=>{const q=p.slice();q[3]+=360*Math.round((p1[3]-p[3])/360);return q;},p0=un(P[(i-1+n)%n]),p2=un(P[(i+1)%n]),p3=un(P[(i+2)%n]),t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function chLayout(mode,dir){chLayout._c=chLayout._c||{};const key=mode+dir;if(chLayout._c[key])return chLayout._c[key];
  const th=mode==='side'?0:CH_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=chControl(),raw=chSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  const out=[];
  for(let i=0;i<N;i++){const t=T3[i],t2=T3[(i+2)%N],t0=T3[(i-2+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(4*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-0.95,Math.min(0.95,kap*0.2))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const hexes=mode==='side'?[[-0.866,0],[0.866,0]]:[[-0.433,-0.75],[0.433,0.75]];
  return chLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:hexes.map(h=>[(mir?-h[0]:h[0]),h[1]]),mapV};}
/* ---- ride cycle: speed profile along the circuit, head = float sample index of the lead car ---- */
function chCycle(){if(chCycle._c)return chCycle._c;const L=chLayout('side','NW-SE'),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=tg.stB;for(let i=tg.stA;i<N;i++)if(S[i].u>=-0.66){stop=i;break;}
  const O=j=>(stop+j)%N,jc=(tg.crest-stop+N)%N,zc=S[O(jc)].Z,vl=0.36,vc=0.26,g=2.4,vs=0.10,ab=0.9,aa=0.45;
  const v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;
    if(j<jc)sp=Math.min(vl,Math.sqrt(2*aa*(j+1)*ds+0.0025));
    else{const fr=(j-jc)/(N-jc),Eh=Math.max(0,vc*vc+2*g*(zc-o.Z)*(1-0.40*fr));sp=Math.max(Math.sqrt(Eh),0.40);}
    sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*(N-j)*ds));v[j]=Math.max(0.05,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.2,total=tm[N]+dwell;
  const names=[[0,tg.lift0,'Departing'],[tg.lift0,tg.crest,'Chain lift hill'],[tg.crest,tg.dropEnd,'First drop'],[tg.dropEnd,tg.turn0,'Climb to the hammerhead'],[tg.turn0,tg.turn1,'Hammerhead turn'],[tg.turn1,tg.ret1,'Airtime hills'],[tg.ret1,tg.fturn1,'Final turn'],[tg.fturn1,N,'Brake run']];
  const stateAt=i=>{const ii=(i-0+N)%N;for(const[a,b,n] of names)if(ii>=a&&ii<b)return n;return'Brake run';};
  return chCycle._c={N,stop,total,dwell,tm,stateAt};}
function chSample(time){const C=chCycle(),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding'};
  const tt=t-C.dwell;let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:C.stateAt(Math.floor(head))};}

/* static layer (track, supports, station) cached as a depth-sorted item list; the train is merged in per frame */
function chBuild(R,mode,dir,o){chBuild._c=chBuild._c||{};const key=[mode,dir,R,o.accent,o.support].join('|');if(chBuild._c[key])return chBuild._c[key];
  const accent=o.accent,sup=o.support,L=chLayout(mode,dir),N=L.N,S=L.S,hw=0.0175,thk=0.012,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const ctx0=null;const items=[];
  const line=(c,a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
  const poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=0.7;c.stroke();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||R*0.006;c.stroke();}};
  const P=i=>{const q=S[(i+N)%N];return sc(q.X,q.Y,q.Z);};
  const ED=S.map(q=>{const c=sc(q.X,q.Y,q.Z),Lx=q.L,Nn=q.N,e=(s,w)=>sc(q.X+Lx[0]*hw*w*s,q.Y+Lx[1]*hw*w*s,q.Z+Lx[2]*hw*w*s);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:c,E1:e(1,1),E2:e(-1,1),R1:e(1,0.8),R2:e(-1,0.8),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const rail=chShade(accent,0.28),dk=chShade(accent,-0.45),mid=chShade(accent,-0.25);
  const liftA=L.tg.lift0,liftB=L.tg.lift1;
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],q=S[i],kk=0.58*q.Y+q.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:kk,f:c=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly(c,[ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],dk);
        line(c,[ei.p[0]+off[0]*0.6,ei.p[1]+off[1]*0.6],[ej.p[0]+off[0]*0.6,ej.p[1]+off[1]*0.6],mid,R*0.0095);
        poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],accent);
        
        line(c,ei.R1,ej.R1,rail,R*0.0072);line(c,ei.R2,ej.R2,rail,R*0.0072);line(c,ei.R1,ej.R1,'rgba(255,255,255,.45)',R*0.0022);line(c,ei.R2,ej.R2,'rgba(255,255,255,.45)',R*0.0022);
        if(lift&&i%4===0)line(c,ei.E1,ei.E2,'#141a28',R*0.005);}
      else{poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],dk);line(c,ei.R1,ej.R1,mid,R*0.0068);line(c,ei.R2,ej.R2,mid,R*0.0068);}}});}
  /* supports: classic Morgan-style lattice steel towers (twin chords, rungs and zig-zag diagonals, tapered, with a depth plane behind) */
  const SB={u0:-1.08,u1:-0.60,v0:-0.52,v1:-0.30},inSB=q=>q.u>SB.u0-0.02&&q.u<SB.u1+0.02&&q.v>SB.v0&&q.v<SB.v1+0.04&&q.Z<0.12;
  const chordC=chShade(sup,-0.30),chordH=chShade(sup,0.35),diagC=chShade(sup,-0.12);
  const foot=(c,g,w)=>{c.fillStyle='rgba(20,28,40,.30)';c.beginPath();c.ellipse(g[0],g[1]+R*0.003,w*1.5,w*0.55,0,0,7);c.fill();c.fillStyle=chShade(sup,-0.5);c.beginPath();c.ellipse(g[0],g[1],w,w*0.45,0,0,7);c.fill();};
  const tower=(c,G,top,lu,tu,wT,wB,dep)=>{const H=G[1]-top[1],n=Math.max(2,Math.round(H/(R*0.052)));
    const ch=(side,off,col,wd)=>{const s=side;const b=[G[0]+lu[0]*wB*s+tu[0]*off,G[1]+lu[1]*wB*s+tu[1]*off],t=[top[0]+lu[0]*wT*s+tu[0]*off,top[1]+lu[1]*wT*s+tu[1]*off];line(c,b,t,col,wd);return[b,t];};
    const P=(side,off,f)=>{const w=wB+(wT-wB)*f;return[G[0]+(top[0]-G[0])*f+lu[0]*w*side+tu[0]*off,G[1]+(top[1]-G[1])*f+lu[1]*w*side+tu[1]*off];};
    const lat=(off,col,wd,dcol)=>{for(let k=0;k<n;k++){const f0=k/n,f1=(k+1)/n;line(c,P(-1,off,f0),P(1,off,f0),dcol,R*0.0028);if(k%2)line(c,P(-1,off,f0),P(1,off,f1),dcol,R*0.0032);else line(c,P(1,off,f0),P(-1,off,f1),dcol,R*0.0032);}
      line(c,P(-1,off,1),P(1,off,1),dcol,R*0.0034);ch(-1,off,col,wd);ch(1,off,col,wd);};
    if(dep>0){lat(-dep,chShade(sup,-0.5),R*0.0046,chShade(sup,-0.42));foot(c,[G[0]+lu[0]*wB+tu[0]*-dep,G[1]+lu[1]*wB+tu[1]*-dep],R*0.011);foot(c,[G[0]-lu[0]*wB+tu[0]*-dep,G[1]-lu[1]*wB+tu[1]*-dep],R*0.011);
      for(let k=0;k<n;k+=2){const f=k/n;line(c,P(-1,0,f),P(-1,-dep,f),chShade(sup,-0.4),R*0.0026);line(c,P(1,0,f),P(1,-dep,f),chShade(sup,-0.4),R*0.0026);}}
    foot(c,[G[0]+lu[0]*wB,G[1]+lu[1]*wB],R*0.012);foot(c,[G[0]-lu[0]*wB,G[1]-lu[1]*wB],R*0.012);
    lat(0,chordC,R*0.0058,diagC);ch(-1,0,chordH,R*0.0022);ch(1,0,chordH,R*0.0022);
    line(c,[top[0]-lu[0]*(wT+R*0.02),top[1]-lu[1]*(wT+R*0.02)],[top[0]+lu[0]*(wT+R*0.02),top[1]+lu[1]*(wT+R*0.02)],chordH,R*0.008);};
  const crest0=L.tg.crest,holdI=L.tg.dropEnd;
  let acc=0,lastG=null;
  for(let i=0;i<N;i++){const q=S[i];acc+=L.ds;const inCrest=i>=crest0-10&&i<=holdI+4,sl=q.slope,lift=i>=L.tg.lift0&&i<L.tg.lift1;
    const sp=inCrest?0.17:sl>0.7?0.24:lift?0.27:q.Z>0.3?0.34:0.46;
    if(acc<sp||q.Z<0.075||inSB(q))continue;
    const G=sc(q.X,q.Y,0);if(lastG&&Math.hypot(G[0]-lastG[0],G[1]-lastG[1])<R*(inCrest?0.11:lift?0.14:0.15))continue;acc=0;lastG=G;
    const H=ED[i].p,top=[H[0],H[1]+thk*R*1.2],kk=0.58*q.Y+q.Z*0.05-0.002,Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],Tv=[q.T[0],0.58*q.T[1]],tm=Math.hypot(Tv[0],Tv[1])||1,tu=[Tv[0]/tm,Tv[1]/tm],zf=Math.min(1,q.Z/0.7);
    const wT=R*0.016,wB=R*(0.022+0.022*zf),dep=R*(0.02+0.016*zf);
    items.push({k:kk,f:c=>tower(c,G,top,lu,tu,wT,wB,dep)});}
  /* lift chain cogs / catwalk rungs */
  for(let i=L.tg.lift0+4;i<L.tg.lift1;i+=7){const q=S[i];items.push({k:0.58*q.Y+q.Z*0.05+0.003,f:c=>{const a=sc(q.X+q.L[0]*hw*1.25,q.Y+q.L[1]*hw*1.25,q.Z),b=sc(q.X+q.L[0]*hw*2.9,q.Y+q.L[1]*hw*2.9,q.Z);line(c,a,b,chShade(sup,-0.1),R*0.0045);}});}
  /* station: open-front platform hall (back wall, posts, roof), platform slab in front */
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const face=(c,pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);const vis=n[1]+0.58*nrm[2]>0.02;if(!vis)return;poly(c,pts3.map(p=>W(p[0],p[1],p[2])),col,chShade(col,-0.3),R*0.004);};
  const box=(c,u0,u1,v0,v1,z0,z1,top,fr,sd)=>{face(c,[[u0,v1,z0],[u1,v1,z0],[u1,v1,z1],[u0,v1,z1]],[0,1,0],fr);face(c,[[u1,v0,z0],[u1,v1,z0],[u1,v1,z1],[u1,v0,z1]],[1,0,0],sd);face(c,[[u0,v0,z0],[u0,v1,z0],[u0,v1,z1],[u0,v0,z1]],[-1,0,0],sd);face(c,[[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],[0,0,1],top);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v0);
  items.push({k:0.58*bm[1]+0.001,f:c=>{box(c,SB.u0,SB.u1,SB.v0,SB.v0+0.03,0,0.13,'#dfe4ee','#cfd6e2','#b3bccb');
    for(let q=0;q<4;q++){const u=SB.u0+0.03+q*(SB.u1-SB.u0-0.06)/3;box(c,u-0.007,u+0.007,-0.485,-0.47,0,0.13,'#e8ecf4','#d6dce8','#b3bccb');}
    box(c,SB.u0-0.025,SB.u1+0.025,-0.54,-0.44,0.13,0.15,'#e4e8f0',accent,chShade(accent,-0.3));}});
  const pm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*pm[1]+0.04,f:c=>{box(c,SB.u0-0.02,SB.u1+0.02,-0.36,-0.27,0,0.03,'#c9c2b2','#b0a995','#968f7c');
    for(let q=0;q<5;q++){const u=SB.u0+0.02+q*(SB.u1-SB.u0-0.04)/4;box(c,u-0.004,u+0.004,-0.292,-0.284,0.03,0.07,'#e8ecf4','#d6dce8','#b3bccb');}
    face(c,[[SB.u0,-0.284,0.062],[SB.u1,-0.284,0.062],[SB.u1,-0.284,0.07],[SB.u0,-0.284,0.07]],[0,1,0],'#aab3c4');}});
  /* load/brake fins (little signs) */
  items.sort((a,b)=>a.k-b.k);
  return chBuild._c[key]={items,L,sc};}
/* train: 4 cars, 2 rows x 2 seats each; car box in the track frame */
function chCars(L,head,count){const N=L.N,spc=0.086/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function chDrawCar(c,R,cr,col,accent){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.036,hw2=0.027,h0=0.008,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],chShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],chShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],chShade(col,0.0)],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],chShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],chShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],chShade(col,-0.18)]];
  const vv=(m)=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  /* wheel carriage / underframe */
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  poly([pt(-hl*0.8,-hw2*0.6,0),pt(hl*0.8,-hw2*0.6,0),pt(hl*0.8,hw2*0.6,0),pt(-hl*0.8,hw2*0.6,0)].map(p=>p),'#2a3144');
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,chShade(fc,-0.35),R*0.0035);});
  /* seat rows: two seat backs with riders' heads, lap bars */
  if(vv([0,0,1])>-0.3||true){[-0.019,0.019].forEach((a,ri)=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.004),hd=pt(a-0.006,s*hw2*0.5,h1+0.024);
    c.fillStyle='#2a3144';c.beginPath();c.ellipse(b[0],b[1],R*0.0075,R*0.0042,0,0,7);c.fill();});});}
  const noseA=pt(hl,0,h1-0.012),noseB=pt(hl,0,h1);c.strokeStyle=chShade(col,0.5);c.lineWidth=R*0.003;c.beginPath();c.moveTo(noseA[0],noseA[1]);c.lineTo(noseB[0],noseB[1]);c.stroke();
}
function chRender(ctx,cx,cy,R,mode,dir,o){o=o||{};const op={accent:o.accent||CH_ACCENT,support:o.support||CH_SUPPORT},B=chBuild(R,mode,dir,op),L=B.L,train=o.train||CH_TRAIN;
  const cars=o.head==null||o.noTrain?[]:chCars(L,o.head,5).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){chDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}it.f(ctx);}
  while(ci<cars.length){chDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Two-hex ride. (cx,cy) = midpoint of the two hex centres; R = hex radius in px. Ride only (no ground), live-animated train.
   drawClassicHyperSide(ctx,cx,cy,R,{accent,support,train,head})
   drawClassicHyperDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent,support,train,head})
   head = float sample index of the lead car (use classicHyperSample(seconds).head), omit for no train. */
function drawClassicHyperSide(ctx,cx,cy,R,o){o=o||{};chRender(ctx,cx,cy,R,'side','NW-SE',o);}
function drawClassicHyperDiag(ctx,cx,cy,R,o){o=o||{};chRender(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o);}
function classicHyperSample(t){return chSample(t);}
const CH_COLORWAYS=[['#c81e1e','#e8ecf2','#1f2937','Red track, white lattice'],['#1d4ed8','#e8ecf2','#f8fafc','Blue track, white lattice'],['#15803d','#e8ecf2','#facc15','Green track, yellow train'],['#ea580c','#cbd5e1','#1d4ed8','Orange track, steel lattice'],['#0f172a','#e8ecf2','#dc2626','Black track, white lattice'],['#7c3aed','#e8ecf2','#f97316','Purple track, orange train']];
const CH_BAKE={};
function bakeClassicHyper(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||CH_ACCENT,s=opts.support||CH_SUPPORT,tr=opts.train||CH_TRAIN,hd=opts.head==null?chCycle().stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(CH_BAKE[key])return CH_BAKE[key];
  const W=Math.ceil(R*6*pr),H=Math.ceil(R*5*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE';chRender(c,ax/pr,ay/pr,R,mode,dir,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return CH_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawClassicHyperBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
function classicHyperCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=chLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawClassicHyperSide, diag: drawClassicHyperDiag, sample: classicHyperSample };
    })(),
    swinging: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.52,ry:0.34};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.5+rnd()*((tmax||1)-0.5);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== ARROW SUSPENDED SWINGING COASTER (2-HEX) =====
 * Modeled after Vampire (Chessington), Iron Dragon (Cedar Point), Big Bad Wolf & Vortex:
 *   1. Open-air boarding station at front-left (s = -0.82 -> -0.48, v = +0.44):
 *      - Overhead Arrow tubular box-truss track suspends the 5-car gondola train just above the deck.
 *   2. Simple straight inclined chain lift hill rising to a modest crest (z = 0.64):
 *      - Equipped with central lift chain, right-side steel maintenance catwalk & yellow handrail,
 *        and multi-column X-braced steel lattice support towers.
 *   3. Turn-heavy, low-to-the-ground winding circuit across the full real estate of both hexes
 *      (NO inversions, NO pretzel loops—pure lateral swinging turns!):
 *      - Sweeping first drop off the lift crest into a fast, low-to-the-ground overbanked turnaround
 *        sweeping across the far-right hex perimeter,
 *      - Rapid sequence of sweeping S-bends and figure-eight crossovers through the middle of the layout
 *        so the suspended cars whip dramatically from right-swing to left-swing,
 *      - Wide, low-to-the-ground far-left perimeter horseshoe turn,
 *      - Sweeping front-center S-turn and outer-left return bend into the straight magnetic brake run.
 *   4. Dynamic Lateral Swing Physics:
 *      - Computes signed track heading curvature (dHeading/ds) * speed^2 at each car's position
 *        so the suspended gondolas visibly swing outward up to ~62° around every left and right
 *        turn, damp back to plumb vertical on straightaways, and hang straight down in the station
 *        and on the chain lift hill!
 */

// Flags:
//   0 = normal overhead Arrow box-truss track
//   1 = simple straight chain lift hill (catwalk + handrail)
//   2 = sweeping first drop & fast low-to-the-ground swinging S-turns
//   3 = wide perimeter swinging turns & figure-eight crossover bends
//   4 = straight magnetic brake run into station
function buildSuspendedCoasterWaypoints() {
  const W = [];
  const add = (s, v, z, flag = 0) => W.push([s, v, z, flag]);

  // 0..2: Open-Air Boarding Station (front-left, s = -0.82 -> -0.48, v = +0.44)
  add(-0.82,  0.44, 0.165, 0);
  add(-0.65,  0.44, 0.165, 0);
  add(-0.48,  0.44, 0.165, 0);

  // 3..6: SIMPLE STRAIGHT CHAIN LIFT HILL (modest height z = 0.64)
  add(-0.35,  0.35, 0.215, 1); // Lift base
  add(-0.16,  0.18, 0.365, 1); // Lower chain lift
  add( 0.04,  0.00, 0.525, 1); // Upper chain lift
  add( 0.24, -0.18, 0.640, 1); // Lift hill crest (z = 0.64)

  // 7..11: SWEEPING FIRST DROP & FAST FAR-RIGHT LOW-TO-THE-GROUND TURNAROUND
  add( 0.44, -0.32, 0.560, 2); // Cresting into sweeping first drop
  add( 0.72, -0.34, 0.310, 2); // Steep sweeping drop toward far-right hex
  add( 0.90, -0.12, 0.195, 2); // Fast low-to-the-ground far-right sweep (hard left turn -> cars swing right!)
  add( 0.84,  0.18, 0.180, 2); // Front-right sweeping turnaround
  add( 0.56,  0.34, 0.195, 2); // Exiting right turnaround into S-bend #1

  // 12..18: RAPID LOW-TO-THE-GROUND S-CURVES & FIGURE-EIGHT CROSSOVERS (WHIPPY LATERAL SWINGS!)
  add( 0.24,  0.18, 0.235, 2); // S-bend reversing right (cars whip left!)
  add( 0.18, -0.16, 0.265, 3); // Crossing over center toward back-right clearing
  add( 0.44, -0.42, 0.220, 3); // Back-right hairpin sweep (hard left turn -> cars swing right!)
  add( 0.12, -0.48, 0.190, 3); // Sweeping along back perimeter
  add(-0.24, -0.36, 0.215, 3); // Winding into back-left S-curve
  add(-0.20, -0.06, 0.295, 3); // Elevated figure-eight crossover over center (z = 0.295)
  add(-0.46,  0.14, 0.210, 2); // Diving off crossover into front-center S-turn

  // 19..25: FAR-LEFT PERIMETER HORSESHOE TURN & MAGNETIC BRAKE RUN
  add(-0.78,  0.02, 0.185, 3); // Sweeping out to far-left hex edge
  add(-0.92, -0.22, 0.175, 3); // Far-left perimeter horseshoe apex (hard left turn -> cars swing right!)
  add(-0.72, -0.44, 0.190, 3); // Back-left perimeter curve
  add(-0.44, -0.28, 0.185, 3); // Winding inward toward outer-left return bend
  add(-0.76, -0.04, 0.178, 3); // Outer-left S-bend
  add(-0.92,  0.20, 0.170, 4); // Aligning into straight magnetic brake run
  add(-0.88,  0.36, 0.166, 4); // Straight magnetic brake run -> Station #0

  return W;
}

const SUSPENDED_ANCHORS = buildSuspendedCoasterWaypoints();

function suspLayout(R, mode) {
  suspLayout._c = suspLayout._c || {};
  const key = mode + '|' + R;
  if (suspLayout._c[key]) return suspLayout._c[key];

  const side = mode === 'side';
  const N = 1200;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  // Low-slung, proportional elevation in side-by-side view (0.56) and crisp isometric profile in diagonal views (0.94)
  const zsc = (side ? 0.56 : 0.94) * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  const ax = side ? [1, 0] : [0.706, 0.709];
  const lt = side ? [0, -1] : [0.706, -0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = SUSPENDED_ANCHORS, m = W.length, dense = [];
  const getPt = idx => W[((idx % m) + m) % m];

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 36;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.08, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        flag: p1[3],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  const heading = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 3) % N], q = g[(i + 3) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const mLen = Math.hypot(dx, dy) || 1;
    dx /= mLen; dy /= mLen;
    n.push([-dy, dx]);
    heading.push(Math.atan2(dy, dx));
  }

  // Compute signed ground curvature (dHeading / ds) & smooth it so cars swing smoothly into/out of turns
  const rawCurv = new Float64Array(N);
  const win = 14;
  for (let i = 0; i < N; i++) {
    const h0 = heading[(i + N - win) % N];
    const h1 = heading[(i + win) % N];
    let dh = h1 - h0;
    while (dh > Math.PI) dh -= Math.PI * 2;
    while (dh < -Math.PI) dh += Math.PI * 2;
    rawCurv[i] = dh / (2 * win * (Lt / N));
  }
  const curv = new Float64Array(N);
  const blur = 12;
  for (let i = 0; i < N; i++) {
    let sum = 0;
    for (let b = -blur; b <= blur; b++) sum += rawCurv[(i + N + b) % N];
    curv[i] = sum / (2 * blur + 1);
  }

  return (suspLayout._c[key] = { N, g, z, n, curv, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Single-train Arrow Suspended Coaster cycle profile:
//   1. Boarded / Dwell (~2.4s) — cars hang plumb vertical in the boarding station
//   2. Dispatching — slow roll out of station to chain lift base
//   3. Chain Lift — steady climb up the straight inclined lift hill
//   4. Swinging Turns! — lively gravity-driven speed through the low-to-the-ground S-curves & horseshoe turns
//      where centrifugal force swings the suspended gondolas outward up to ~62°
//   5. Magnetic Brakes — smooth deceleration & damping back to plumb vertical in the station
function buildSuspendedCycleProfile() {
  if (buildSuspendedCycleProfile._cache) return buildSuspendedCycleProfile._cache;
  const L = suspLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Swinging Turns!';

    if (seg >= 0.0 && seg < 2.8) {
      const tOut = smoothstep(1.15, 2.8, seg);
      spd = 0.22 + 0.14 * tOut;
      label = 'Dispatching';
    } else if (flg === 1 || (seg >= 2.8 && seg < 6.8)) {
      spd = 0.32;
      label = 'Chain Lift';
    } else if (flg === 4 || seg >= 23.6) {
      const rem = seg >= 23.6 ? (26.0 - seg) / 2.4 : (1.15 - seg) / 2.4;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.16 + 0.72 * (tBrake * tBrake);
      label = 'Magnetic Brakes';
    } else {
      spd = 0.96 + 0.44 * (1 - zNorm);
      label = 'Swinging Turns!';
    }

    vArr[u] = Math.max(0.15, spd);
    stateArr[u] = label;
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 13.8 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.4;
  const totalSec = dwellSec + rawT[N];

  return (buildSuspendedCycleProfile._cache = { N, stCenter, rawT, vArr, stateArr, dwellSec, totalSec });
}

function sampleSuspendedCycle(cycleSec) {
  const C = buildSuspendedCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell', speed: 0 };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo], speed: C.vArr[lo] };
}

function scDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#dc2626';
  const supCol  = op.support || '#d97706';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const curSpd  = typeof op.speed === 'number' ? op.speed : 1.0;
  const L       = suspLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const side    = mode === 'side';
  const hw      = R * 0.0155 * k;
  const spUp    = R * (side ? 0.0155 : 0.0195) * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  // Overhead Arrow Suspended track: twin lower tubular running rails + upper tubular backbone spine
  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i];
    const R1 = [p[0] + n[0] * hw, p[1] + n[1] * hw];
    const R2 = [p[0] - n[0] * hw, p[1] - n[1] * hw];
    const SP = [p[0], p[1] - spUp];
    ED.push({ p, R1, R2, SP, lx: n[0], ly: n[1] });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.042, R * 0.030);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.28, y = p[1] + z * 0.14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.18)';
  ctx.lineWidth = R * 0.046 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const isLightSup = (() => {
    if (!supCol || supCol[0] !== '#') return false;
    const n = parseInt(supCol.slice(1), 16);
    const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return lum > 0.62;
  })();

  const supHi   = isLightSup ? '#ffffff' : shade(supCol, 0.34);
  const supMid  = supCol;
  const supDark = isLightSup ? '#94a3b8' : shade(supCol, -0.40);
  const spDark  = shade(accent, -0.45);
  const spMid   = accent;
  const spLight = shade(accent, 0.36);

  const drawColumn = (foot, topPt, rBase, rTop) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
    ctx.beginPath();
    ctx.ellipse(foot[0] + R * 0.007 * k, foot[1] + R * 0.004 * k, rBase * 1.85, rBase * 0.82, 0, 0, 7);
    ctx.fill();
    const fw = rBase * 1.5, fh = rBase * 0.70, fz = R * 0.010 * k;
    poly([
      [foot[0] - fw, foot[1]],
      [foot[0], foot[1] + fh],
      [foot[0] + fw, foot[1]],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] - fw, foot[1] - fz]
    ], '#94a3b8');
    poly([
      [foot[0] - fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] - fh - fz]
    ], '#cbd5e1', '#64748b', R * 0.003 * k);

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const f0 = [foot[0], foot[1] - R * 0.009 * k];

    poly([
      [f0[0] - px * rBase, f0[1] - py * rBase],
      [f0[0] + px * rBase, f0[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], supMid);
    line(
      [f0[0] + px * rBase * 0.62, f0[1] + py * rBase * 0.62],
      [topPt[0] + px * rTop * 0.62, topPt[1] + py * rTop * 0.62],
      supDark, rTop * 0.70
    );
    line(
      [f0[0] - px * rBase * 0.42, f0[1] - py * rBase * 0.42],
      [topPt[0] - px * rTop * 0.42, topPt[1] - py * rTop * 0.42],
      supHi, rTop * 0.62
    );
  };

  // =========================================================================
  // 2. SIGNATURE ARROW X-BRACED STEEL LATTICE TOWERS (LIFT CREST & HIGH BENDS)
  // =========================================================================
  const towerTargets = [
    { seg: 5.0,  spread: 0.16, tiers: 3 }, // Mid-upper chain lift lattice tower
    { seg: 6.2,  spread: 0.18, tiers: 4 }, // Lift hill crest X-braced lattice tower
    { seg: 7.4,  spread: 0.17, tiers: 3 }, // First drop exit lattice tower
    { seg: 17.2, spread: 0.15, tiers: 2 }  // Elevated crossover bridge lattice tower
  ];

  towerTargets.forEach(tw => {
    let bestI = 0, bestDiff = 1e9;
    for (let i = 0; i < N; i++) {
      const diff = Math.abs(L.segIdx[i] - tw.seg);
      if (diff < bestDiff) { bestDiff = diff; bestI = i; }
    }
    const gPt = L.g[bestI], nVec = L.n[bestI], spPt = ED[bestI].SP;
    const spDist = R * tw.spread * k;
    const footA = [gPt[0] - nVec[0] * spDist, gPt[1] - nVec[1] * spDist];
    const footB = [gPt[0] + nVec[0] * spDist, gPt[1] + nVec[1] * spDist];
    const topA  = [spPt[0] - nVec[0] * spDist * 0.42, spPt[1] - nVec[1] * spDist * 0.42];
    const topB  = [spPt[0] + nVec[0] * spDist * 0.42, spPt[1] + nVec[1] * spDist * 0.42];
    const key = gPt[1] + L.z[bestI] * 0.05 - 0.009;

    items.push({ k: key, f: () => {
      const rLeg = R * 0.0115 * k;
      const rWeb = R * 0.0046 * k;

      // Overhead cross-arm cradle holding the box-truss spine
      line(topA, topB, supDark, rLeg * 1.45);
      line(topA, topB, supHi,   rLeg * 0.65);

      // Twin tapered vertical lattice legs
      drawColumn(footA, topA, rLeg, rLeg * 0.78);
      drawColumn(footB, topB, rLeg, rLeg * 0.78);

      // Horizontal struts & diagonal X-bracing bays
      for (let b = 0; b < tw.tiers; b++) {
        const t0 = b / tw.tiers;
        const t1 = (b + 1) / tw.tiers;
        const pA0 = [footA[0] + (topA[0] - footA[0]) * t0, footA[1] + (topA[1] - footA[1]) * t0];
        const pB0 = [footB[0] + (topB[0] - footB[0]) * t0, footB[1] + (topB[1] - footB[1]) * t0];
        const pA1 = [footA[0] + (topA[0] - footA[0]) * t1, footA[1] + (topA[1] - footA[1]) * t1];
        const pB1 = [footB[0] + (topB[0] - footB[0]) * t1, footB[1] + (topB[1] - footB[1]) * t1];

        line(pA0, pB1, supDark, rWeb);
        line(pB0, pA1, supMid,  rWeb);
        if (b > 0) {
          line(pA0, pB0, supDark, rWeb * 1.25);
          line(pA0, pB0, supHi,   rWeb * 0.55);
        }
      }
    }});
  });

  // =========================================================================
  // 3. OVERHEAD CANTILEVER & PORTAL COLUMNS ALONG LOW-TO-THE-GROUND TURNS
  // =========================================================================
  // Columns stand on the *inside* of turns (offset along L.n * sign(curv)) so suspended cars
  // swinging outward never clip through the vertical support poles!
  let acc = 0;
  const minZCol = R * (side ? 0.065 : 0.115);
  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const flg = L.flagArr[i];
    const zi  = L.z[i];
    const sg  = L.segIdx[i];

    if (towerTargets.some(tw => Math.abs(sg - tw.seg) < 0.72)) continue;
    if (sg < 2.2 || sg > 24.4) continue;

    const sp = (flg === 1 ? R * 0.18 : R * 0.21) * k;
    if (acc < sp || zi < minZCol) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], spPt = ED[i].SP;
    const turnDir = L.curv[i] >= 0 ? -1 : 1; // Inside of turn is opposite outward swing
    const offsetDist = R * 0.068 * k * turnDir;
    const foot = [gPt[0] + nVec[0] * offsetDist, gPt[1] + nVec[1] * offsetDist];
    const armTop = [spPt[0] + nVec[0] * offsetDist, spPt[1] + nVec[1] * offsetDist];
    const key = Math.min(gPt[1], foot[1]) + zi * 0.05 - 0.005;

    items.push({ k: key, f: () => {
      const rBase = R * 0.0115 * k;
      const rTop  = rBase * 0.76;
      drawColumn(foot, armTop, rBase, rTop);
      // Cantilever horizontal gooseneck arm reaching over the track backbone
      line(armTop, spPt, supDark, rTop * 1.45);
      line(armTop, spPt, supMid,  rTop * 1.05);
      line(armTop, spPt, supHi,   rTop * 0.45);
      // Knee brace
      const knee = [foot[0] + (armTop[0] - foot[0]) * 0.72, foot[1] + (armTop[1] - foot[1]) * 0.72];
      const midArm = [armTop[0] + (spPt[0] - armTop[0]) * 0.55, armTop[1] + (spPt[1] - armTop[1]) * 0.55];
      line(knee, midArm, supDark, rTop * 0.75);
    }});
  }

  // =========================================================================
  // 4. OVERHEAD ARROW TUBULAR BOX-TRUSS TRACK SPINE, RAILS, LIFT & BRAKES
  // =========================================================================
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05 + 0.016;

    items.push({ k: key, f: () => {
      // Upper tubular steel backbone spine
      line(ei.SP, ej.SP, spDark, R * 0.0145 * k);
      line([ei.SP[0] - R * 0.0018, ei.SP[1] - R * 0.0018], [ej.SP[0] - R * 0.0018, ej.SP[1] - R * 0.0018], spMid, R * 0.0095 * k);
      line([ei.SP[0] - R * 0.0028, ei.SP[1] - R * 0.0028], [ej.SP[0] - R * 0.0028, ej.SP[1] - R * 0.0028], spLight, R * 0.0038 * k);

      // Closely spaced Arrow triangular/trapezoidal cross-tie web frames
      if (i % 2 === 0) {
        line(ei.SP, ei.R1, spDark,  R * 0.0046 * k);
        line(ei.SP, ei.R2, spDark,  R * 0.0046 * k);
        line(ei.R1, ei.R2, spDark,  R * 0.0042 * k);
        line(ei.SP, ei.R1, spMid,   R * 0.0030 * k);
        line(ei.SP, ei.R2, spLight, R * 0.0030 * k);
        line(ei.R1, ei.R2, spMid,   R * 0.0026 * k);
      }

      // Twin lower tubular steel running rails
      line(ei.R1, ej.R1, spDark,  R * 0.0064 * k);
      line(ei.R2, ej.R2, spDark,  R * 0.0064 * k);
      line(ei.R1, ej.R1, spMid,   R * 0.0045 * k);
      line(ei.R2, ej.R2, spMid,   R * 0.0045 * k);
      line(ei.R1, ej.R1, spLight, R * 0.0020 * k);
      line(ei.R2, ej.R2, spLight, R * 0.0020 * k);

      // Simple straight chain lift hill: central chain + maintenance catwalk + yellow handrail
      if (flg === 1) {
        line(ei.p, ej.p, '#1e293b', R * 0.0046 * k);
        const cw1 = [ei.R2[0] - ei.lx * hw * 1.15, ei.R2[1] - ei.ly * hw * 1.15];
        const cw2 = [ej.R2[0] - ei.lx * hw * 1.15, ej.R2[1] - ej.ly * hw * 1.15];
        line(cw1, cw2, '#475569', R * 0.0105 * k);
        const railH = R * (side ? 0.012 : 0.017) * k;
        if (i % 2 === 0) {
          line(ei.R2, cw1, '#64748b', R * 0.0038 * k);
          line(cw1, [cw1[0], cw1[1] - railH], '#facc15', R * 0.0024 * k);
        }
        line([cw1[0], cw1[1] - railH], [cw2[0], cw2[1] - railH], '#facc15', R * 0.0028 * k);
      }

      // Final magnetic brake run with dual catwalks
      if (flg === 4) {
        const cwL1 = [ei.R1[0] + ei.lx * hw * 1.1, ei.R1[1] + ei.ly * hw * 1.1];
        const cwL2 = [ej.R1[0] + ei.lx * hw * 1.1, ej.R1[1] + ej.ly * hw * 1.1];
        const cwR1 = [ei.R2[0] - ei.lx * hw * 1.1, ei.R2[1] - ei.ly * hw * 1.1];
        const cwR2 = [ej.R2[0] - ei.lx * hw * 1.1, ej.R2[1] - ej.ly * hw * 1.1];
        line(cwL1, cwL2, '#475569', R * 0.0085 * k);
        line(cwR1, cwR2, '#475569', R * 0.0085 * k);
        if (i % 2 === 0) {
          line(ei.p, ej.p, '#facc15', R * 0.0064 * k);
        }
      }
    }});
  }

  // =========================================================================
  // 5. OPEN-AIR SUSPENDED COASTER BOARDING STATION (FRONT-LEFT)
  // =========================================================================
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.082, wFront = -Rk * 0.084;
  const zScaleSt = side ? 0.62 : 1.0;
  const zDeck = Rk * 0.022 * zScaleSt, zEave = Rk * 0.195 * zScaleSt, zPeak = Rk * 0.238 * zScaleSt;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#334155');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.006);
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, zDeck), pf(gx, wBack * 0.9, zEave), '#94a3b8', Rk * 0.011);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.30, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, zDeck), pf(gx, wFront * 0.9, zEave), '#cbd5e1', Rk * 0.011);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], '#cbd5e1', '#64748b', Rk * 0.006);
    poly([rB0, rF0, rM0], '#64748b');
    poly([rB1, rF1, rM1], '#94a3b8');
    poly([rM0, rM1, rF1, rF0], '#f8fafc', '#64748b', Rk * 0.007);
    line(rF0, rF1, accent, Rk * 0.011);
    line(rM0, rM1, accent, Rk * 0.009);
  }});

  // =========================================================================
  // 6. SINGLE 5-CAR ARROW SUSPENDED GONDOLA TRAIN WITH LATERAL SWING PHYSICS
  // =========================================================================
  const drawSuspendedCar = (i, isLead) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 3), pp = P(idx - 3);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];

    // Lateral swing angle theta driven by signed turn curvature * speed^2:
    // Hangs straight down (theta = 0) in station, on chain lift, and on straightaways;
    // swings dramatically outward up to ~62° around low-to-the-ground left & right turns!
    let swingGain = 1.0;
    if (seg < 2.5 || seg > 24.4 || flg === 1) {
      swingGain = 0.0;
    } else if (seg < 6.8) {
      swingGain = 0.0;
    } else if (seg < 7.5) {
      swingGain = (seg - 6.8) / 0.7;
    } else if (seg > 23.4) {
      swingGain = Math.max(0, (24.4 - seg) / 1.0);
    }

    const speedFactor = Math.max(0.25, curSpd * curSpd);
    const rawSwing = L.curv[idx] * (R * 0.56) * speedFactor * swingGain;
    const maxSwing = 1.08; // ~62 degrees max outward swing
    const theta = Math.max(-maxSwing, Math.min(maxSwing, rawSwing));

    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    // Local swinging frame beneath the overhead bogie pivot p:
    //   armDir  = direction from bogie down to gondola body
    //   latDir  = lateral floor axis of the swinging gondola
    const armX = ei.lx * sinT;
    const armY = ei.ly * sinT + cosT;
    const latX = ei.lx * cosT;
    const latY = ei.ly * cosT - sinT;

    const armLen = Rk * (side ? 0.025 : 0.032);
    const c = [p[0] + armX * armLen, p[1] + armY * armLen];
    const lx = Rk * 0.024, wy = Rk * 0.022;

    const q = (a, bb, dz) => [
      c[0] + tx * a + latX * bb + armX * dz,
      c[1] + ty * a + latY * bb + armY * dz
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.004, f: () => {
      // 1. Overhead wheel bogie clamping onto the twin lower running rails
      line(ei.R1, ei.R2, '#1e293b', Rk * 0.0085);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(ei.R1[0], ei.R1[1], Rk * 0.0046, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(ei.R2[0], ei.R2[1], Rk * 0.0046, 0, 7); ctx.fill();

      // 2. Vertical / swung steel pivot yoke & hanger arm connecting bogie to gondola roof
      const topGondola = q(0, 0, -Rk * 0.006);
      line(p, topGondola, '#1e293b', Rk * 0.0075);
      line(p, topGondola, '#94a3b8', Rk * 0.0032);
      // Yoke crossbar on top of gondola
      line(q(0, -wy * 0.58, -Rk * 0.005), q(0, wy * 0.58, -Rk * 0.005), '#334155', Rk * 0.0055);

      // 3. Sculpted Arrow Suspended Gondola Tub (two-tone fiberglass shell + dark underbelly)
      const noseL = lx * (isLead ? 1.32 : 1.05);
      const tailL = -lx * 1.05;
      const hTub  = Rk * 0.017;

      // Dark metallic underbelly keel
      poly([
        q(tailL * 0.85, -wy * 0.72, hTub * 1.15),
        q(noseL * 0.85, -wy * 0.55, hTub * 1.15),
        q(noseL * 0.85,  wy * 0.55, hTub * 1.15),
        q(tailL * 0.85,  wy * 0.72, hTub * 1.15)
      ], '#1e293b');

      // Lower tub body (accent color)
      poly([
        q(tailL, -wy * 0.92, 0),
        q(noseL, -wy * (isLead ? 0.62 : 0.88), 0),
        q(noseL * 0.92, -wy * (isLead ? 0.52 : 0.76), hTub),
        q(tailL * 0.92, -wy * 0.78, hTub)
      ], shade(accent, -0.18), '#0f172a', Rk * 0.0024);

      poly([
        q(tailL,  wy * 0.92, 0),
        q(noseL,  wy * (isLead ? 0.62 : 0.88), 0),
        q(noseL * 0.92,  wy * (isLead ? 0.52 : 0.76), hTub),
        q(tailL * 0.92,  wy * 0.78, hTub)
      ], accent, '#0f172a', Rk * 0.0024);

      // Front aerodynamic cowling & crisp cream/white upper trim stripe
      poly([
        q(noseL * 0.35, -wy * 0.84, -Rk * 0.002),
        q(noseL * 1.04, -wy * (isLead ? 0.58 : 0.84), 0),
        q(noseL * 1.04,  wy * (isLead ? 0.58 : 0.84), 0),
        q(noseL * 0.35,  wy * 0.84, -Rk * 0.002)
      ], '#f8fafc', '#334155', Rk * 0.0024);

      if (isLead) {
        poly([
          q(noseL * 0.52, -wy * 0.44, -Rk * 0.002),
          q(noseL * 1.02, -wy * 0.28,  Rk * 0.001),
          q(noseL * 1.02,  wy * 0.28,  Rk * 0.001),
          q(noseL * 0.52,  wy * 0.44, -Rk * 0.002)
        ], accent);
      }

      // 4. Open-Air Cockpit & 4 Riders (2 rows x 2 across) with Over-the-Shoulder Restraints
      [
        [-lx * 0.48, -wy * 0.44, 0],
        [-lx * 0.48,  wy * 0.44, 1],
        [ lx * 0.16, -wy * 0.44, 2],
        [ lx * 0.16,  wy * 0.44, 3]
      ].forEach(([rx, ry, rIdx]) => {
        const torso = q(rx, ry, -Rk * 0.002);
        const head  = q(rx + lx * 0.04, ry, -Rk * 0.009);
        ctx.fillStyle = ['#38bdf8', '#facc15', '#22c55e', '#f43f5e'][(idx + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], Rk * 0.0068, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], Rk * 0.0058, 0, 7);
        ctx.fill();
      });
    }});
  };

  const sp = Math.round(Rk * 0.056 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 5; cIdx++) drawSuspendedCar(headIdx - cIdx * sp, cIdx === 0);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function suspendedCoasterSprite(R, mode, dir, accent, support, pFrac, speed, scale) {
  suspendedCoasterSprite._c = suspendedCoasterSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#d97706';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const sQuant = Math.round((speed || 0) * 100);
  const key = [mode, dir, R, accent, sup, pQuant, sQuant, sc].join('|');
  if (suspendedCoasterSprite._c[key]) return suspendedCoasterSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 2.15 : 3.15) * R);
  const oy = (side ? 1.45 : 2.10) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  scDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000, speed: sQuant / 100 }, mode);
  g.restore();

  const keys = Object.keys(suspendedCoasterSprite._c);
  if (keys.length > 180) delete suspendedCoasterSprite._c[keys[0]];
  return (suspendedCoasterSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawSuspendedCoasterSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = suspendedCoasterSprite(R, 'side', 'NW-SE', o.accent || '#dc2626', o.support || '#d97706', o.phase || 0, o.speed || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function drawSuspendedCoasterDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = suspendedCoasterSprite(R, 'diag', d, o.accent || '#dc2626', o.support || '#d97706', o.phase || 0, o.speed || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function suspendedCoasterFootprint(R, mode, dir) {
  const L = suspLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: drawSuspendedCoasterSide, diag: drawSuspendedCoasterDiag, sample: sampleSuspendedCycle };
    })(),
    spinning_coaster: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.54,ry:0.35};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.52+rnd()*((tmax||1)-0.52);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== GERSTLAUER SPINNING COASTER (2-HEX) =====
 * Modeled directly after the Gerstlauer Spinning Coaster layout diagram & Vicky the Ride:
 *   1. Low-Profile Family-Thrill Circuit (max z ~ 0.64):
 *      - Open-air boarding station at front-left (s = -0.86 -> -0.50, v = +0.44).
 *      - Tight 180° dispatch U-turn curving around the front-left edge into the base of a
 *        straight chain lift hill (z = 0.08 -> 0.64) with right-side steel maintenance catwalk
 *        and yellow safety handrail.
 *      - Snappy curved crest & twisted first drop (z = 0.64 -> 0.16) sweeping into a tight
 *        elevated S-bend and figure-eight crossover toward the right hex.
 *      - Interlocking double-loop / Immelmann-style twisted figure-eight horseshoe on the right
 *        hex (s = +0.48 -> +0.92), banking steeply around tight compact radii.
 *      - Winding low-to-the-ground return full of snappy S-curves, tight banked hairpins, and
 *        bunny dips weaving through the center before a straight magnetic brake run into the station.
 *   2. Gerstlauer 3-Tube Triangular Lattice Track & Tubular Steel A-Frame Supports:
 *      - Two outer tubular running rails + a lower central tubular spine joined by crisp diagonal
 *        zig-zag triangular web struts (iconic Gerstlauer Euro-Fighter / Spinning track!).
 *      - Slender tubular steel vertical columns and angled A-frame / V-brace bents on concrete pads.
 *   3. 4 Individual Spinning 4-Passenger Circular / Boat-Style Gondola Cars:
 *      - Each car holds 4 riders in 2 back-to-back pairs inside a circular/sculpted tub with
 *        shield/wheel trim and rotating central bogie turntable.
 *      - Cars stay locked forward (`spinAngle = 0`) in the station and up the chain lift, then
 *        spin freely and continuously around their vertical Z-axis through the drop, S-turns,
 *        figure-eight loops, and hairpins before locking forward again on the magnetic brakes!
 */

// Flags:
//   0 = normal Gerstlauer 3-tube triangular lattice track
//   1 = straight chain lift hill (catwalk + yellow handrail + anti-rollback chain)
//   2 = curved first drop & elevated S-turn crossover
//   3 = interlocking right-hex figure-eight loop & tight hairpin twists
//   4 = straight magnetic brake run into boarding station
function buildGerstlauerSpinningWaypoints() {
  const W = [];
  // [s, v, z, bankRad, flag]
  const add = (s, v, z, bk = 0, flag = 0) => W.push([s, v, z, bk, flag]);

  // 0..2: Front-Left Boarding Station (low, compact, s = -0.84 -> -0.50, v = +0.44)
  add(-0.84,  0.44, 0.075,  0.00, 0);
  add(-0.67,  0.44, 0.075,  0.00, 0);
  add(-0.50,  0.44, 0.075,  0.00, 0);

  // 3..5: Tight 180° Dispatch U-Turn into Chain Lift Base (matching diagram left turnaround!)
  add(-0.34,  0.45, 0.080,  0.18, 0);
  add(-0.26,  0.34, 0.095,  0.22, 0);
  add(-0.34,  0.22, 0.115,  0.05, 0);

  // 6..9: Straight Chain Lift Hill (low-profile peak z = 0.64)
  add(-0.22,  0.10, 0.240,  0.00, 1); // Lower chain lift
  add(-0.08, -0.04, 0.400,  0.00, 1); // Mid chain lift
  add( 0.06, -0.18, 0.560,  0.00, 1); // Upper chain lift
  add( 0.18, -0.28, 0.640,  0.10, 1); // Lift Crest (compact height z = 0.64!)

  // 10..14: Snappy Curved Drop & Elevated S-Turn Crossover (matching diagram center twists)
  add( 0.34, -0.34, 0.520,  0.58, 2); // Curved crest drop entry
  add( 0.36, -0.14, 0.230,  0.65, 2); // Steep curved plunge
  add( 0.20,  0.02, 0.150, -0.55, 2); // Tight S-bend reversal #1
  add( 0.24,  0.24, 0.270,  0.62, 2); // Rising into elevated crossover curve
  add( 0.48,  0.20, 0.350,  0.48, 2); // Crossing over toward right hex (z = 0.35)

  // 15..20: Interlocking Figure-Eight / Twisted Horseshoe Loop on Right Hex
  add( 0.72,  0.02, 0.430,  0.76, 3); // Outer-right upper figure-eight crest
  add( 0.90, -0.18, 0.300,  0.84, 3); // Far-right banked horseshoe apex
  add( 0.74, -0.34, 0.175,  0.68, 3); // Diving under figure-eight crossover
  add( 0.52, -0.18, 0.240, -0.62, 3); // Tight inner S-curve twist
  add( 0.68,  0.26, 0.290,  0.78, 3); // Second right-hex banked loop crest
  add( 0.44,  0.38, 0.155,  0.54, 3); // Diving low along front-right perimeter

  // 21..27: Low-to-the-Ground Tight Banked Hairpins & Bunny Dips (Center & Left Hex)
  add( 0.14,  0.34, 0.210, -0.64, 3); // Bunny hop & tight reverse bank
  add(-0.08,  0.14, 0.135,  0.72, 3); // Tight center hairpin #1
  add(-0.06, -0.16, 0.225, -0.68, 3); // Snappy figure-eight center dip
  add(-0.32, -0.34, 0.160,  0.76, 3); // Back-left tight banked turn
  add(-0.62, -0.28, 0.205, -0.58, 3); // Bunny dip #2 on left hex
  add(-0.84, -0.10, 0.130,  0.74, 3); // Tight far-left hairpin into brake run

  // 28..29: Straight Magnetic Brake Run -> Station #0
  add(-0.90,  0.14, 0.092,  0.06, 4);
  add(-0.88,  0.34, 0.078,  0.00, 4);

  return W;
}

const GERST_ANCHORS = buildGerstlauerSpinningWaypoints();

function gerstLayout(R, mode) {
  gerstLayout._c = gerstLayout._c || {};
  const key = mode + '|' + R;
  if (gerstLayout._c[key]) return gerstLayout._c[key];

  const side = mode === 'side';
  const N = 1320;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  // Compact, lower-profile height scale than hyper/RMC coasters
  const zsc = (side ? 0.54 : 0.86) * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  const ax = side ? [1, 0] : [0.706, 0.709];
  const lt = side ? [0, -1] : [0.706, -0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = GERST_ANCHORS, m = W.length, dense = [];
  const getPt = idx => W[((idx % m) + m) % m];

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 34;

    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.055, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        bk: cr(p0[3], p1[3], p2[3], p3[3]),
        flag: p1[4],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    bk: dense[0].bk,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], bk = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    bk.push(A0.bk + (A1.bk - A0.bk) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const mLen = Math.hypot(dx, dy) || 1;
    dx /= mLen; dy /= mLen;
    n.push([-dy, dx]);
  }

  return (gerstLayout._c[key] = { N, g, z, n, bk, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Single-train / 4-car Gerstlauer Spinning cycle profile + cumulative spin angle profile!
// Cars stay locked forward (spin = 0) during Boarded/Dwell, Dispatch U-Turn, and Chain Lift,
// then spin freely & dynamically through the drop, S-turns, figure-eight loops, and hairpins,
// before locking cleanly back to 0 on the Magnetic Brake Run.
function buildGerstCycleProfile() {
  if (buildGerstCycleProfile._cache) return buildGerstCycleProfile._cache;
  const L = gerstLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const spinArr = new Float64Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  let rawSpin = 0;
  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Tight Hairpin Twists!';
    let spinRate = 0;

    if (seg >= 0.0 && seg < 5.8) {
      // Slow dispatch out of station & around 180° U-turn to lift base
      const tOut = smoothstep(1.15, 5.8, seg);
      spd = 0.24 + 0.14 * tOut;
      label = 'Dispatching';
      spinRate = 0;
    } else if (flg === 1 || (seg >= 5.8 && seg < 9.7)) {
      // Steady slow Gerstlauer chain lift climb (gondola locked forward)
      spd = 0.32;
      label = 'Chain Lift';
      spinRate = 0;
    } else if (seg >= 9.7 && seg < 14.8) {
      // Cresting lift into snappy curved drop & elevated S-turn crossover (spin unlocks!)
      spd = 0.96 + 0.38 * (1 - zNorm);
      label = 'Twisted Drop!';
      spinRate = 0.032 + 0.025 * Math.abs(L.bk[idx]);
    } else if (seg >= 14.8 && seg < 20.6) {
      // Interlocking figure-eight loop on right hex (high spin velocity!)
      spd = 1.04 + 0.28 * (1 - zNorm);
      label = 'Spinning Figure-8!';
      spinRate = 0.044 + 0.028 * Math.abs(L.bk[idx]);
    } else if (flg === 4 || seg >= 27.2) {
      // Straight magnetic brake run: slows smoothly and locks gondola forward
      const rem = seg >= 27.2 ? (29.0 - seg) / 1.8 : (1.15 - seg) / 1.8;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.18 + 0.68 * (tBrake * tBrake);
      label = 'Magnetic Brakes';
      spinRate = 0.008 * tBrake;
    } else {
      // Low-to-the-ground tight banked hairpins & bunny dips
      spd = 0.98 + 0.32 * (1 - zNorm);
      label = 'Tight Hairpin Twists!';
      spinRate = 0.038 + 0.026 * Math.abs(L.bk[idx]);
    }

    vArr[u] = Math.max(0.16, spd);
    stateArr[u] = label;

    if (seg >= 9.7 && seg < 27.2 && flg !== 4) {
      rawSpin += spinRate;
      spinArr[u] = rawSpin;
    } else if (flg === 4 || seg >= 27.2) {
      // Smoothly index-lock gondola back to forward alignment (nearest 2*PI multiple)
      const targetLock = Math.round(rawSpin / (Math.PI * 2)) * (Math.PI * 2);
      const tLock = seg >= 27.2 ? smoothstep(27.2, 28.8, seg) : 1.0;
      spinArr[u] = rawSpin + (targetLock - rawSpin) * tLock;
    } else {
      rawSpin = 0;
      spinArr[u] = 0;
    }
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 13.6 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.3;
  const totalSec = dwellSec + rawT[N];

  return (buildGerstCycleProfile._cache = { N, stCenter, rawT, vArr, stateArr, spinArr, dwellSec, totalSec });
}

function sampleGerstCycle(cycleSec) {
  const C = buildGerstCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell', spinBase: 0 };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  const s0 = C.spinArr[lo];
  const s1 = C.spinArr[(lo + 1) % C.N];
  const spinBase = Math.abs(s1 - s0) < 2.0 ? s0 + (s1 - s0) * frac : s0;
  return { phase: idx / C.N, state: C.stateArr[lo], spinBase };
}

function gerstDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#e11d48';
  const supCol  = op.support || '#656d53';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const spinBase = typeof op.spinBase === 'number' ? op.spinBase : 0;
  const L       = gerstLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const side    = mode === 'side';
  const hw      = R * 0.0175 * k;
  const spD     = R * (side ? 0.014 : 0.017) * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  // Gerstlauer 3-tube triangular lattice geometry:
  // R1, R2 = two outer tubular steel running rails
  // SP     = lower central tubular steel spine chord forming an inverted triangle with R1 & R2
  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i], bk = L.bk[i];
    const cb = Math.cos(bk), sb = Math.sin(bk);
    const lx = n[0] * cb, ly = n[1] * cb - sb;
    const ux = -n[0] * sb, uy = -n[1] * sb - cb;
    const R1 = [p[0] + lx * hw, p[1] + ly * hw];
    const R2 = [p[0] - lx * hw, p[1] - ly * hw];
    const SP = [p[0] - ux * spD, p[1] - uy * spD];
    ED.push({ p, R1, R2, SP, lx, ly, ux, uy, cb });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.038, R * 0.028);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.28, y = p[1] + z * 0.14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.20)';
  ctx.lineWidth = R * 0.048 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const supHi   = shade(supCol, 0.32);
  const supMid  = supCol;
  const supDark = shade(supCol, -0.38);

  const trDark  = shade(accent, -0.44);
  const trMid   = accent;
  const trLight = shade(accent, 0.38);

  // Helper: slender tubular steel column with concrete pad (matching Gerstlauer layout diagram)
  const drawSteelTube = (foot, topPt, rBase, rTop) => {
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.ellipse(foot[0], foot[1], rBase * 1.65, rBase * 0.80, 0, 0, 7);
    ctx.fill();

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;

    poly([
      [foot[0] - px * rBase, foot[1] - py * rBase],
      [foot[0] + px * rBase, foot[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], supMid);
    line(
      [foot[0] + px * rBase * 0.55, foot[1] + py * rBase * 0.55],
      [topPt[0] + px * rTop * 0.55, topPt[1] + py * rTop * 0.55],
      supDark, rTop * 0.65
    );
    line(
      [foot[0] - px * rBase * 0.42, foot[1] - py * rBase * 0.42],
      [topPt[0] - px * rTop * 0.42, topPt[1] - py * rTop * 0.42],
      supHi, rTop * 0.55
    );
  };

  // =========================================================================
  // 2. SLENDER TUBULAR STEEL A-FRAME & V-BRACE SUPPORTS (GERSTLAUER STYLE)
  // =========================================================================
  let acc = 0;
  const minZSup = R * (side ? 0.042 : 0.072);

  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const zi = L.z[i];
    const sg = L.segIdx[i];
    const flg = L.flagArr[i];

    // Keep boarding station deck open
    if (sg < 2.2 || sg > 28.4) continue;

    const sp = (flg === 1 ? R * 0.145 : zi > R * 0.28 ? R * 0.165 : R * 0.185) * k;
    if (acc < sp || zi < minZSup) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], spPt = ED[i].SP;
    const isTallAFrame = zi > R * 0.24;
    const zFrac = Math.min(1, zi / (R * 0.62));
    const spread = R * (0.045 + 0.145 * zFrac) * k;

    const footA = [gPt[0] - nVec[0] * spread, gPt[1] - nVec[1] * spread];
    const footB = [gPt[0] + nVec[0] * spread, gPt[1] + nVec[1] * spread];
    const key = gPt[1] + zi * 0.045 - 0.008;

    items.push({ k: key, f: () => {
      const rB = R * (isTallAFrame ? 0.0092 : 0.0076) * k;
      const rT = rB * 0.78;

      if (isTallAFrame) {
        // Angled tubular steel A-frame / V-brace bent with horizontal tie-bar
        drawSteelTube(footA, spPt, rB, rT);
        drawSteelTube(footB, spPt, rB, rT);
        const hTie = 0.54;
        const mA = [footA[0] + (spPt[0] - footA[0]) * hTie, footA[1] + (spPt[1] - footA[1]) * hTie];
        const mB = [footB[0] + (spPt[0] - footB[0]) * hTie, footB[1] + (spPt[1] - footB[1]) * hTie];
        line(mA, mB, supDark, rT * 1.15);
        line(mA, mB, supHi,   rT * 0.52);
      } else {
        // Single vertical tubular steel post with angled diagonal kicker strut
        drawSteelTube(gPt, spPt, rB, rT);
        const kFoot = [gPt[0] + nVec[0] * spread * 0.85, gPt[1] + nVec[1] * spread * 0.85];
        const kTop  = [gPt[0] + (spPt[0] - gPt[0]) * 0.65, gPt[1] + (spPt[1] - gPt[1]) * 0.65];
        drawSteelTube(kFoot, kTop, rB * 0.75, rT * 0.70);
      }
    }});
  }

  // =========================================================================
  // 3. GERSTLAUER 3-TUBE TRIANGULAR LATTICE TRACK, LIFT CATWALK & BRAKES
  // =========================================================================
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05;

    items.push({ k: key, f: () => {
      // Lower central tubular spine chord of the 3-tube Gerstlauer triangular truss
      line(ei.SP, ej.SP, trDark,  R * 0.0085 * k);
      line(ei.SP, ej.SP, trMid,   R * 0.0056 * k);
      line(ei.SP, ej.SP, trLight, R * 0.0022 * k);

      // Triangular zig-zag lattice web struts connecting lower spine SP to outer rails R1 & R2
      if (i % 2 === 0) {
        line(ei.SP, ei.R1, trDark,  R * 0.0044 * k);
        line(ei.SP, ei.R2, trDark,  R * 0.0044 * k);
        line(ei.SP, ei.R1, trMid,   R * 0.0028 * k);
        line(ei.SP, ei.R2, trLight, R * 0.0028 * k);
        // Diagonal triangular truss bracing between consecutive cross-frames
        line(ei.SP, ej.R1, trDark,  R * 0.0032 * k);
        line(ei.SP, ej.R2, trMid,   R * 0.0026 * k);
      }

      // Two outer tubular steel running rails
      line(ei.R1, ej.R1, trDark,  R * 0.0074 * k);
      line(ei.R2, ej.R2, trDark,  R * 0.0074 * k);
      line(ei.R1, ej.R1, trMid,   R * 0.0052 * k);
      line(ei.R2, ej.R2, trMid,   R * 0.0052 * k);
      line(ei.R1, ej.R1, trLight, R * 0.0022 * k);
      line(ei.R2, ej.R2, trLight, R * 0.0022 * k);

      // Straight Chain Lift Hill: central chain + right-side maintenance catwalk & yellow safety rail
      if (flg === 1) {
        line(ei.p, ej.p, '#1e293b', R * 0.0046 * k);
        const cw1 = [ei.R2[0] - ei.lx * hw * 1.15, ei.R2[1] - ei.ly * hw * 1.15];
        const cw2 = [ej.R2[0] - ei.lx * hw * 1.15, ej.R2[1] - ei.ly * hw * 1.15];
        line(cw1, cw2, '#475569', R * 0.0105 * k);
        const railH = R * (side ? 0.012 : 0.016) * k;
        if (i % 2 === 0) {
          line(ei.R2, cw1, '#64748b', R * 0.0038 * k);
          line(cw1, [cw1[0], cw1[1] - railH], '#facc15', R * 0.0024 * k);
        }
        line([cw1[0], cw1[1] - railH], [cw2[0], cw2[1] - railH], '#facc15', R * 0.0028 * k);
      }

      // Final Magnetic Brake Run with dual service catwalks & yellow brake fins
      if (flg === 4) {
        const cwL1 = [ei.R1[0] + ei.lx * hw * 1.1, ei.R1[1] + ei.ly * hw * 1.1];
        const cwL2 = [ej.R1[0] + ei.lx * hw * 1.1, ej.R1[1] + ei.ly * hw * 1.1];
        const cwR1 = [ei.R2[0] - ei.lx * hw * 1.1, ei.R2[1] - ei.ly * hw * 1.1];
        const cwR2 = [ej.R2[0] - ei.lx * hw * 1.1, ej.R2[1] - ei.ly * hw * 1.1];
        line(cwL1, cwL2, '#475569', R * 0.0085 * k);
        line(cwR1, cwR2, '#475569', R * 0.0085 * k);
        if (i % 2 === 0) {
          line(ei.p, ej.p, '#facc15', R * 0.0062 * k);
        }
      }
    }});
  }

  // =========================================================================
  // 4. COMPACT OPEN-AIR GERSTLAUER BOARDING STATION (FRONT-LEFT)
  // =========================================================================
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.078, wFront = -Rk * 0.080;
  const zScaleSt = side ? 0.62 : 1.0;
  const zDeck = Rk * 0.064 * zScaleSt, zEave = Rk * 0.175 * zScaleSt, zPeak = Rk * 0.215 * zScaleSt;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#334155');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.006);
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, 0), pf(gx, wBack * 0.9, zEave), supDark, Rk * 0.011);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.28, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, 0), pf(gx, wFront * 0.9, zEave), supMid, Rk * 0.011);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], shade(accent, -0.25), '#334155', Rk * 0.006);
    poly([rB0, rF0, rM0], '#475569');
    poly([rB1, rF1, rM1], '#64748b');
    poly([rM0, rM1, rF1, rF0], accent, '#334155', Rk * 0.007);
    line(rF0, rF1, '#f8fafc', Rk * 0.009);
    line(rM0, rM1, '#facc15', Rk * 0.008);
  }});

  // =========================================================================
  // 5. 4 SPINNING 4-RIDER CIRCULAR / VIKING-STYLE GONDOLA CARS
  // =========================================================================
  const drawSpinningGondola = (i, carIndex) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];

    // Each car spins independently around the track surface normal!
    // Locked at 0 on station/lift/brakes; offset slightly per car during free-spin zones
    const carSpin = spinBase === 0 ? 0 : spinBase * (1 + carIndex * 0.14) + carIndex * 1.15;
    const cs = Math.cos(carSpin), sn = Math.sin(carSpin);

    // Local rotated axes in the track plane (uFwd, uLat)
    const fx = tx * cs + ei.lx * sn;
    const fy = ty * cs + ei.ly * sn;
    const rx = -tx * sn + ei.lx * cs;
    const ry = -ty * sn + ei.ly * cs;

    const c = [p[0] + ei.ux * Rk * 0.010, p[1] + ei.uy * Rk * 0.010];
    const qSpin = (a, bb, dz) => [
      c[0] + fx * a + rx * bb + ei.ux * dz,
      c[1] + fy * a + ry * bb + ei.uy * dz
    ];
    const qTrack = (a, bb, dz) => [
      c[0] + tx * a + ei.lx * bb + ei.ux * dz,
      c[1] + ty * a + ei.ly * bb + ei.uy * dz
    ];

    const rad = Rk * 0.031;

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.020, f: () => {
      // Dark steel undercarriage wheel bogie & spin turntable ring aligned with track
      poly([
        qTrack(-rad * 0.85, -rad * 0.72, -Rk * 0.005),
        qTrack( rad * 0.85, -rad * 0.72, -Rk * 0.005),
        qTrack( rad * 0.85,  rad * 0.72, -Rk * 0.005),
        qTrack(-rad * 0.85,  rad * 0.72, -Rk * 0.005)
      ], '#1e293b', '#475569', Rk * 0.0025);

      // Circular / Viking-boat sculpted spinning gondola tub (12-point polygon so rotation is clearly visible)
      const tubPts = [];
      const prowPts = [];
      for (let s = 0; s < 12; s++) {
        const ang = (s / 12) * Math.PI * 2;
        // Slight boat/oval elongation along local gondola axis so spin angle reads clearly!
        const rA = rad * (1.14 + 0.10 * Math.cos(ang * 2));
        const rB = rad * 0.96;
        tubPts.push(qSpin(Math.cos(ang) * rA, Math.sin(ang) * rB, Rk * 0.006));
        prowPts.push(qSpin(Math.cos(ang) * rA * 0.82, Math.sin(ang) * rB * 0.82, Rk * 0.008));
      }
      poly(tubPts, accent, '#1e293b', Rk * 0.0032);
      poly(prowPts, '#f8fafc', '#334155', Rk * 0.0022);

      // Decorative side shield emblems & gold prow trim (matching Vicky the Ride / Gerstlauer tubs)
      const shieldL = qSpin(0, -rad * 0.92, Rk * 0.007);
      const shieldR = qSpin(0,  rad * 0.92, Rk * 0.007);
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(shieldL[0], shieldL[1], Rk * 0.0068, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(shieldR[0], shieldR[1], Rk * 0.0068, 0, 7); ctx.fill();

      // Prow ornament tip showing gondola heading direction as it spins
      const prowTip = qSpin(rad * 1.26, 0, Rk * 0.011);
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(prowTip[0], prowTip[1], Rk * 0.0052, 0, 7); ctx.fill();

      // 4 Riders seated in 2 back-to-back pairs inside the circular spinning gondola
      [
        [-rad * 0.44, -rad * 0.36, 0],
        [-rad * 0.44,  rad * 0.36, 1],
        [ rad * 0.44, -rad * 0.36, 2],
        [ rad * 0.44,  rad * 0.36, 3]
      ].forEach(([rxPos, ryPos, rIdx]) => {
        const torso = qSpin(rxPos, ryPos, Rk * 0.010);
        const head  = qSpin(rxPos * 0.92, ryPos * 0.92, Rk * 0.018);
        ctx.fillStyle = ['#38bdf8', '#facc15', '#22c55e', '#a855f7'][(carIndex + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], Rk * 0.0068, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], Rk * 0.0058, 0, 7);
        ctx.fill();
      });
    }});
  };

  const sp = Math.round(Rk * 0.068 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 4; cIdx++) drawSpinningGondola(headIdx - cIdx * sp, cIdx);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function gerstSpinningSprite(R, mode, dir, accent, support, pFrac, spinBase, scale) {
  gerstSpinningSprite._c = gerstSpinningSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#656d53';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const sQuant = Math.round(((spinBase || 0) % (Math.PI * 2)) * 100);
  const key = [mode, dir, R, accent, sup, pQuant, sQuant, sc].join('|');
  if (gerstSpinningSprite._c[key]) return gerstSpinningSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 2.15 : 3.15) * R);
  const oy = (side ? 1.45 : 2.10) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  gerstDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000, spinBase: spinBase || 0 }, mode);
  g.restore();

  const keys = Object.keys(gerstSpinningSprite._c);
  if (keys.length > 180) delete gerstSpinningSprite._c[keys[0]];
  return (gerstSpinningSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawGerstSpinningSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = gerstSpinningSprite(R, 'side', 'NW-SE', o.accent || '#e11d48', o.support || '#656d53', o.phase || 0, o.spinBase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function drawGerstSpinningDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = gerstSpinningSprite(R, 'diag', d, o.accent || '#e11d48', o.support || '#656d53', o.phase || 0, o.spinBase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function gerstSpinningFootprint(R, mode, dir) {
  const L = gerstLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: drawGerstSpinningSide, diag: drawGerstSpinningDiag, sample: sampleGerstCycle };
    })(),
    modern_wood: (() => {

/* ===== CLASSIC WOODEN COASTER (out-and-back, two hexes, static) ===== */
const TW_ACCENT='#d9342b';
function twShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const TW_TH=Math.PI/3;
function twControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  /* Twisted modern woodie: station on the east back lane, a diagonal chain lift across the centre, a curving first drop into a descending 1.5-turn helix at the west end,
     a banked return over a camelback that dives UNDER the lift at the centre, then an east lobe of S-weaves and an overbanked turnaround back into the station */
  add(1.25,-0.46,0.06,0,'stA');add(0.95,-0.46,0.06);add(0.66,-0.46,0.06,0,'stB');
  add(0.42,-0.40,0.10,0,'lift0');add(0.18,-0.28,0.28);add(-0.06,-0.14,0.48);add(-0.28,0.00,0.68);add(-0.46,0.12,0.86);add(-0.58,0.19,0.95,0,'lift1');
  add(-0.74,0.27,0.84);add(-0.94,0.33,0.62);
  /* descending helix, centre (-1.2,0.05) r 0.30, 90 deg (south) to 540 deg (west), heading west first */
  const hz=[0.58,0.53,0.48,0.43,0.38,0.34,0.30,0.27,0.24,0.22,0.22];for(let k=0;k<hz.length;k++){const f=(90+45*k)*Math.PI/180;add(-1.2+0.30*Math.cos(f),0.05+0.30*Math.sin(f),hz[k]);}
  add(-1.56,-0.14,0.26);add(-1.48,-0.40,0.32);add(-1.24,-0.66,0.44);
  add(-0.96,-0.82,0.58);add(-0.68,-0.76,0.52);add(-0.44,-0.58,0.40);add(-0.20,-0.34,0.24);add(0.04,-0.12,0.12);add(0.28,0.10,0.10);
  add(0.52,0.34,0.20);add(0.66,0.62,0.40);add(0.84,0.70,0.50);add(1.00,0.56,0.58);
  /* east helix, centre (1.17,0.14) r 0.31, entered from the south heading east, 1.25 turns, exits north-east into the station turn */
  const ez=[0.60,0.54,0.46,0.38,0.32,0.27,0.23,0.20,0.18,0.17];for(let k=0;k<ez.length;k++){const f=(90-45*k)*Math.PI/180;add(1.17+0.31*Math.cos(f),0.14+0.31*Math.sin(f),ez[k]);}
  add(1.50,-0.22,0.14);add(1.42,-0.42,0.09);
  C.forEach(c=>{if(c[2]>=0.12)c[2]*=1.15;});   /* taller than the classic: more air */
  return{pts:C,tags:T};}
function twSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n],t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function twLayout(mode,dir){twLayout._c=twLayout._c||{};const key=mode+dir;if(twLayout._c[key])return twLayout._c[key];
  const th=mode==='side'?0:TW_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=twControl(),raw=twSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  /* local frames */
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  /* auto plan-curvature bank on top of the base roll */
  const out=[];
  for(let i=0;i<N;i++){const W6=5,t=T3[i],t2=T3[(i+W6)%N],t0=T3[(i-W6+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(2*W6*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-1.4,Math.min(1.4,kap*0.34))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const hexes=mode==='side'?[[-0.866,0],[0.866,0]]:[[-0.433,-0.75],[0.433,0.75]];
  return twLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:hexes.map(h=>[(mir?-h[0]:h[0]),h[1]]),mapV};}


/* ---- ride cycle: station dwell, chain lift, gravity-driven run (speed from height), brake run into the station ---- */
function twCycle(mode,dir){const L=twLayout(mode,dir);if(L.cyc)return L.cyc;
  const N=L.N,S=L.S,ds=L.ds,stop=((L.tg.stB-Math.round(0.07/ds))%N+N)%N,li0=L.tg.lift0,li1=L.tg.lift1,G=1.5,VL=0.30,FR=0.035,AB=0.55,DW=5.0,dt=0.02;
  /* total course length in samples is N; head index runs stop -> stop+N */
  const dist=(a,b)=>((b-a)%N+N)%N;let t=0,pos=0,v=0.0,phase='dwell',tp=0;const keys=[],Ztop=S[li1%N].Z;let vE2=VL*VL;
  keys.push([0,0]);
  while(t<120){t+=dt;const i=(stop+Math.floor(pos))%N,z=S[i].Z;
    if(phase==='dwell'){tp+=dt;if(tp>=DW){phase='go';tp=0;v=0.05;}}
    else{const rel=dist(stop,(stop+pos)%N),relLi0=dist(stop,li0),relLi1=dist(stop,li1);
      if(rel<relLi0){v=Math.min(VL,v+0.35*dt);vE2=v*v;}
      else if(rel<relLi1){v=VL;vE2=v*v;}
      else{vE2=Math.max(0.05*0.05,vE2-2*FR*dt*v);const e=vE2+2*G*(Ztop-z);v=Math.sqrt(Math.max(0.0025,e));
        const rem=(N-pos)*ds;if(rem<1.1){v=Math.min(v,Math.sqrt(2*AB*Math.max(0,rem))+0.04);}}
      pos+=v*dt/ds;
      if(pos>=N-0.5){pos=N;phase='done';}}
    keys.push([t,pos]);if(phase==='done'){break;}}
  const P=t+0.0;L.cyc={stop,period:P,at(sec){const tt=((sec%P)+P)%P;let lo=0,hi=keys.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(keys[m][0]<=tt)lo=m;else hi=m;}const a=keys[lo],b=keys[Math.min(keys.length-1,lo+1)],u=b[0]>a[0]?(tt-a[0])/(b[0]-a[0]):0;return stop+a[1]+(b[1]-a[1])*u;}};
  return L.cyc;}
function twDraw(ctx,cx,cy,R,mode,dir,accent,heads){
  const L=twLayout(mode,dir),N=L.N,S=L.S,hw=0.0165,thk=0.014,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';
  const line=(a,b,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();};
  const poly=(pts,fill,stroke,lw)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=0.7;ctx.stroke();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||R*0.006;ctx.stroke();}};
  const P=i=>{const o=S[(i+N)%N];return sc(o.X,o.Y,o.Z);},Gd=i=>{const o=S[(i+N)%N];return[o.X*R,0.58*o.Y*R];};
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const SB={u0:0.68,u1:1.20,v0:-0.70,v1:-0.60};   /* station platform + roof behind the track */
  const ED=S.map(o=>{const Lx=o.L,Nn=o.N,e=(s,w,n)=>sc(o.X+Lx[0]*hw*w*s+Nn[0]*n,o.Y+Lx[1]*hw*w*s+Nn[1]*n,o.Z+Lx[2]*hw*w*s+Nn[2]*n);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:sc(o.X,o.Y,o.Z),E1:e(1,1,0),E2:e(-1,1,0),R1:e(1,0.78,0.0065),R2:e(-1,0.78,0.0065),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const items=[],woodL='#f4e7c6',woodD='#7a828c',lev=R*0.064;
  /* ---- lattice trestle under the whole track: ledgers (chunked so they depth-sort), posts, X-bracing ---- */
  const maxZ=Math.max(...S.map(o=>o.Z))*R,Mlev=Math.floor(maxZ/lev),CH=22,step=Math.max(3,Math.round(0.066/L.ds));
  for(let c0=0;c0<N;c0+=CH){const c1=Math.min(N,c0+CH+1);let sy=0,sz=0,n=0;for(let i=c0;i<c1;i++){const o=S[i%N];sy+=0.58*o.Y;sz+=o.Z;n++;}const kk=sy/n+sz/n*0.02-0.012;
    items.push({k:kk-0.004,f:()=>{ctx.beginPath();for(let i=c0;i<c1;i++){const q=Gd(i);i===c0?ctx.moveTo(q[0],q[1]):ctx.lineTo(q[0],q[1]);}for(let i=c1-1;i>=c0;i--){const q=Gd(i);ctx.lineTo(q[0],q[1]-S[i%N].Z*R);}ctx.closePath();ctx.fillStyle='rgba(245,245,248,0.025)';ctx.fill();}});
    items.push({k:kk,f:()=>{for(let m=1;m<=Mlev;m++){const hz=m*lev;let pen=false;ctx.beginPath();for(let i=c0;i<c1;i++){const q=Gd(i),zi=S[i%N].Z*R;if(zi>=hz+R*0.012){pen?ctx.lineTo(q[0],q[1]-hz):ctx.moveTo(q[0],q[1]-hz);pen=true;}else pen=false;}
      ctx.strokeStyle='rgba(70,80,95,.35)';ctx.lineWidth=R*0.0055;ctx.save();ctx.translate(R*0.002,R*0.0025);ctx.stroke();ctx.restore();ctx.strokeStyle=woodL;ctx.lineWidth=R*0.0045;ctx.stroke();}}});}
  for(let i=0;i<N;i+=step){const j=(i+step)%N,oi=S[i],oj=S[j],zi=oi.Z*R,zj=oj.Z*R;if(Math.max(zi,zj)<R*0.05)continue;const gi=Gd(i),gj=Gd(j);if(Math.hypot(gi[0]-gj[0],gi[1]-gj[1])>R*0.2)continue;const kk=(gi[1]+gj[1])/2+(zi+zj)/2*0.02-0.01;
    items.push({k:kk/R,f:()=>{ctx.strokeStyle=woodD;ctx.globalAlpha=0.4;ctx.lineWidth=R*0.0065;ctx.beginPath();ctx.moveTo(gi[0]+R*0.002,gi[1]+R*0.002);ctx.lineTo(gi[0]+R*0.002,gi[1]-zi+R*0.012);ctx.stroke();ctx.globalAlpha=1;line(gi,[gi[0],gi[1]-zi+R*0.012],'#f2e3bb',R*0.0048);
      const lo=Math.min(zi,zj)-R*0.012,nm=Math.floor(lo/lev);for(let m=0;m<nm;m++){const za=m*lev,zb=(m+1)*lev;line([gi[0],gi[1]-za],[gj[0],gj[1]-zb],'#eedcae',R*0.0042);line([gj[0],gj[1]-za],[gi[0],gi[1]-zb],'#eedcae',R*0.0042);}
      const top=nm*lev;if(zj-R*0.012>top+R*0.01)line([gi[0],gi[1]-top],[gj[0],gj[1]-Math.min(zj-R*0.012,top+lev)],'#eedcae',R*0.0042);if(zi-R*0.012>top+R*0.01)line([gj[0],gj[1]-top],[gi[0],gi[1]-Math.min(zi-R*0.012,top+lev)],'#eedcae',R*0.0042);}});}
  /* ---- track: laminated wood deck, steel rails in the land colour ---- */
  const liftA=L.tg.lift0,liftB=L.tg.lift1,railD=twShade(accent,-0.55);
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],o=S[i];if(o.u>SB.u0&&o.u<SB.u1&&false)continue;const key=0.58*o.Y+o.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:key,f:()=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly([ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],'#9c8450');
        poly([ei.E1,ej.E1,ej.E2,ei.E2],'#e1cf9c');
        line(ei.R1,ej.R1,railD,R*0.0085);line(ei.R2,ej.R2,railD,R*0.0085);line(ei.R1,ej.R1,accent,R*0.006);line(ei.R2,ej.R2,accent,R*0.006);
        if(lift&&i%3===0)line(ei.E1,ei.E2,'#6f5d36',R*0.0045);}
      else{poly([ei.E1,ej.E1,ej.E2,ei.E2],'#8a7545');line(ei.R1,ej.R1,railD,R*0.005);line(ei.R2,ej.R2,railD,R*0.005);line(ei.R1,ej.R1,twShade(accent,-0.2),R*0.0032);line(ei.R2,ej.R2,twShade(accent,-0.2),R*0.0032);}}});}
  /* ---- station: boarding platform and a roof (land colour) behind the track ---- */
  const face=(pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);if(n[1]+0.58*nrm[2]<=0.02)return;poly(pts3.map(p=>W(p[0],p[1],p[2])),col,twShade(col,-0.35),R*0.005);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*bm[1]-0.03,f:()=>{const {u0,u1,v0,v1}=SB,zb=0.15,zf=0.105;
    poly([W(u0,v0,0.05),W(u1,v0,0.05),W(u1,v1,0.05),W(u0,v1,0.05)],'#d8d4c6','#8f8a7a',R*0.005);
    face([[u0,v1,0],[u1,v1,0],[u1,v1,0.05],[u0,v1,0.05]],[0,1,0],'#9a9585');
    /* back wall (wood), then posts and a sloping shed roof in the land colour */
    face([[u0,v0,0.05],[u1,v0,0.05],[u1,v0,zb],[u0,v0,zb]],[0,1,0],'#d9d5c7');face([[u1,v0,0.05],[u1,v1,0.05],[u1,v1,zf],[u1,v0,zb]],[1,0,0],'#9a9585');face([[u0,v0,0.05],[u0,v1,0.05],[u0,v1,zf],[u0,v0,zb]],[-1,0,0],'#9a9585');
    [u0+0.02,(u0+u1)/2,u1-0.02].forEach(u=>line(W(u,v1-0.005,0.05),W(u,v1-0.005,zf),'#d9d5c7',R*0.008));
    poly([W(u0-0.025,v0-0.02,zb+0.006),W(u1+0.025,v0-0.02,zb+0.006),W(u1+0.025,v1+0.035,zf),W(u0-0.025,v1+0.035,zf)],twShade(accent,0.08),twShade(accent,-0.35),R*0.006);
    poly([W(u0-0.025,v1+0.035,zf),W(u1+0.025,v1+0.035,zf),W(u1+0.025,v1+0.035,zf-0.02),W(u0-0.025,v1+0.035,zf-0.02)],twShade(accent,-0.32));}});
  /* ---- trains: GCI-style cars (two seats across, padded lap bars), one on the lift and one in the station ---- */
  const car=(i,lead)=>{const o=S[(i+N)%N],t=o.T,l=o.L,lx=0.034,wy=0.024,pz=o.Z+0.014,mk=(a,b,dz)=>sc(o.X+t[0]*a+l[0]*b,o.Y+t[1]*a+l[1]*b,pz+t[2]*a+l[2]*b+dz);
    items.push({k:0.58*o.Y+o.Z*0.05+0.01,f:()=>{const q=(a,b,dz)=>mk(a,b,dz||0),nn=o.N,top=nn[1]+0.58*nn[2]>0;
      poly([q(-lx,wy,-0.014),q(lx,wy,-0.014),q(lx,wy,0.004),q(-lx,wy,0.004)],twShade(accent,-0.35));
      poly([q(-lx,-wy,0.004),q(lx,-wy,0.004),q(lx,wy,0.004),q(-lx,wy,0.004)],lead?twShade(accent,0.12):accent);
      poly([q(-lx,-wy,0.004),q(-lx*0.3,-wy,0.004),q(-lx*0.3,wy,0.004),q(-lx,wy,0.004)],'#2a1a10');
      [-0.5,0.5].forEach(d=>{const h=q(lx*0.05,d*wy,0.014);ctx.fillStyle='#fde4c8';ctx.beginPath();ctx.arc(h[0],h[1],R*0.0085,0,7);ctx.fill();ctx.fillStyle=['#3b82f6','#f59e0b','#22c55e','#ef4444'][(i+(d>0?1:0))%4];ctx.fillRect(h[0]-R*0.0065,h[1]+R*0.007,R*0.013,R*0.009);});}});};
  const spc=Math.round(0.062/L.ds);
  (heads||[L.tg.stB-Math.round(0.07/L.ds),L.tg.lift0+Math.round(0.85/L.ds)]).forEach(ih=>{ih=Math.round(ih);for(let q=0;q<5;q++)car(ih-q*spc,q===0);});
  items.sort((a,b)=>a.k-b.k).forEach(it=>it.f());ctx.restore();}

/* ===== PACK API ===== */
/* Two-hex ride. (cx,cy) = midpoint of the two hex centres; R = hex radius in px.
   drawTwistedWoodSide(ctx,cx,cy,R,{accent})                       horizontal pair
   drawTwistedWoodDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent})   diagonal pair
   Ride only (no ground); static; the track, the station roof and the train trim take the land accent colour.
   Same track and support style and the same scale as the giga and hyper coasters. */
function drawTwistedWoodSide(ctx,cx,cy,R,o){o=o||{};twDraw(ctx,cx,cy,R,'side','NW-SE',o.accent||TW_ACCENT,o.heads);}
function drawTwistedWoodDiag(ctx,cx,cy,R,o){o=o||{};twDraw(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o.accent||TW_ACCENT,o.heads);}
/* Live animation: heads = array of lead-car sample indices. cyloneTrains(kind, seconds) returns heads for two trains (one half a cycle behind the other, so one is always in the station while the other runs) */
function twistedCycle(kind){const mode=kind==='side'?'side':'diag';return twCycle(mode,kind==='diag-nesw'?'NE-SW':'NW-SE');}
function twistedTrains(kind,sec){const c=twistedCycle(kind),p=c.period;return[c.at(sec),c.at(sec+p/2)];}
const TW_LANDS={"Wild West":"#c8742e","Jungle":"#2f8a4a","Frontier":"#d9342b","Medieval":"#7a4aa8","Gothic":"#5a4a78","Bavarian":"#2a78c8","Fiesta":"#e0308a","Space":"#2fb8c4","Nordic":"#3a7ab8","Alpine":"#c0392b","Classic midway":"#e0a020","Tiki":"#1f8a7a","Retro-Future":"#2f9bd8","Caribbean":"#f06a8a","Americana":"#c43a30","Unthemed":"#d9342b"};
const TW_BAKE={};
function twDrawKind(ctx,cx,cy,R,kind,o){if(kind==='side')drawTwistedWoodSide(ctx,cx,cy,R,o);else drawTwistedWoodDiag(ctx,cx,cy,R,Object.assign({},o,{dir:kind==='diag-nesw'?'NE-SW':'NW-SE'}));}
/* bakeTwistedWood(kind, R, {accent, pixelRatio}) -> {canvas, ox, oy, w, h, bbox}; kind = 'side' | 'diag-nwse' | 'diag-nesw'; (ox,oy) = the pair midpoint inside the sprite */
function bakeTwistedWood(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,acc=opts.accent||TW_ACCENT,key=[kind,R,acc,pr].join('|');if(TW_BAKE[key])return TW_BAKE[key];
  const W=Math.ceil(R*6*pr),H=Math.ceil(R*5*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);twDrawKind(c,ax/pr,ay/pr,R,kind,{accent:acc,heads:[twLayout(kind==='side'?'side':'diag',kind==='diag-nesw'?'NE-SW':'NW-SE').tg.stB-Math.round(0.07/twLayout(kind==='side'?'side':'diag',kind==='diag-nesw'?'NE-SW':'NW-SE').ds)]});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return TW_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawTwistedWoodBaked(ctx,cx,cy,sprite){ctx.drawImage(sprite.canvas,cx-sprite.ox,cy-sprite.oy,sprite.w,sprite.h);}
function twistedWoodFootprint(kind,R,opts){return bakeTwistedWood(kind,R,opts).bbox;}
/* ground footprint for scenery avoidance: circles (tile-local px) under the track and the station */
function twistedWoodCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=twLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawTwistedWoodSide, diag: drawTwistedWoodDiag, trains: twistedTrains };
    })(),
    dive: (() => {


/* ===== LOOPING COASTER (Arrow Dynamics style, two hexes, animated train) =====
 * Layout (local frame, u along the hex pair, v toward the viewer): station on the back lane (east), straight chain lift west along the
 * back wall, a banked crest turn, a steep first drop heading east, a vertical loop, an airtime hill, two back-to-back corkscrews,
 * and a banked U-turn on the east hex into the station brake run. */
const DC_ACCENT='#c2671f',DC_SUPPORT='#1e3a8a',DC_TRAIN='#1f2937';
function dcShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const DC_TH=Math.PI/3;
function dcLoop(P,a,r,shift,fwd,n,z0,b){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,f=r*Math.sin(ph)+fwd*t;out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),b||0]);}return out;}
function dcHalf(P,a,r,shift,n,z0){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*Math.PI,f=r*Math.sin(ph);out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),0]);}return out;}
function dcControl(){const C=[],T={};let B=0;const add=(u,v,z,b,tag)=>{C.push([u,v,z,(b==null?B:b)]);if(tag)T[tag]=C.length-1;};const all=(a,t0,t1)=>{a.forEach((p,i)=>{C.push(p);if(i===0&&t0)T[t0]=C.length-1;if(i===a.length-1&&t1)T[t1]=C.length-1;});};
  /* station on the back lane (heading west), flat transfer run, then the straight steep lift along the back wall */
  add(0.90,-0.46,0.06,0,'stA');add(0.72,-0.46,0.06);add(0.52,-0.46,0.06,0,'stB');add(0.10,-0.46,0.06);
  add(-0.30,-0.50,0.07,0,'lift0');
  {const x0=-0.30,y0=-0.50,z0=0.07,x1=-1.12,y1=-0.80,z1=0.94;for(let k=1;k<=6;k++){const t=k/6;add(x0+(x1-x0)*t,y0+(y1-y0)*t,z0+(z1-z0)*t,0,k===6?'lift1':null);}}
  /* wide banked top turn around the west hex into the flat holding pad above the drop */
  add(-1.36,-0.68,0.96,0,'crest0');add(-1.55,-0.47,0.96);add(-1.62,-0.22,0.96);add(-1.56,-0.01,0.96);add(-1.42,0.08,0.96);add(-1.27,0.10,0.96,0,'pad0');add(-1.12,0.10,0.955,0,'hold');
  /* the vertical drop and pull-out */
  add(-1.075,0.10,0.93);add(-1.055,0.10,0.82);add(-1.04,0.10,0.62);add(-1.025,0.10,0.42);add(-1.0,0.10,0.24);add(-0.955,0.10,0.11);add(-0.885,0.10,0.06);add(-0.805,0.10,0.05,0,'dropEnd');
  /* Immelmann: half loop up and over, then a half roll while descending back the way we came */
  all(dcHalf([-0.76,0.10],0,0.34,0.0,18,0.05),'imm0','imm1');
  add(-0.86,0.15,0.70,15);add(-0.98,0.21,0.60,55);add(-1.10,0.28,0.47,105);add(-1.22,0.36,0.34,150);add(-1.34,0.43,0.24,180,'roll1');B=180;
  add(-1.43,0.50,0.17);add(-1.47,0.58,0.14);add(-1.41,0.67,0.14);add(-1.29,0.73,0.14,null,'uturn1');
  /* vertical loop on the north side, then a rising sweep into the helix on the east hex */
  all(dcLoop([-1.27,0.73],0,0.30,-0.06,0.40,28,0.13,180),'loop0','loop1');
  add(-0.55,0.62,0.14);add(-0.2,0.50,0.17);add(0.15,0.42,0.26);add(0.45,0.42,0.36);add(0.72,0.56,0.44,null,'hill');
  for(let k=0;k<=18;k++){const th=(90-30*k)*Math.PI/180,r=0.56;C.push([1.0+r*Math.cos(th),0.10+r*Math.sin(th),0.50-0.41*k/18,B]);if(k===0)T.helix0=C.length-1;}
  T.helix1=C.length-1;
  return{pts:C,tags:T};}
/* centripetal Catmull-Rom with shortest-angle interpolation of the bank (4th) component */
function dcSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p1=P[i],un=p=>{const q=p.slice();q[3]+=360*Math.round((p1[3]-p[3])/360);return q;},p0=un(P[(i-1+n)%n]),p2=un(P[(i+1)%n]),p3=un(P[(i+2)%n]);if(i===n-1)p2[3]=p1[3];if(i===n-2)p3[3]=p2[3];if(i===0)p0[3]=p1[3];const _u=0,t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function dcLayout(mode,dir){dcLayout._c=dcLayout._c||{};const key=mode+dir;if(dcLayout._c[key])return dcLayout._c[key];
  const th=mode==='side'?0:DC_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=dcControl(),raw=dcSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  const Q=S.map(x=>x.p),T3=[],NB=[];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nz=v=>{const m=Math.hypot(...v)||1;return v.map(x=>x/m);};
  let pn=[0,0,1];
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);T3.push(t);const d=dot(pn,t);pn=nz([pn[0]-d*t[0],pn[1]-d*t[1],pn[2]-d*t[2]]);NB.push(pn);}
  const bankOf=i=>{const t=T3[i],t2=T3[(i+2)%N],t0=T3[(i-2+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(4*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1;return base-sg*Math.max(-0.95,Math.min(0.95,kap*0.2))*hh;};
  const frame=(i,bank)=>{const t=T3[i],n0=NB[i],l0=crs(n0,t),cb=Math.cos(bank),sb=Math.sin(bank);return{L:[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],N:[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb]};};
  /* closure: spread any leftover twist between the end and the start of the circuit over the second half of the ride */
  const fe=frame(N-1,bankOf(N-1)),f0=frame(0,bankOf(0)),te=T3[0],ecl=Math.atan2(dot(crs(fe.N,f0.N),te),dot(fe.N,f0.N)),kS=Math.floor(N*0.55);
  const out=[];
  for(let i=0;i<N;i++){const w=i<kS?0:(i-kS)/(N-kS),fr=frame(i,bankOf(i)+ecl*w),t=T3[i],Lv=fr.L,Nv=fr.N;
    const w2=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w2[0],Y:w2[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const hexes=mode==='side'?[[-0.866,0],[0.866,0]]:[[-0.433,-0.75],[0.433,0.75]];
  return dcLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:hexes.map(h=>[(mir?-h[0]:h[0]),h[1]]),mapV};}
/* ---- ride cycle (the train pauses on the holding pad before the drop) ---- */
function dcCycle(){if(dcCycle._c)return dcCycle._c;const L=dcLayout('side','NW-SE'),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=tg.stB;for(let i=tg.stA;i<N;i++)if(S[i].u<=0.58){stop=i;break;}
  const O=j=>(stop+j)%N,jh=(tg.hold-stop+N)%N,zc=S[O(jh)].Z,vl=0.38,vc=0.08,g=2.2,vs=0.10,ab=0.9,aa=0.45,v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;
    if(j<jh)sp=Math.min(vl,Math.sqrt(2*aa*(j+1)*ds+0.0025));
    else{const fr=(j-jh)/(N-jh),Eh=Math.max(0,vc*vc+2*g*(zc-o.Z)*(1-0.38*fr));sp=Math.max(Math.sqrt(Eh),0.34);}
    sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*(N-j)*ds));v[j]=Math.max(0.05,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.2,pause=1.9,total=tm[N]+dwell+pause;
  const names=[[0,tg.lift0,'Departing'],[tg.lift0,tg.crest0,'Lift hill'],[tg.crest0,tg.hold,'Top turn'],[tg.hold,tg.dropEnd,'Vertical drop'],[tg.dropEnd,tg.imm1,'Immelmann'],[tg.imm1,tg.uturn1,'Roll out and turn'],[tg.uturn1,tg.loop1,'Vertical loop'],[tg.loop1,tg.helix0,'Rise to the helix'],[tg.helix0,N,'Helix and brake run']];
  const stateAt=i=>{for(const[a,b,n] of names)if(i>=a&&i<b)return n;return'Helix and brake run';};
  return dcCycle._c={N,stop,total,dwell,pause,jh,tm,stateAt,hold:tg.hold};}
function dcSample(time){const C=dcCycle(),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding'};
  let tt=t-C.dwell;const th=C.tm[C.jh];if(tt>=th&&tt<th+C.pause)return{head:C.hold,state:'Holding at the top'};if(tt>=th+C.pause)tt-=C.pause;
  let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:C.stateAt(Math.floor(head))};}

/* static layer (track, supports, station) cached as a depth-sorted item list; the train is merged in per frame */
function dcBuild(R,mode,dir,o){dcBuild._c=dcBuild._c||{};const key=[mode,dir,R,o.accent,o.support].join('|');if(dcBuild._c[key])return dcBuild._c[key];
  const accent=o.accent,sup=o.support,L=dcLayout(mode,dir),N=L.N,S=L.S,hw=0.0175,thk=0.012,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const ctx0=null;const items=[];
  const line=(c,a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
  const poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=0.7;c.stroke();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||R*0.006;c.stroke();}};
  const P=i=>{const q=S[(i+N)%N];return sc(q.X,q.Y,q.Z);};
  const ED=S.map(q=>{const c=sc(q.X,q.Y,q.Z),Lx=q.L,Nn=q.N,e=(s,w)=>sc(q.X+Lx[0]*hw*w*s,q.Y+Lx[1]*hw*w*s,q.Z+Lx[2]*hw*w*s);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:c,E1:e(1,1),E2:e(-1,1),R1:e(1,0.8),R2:e(-1,0.8),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const rail=dcShade(accent,0.28),dk=dcShade(accent,-0.45),mid=dcShade(accent,-0.25);
  const liftA=L.tg.lift0,liftB=L.tg.lift1;
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],q=S[i],kk=0.58*q.Y+q.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:kk,f:c=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly(c,[ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],dk);
        line(c,[ei.p[0]+off[0]*0.6,ei.p[1]+off[1]*0.6],[ej.p[0]+off[0]*0.6,ej.p[1]+off[1]*0.6],mid,R*0.0095);
        poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],accent);
        if(i%3===0)line(c,ei.E1,ei.E2,dk,R*0.0042);
        line(c,ei.R1,ej.R1,rail,R*0.0072);line(c,ei.R2,ej.R2,rail,R*0.0072);line(c,ei.R1,ej.R1,'rgba(255,255,255,.45)',R*0.0022);line(c,ei.R2,ej.R2,'rgba(255,255,255,.45)',R*0.0022);
        if(lift&&i%4===0)line(c,ei.E1,ei.E2,'#141a28',R*0.005);}
      else{poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],dk);line(c,ei.R1,ej.R1,mid,R*0.0068);line(c,ei.R2,ej.R2,mid,R*0.0068);}}});}
  /* supports: white tubular bents */
  const tubeC=dcShade(sup,-0.38),tubeH=dcShade(sup,0.45),braceC=dcShade(sup,-0.18);
  const tube=(c,a,b,w)=>{line(c,a,b,tubeC,w);line(c,[a[0]-w*0.2,a[1]],[b[0]-w*0.2,b[1]],tubeH,w*0.5);};
  const foot=(c,g)=>{c.fillStyle='rgba(20,28,40,.30)';c.beginPath();c.ellipse(g[0],g[1]+R*0.003,R*0.028,R*0.011,0,0,7);c.fill();c.fillStyle=dcShade(sup,-0.5);c.beginPath();c.ellipse(g[0],g[1],R*0.017,R*0.0075,0,0,7);c.fill();};
  const crest0=L.tg.crest0,holdI=L.tg.hold,l0=L.tg.loop0,l1=L.tg.loop1;
  let apex=l0,az=0;for(let i=l0;i<=l1;i++)if(S[i].Z>az){az=S[i].Z;apex=i;}const apex2=L.tg.imm1;
  const SB={u0:0.50,u1:0.98,v0:-0.58,v1:-0.36};
  const inSB=q=>q.u>SB.u0-0.02&&q.u<SB.u1+0.02&&q.v>SB.v0&&q.v<SB.v1+0.04&&q.Z<0.12;
  let acc=0,lastG=null,bent=0;
  for(let i=0;i<N;i++){const q=S[i];acc+=L.ds;const inCrest=i>=crest0-10&&i<=holdI+4,sl=q.slope,lift=i>=L.tg.lift0&&i<L.tg.lift1,inLoop=i>=l0&&i<=l1,isApex=(i===apex||i===apex2);
    const thin=i>=L.tg.lift0&&i<=L.tg.dropEnd,tm_=thin?2:1;const sp=tm_*(isApex?0:inCrest?0.17:sl>0.7?0.24:lift?0.27:inLoop?0.22:q.Z>0.3?0.40:0.62);
    if((!isApex&&(acc<sp||q.Z<0.08))||inSB(q))continue;
    const G=sc(q.X,q.Y,0);if(!isApex&&lastG&&Math.hypot(G[0]-lastG[0],G[1]-lastG[1])<R*tm_*(inCrest?0.11:lift?0.14:0.17))continue;acc=0;lastG=G;bent++;
    const H=ED[i].p,top=[H[0],H[1]+thk*R*1.2],kk=0.58*q.Y+q.Z*0.05-0.002,Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],Tv=[q.T[0],0.58*q.T[1]],tm=Math.hypot(Tv[0],Tv[1])||1,tu=[Tv[0]/tm,Tv[1]/tm],zf=Math.min(1,q.Z/0.9),par=bent%2?1:-1;
    items.push({k:kk,f:c=>{
      if(isApex){/* tall loop columns */
        const sg=R*0.06,st=R*0.018;const legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg,G[1]+lu[1]*s*sg],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
        legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*0.027));
        [[0.18,0.5],[0.52,0.82]].forEach(([f0,f1])=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.008);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.008);});
        line(c,[top[0]-lu[0]*R*0.07,top[1]-lu[1]*R*0.07],[top[0]+lu[0]*R*0.07,top[1]+lu[1]*R*0.07],tubeH,R*0.013);return;}
      const sg=R*(0.026+(inCrest?0.05:0.07)*zf),ln=R*(inCrest?0.03:0.05)*zf*par,st=R*0.016,legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg+tu[0]*ln,G[1]+lu[1]*s*sg+tu[1]*ln],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
      if(q.Z<0.32&&!inCrest){foot(c,G);tube(c,G,[(G[0]+top[0])/2,(G[1]+top[1])/2],R*0.02);tube(c,[(G[0]+top[0])/2,(G[1]+top[1])/2],top,R*0.014);line(c,[top[0]-lu[0]*R*0.04,top[1]-lu[1]*R*0.04],[top[0]+lu[0]*R*0.04,top[1]+lu[1]*R*0.04],tubeH,R*0.009);return;}
      legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*(0.015+0.007*zf)));
      const X=(f0,f1)=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.0065);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.0065);};
      if(q.Z>0.2)X(0.12,0.46);if(q.Z>0.5)X(0.52,0.86);
      line(c,[top[0]-lu[0]*R*0.045,top[1]-lu[1]*R*0.045],[top[0]+lu[0]*R*0.045,top[1]+lu[1]*R*0.045],tubeH,R*0.01);}});}
  /* lift chain cogs / catwalk rungs */
  for(let i=L.tg.lift0+4;i<L.tg.lift1;i+=7){const q=S[i];items.push({k:0.58*q.Y+q.Z*0.05+0.003,f:c=>{const a=sc(q.X+q.L[0]*hw*1.25,q.Y+q.L[1]*hw*1.25,q.Z),b=sc(q.X+q.L[0]*hw*2.9,q.Y+q.L[1]*hw*2.9,q.Z);line(c,a,b,dcShade(sup,-0.1),R*0.0045);}});}
  /* station: open-front platform hall (back wall, posts, roof), platform slab in front */
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const face=(c,pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);const vis=n[1]+0.58*nrm[2]>0.02;if(!vis)return;poly(c,pts3.map(p=>W(p[0],p[1],p[2])),col,dcShade(col,-0.3),R*0.004);};
  const box=(c,u0,u1,v0,v1,z0,z1,top,fr,sd)=>{face(c,[[u0,v1,z0],[u1,v1,z0],[u1,v1,z1],[u0,v1,z1]],[0,1,0],fr);face(c,[[u1,v0,z0],[u1,v1,z0],[u1,v1,z1],[u1,v0,z1]],[1,0,0],sd);face(c,[[u0,v0,z0],[u0,v1,z0],[u0,v1,z1],[u0,v0,z1]],[-1,0,0],sd);face(c,[[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],[0,0,1],top);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v0);
  items.push({k:0.58*bm[1]+0.001,f:c=>{box(c,SB.u0,SB.u1,SB.v0,SB.v0+0.03,0,0.13,'#dfe4ee','#cfd6e2','#b3bccb');
    for(let q=0;q<4;q++){const u=SB.u0+0.03+q*(SB.u1-SB.u0-0.06)/3;box(c,u-0.007,u+0.007,-0.545,-0.53,0,0.13,'#e8ecf4','#d6dce8','#b3bccb');}
    box(c,SB.u0-0.025,SB.u1+0.025,-0.60,-0.50,0.13,0.15,'#e4e8f0',accent,dcShade(accent,-0.3));}});
  const pm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*pm[1]+0.04,f:c=>{box(c,SB.u0-0.02,SB.u1+0.02,-0.42,-0.33,0,0.03,'#c9c2b2','#b0a995','#968f7c');
    for(let q=0;q<5;q++){const u=SB.u0+0.02+q*(SB.u1-SB.u0-0.04)/4;box(c,u-0.004,u+0.004,-0.352,-0.344,0.03,0.07,'#e8ecf4','#d6dce8','#b3bccb');}
    face(c,[[SB.u0,-0.344,0.062],[SB.u1,-0.344,0.062],[SB.u1,-0.344,0.07],[SB.u0,-0.344,0.07]],[0,1,0],'#aab3c4');}});
  /* load/brake fins (little signs) */
  items.sort((a,b)=>a.k-b.k);
  return dcBuild._c[key]={items,L,sc};}
/* train: 4 cars, 2 rows x 2 seats each; car box in the track frame */
function dcCars(L,head,count){const N=L.N,spc=0.078/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function dcDrawCar(c,R,cr,col,accent){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.034,hw2=0.05,h0=0.008,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],dcShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],dcShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],dcShade(col,0.0)],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],dcShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],dcShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],dcShade(col,-0.18)]];
  const vv=(m)=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  /* wheel carriage / underframe */
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  poly([pt(-hl*0.8,-hw2*0.6,0),pt(hl*0.8,-hw2*0.6,0),pt(hl*0.8,hw2*0.6,0),pt(-hl*0.8,hw2*0.6,0)].map(p=>p),'#2a3144');
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,dcShade(fc,-0.35),R*0.0035);});
  /* seat rows: two seat backs with riders' heads, lap bars */
  if(vv([0,0,1])>-0.3||true){[-0.019,0.019].forEach((a,ri)=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.004),hd=pt(a-0.006,s*hw2*0.5,h1+0.024);
    c.fillStyle='#2a3144';c.beginPath();c.ellipse(b[0],b[1],R*0.0075,R*0.0042,0,0,7);c.fill();});});}
  const noseA=pt(hl,0,h1-0.012),noseB=pt(hl,0,h1);c.strokeStyle=dcShade(col,0.5);c.lineWidth=R*0.003;c.beginPath();c.moveTo(noseA[0],noseA[1]);c.lineTo(noseB[0],noseB[1]);c.stroke();
}
function dcRender(ctx,cx,cy,R,mode,dir,o){o=o||{};const op={accent:o.accent||DC_ACCENT,support:o.support||DC_SUPPORT},B=dcBuild(R,mode,dir,op),L=B.L,train=o.train||DC_TRAIN;
  const cars=o.head==null||o.noTrain?[]:dcCars(L,o.head,3).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){dcDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}it.f(ctx);}
  while(ci<cars.length){dcDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Two-hex ride. (cx,cy) = midpoint of the two hex centres; R = hex radius in px. Ride only (no ground), live-animated train.
   drawDiveCoasterSide(ctx,cx,cy,R,{accent,support,train,head})
   drawDiveCoasterDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent,support,train,head})
   head = float sample index of the lead car (use diveCoasterSample(seconds).head), omit for no train. */
function drawDiveCoasterSide(ctx,cx,cy,R,o){o=o||{};dcRender(ctx,cx,cy,R,'side','NW-SE',o);}
function drawDiveCoasterDiag(ctx,cx,cy,R,o){o=o||{};dcRender(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o);}
function diveCoasterSample(t){return dcSample(t);}
const DC_COLORWAYS=[['#c2671f','#1e3a8a','#1f2937','Valravn (copper track, navy supports)'],['#2563eb','#f4f6fa','#dc2626','Blue track, white supports, red train'],['#dc2626','#1e293b','#f8fafc','Red track, charcoal supports'],['#facc15','#1e293b','#1d4ed8','Yellow track, blue train'],['#16a34a','#f4f6fa','#facc15','Green track, yellow train'],['#0f172a','#cbd5e1','#ef4444','Black track, silver supports']];
const DC_BAKE={};
function bakeDiveCoaster(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||DC_ACCENT,s=opts.support||DC_SUPPORT,tr=opts.train||DC_TRAIN,hd=opts.head==null?dcCycle().stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(DC_BAKE[key])return DC_BAKE[key];
  const W=Math.ceil(R*6*pr),H=Math.ceil(R*5*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE';dcRender(c,ax/pr,ay/pr,R,mode,dir,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return DC_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawDiveCoasterBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
function diveCoasterCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=dcLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawDiveCoasterSide, diag: drawDiveCoasterDiag, sample: diveCoasterSample };
    })(),
    exa: (() => {


/* ===== EXA COASTER (launched, three hex tiles, animated train) =====
 * Canonical layout (u along the three-tile line, v toward the viewer): U-turn and station at the west end on the back lane, tall straight
 * lift, a huge first drop, a low swooping S-curve and one long airtime hill, a tall overbanked turnaround on the east tile, then long drawn-out airtime hills
 * back west weaving past the outbound track into a swooping final turn and the brakes. The other footprints bend or rotate this layout.
 * kinds: line, diag, up, down  (+ '-m' = mirrored). */
const XC_ACCENT='#f59e0b',XC_SUPPORT='#f1f5f9',XC_TRAIN='#1f2937';
function xcShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const XC_TH=Math.PI/3,XC_CARS=5,XC_SPC=0.074;
function xcHills(C,u0,u1,v,hs,z0,n){const m=hs.length;for(let k=0;k<m;k++)for(let q=1;q<=n;q++){const t=q/n,a=u0+(u1-u0)*(k+t)/m,z=z0+hs[k]*(1-Math.cos(2*Math.PI*t))/2;C.push([a,v(a),z,0]);}}
function xcLoop(P,a,r,shift,fwd,n,z0){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,f=r*Math.sin(ph)+fwd*t;out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),0]);}return out;}
function xcControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  const ease=t=>(1-Math.cos(Math.PI*Math.max(0,Math.min(1,t))))/2;
  const knots=(K)=>u=>{const s=K[0][0]<K[K.length-1][0]?1:-1;for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(s*(u-a[0])>=0&&s*(u-b[0])<=0){return a[1]+(b[1]-a[1])*ease((u-a[0])/(b[0]-a[0]));}}return u*s<K[0][0]*s?K[0][1]:K[K.length-1][1];};
  const hill=(u,u0,u1,h)=>u<=u0||u>=u1?0:h*(1-Math.cos(2*Math.PI*(u-u0)/(u1-u0)))/2;
  /* station on the back lane (heading east) out of the west turn, then a long flat launch track */
  add(-1.70,-0.32,0.06,0,'stA');add(-1.48,-0.32,0.06);add(-1.28,-0.32,0.06,0,'stB');
  add(-1.10,-0.32,0.06,0,'lift0');add(-0.90,-0.32,0.06);add(-0.72,-0.32,0.065);add(-0.58,-0.32,0.08,0,'lift1');
  /* the launch fires the train up a super tall arched airtime hill, near-vertical on both sides */
  add(-0.440,-0.32,0.300);add(-0.314,-0.32,0.630);add(-0.202,-0.32,1.020);add(-0.090,-0.32,1.380);add(0.036,-0.32,1.665);add(0.162,-0.32,1.785);add(0.288,-0.32,1.815,0,'crest');add(0.414,-0.32,1.755);add(0.554,-0.32,1.560);add(0.694,-0.32,1.230);add(0.834,-0.32,0.825);add(0.974,-0.32,0.465);add(1.128,-0.32,0.225);add(1.324,-0.32,0.080,0,'dropEnd');
  add(1.45,-0.32,0.07);
  /* low swoop and a climb up to a tall overbanked turnaround at the east end */
  {const vO=knots([[1.45,-0.30],[1.8,-0.30],[1.98,-0.34]]);for(let k=1;k<=16;k++){const u=1.45+0.65*k/16;add(u,vO(u),0.08+0.78*ease((u-1.45)/0.65));}}
  for(let k=0;k<=18;k++){const t=k/18,th=(-90+180*t)*Math.PI/180,r=0.36;add(2.10+r*Math.cos(th),r*Math.sin(th),0.86-0.08*t,-42*Math.sin(Math.PI*t),k===0?'turn0':k===18?'turn1':null);}
  /* return run: long drop, then long drawn-out airtime hills and low swoops heading west past the outbound track */
  {const vR=knots([[1.95,0.36],[1.5,0.30],[1.1,0.22],[0.7,0.20],[0.2,0.16],[-0.4,0.22],[-1.1,0.28],[-1.45,0.30]]);
   for(let k=1;k<=14;k++){const u=2.0-0.80*k/14;add(u,vR(u),0.78-0.70*ease((2.0-u)/0.80));}
   const hz=u=>0.07+hill(u,0.35,1.20,0.34)+hill(u,-0.10,0.35,0.22);
   for(let k=1;k<=34;k++){const u=1.20-1.80*k/34;add(u,vR(u),hz(u));}T.ret1=C.length-1;
   const vl=vR(-0.62);C.push(...xcLoop([-0.62,vl],Math.PI,0.25,0.10,0.26,30,0.07));T.loop0=C.length-30;T.loop1=C.length-1;}
  add(-1.12,0.28,0.07);add(-1.30,0.30,0.07);add(-1.46,0.30,0.07,0,'brakeA');
  {const pts=[[-1.66,0.32,0.08,-8],[-1.92,0.30,0.13,-18],[-2.14,0.21,0.18,-28],[-2.26,0.03,0.20,-30],[-2.23,-0.16,0.16,-26],[-2.07,-0.29,0.11,-18],[-1.88,-0.33,0.07,-8]];pts.forEach((p,i)=>add(p[0],p[1],p[2],p[3],i===0?'fturn0':i===pts.length-1?'fturn1':null));}
  return{pts:C,tags:T};}
/* centripetal Catmull-Rom with shortest-angle interpolation of the bank (4th) component */
function xcSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p1=P[i],un=p=>{const q=p.slice();q[3]+=360*Math.round((p1[3]-p[3])/360);return q;},p0=un(P[(i-1+n)%n]),p2=un(P[(i+1)%n]),p3=un(P[(i+2)%n]),t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function xcLayout(kind){xcLayout._c=xcLayout._c||{};if(xcLayout._c[kind])return xcLayout._c[kind];
  const shape=kind.split('-')[0],mir=/-m$/.test(kind),th=shape==='diag'?XC_TH:0,c=Math.cos(th),s=Math.sin(th),beta=shape==='up'?-XC_TH:shape==='down'?XC_TH:0;
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  let {pts,tags}=xcControl();
  if(beta)pts=pts.map(p=>{const a=beta*sm((p[0]-0.35)/0.8),ca=Math.cos(a),sa=Math.sin(a);return[p[0]*ca-p[1]*sa,p[0]*sa+p[1]*ca,p[2],p[3]];});
  const raw=xcSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  const out=[];
  for(let i=0;i<N;i++){const t=T3[i],t2=T3[(i+2)%N],t0=T3[(i-2+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(4*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-0.95,Math.min(0.95,kap*0.2))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const cC=shape==='up'?[0.866,-1.5]:shape==='down'?[0.866,1.5]:[1.732,0],hexes=[[-1.732,0],[0,0],cC];
  return xcLayout._c[kind]={N,ds,S:out,tg,th,mir,kind,hexes:hexes.map(h=>mapV(h[0],h[1])),mapV};}
/* ---- ride cycle: speed profile along the circuit, head = float sample index of the lead car ---- */
function xcCycle(kind){kind=kind||'line';xcCycle._c=xcCycle._c||{};if(xcCycle._c[kind])return xcCycle._c[kind];const L=xcLayout(kind),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=tg.stB;for(let i=tg.stA;i<N;i++)if(S[i].u>=-1.36){stop=i;break;}
  const O=j=>(stop+j)%N,jl=(tg.lift1-stop+N)%N,zc=S[O((tg.crest-stop+N)%N)].Z,z0=S[O(jl)].Z,vc=0.55,g=2.4,vs=0.10,ab=0.9;
  const vL=Math.sqrt(vc*vc+2*g*(zc-z0)*1.08),aL=vL*vL/(2*jl*ds),jc=(tg.crest-stop+N)%N;
  const v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;
    if(j<jl)sp=Math.sqrt(0.0016+2*aL*j*ds);
    else{const fr=(j-jl)/(N-jl),Eh=Math.max(0,vL*vL-2*g*(o.Z-z0)-0.5*vL*vL*fr);sp=Math.max(Math.sqrt(Eh),0.42);}
    sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*(N-j)*ds));v[j]=Math.max(0.05,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.4,total=tm[N]+dwell;
  const names=[[0,tg.lift0,'Departing'],[tg.lift0,tg.lift1,'Launch'],[tg.lift1,tg.dropEnd,'Super tall airtime hill'],[tg.dropEnd,tg.turn0,'Low swoop and climb'],[tg.turn0,tg.turn1,'Banked turnaround'],[tg.turn1,tg.ret1+1,'Airtime hills'],[tg.ret1+1,tg.loop1+1,'Vertical loop'],[tg.loop1+1,tg.fturn0,'Brake run'],[tg.fturn0,N,'Final turn into the station']];
  const stateAt=i=>{const ii=(i+N)%N;for(const[a,b,n] of names)if(ii>=a&&ii<b)return n;return'Final turn into the station';};
  return xcCycle._c[kind]={N,stop,total,dwell,tm,stateAt};}
function xcSample(time,kind){const C=xcCycle(kind),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding'};
  const tt=t-C.dwell;let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:C.stateAt(Math.floor(head))};}

/* static layer (track, supports, station) cached as a depth-sorted item list; the train is merged in per frame */
function xcBuild(R,kind,o){xcBuild._c=xcBuild._c||{};const key=[kind,R,o.accent,o.support].join('|');if(xcBuild._c[key])return xcBuild._c[key];
  const accent=o.accent,sup=o.support,L=xcLayout(kind),N=L.N,S=L.S,hw=0.0175,thk=0.012,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const ctx0=null;const items=[];
  const line=(c,a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
  const poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=0.7;c.stroke();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||R*0.006;c.stroke();}};
  const P=i=>{const q=S[(i+N)%N];return sc(q.X,q.Y,q.Z);};
  const ED=S.map(q=>{const c=sc(q.X,q.Y,q.Z),Lx=q.L,Nn=q.N,e=(s,w)=>sc(q.X+Lx[0]*hw*w*s,q.Y+Lx[1]*hw*w*s,q.Z+Lx[2]*hw*w*s);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:c,E1:e(1,1),E2:e(-1,1),R1:e(1,0.8),R2:e(-1,0.8),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const rail=xcShade(accent,0.28),dk=xcShade(accent,-0.45),mid=xcShade(accent,-0.25);
  const liftA=L.tg.lift0,liftB=L.tg.lift1;
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],q=S[i],kk=0.58*q.Y+q.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:kk,f:c=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly(c,[ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],dk);
        line(c,[ei.p[0]+off[0]*0.6,ei.p[1]+off[1]*0.6],[ej.p[0]+off[0]*0.6,ej.p[1]+off[1]*0.6],mid,R*0.0095);
        poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],accent);
        
        line(c,ei.R1,ej.R1,rail,R*0.0072);line(c,ei.R2,ej.R2,rail,R*0.0072);line(c,ei.R1,ej.R1,'rgba(255,255,255,.45)',R*0.0022);line(c,ei.R2,ej.R2,'rgba(255,255,255,.45)',R*0.0022);
        if(lift&&i%4===0)line(c,ei.E1,ei.E2,'#141a28',R*0.005);}
      else{poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],dk);line(c,ei.R1,ej.R1,mid,R*0.0068);line(c,ei.R2,ej.R2,mid,R*0.0068);}}});}
  /* supports: white tubular bents */
  const tubeC=xcShade(sup,-0.38),tubeH=xcShade(sup,0.45),braceC=xcShade(sup,-0.18);
  const tube=(c,a,b,w)=>{line(c,a,b,tubeC,w);line(c,[a[0]-w*0.2,a[1]],[b[0]-w*0.2,b[1]],tubeH,w*0.5);};
  const foot=(c,g)=>{c.fillStyle='rgba(20,28,40,.30)';c.beginPath();c.ellipse(g[0],g[1]+R*0.003,R*0.028,R*0.011,0,0,7);c.fill();c.fillStyle=xcShade(sup,-0.5);c.beginPath();c.ellipse(g[0],g[1],R*0.017,R*0.0075,0,0,7);c.fill();};
  const crest0=L.tg.crest,holdI=L.tg.dropEnd,l0=0,l1=-1;
  let apex=l0,az=0;for(let i=l0;i<=l1;i++)if(S[i].Z>az){az=S[i].Z;apex=i;}
  const SB={u0:-1.76,u1:-1.28,v0:-0.44,v1:-0.22};
  const inSB=q=>q.u>SB.u0-0.02&&q.u<SB.u1+0.02&&q.v>SB.v0&&q.v<SB.v1+0.04&&q.Z<0.12;
  let acc=0,lastG=null,bent=0;
  for(let i=0;i<N;i++){const q=S[i];acc+=L.ds;const inCrest=i>=crest0-10&&i<=holdI+4,sl=q.slope,lift=i>=L.tg.lift0&&i<L.tg.lift1,inLoop=i>=l0&&i<=l1,isApex=i===apex,arch=i>L.tg.lift1+6&&i<=holdI&&q.Z>0.3;
    const sp=isApex?0:arch?0.15:inCrest?0.17:sl>0.7?0.24:lift?0.27:inLoop?0.22:q.Z>0.3?0.40:0.62;
    if((!isApex&&(acc<sp||q.Z<0.08))||inSB(q))continue;
    const G=sc(q.X,q.Y,0);if(!isApex&&lastG&&Math.hypot(G[0]-lastG[0],G[1]-lastG[1])<R*(arch?0.10:inCrest?0.11:lift?0.14:0.17))continue;acc=0;lastG=G;bent++;
    const H=ED[i].p,top=[H[0],H[1]+thk*R*1.2],kk=0.58*q.Y+q.Z*0.05-0.002,Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],Tv=[q.T[0],0.58*q.T[1]],tm=Math.hypot(Tv[0],Tv[1])||1,tu=[Tv[0]/tm,Tv[1]/tm],zf=Math.min(1,q.Z/0.9),par=bent%2?1:-1;
    items.push({k:kk,f:c=>{
      if(isApex){/* tall loop columns */
        const sg=R*0.06,st=R*0.018;const legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg,G[1]+lu[1]*s*sg],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
        legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*0.027));
        [[0.18,0.5],[0.52,0.82]].forEach(([f0,f1])=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.008);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.008);});
        line(c,[top[0]-lu[0]*R*0.07,top[1]-lu[1]*R*0.07],[top[0]+lu[0]*R*0.07,top[1]+lu[1]*R*0.07],tubeH,R*0.013);return;}
      const sg=R*(arch?0.034+0.05*zf:0.026+(inCrest?0.05:0.07)*zf),ln=R*(inCrest?0.03:0.05)*zf*par,st=R*0.016,legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg+tu[0]*ln,G[1]+lu[1]*s*sg+tu[1]*ln],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
      if(q.Z<0.32&&!inCrest){foot(c,G);tube(c,G,[(G[0]+top[0])/2,(G[1]+top[1])/2],R*0.02);tube(c,[(G[0]+top[0])/2,(G[1]+top[1])/2],top,R*0.014);line(c,[top[0]-lu[0]*R*0.04,top[1]-lu[1]*R*0.04],[top[0]+lu[0]*R*0.04,top[1]+lu[1]*R*0.04],tubeH,R*0.009);return;}
      legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*(arch?0.022+0.010*zf:0.015+0.007*zf)));
      const X=(f0,f1)=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.0065);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.0065);};
      if(arch){const n=Math.max(2,Math.round(q.Z*5));for(let b=0;b<n;b++){X(0.06+0.92*b/n,0.06+0.92*(b+1)/n);}}else{if(q.Z>0.2)X(0.12,0.46);if(q.Z>0.5)X(0.52,0.86);}
      line(c,[top[0]-lu[0]*R*0.045,top[1]-lu[1]*R*0.045],[top[0]+lu[0]*R*0.045,top[1]+lu[1]*R*0.045],tubeH,R*0.01);}});}
  /* lift chain cogs / catwalk rungs */
  for(let i=L.tg.lift0+4;i<L.tg.lift1;i+=7){const q=S[i];items.push({k:0.58*q.Y+q.Z*0.05+0.003,f:c=>{const a=sc(q.X+q.L[0]*hw*1.25,q.Y+q.L[1]*hw*1.25,q.Z),b=sc(q.X+q.L[0]*hw*2.9,q.Y+q.L[1]*hw*2.9,q.Z);line(c,a,b,xcShade(sup,-0.1),R*0.0045);}});}
  /* station: open-front platform hall (back wall, posts, roof), platform slab in front */
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const face=(c,pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);const vis=n[1]+0.58*nrm[2]>0.02;if(!vis)return;poly(c,pts3.map(p=>W(p[0],p[1],p[2])),col,xcShade(col,-0.3),R*0.004);};
  const box=(c,u0,u1,v0,v1,z0,z1,top,fr,sd)=>{face(c,[[u0,v1,z0],[u1,v1,z0],[u1,v1,z1],[u0,v1,z1]],[0,1,0],fr);face(c,[[u1,v0,z0],[u1,v1,z0],[u1,v1,z1],[u1,v0,z1]],[1,0,0],sd);face(c,[[u0,v0,z0],[u0,v1,z0],[u0,v1,z1],[u0,v0,z1]],[-1,0,0],sd);face(c,[[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],[0,0,1],top);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v0);
  items.push({k:0.58*bm[1]+0.001,f:c=>{box(c,SB.u0,SB.u1,SB.v0,SB.v0+0.03,0,0.13,'#dfe4ee','#cfd6e2','#b3bccb');
    for(let q=0;q<4;q++){const u=SB.u0+0.03+q*(SB.u1-SB.u0-0.06)/3;box(c,u-0.007,u+0.007,-0.405,-0.39,0,0.13,'#e8ecf4','#d6dce8','#b3bccb');}
    box(c,SB.u0-0.025,SB.u1+0.025,-0.46,-0.36,0.13,0.15,'#e4e8f0',accent,xcShade(accent,-0.3));}});
  const pm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*pm[1]+0.04,f:c=>{box(c,SB.u0-0.02,SB.u1+0.02,-0.28,-0.19,0,0.03,'#c9c2b2','#b0a995','#968f7c');
    for(let q=0;q<5;q++){const u=SB.u0+0.02+q*(SB.u1-SB.u0-0.04)/4;box(c,u-0.004,u+0.004,-0.212,-0.204,0.03,0.07,'#e8ecf4','#d6dce8','#b3bccb');}
    face(c,[[SB.u0,-0.204,0.062],[SB.u1,-0.204,0.062],[SB.u1,-0.204,0.07],[SB.u0,-0.204,0.07]],[0,1,0],'#aab3c4');}});
  /* load/brake fins (little signs) */
  items.sort((a,b)=>a.k-b.k);
  return xcBuild._c[key]={items,L,sc};}
/* train: 4 cars, 2 rows x 2 seats each; car box in the track frame */
function xcCars(L,head,count){const N=L.N,spc=XC_SPC/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function xcDrawCar(c,R,cr,col,accent){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.036,hw2=0.027,h0=0.008,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],xcShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],xcShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],xcShade(col,0.0)],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],xcShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],xcShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],xcShade(col,-0.18)]];
  const vv=(m)=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  /* wheel carriage / underframe */
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  poly([pt(-hl*0.8,-hw2*0.6,0),pt(hl*0.8,-hw2*0.6,0),pt(hl*0.8,hw2*0.6,0),pt(-hl*0.8,hw2*0.6,0)].map(p=>p),'#2a3144');
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,xcShade(fc,-0.35),R*0.0035);});
  /* seat rows: two seat backs with riders' heads, lap bars */
  if(vv([0,0,1])>-0.3||true){[-0.019,0.019].forEach((a,ri)=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.004),hd=pt(a-0.006,s*hw2*0.5,h1+0.024);
    c.fillStyle='#2a3144';c.beginPath();c.ellipse(b[0],b[1],R*0.0075,R*0.0042,0,0,7);c.fill();});});}
  const noseA=pt(hl,0,h1-0.012),noseB=pt(hl,0,h1);c.strokeStyle=xcShade(col,0.5);c.lineWidth=R*0.003;c.beginPath();c.moveTo(noseA[0],noseA[1]);c.lineTo(noseB[0],noseB[1]);c.stroke();
}
function xcRender(ctx,cx,cy,R,kind,o){o=o||{};const op={accent:o.accent||XC_ACCENT,support:o.support||XC_SUPPORT},B=xcBuild(R,kind,op),L=B.L,train=o.train||XC_TRAIN;
  const cars=o.head==null||o.noTrain?[]:xcCars(L,o.head,XC_CARS).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){xcDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}it.f(ctx);}
  while(ci<cars.length){xcDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Three-tile ride. (cx,cy) = centre of the MIDDLE hex tile; R = hex radius in px. Ride only (no ground), live-animated train.
   drawExaCoaster(ctx,cx,cy,R,{kind,accent,support,train,head})
   kind: 'line' (3 side by side), 'diag' (3 on a diagonal; NW-SE), 'up' (2 side by side + 1 diagonal up), 'down' (2 side by side + 1 diagonal down),
         each also as a mirror image with a '-m' suffix ('line-m','diag-m' = NE-SW,'up-m','down-m').
   head = float sample index of the lead car: exaCoasterSample(seconds,kind).head, omit for no train. */
function drawExaCoaster(ctx,cx,cy,R,o){o=o||{};xcRender(ctx,cx,cy,R,o.kind||'line',o);}
function exaCoasterSample(t,kind){return xcSample(t,kind);}
const XC_COLORWAYS=[['#f59e0b','#f1f5f9','#1f2937','Gold track, white supports'],['#e11d48','#e5e7eb','#111827','Red track, white supports'],['#2563eb','#e5e7eb','#f97316','Blue track, white supports, orange train'],['#f5b800','#1d4ed8','#1e3a8a','Yellow track, blue supports'],['#14b8a6','#0f766e','#e2e8f0','Teal and steel'],['#0f172a','#cbd5e1','#ef4444','Black track, silver supports, red train'],['#7c3aed','#cbd5e1','#facc15','Purple track, yellow train']];
const XC_BAKE={};
function bakeExaCoaster(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||XC_ACCENT,s=opts.support||XC_SUPPORT,tr=opts.train||XC_TRAIN,hd=opts.head==null?xcCycle(kind).stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(XC_BAKE[key])return XC_BAKE[key];
  const W=Math.ceil(R*8*pr),H=Math.ceil(R*7*pr),ax=W/2,ay=H*0.6,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  xcRender(c,ax/pr,ay/pr,R,kind,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return XC_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawExaCoasterBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
      return { draw: drawExaCoaster, sample: exaCoasterSample };
    })(),
    giga: (() => {


/* ===== B&M GIGA COASTER (three hex tiles, animated train) =====
 * Canonical layout (u along the three-tile line, v toward the viewer): U-turn and station at the west end on the back lane, tall straight
 * lift, a huge first drop, a low swooping S-curve and one long airtime hill, a tall overbanked turnaround on the east tile, then long drawn-out airtime hills
 * back west weaving past the outbound track into a swooping final turn and the brakes. The other footprints bend or rotate this layout.
 * kinds: line, diag, up, down  (+ '-m' = mirrored). */
const GG_ACCENT='#e11d48',GG_SUPPORT='#e5e7eb',GG_TRAIN='#111827';
function ggShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const GG_TH=Math.PI/3,GG_CARS=4,GG_SPC=0.085;
function ggHills(C,u0,u1,v,hs,z0,n){const m=hs.length;for(let k=0;k<m;k++)for(let q=1;q<=n;q++){const t=q/n,a=u0+(u1-u0)*(k+t)/m,z=z0+hs[k]*(1-Math.cos(2*Math.PI*t))/2;C.push([a,v(a),z,0]);}}
function ggControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  const ease=t=>(1-Math.cos(Math.PI*Math.max(0,Math.min(1,t))))/2;
  const knots=(K)=>u=>{/* smooth (cosine) interpolation through [u,value] knots */const s=K[0][0]<K[K.length-1][0]?1:-1;for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(s*(u-a[0])>=0&&s*(u-b[0])<=0){return a[1]+(b[1]-a[1])*ease((u-a[0])/(b[0]-a[0]));}}return u*s<K[0][0]*s?K[0][1]:K[K.length-1][1];};
  const hill=(u,u0,u1,h)=>u<=u0||u>=u1?0:h*(1-Math.cos(2*Math.PI*(u-u0)/(u1-u0)))/2;
  /* station on the back lane (heading east) straight out of the west turn, then the straight chain lift */
  add(-1.70,-0.32,0.06,0,'stA');add(-1.48,-0.32,0.06);add(-1.28,-0.32,0.06,0,'stB');
  add(-1.12,-0.32,0.09,0,'lift0');add(-0.92,-0.32,0.27);add(-0.74,-0.32,0.48);add(-0.58,-0.32,0.68);add(-0.46,-0.32,0.83);add(-0.36,-0.32,0.93,0,'lift1');
  /* crest and a huge first drop that swings out of the lift lane */
  add(-0.26,-0.32,0.98,0,'crest');add(-0.16,-0.32,0.92);add(-0.07,-0.31,0.74);add(0.02,-0.30,0.50);add(0.10,-0.28,0.28);add(0.19,-0.24,0.14);add(0.30,-0.18,0.08,0,'dropEnd');
  /* low swooping S-curve hugging the ground, then one long drawn-out airtime hill */
  {const vO=knots([[0.3,-0.18],[0.7,0.03],[1.1,-0.22],[1.5,-0.30],[1.95,-0.34]]);for(let k=1;k<=26;k++){const u=0.30+1.2*k/26;add(u,vO(u),0.08+hill(u,0.62,1.5,0.30));}
   for(let k=1;k<=10;k++){const u=1.5+0.5*k/10;add(u,vO(u),0.09+0.43*ease((u-1.5)/0.6));}}
  /* tall overbanked turnaround at the east end */
  for(let k=0;k<=18;k++){const t=k/18,th=(-90+180*t)*Math.PI/180,r=0.36;add(2.10+r*Math.cos(th),r*Math.sin(th),0.52-0.06*t,-42*Math.sin(Math.PI*t),k===0?'turn0':k===18?'turn1':null);}
  /* return run: a long drop, then long drawn-out airtime hills and low swoops heading west, weaving past the outbound track */
  {const vR=knots([[1.95,0.36],[1.5,0.30],[1.1,0.22],[0.7,0.20],[0.2,0.16],[-0.4,0.22],[-1.1,0.28],[-1.45,0.30]]);
   for(let k=1;k<=12;k++){const u=2.0-0.65*k/12;add(u,vR(u),0.46-0.38*ease((2.0-u)/0.65));}
   const hz=u=>0.07+hill(u,0.25,1.35,0.34)+hill(u,-0.50,0.25,0.27)+hill(u,-1.15,-0.50,0.19);
   for(let k=1;k<=44;k++){const u=1.35-2.5*k/44;add(u,vR(u),hz(u));}T.ret1=C.length-1;}
  add(-1.30,0.30,0.07);add(-1.46,0.30,0.07,0,'brakeA');
  /* final swooping banked turn round the west end, rising a little, then straight into the station */
  {const pts=[[-1.66,0.32,0.08,-8],[-1.92,0.30,0.13,-18],[-2.14,0.21,0.18,-28],[-2.26,0.03,0.20,-30],[-2.23,-0.16,0.16,-26],[-2.07,-0.29,0.11,-18],[-1.88,-0.33,0.07,-8]];pts.forEach((p,i)=>add(p[0],p[1],p[2],p[3],i===0?'fturn0':i===pts.length-1?'fturn1':null));}
  return{pts:C,tags:T};}
/* centripetal Catmull-Rom with shortest-angle interpolation of the bank (4th) component */
function ggSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p1=P[i],un=p=>{const q=p.slice();q[3]+=360*Math.round((p1[3]-p[3])/360);return q;},p0=un(P[(i-1+n)%n]),p2=un(P[(i+1)%n]),p3=un(P[(i+2)%n]),t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function ggLayout(kind){ggLayout._c=ggLayout._c||{};if(ggLayout._c[kind])return ggLayout._c[kind];
  const shape=kind.split('-')[0],mir=/-m$/.test(kind),th=shape==='diag'?GG_TH:0,c=Math.cos(th),s=Math.sin(th),beta=shape==='up'?-GG_TH:shape==='down'?GG_TH:0;
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  let {pts,tags}=ggControl();
  if(beta)pts=pts.map(p=>{const a=beta*sm((p[0]-0.0)/0.8),ca=Math.cos(a),sa=Math.sin(a);return[p[0]*ca-p[1]*sa,p[0]*sa+p[1]*ca,p[2],p[3]];});
  const raw=ggSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  const out=[];
  for(let i=0;i<N;i++){const t=T3[i],t2=T3[(i+2)%N],t0=T3[(i-2+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(4*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-0.95,Math.min(0.95,kap*0.2))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const cC=shape==='up'?[0.866,-1.5]:shape==='down'?[0.866,1.5]:[1.732,0],hexes=[[-1.732,0],[0,0],cC];
  return ggLayout._c[kind]={N,ds,S:out,tg,th,mir,kind,hexes:hexes.map(h=>mapV(h[0],h[1])),mapV};}
/* ---- ride cycle: speed profile along the circuit, head = float sample index of the lead car ---- */
function ggCycle(kind){kind=kind||'line';ggCycle._c=ggCycle._c||{};if(ggCycle._c[kind])return ggCycle._c[kind];const L=ggLayout(kind),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=tg.stB;for(let i=tg.stA;i<N;i++)if(S[i].u>=-1.36){stop=i;break;}
  const O=j=>(stop+j)%N,jc=(tg.crest-stop+N)%N,zc=S[O(jc)].Z,vl=0.36,vc=0.26,g=2.4,vs=0.10,ab=0.9,aa=0.45;
  const v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;
    if(j<jc)sp=Math.min(vl,Math.sqrt(2*aa*(j+1)*ds+0.0025));
    else{const fr=(j-jc)/(N-jc),Eh=Math.max(0,vc*vc+2*g*(zc-o.Z)*(1-0.40*fr));sp=Math.max(Math.sqrt(Eh),0.40);}
    sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*(N-j)*ds));v[j]=Math.max(0.05,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.2,total=tm[N]+dwell;
  const names=[[0,tg.lift0,'Departing'],[tg.lift0,tg.crest,'Chain lift hill'],[tg.crest,tg.dropEnd,'First drop'],[tg.dropEnd,tg.turn0,'Swoops and airtime hill'],[tg.turn0,tg.turn1,'Banked turnaround'],[tg.turn1,tg.ret1,'Airtime hills'],[tg.ret1,tg.fturn0,'Brake run'],[tg.fturn0,N,'Final turn into the station']];
  const stateAt=i=>{const ii=(i+N)%N;for(const[a,b,n] of names)if(ii>=a&&ii<b)return n;return'Final turn into the station';};
  return ggCycle._c[kind]={N,stop,total,dwell,tm,stateAt};}
function ggSample(time,kind){const C=ggCycle(kind),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding'};
  const tt=t-C.dwell;let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:C.stateAt(Math.floor(head))};}

/* static layer (track, supports, station) cached as a depth-sorted item list; the train is merged in per frame */
function ggBuild(R,kind,o){ggBuild._c=ggBuild._c||{};const key=[kind,R,o.accent,o.support].join('|');if(ggBuild._c[key])return ggBuild._c[key];
  const accent=o.accent,sup=o.support,L=ggLayout(kind),N=L.N,S=L.S,hw=0.0175,thk=0.012,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const ctx0=null;const items=[];
  const line=(c,a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
  const poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=0.7;c.stroke();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||R*0.006;c.stroke();}};
  const P=i=>{const q=S[(i+N)%N];return sc(q.X,q.Y,q.Z);};
  const ED=S.map(q=>{const c=sc(q.X,q.Y,q.Z),Lx=q.L,Nn=q.N,e=(s,w)=>sc(q.X+Lx[0]*hw*w*s,q.Y+Lx[1]*hw*w*s,q.Z+Lx[2]*hw*w*s);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:c,E1:e(1,1),E2:e(-1,1),R1:e(1,0.8),R2:e(-1,0.8),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const rail=ggShade(accent,0.28),dk=ggShade(accent,-0.45),mid=ggShade(accent,-0.25);
  const liftA=L.tg.lift0,liftB=L.tg.lift1;
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],q=S[i],kk=0.58*q.Y+q.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:kk,f:c=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly(c,[ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],dk);
        line(c,[ei.p[0]+off[0]*0.6,ei.p[1]+off[1]*0.6],[ej.p[0]+off[0]*0.6,ej.p[1]+off[1]*0.6],mid,R*0.0095);
        poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],accent);
        
        line(c,ei.R1,ej.R1,rail,R*0.0072);line(c,ei.R2,ej.R2,rail,R*0.0072);line(c,ei.R1,ej.R1,'rgba(255,255,255,.45)',R*0.0022);line(c,ei.R2,ej.R2,'rgba(255,255,255,.45)',R*0.0022);
        if(lift&&i%4===0)line(c,ei.E1,ei.E2,'#141a28',R*0.005);}
      else{poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],dk);line(c,ei.R1,ej.R1,mid,R*0.0068);line(c,ei.R2,ej.R2,mid,R*0.0068);}}});}
  /* supports: white tubular bents */
  const tubeC=ggShade(sup,-0.38),tubeH=ggShade(sup,0.45),braceC=ggShade(sup,-0.18);
  const tube=(c,a,b,w)=>{line(c,a,b,tubeC,w);line(c,[a[0]-w*0.2,a[1]],[b[0]-w*0.2,b[1]],tubeH,w*0.5);};
  const foot=(c,g)=>{c.fillStyle='rgba(20,28,40,.30)';c.beginPath();c.ellipse(g[0],g[1]+R*0.003,R*0.028,R*0.011,0,0,7);c.fill();c.fillStyle=ggShade(sup,-0.5);c.beginPath();c.ellipse(g[0],g[1],R*0.017,R*0.0075,0,0,7);c.fill();};
  const crest0=L.tg.crest,holdI=L.tg.dropEnd,l0=0,l1=-1;
  let apex=l0,az=0;for(let i=l0;i<=l1;i++)if(S[i].Z>az){az=S[i].Z;apex=i;}
  const SB={u0:-1.76,u1:-1.28,v0:-0.44,v1:-0.22};
  const inSB=q=>q.u>SB.u0-0.02&&q.u<SB.u1+0.02&&q.v>SB.v0&&q.v<SB.v1+0.04&&q.Z<0.12;
  let acc=0,lastG=null,bent=0;
  for(let i=0;i<N;i++){const q=S[i];acc+=L.ds;const inCrest=i>=crest0-10&&i<=holdI+4,sl=q.slope,lift=i>=L.tg.lift0&&i<L.tg.lift1,inLoop=i>=l0&&i<=l1,isApex=i===apex;
    const sp=isApex?0:inCrest?0.17:sl>0.7?0.24:lift?0.27:inLoop?0.22:q.Z>0.3?0.40:0.62;
    if((!isApex&&(acc<sp||q.Z<0.08))||inSB(q))continue;
    const G=sc(q.X,q.Y,0);if(!isApex&&lastG&&Math.hypot(G[0]-lastG[0],G[1]-lastG[1])<R*(inCrest?0.11:lift?0.14:0.17))continue;acc=0;lastG=G;bent++;
    const H=ED[i].p,top=[H[0],H[1]+thk*R*1.2],kk=0.58*q.Y+q.Z*0.05-0.002,Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],Tv=[q.T[0],0.58*q.T[1]],tm=Math.hypot(Tv[0],Tv[1])||1,tu=[Tv[0]/tm,Tv[1]/tm],zf=Math.min(1,q.Z/0.9),par=bent%2?1:-1;
    items.push({k:kk,f:c=>{
      if(isApex){/* tall loop columns */
        const sg=R*0.06,st=R*0.018;const legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg,G[1]+lu[1]*s*sg],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
        legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*0.027));
        [[0.18,0.5],[0.52,0.82]].forEach(([f0,f1])=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.008);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.008);});
        line(c,[top[0]-lu[0]*R*0.07,top[1]-lu[1]*R*0.07],[top[0]+lu[0]*R*0.07,top[1]+lu[1]*R*0.07],tubeH,R*0.013);return;}
      const sg=R*(0.026+(inCrest?0.05:0.07)*zf),ln=R*(inCrest?0.03:0.05)*zf*par,st=R*0.016,legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg+tu[0]*ln,G[1]+lu[1]*s*sg+tu[1]*ln],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
      if(q.Z<0.32&&!inCrest){foot(c,G);tube(c,G,[(G[0]+top[0])/2,(G[1]+top[1])/2],R*0.02);tube(c,[(G[0]+top[0])/2,(G[1]+top[1])/2],top,R*0.014);line(c,[top[0]-lu[0]*R*0.04,top[1]-lu[1]*R*0.04],[top[0]+lu[0]*R*0.04,top[1]+lu[1]*R*0.04],tubeH,R*0.009);return;}
      legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*(0.015+0.007*zf)));
      const X=(f0,f1)=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.0065);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.0065);};
      if(q.Z>0.2)X(0.12,0.46);if(q.Z>0.5)X(0.52,0.86);
      line(c,[top[0]-lu[0]*R*0.045,top[1]-lu[1]*R*0.045],[top[0]+lu[0]*R*0.045,top[1]+lu[1]*R*0.045],tubeH,R*0.01);}});}
  /* lift chain cogs / catwalk rungs */
  for(let i=L.tg.lift0+4;i<L.tg.lift1;i+=7){const q=S[i];items.push({k:0.58*q.Y+q.Z*0.05+0.003,f:c=>{const a=sc(q.X+q.L[0]*hw*1.25,q.Y+q.L[1]*hw*1.25,q.Z),b=sc(q.X+q.L[0]*hw*2.9,q.Y+q.L[1]*hw*2.9,q.Z);line(c,a,b,ggShade(sup,-0.1),R*0.0045);}});}
  /* station: open-front platform hall (back wall, posts, roof), platform slab in front */
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const face=(c,pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);const vis=n[1]+0.58*nrm[2]>0.02;if(!vis)return;poly(c,pts3.map(p=>W(p[0],p[1],p[2])),col,ggShade(col,-0.3),R*0.004);};
  const box=(c,u0,u1,v0,v1,z0,z1,top,fr,sd)=>{face(c,[[u0,v1,z0],[u1,v1,z0],[u1,v1,z1],[u0,v1,z1]],[0,1,0],fr);face(c,[[u1,v0,z0],[u1,v1,z0],[u1,v1,z1],[u1,v0,z1]],[1,0,0],sd);face(c,[[u0,v0,z0],[u0,v1,z0],[u0,v1,z1],[u0,v0,z1]],[-1,0,0],sd);face(c,[[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],[0,0,1],top);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v0);
  items.push({k:0.58*bm[1]+0.001,f:c=>{box(c,SB.u0,SB.u1,SB.v0,SB.v0+0.03,0,0.13,'#dfe4ee','#cfd6e2','#b3bccb');
    for(let q=0;q<4;q++){const u=SB.u0+0.03+q*(SB.u1-SB.u0-0.06)/3;box(c,u-0.007,u+0.007,-0.405,-0.39,0,0.13,'#e8ecf4','#d6dce8','#b3bccb');}
    box(c,SB.u0-0.025,SB.u1+0.025,-0.46,-0.36,0.13,0.15,'#e4e8f0',accent,ggShade(accent,-0.3));}});
  const pm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*pm[1]+0.04,f:c=>{box(c,SB.u0-0.02,SB.u1+0.02,-0.28,-0.19,0,0.03,'#c9c2b2','#b0a995','#968f7c');
    for(let q=0;q<5;q++){const u=SB.u0+0.02+q*(SB.u1-SB.u0-0.04)/4;box(c,u-0.004,u+0.004,-0.212,-0.204,0.03,0.07,'#e8ecf4','#d6dce8','#b3bccb');}
    face(c,[[SB.u0,-0.204,0.062],[SB.u1,-0.204,0.062],[SB.u1,-0.204,0.07],[SB.u0,-0.204,0.07]],[0,1,0],'#aab3c4');}});
  /* load/brake fins (little signs) */
  items.sort((a,b)=>a.k-b.k);
  return ggBuild._c[key]={items,L,sc};}
/* train: 4 cars, 2 rows x 2 seats each; car box in the track frame */
function ggCars(L,head,count){const N=L.N,spc=GG_SPC/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function ggDrawCar(c,R,cr,col,accent){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.036,hw2=0.027,h0=0.008,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],ggShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],ggShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],ggShade(col,0.0)],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],ggShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],ggShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],ggShade(col,-0.18)]];
  const vv=(m)=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  /* wheel carriage / underframe */
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  poly([pt(-hl*0.8,-hw2*0.6,0),pt(hl*0.8,-hw2*0.6,0),pt(hl*0.8,hw2*0.6,0),pt(-hl*0.8,hw2*0.6,0)].map(p=>p),'#2a3144');
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,ggShade(fc,-0.35),R*0.0035);});
  /* seat rows: two seat backs with riders' heads, lap bars */
  if(vv([0,0,1])>-0.3||true){[-0.019,0.019].forEach((a,ri)=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.004),hd=pt(a-0.006,s*hw2*0.5,h1+0.024);
    c.fillStyle='#2a3144';c.beginPath();c.ellipse(b[0],b[1],R*0.0075,R*0.0042,0,0,7);c.fill();});});}
  const noseA=pt(hl,0,h1-0.012),noseB=pt(hl,0,h1);c.strokeStyle=ggShade(col,0.5);c.lineWidth=R*0.003;c.beginPath();c.moveTo(noseA[0],noseA[1]);c.lineTo(noseB[0],noseB[1]);c.stroke();
}
function ggRender(ctx,cx,cy,R,kind,o){o=o||{};const op={accent:o.accent||GG_ACCENT,support:o.support||GG_SUPPORT},B=ggBuild(R,kind,op),L=B.L,train=o.train||GG_TRAIN;
  const cars=o.head==null||o.noTrain?[]:ggCars(L,o.head,GG_CARS).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){ggDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}it.f(ctx);}
  while(ci<cars.length){ggDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Three-tile ride. (cx,cy) = centre of the MIDDLE hex tile; R = hex radius in px. Ride only (no ground), live-animated train.
   drawGigaCoaster(ctx,cx,cy,R,{kind,accent,support,train,head})
   kind: 'line' (3 side by side), 'diag' (3 on a diagonal; NW-SE), 'up' (2 side by side + 1 diagonal up), 'down' (2 side by side + 1 diagonal down),
         each also as a mirror image with a '-m' suffix ('line-m','diag-m' = NE-SW,'up-m','down-m').
   head = float sample index of the lead car: gigaCoasterSample(seconds,kind).head, omit for no train. */
function drawGigaCoaster(ctx,cx,cy,R,o){o=o||{};ggRender(ctx,cx,cy,R,o.kind||'line',o);}
function gigaCoasterSample(t,kind){return ggSample(t,kind);}
const GG_COLORWAYS=[['#e11d48','#e5e7eb','#111827','Red track, white supports'],['#2563eb','#e5e7eb','#f97316','Blue track, white supports, orange train'],['#f5b800','#1d4ed8','#1e3a8a','Yellow track, blue supports'],['#14b8a6','#0f766e','#e2e8f0','Teal and steel'],['#0f172a','#cbd5e1','#ef4444','Black track, silver supports, red train'],['#7c3aed','#cbd5e1','#facc15','Purple track, yellow train']];
const GG_BAKE={};
function bakeGigaCoaster(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||GG_ACCENT,s=opts.support||GG_SUPPORT,tr=opts.train||GG_TRAIN,hd=opts.head==null?ggCycle(kind).stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(GG_BAKE[key])return GG_BAKE[key];
  const W=Math.ceil(R*8*pr),H=Math.ceil(R*7*pr),ax=W/2,ay=H*0.6,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  ggRender(c,ax/pr,ay/pr,R,kind,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return GG_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawGigaCoasterBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
      return { draw: drawGigaCoaster, sample: gigaCoasterSample };
    })(),
    hyper: (() => {


/* ===== LOOPING COASTER (Arrow Dynamics style, two hexes, animated train) =====
 * Layout (local frame, u along the hex pair, v toward the viewer): station on the back lane (east), straight chain lift west along the
 * back wall, a banked crest turn, a steep first drop heading east, a vertical loop, an airtime hill, two back-to-back corkscrews,
 * and a banked U-turn on the east hex into the station brake run. */
const HY_ACCENT='#f5b800',HY_SUPPORT='#1d4ed8',HY_TRAIN='#1e3a8a';
function hyShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const HY_TH=Math.PI/3;
function hyLoop(P,a,r,shift,fwd,n,z0){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,f=r*Math.sin(ph)+fwd*t;out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),0]);}return out;}
function hyCork(P,a,rc,fwd,n,z0,sg){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,env=Math.min(1,3.0*Math.sin(Math.PI*t)),r=rc*env,f=fwd*t,lat=sg*r*Math.sin(ph);
    out.push([P[0]+d[0]*f+l[0]*lat,P[1]+d[1]*f+l[1]*lat,z0+r*(1-Math.cos(ph)),(sg*ph*180/Math.PI)%360]);}return out;}
function hyHills(C,u0,u1,v,hs,z0,n){/* chain of smooth airtime hills between u0 and u1 (any direction) with peak heights hs */
  const m=hs.length;for(let k=0;k<m;k++)for(let q=1;q<=n;q++){const t=q/n,a=u0+(u1-u0)*(k+t)/m,z=z0+hs[k]*(1-Math.cos(2*Math.PI*t))/2;C.push([a,v(a),z,0]);}}
function hyControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  /* station on the back lane at the west end (heading east), then a straight chain lift */
  add(-1.30,-0.40,0.06,0,'stA');add(-1.02,-0.40,0.06);add(-0.74,-0.40,0.06,0,'stB');
  add(-0.52,-0.40,0.09,0,'lift0');add(-0.30,-0.40,0.22);add(-0.08,-0.40,0.38);add(0.12,-0.40,0.54);add(0.26,-0.40,0.64);add(0.36,-0.40,0.69,0,'lift1');
  /* crest and the first drop, then one big airtime hill out */
  add(0.46,-0.40,0.700,0,'crest');add(0.56,-0.40,0.66);add(0.66,-0.40,0.52);add(0.76,-0.40,0.34);add(0.86,-0.40,0.18);add(0.96,-0.40,0.09);add(1.00,-0.40,0.09,0,'dropEnd');
  /* hammerhead: climb a tall hill and flip through a tight overbanked turn at the top, then drop back the way we came */
  add(1.10,-0.40,0.17);add(1.22,-0.39,0.31);add(1.34,-0.36,0.45);add(1.44,-0.30,0.52,0,'turn0');add(1.52,-0.20,0.55);add(1.54,-0.08,0.56);add(1.50,0.04,0.55);add(1.42,0.12,0.50,0,'turn1');
  add(1.30,0.15,0.36);add(1.18,0.17,0.21);add(1.06,0.18,0.10);add(0.96,0.19,0.06);
  /* return run: airtime hills heading west on a gentle S-curve across the front of the hexes */
  hyHills(C,0.90,-1.20,u=>{const t=Math.max(0,Math.min(1,(0.9-u)/2.1));return 0.19+0.21*(0.5-0.5*Math.cos(Math.PI*t));},[0.34,0.32,0.30,0.22],0.06,6);T.ret1=C.length-1;
  /* final banked turn on the west hex into the station */
  add(-1.34,0.40,0.07,0,'fturn0');add(-1.50,0.30,0.07);add(-1.62,0.12,0.07);add(-1.64,-0.08,0.07);add(-1.56,-0.27,0.07);add(-1.42,-0.38,0.06,0,'fturn1');
  return{pts:C,tags:T};}
/* centripetal Catmull-Rom with shortest-angle interpolation of the bank (4th) component */
function hySpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p1=P[i],un=p=>{const q=p.slice();q[3]+=360*Math.round((p1[3]-p[3])/360);return q;},p0=un(P[(i-1+n)%n]),p2=un(P[(i+1)%n]),p3=un(P[(i+2)%n]),t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function hyLayout(mode,dir){hyLayout._c=hyLayout._c||{};const key=mode+dir;if(hyLayout._c[key])return hyLayout._c[key];
  const th=mode==='side'?0:HY_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=hyControl(),raw=hySpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  const out=[];
  for(let i=0;i<N;i++){const t=T3[i],t2=T3[(i+2)%N],t0=T3[(i-2+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(4*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-0.95,Math.min(0.95,kap*0.2))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const hexes=mode==='side'?[[-0.866,0],[0.866,0]]:[[-0.433,-0.75],[0.433,0.75]];
  return hyLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:hexes.map(h=>[(mir?-h[0]:h[0]),h[1]]),mapV};}
/* ---- ride cycle: speed profile along the circuit, head = float sample index of the lead car ---- */
function hyCycle(){if(hyCycle._c)return hyCycle._c;const L=hyLayout('side','NW-SE'),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=tg.stB;for(let i=tg.stA;i<N;i++)if(S[i].u>=-0.66){stop=i;break;}
  const O=j=>(stop+j)%N,jc=(tg.crest-stop+N)%N,zc=S[O(jc)].Z,vl=0.36,vc=0.26,g=2.4,vs=0.10,ab=0.9,aa=0.45;
  const v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;
    if(j<jc)sp=Math.min(vl,Math.sqrt(2*aa*(j+1)*ds+0.0025));
    else{const fr=(j-jc)/(N-jc),Eh=Math.max(0,vc*vc+2*g*(zc-o.Z)*(1-0.40*fr));sp=Math.max(Math.sqrt(Eh),0.40);}
    sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*(N-j)*ds));v[j]=Math.max(0.05,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.2,total=tm[N]+dwell;
  const names=[[0,tg.lift0,'Departing'],[tg.lift0,tg.crest,'Chain lift hill'],[tg.crest,tg.dropEnd,'First drop'],[tg.dropEnd,tg.turn0,'Climb to the hammerhead'],[tg.turn0,tg.turn1,'Hammerhead turn'],[tg.turn1,tg.ret1,'Airtime hills'],[tg.ret1,tg.fturn1,'Final turn'],[tg.fturn1,N,'Brake run']];
  const stateAt=i=>{const ii=(i-0+N)%N;for(const[a,b,n] of names)if(ii>=a&&ii<b)return n;return'Brake run';};
  return hyCycle._c={N,stop,total,dwell,tm,stateAt};}
function hySample(time){const C=hyCycle(),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding'};
  const tt=t-C.dwell;let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:C.stateAt(Math.floor(head))};}

/* static layer (track, supports, station) cached as a depth-sorted item list; the train is merged in per frame */
function hyBuild(R,mode,dir,o){hyBuild._c=hyBuild._c||{};const key=[mode,dir,R,o.accent,o.support].join('|');if(hyBuild._c[key])return hyBuild._c[key];
  const accent=o.accent,sup=o.support,L=hyLayout(mode,dir),N=L.N,S=L.S,hw=0.0175,thk=0.012,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const ctx0=null;const items=[];
  const line=(c,a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
  const poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=0.7;c.stroke();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||R*0.006;c.stroke();}};
  const P=i=>{const q=S[(i+N)%N];return sc(q.X,q.Y,q.Z);};
  const ED=S.map(q=>{const c=sc(q.X,q.Y,q.Z),Lx=q.L,Nn=q.N,e=(s,w)=>sc(q.X+Lx[0]*hw*w*s,q.Y+Lx[1]*hw*w*s,q.Z+Lx[2]*hw*w*s);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:c,E1:e(1,1),E2:e(-1,1),R1:e(1,0.8),R2:e(-1,0.8),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const rail=hyShade(accent,0.28),dk=hyShade(accent,-0.45),mid=hyShade(accent,-0.25);
  const liftA=L.tg.lift0,liftB=L.tg.lift1;
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],q=S[i],kk=0.58*q.Y+q.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:kk,f:c=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly(c,[ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],dk);
        line(c,[ei.p[0]+off[0]*0.6,ei.p[1]+off[1]*0.6],[ej.p[0]+off[0]*0.6,ej.p[1]+off[1]*0.6],mid,R*0.0095);
        poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],accent);
        
        line(c,ei.R1,ej.R1,rail,R*0.0072);line(c,ei.R2,ej.R2,rail,R*0.0072);line(c,ei.R1,ej.R1,'rgba(255,255,255,.45)',R*0.0022);line(c,ei.R2,ej.R2,'rgba(255,255,255,.45)',R*0.0022);
        if(lift&&i%4===0)line(c,ei.E1,ei.E2,'#141a28',R*0.005);}
      else{poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],dk);line(c,ei.R1,ej.R1,mid,R*0.0068);line(c,ei.R2,ej.R2,mid,R*0.0068);}}});}
  /* supports: white tubular bents */
  const tubeC=hyShade(sup,-0.38),tubeH=hyShade(sup,0.45),braceC=hyShade(sup,-0.18);
  const tube=(c,a,b,w)=>{line(c,a,b,tubeC,w);line(c,[a[0]-w*0.2,a[1]],[b[0]-w*0.2,b[1]],tubeH,w*0.5);};
  const foot=(c,g)=>{c.fillStyle='rgba(20,28,40,.30)';c.beginPath();c.ellipse(g[0],g[1]+R*0.003,R*0.028,R*0.011,0,0,7);c.fill();c.fillStyle=hyShade(sup,-0.5);c.beginPath();c.ellipse(g[0],g[1],R*0.017,R*0.0075,0,0,7);c.fill();};
  const crest0=L.tg.crest,holdI=L.tg.dropEnd,l0=0,l1=-1;
  let apex=l0,az=0;for(let i=l0;i<=l1;i++)if(S[i].Z>az){az=S[i].Z;apex=i;}
  const SB={u0:-1.08,u1:-0.60,v0:-0.52,v1:-0.30};
  const inSB=q=>q.u>SB.u0-0.02&&q.u<SB.u1+0.02&&q.v>SB.v0&&q.v<SB.v1+0.04&&q.Z<0.12;
  let acc=0,lastG=null,bent=0;
  for(let i=0;i<N;i++){const q=S[i];acc+=L.ds;const inCrest=i>=crest0-10&&i<=holdI+4,sl=q.slope,lift=i>=L.tg.lift0&&i<L.tg.lift1,inLoop=i>=l0&&i<=l1,isApex=i===apex;
    const sp=isApex?0:inCrest?0.17:sl>0.7?0.24:lift?0.27:inLoop?0.22:q.Z>0.3?0.40:0.62;
    if((!isApex&&(acc<sp||q.Z<0.08))||inSB(q))continue;
    const G=sc(q.X,q.Y,0);if(!isApex&&lastG&&Math.hypot(G[0]-lastG[0],G[1]-lastG[1])<R*(inCrest?0.11:lift?0.14:0.17))continue;acc=0;lastG=G;bent++;
    const H=ED[i].p,top=[H[0],H[1]+thk*R*1.2],kk=0.58*q.Y+q.Z*0.05-0.002,Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],Tv=[q.T[0],0.58*q.T[1]],tm=Math.hypot(Tv[0],Tv[1])||1,tu=[Tv[0]/tm,Tv[1]/tm],zf=Math.min(1,q.Z/0.9),par=bent%2?1:-1;
    items.push({k:kk,f:c=>{
      if(isApex){/* tall loop columns */
        const sg=R*0.06,st=R*0.018;const legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg,G[1]+lu[1]*s*sg],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
        legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*0.027));
        [[0.18,0.5],[0.52,0.82]].forEach(([f0,f1])=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.008);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.008);});
        line(c,[top[0]-lu[0]*R*0.07,top[1]-lu[1]*R*0.07],[top[0]+lu[0]*R*0.07,top[1]+lu[1]*R*0.07],tubeH,R*0.013);return;}
      const sg=R*(0.026+(inCrest?0.05:0.07)*zf),ln=R*(inCrest?0.03:0.05)*zf*par,st=R*0.016,legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg+tu[0]*ln,G[1]+lu[1]*s*sg+tu[1]*ln],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
      if(q.Z<0.32&&!inCrest){foot(c,G);tube(c,G,[(G[0]+top[0])/2,(G[1]+top[1])/2],R*0.02);tube(c,[(G[0]+top[0])/2,(G[1]+top[1])/2],top,R*0.014);line(c,[top[0]-lu[0]*R*0.04,top[1]-lu[1]*R*0.04],[top[0]+lu[0]*R*0.04,top[1]+lu[1]*R*0.04],tubeH,R*0.009);return;}
      legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*(0.015+0.007*zf)));
      const X=(f0,f1)=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.0065);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.0065);};
      if(q.Z>0.2)X(0.12,0.46);if(q.Z>0.5)X(0.52,0.86);
      line(c,[top[0]-lu[0]*R*0.045,top[1]-lu[1]*R*0.045],[top[0]+lu[0]*R*0.045,top[1]+lu[1]*R*0.045],tubeH,R*0.01);}});}
  /* lift chain cogs / catwalk rungs */
  for(let i=L.tg.lift0+4;i<L.tg.lift1;i+=7){const q=S[i];items.push({k:0.58*q.Y+q.Z*0.05+0.003,f:c=>{const a=sc(q.X+q.L[0]*hw*1.25,q.Y+q.L[1]*hw*1.25,q.Z),b=sc(q.X+q.L[0]*hw*2.9,q.Y+q.L[1]*hw*2.9,q.Z);line(c,a,b,hyShade(sup,-0.1),R*0.0045);}});}
  /* station: open-front platform hall (back wall, posts, roof), platform slab in front */
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const face=(c,pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);const vis=n[1]+0.58*nrm[2]>0.02;if(!vis)return;poly(c,pts3.map(p=>W(p[0],p[1],p[2])),col,hyShade(col,-0.3),R*0.004);};
  const box=(c,u0,u1,v0,v1,z0,z1,top,fr,sd)=>{face(c,[[u0,v1,z0],[u1,v1,z0],[u1,v1,z1],[u0,v1,z1]],[0,1,0],fr);face(c,[[u1,v0,z0],[u1,v1,z0],[u1,v1,z1],[u1,v0,z1]],[1,0,0],sd);face(c,[[u0,v0,z0],[u0,v1,z0],[u0,v1,z1],[u0,v0,z1]],[-1,0,0],sd);face(c,[[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],[0,0,1],top);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v0);
  items.push({k:0.58*bm[1]+0.001,f:c=>{box(c,SB.u0,SB.u1,SB.v0,SB.v0+0.03,0,0.13,'#dfe4ee','#cfd6e2','#b3bccb');
    for(let q=0;q<4;q++){const u=SB.u0+0.03+q*(SB.u1-SB.u0-0.06)/3;box(c,u-0.007,u+0.007,-0.485,-0.47,0,0.13,'#e8ecf4','#d6dce8','#b3bccb');}
    box(c,SB.u0-0.025,SB.u1+0.025,-0.54,-0.44,0.13,0.15,'#e4e8f0',accent,hyShade(accent,-0.3));}});
  const pm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*pm[1]+0.04,f:c=>{box(c,SB.u0-0.02,SB.u1+0.02,-0.36,-0.27,0,0.03,'#c9c2b2','#b0a995','#968f7c');
    for(let q=0;q<5;q++){const u=SB.u0+0.02+q*(SB.u1-SB.u0-0.04)/4;box(c,u-0.004,u+0.004,-0.292,-0.284,0.03,0.07,'#e8ecf4','#d6dce8','#b3bccb');}
    face(c,[[SB.u0,-0.284,0.062],[SB.u1,-0.284,0.062],[SB.u1,-0.284,0.07],[SB.u0,-0.284,0.07]],[0,1,0],'#aab3c4');}});
  /* load/brake fins (little signs) */
  items.sort((a,b)=>a.k-b.k);
  return hyBuild._c[key]={items,L,sc};}
/* train: 4 cars, 2 rows x 2 seats each; car box in the track frame */
function hyCars(L,head,count){const N=L.N,spc=0.086/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function hyDrawCar(c,R,cr,col,accent){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.036,hw2=0.027,h0=0.008,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],hyShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],hyShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],hyShade(col,0.0)],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],hyShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],hyShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],hyShade(col,-0.18)]];
  const vv=(m)=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  /* wheel carriage / underframe */
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  poly([pt(-hl*0.8,-hw2*0.6,0),pt(hl*0.8,-hw2*0.6,0),pt(hl*0.8,hw2*0.6,0),pt(-hl*0.8,hw2*0.6,0)].map(p=>p),'#2a3144');
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,hyShade(fc,-0.35),R*0.0035);});
  /* seat rows: two seat backs with riders' heads, lap bars */
  if(vv([0,0,1])>-0.3||true){[-0.019,0.019].forEach((a,ri)=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.004),hd=pt(a-0.006,s*hw2*0.5,h1+0.024);
    c.fillStyle='#2a3144';c.beginPath();c.ellipse(b[0],b[1],R*0.0075,R*0.0042,0,0,7);c.fill();});});}
  const noseA=pt(hl,0,h1-0.012),noseB=pt(hl,0,h1);c.strokeStyle=hyShade(col,0.5);c.lineWidth=R*0.003;c.beginPath();c.moveTo(noseA[0],noseA[1]);c.lineTo(noseB[0],noseB[1]);c.stroke();
}
function hyRender(ctx,cx,cy,R,mode,dir,o){o=o||{};const op={accent:o.accent||HY_ACCENT,support:o.support||HY_SUPPORT},B=hyBuild(R,mode,dir,op),L=B.L,train=o.train||HY_TRAIN;
  const cars=o.head==null||o.noTrain?[]:hyCars(L,o.head,5).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){hyDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}it.f(ctx);}
  while(ci<cars.length){hyDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Two-hex ride. (cx,cy) = midpoint of the two hex centres; R = hex radius in px. Ride only (no ground), live-animated train.
   drawHyperCoasterSide(ctx,cx,cy,R,{accent,support,train,head})
   drawHyperCoasterDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent,support,train,head})
   head = float sample index of the lead car (use hyperCoasterSample(seconds).head), omit for no train. */
function drawHyperCoasterSide(ctx,cx,cy,R,o){o=o||{};hyRender(ctx,cx,cy,R,'side','NW-SE',o);}
function drawHyperCoasterDiag(ctx,cx,cy,R,o){o=o||{};hyRender(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o);}
function hyperCoasterSample(t){return hySample(t);}
const HY_COLORWAYS=[['#f5b800','#1d4ed8','#1e3a8a','Yellow track, blue supports (Nitro)'],['#14b8a6','#0f766e','#e2e8f0','Teal and steel (Mako)'],['#dc2626','#1e293b','#f8fafc','Red track, charcoal supports'],['#16a34a','#e2e8f0','#facc15','Green track, silver supports'],['#f97316','#334155','#1d4ed8','Orange track, slate supports'],['#7c3aed','#e2e8f0','#f97316','Purple track, orange train']];
const HY_BAKE={};
function bakeHyperCoaster(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||HY_ACCENT,s=opts.support||HY_SUPPORT,tr=opts.train||HY_TRAIN,hd=opts.head==null?hyCycle().stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(HY_BAKE[key])return HY_BAKE[key];
  const W=Math.ceil(R*6*pr),H=Math.ceil(R*5*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE';hyRender(c,ax/pr,ay/pr,R,mode,dir,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return HY_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawHyperCoasterBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
function hyperCoasterCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=hyLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawHyperCoasterSide, diag: drawHyperCoasterDiag, sample: hyperCoasterSample };
    })(),
    flying: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.52,ry:0.34};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.5+rnd()*((tmax||1)-0.5);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== B&M FLYING COASTER (2-HEX) =====
 * Modeled after Superman: Ultimate Flight, Manta, Tatsu & The Flying Dinosaur:
 *   1. Open-air boarding station at front-left (s = -0.82 -> -0.48, v = +0.44):
 *      - Riders board upright; upon dispatch, the suspended cars rotate smoothly into
 *        face-down prone flying position beneath the box-girder spine.
 *   2. Tall straight inclined B&M chain lift hill spanning diagonally across the footprint
 *      (s = -0.36 -> +0.34, z = 0.145 -> 0.94) with steel maintenance catwalk & yellow handrail.
 *   3. Sweeping first drop off the lift crest into a towering signature **Pretzel Loop**:
 *      - Train enters at the top of the loop inverted/on its back (z = 0.86), dives steeply
 *        down the front vertical plunge through the bottom valley at maximum speed (z = 0.115),
 *        climbs the back vertical leg, and exits cleanly over the top (z = 0.82).
 *   4. Turn-heavy, expansive second half using the full real estate of both hex tiles:
 *      - Wide sweeping turnaround out to the far-left hex perimeter (s = -0.35 -> -0.92),
 *      - Expansive S-curve and 360° inline heartline flying roll across the back-center span,
 *      - Wide, low-to-the-ground overbanked horseshoe/helix turn spanning the entire right hex tile,
 *      - Broad front-right perimeter sweep, clean figure-eight crossover bridge (z = 0.31 over z = 0.14),
 *      - Generous outer-left perimeter bend feeding straight into the dual-catwalk magnetic brake run.
 */

// Flags:
//   0 = normal B&M box-girder track
//   1 = straight chain lift hill (catwalk + handrail)
//   2 = first drop & signature Pretzel Loop (enter top on back -> dive vertical plunge -> climb back -> exit top)
//   3 = inline flying twist / wide perimeter overbanked horseshoe turns
//   4 = final magnetic brake run with dual catwalks
function buildFlyingCoasterWaypoints() {
  const W = [];
  const add = (s, v, z, bank, flag = 0) => W.push([s, v, z, bank, flag]);
  const PI = Math.PI;

  // 0..2: Open-Air Boarding Station (front-left, s = -0.82 -> -0.48, v = +0.44)
  add(-0.82,  0.44, 0.145,  0.00, 0);
  add(-0.65,  0.44, 0.145,  0.00, 0);
  add(-0.48,  0.44, 0.145,  0.00, 0);

  // 3..7: TALL STRAIGHT B&M CHAIN LIFT HILL (spanning diagonally to upper-center/right crest)
  add(-0.36,  0.36, 0.185,  0.00, 1); // Lift base transition
  add(-0.18,  0.20, 0.365,  0.00, 1); // Lower straight chain lift
  add( 0.00,  0.04, 0.570,  0.00, 1); // Mid straight chain lift
  add( 0.17, -0.11, 0.775,  0.00, 1); // Upper straight chain lift
  add( 0.34, -0.26, 0.940,  0.00, 1); // Lift crest (z = 0.94)

  // 8..16: SWEEPING FIRST DROP -> TOWERING SIGNATURE B&M PRETZEL LOOP
  add( 0.52, -0.35, 0.920, -0.48,      2); // Sweeping banked drop crest off lift
  add( 0.74, -0.24, 0.740, -0.82,      2); // Steep sweeping first drop
  add( 0.84,  0.03, 0.670, -PI * 0.62, 2); // Rising into top entrance of Pretzel Loop
  add( 0.72,  0.21, 0.850, -PI * 1.00, 2); // PRETZEL LOOP TOP ENTRANCE (riders on their backs at z = 0.85!)
  add( 0.56,  0.31, 0.510, -PI * 1.00, 2); // Front vertical plunge mid-drop (face-first dive!)
  add( 0.44,  0.35, 0.115, -PI * 1.00, 2); // PRETZEL LOOP BOTTOM VALLEY (high-G pull-through at z = 0.115!)
  add( 0.32,  0.29, 0.470, -PI * 1.00, 2); // Climbing back vertical leg of Pretzel Loop
  add( 0.41,  0.14, 0.810, -PI * 1.00, 2); // PRETZEL LOOP TOP EXIT (looping cleanly over the top!)
  add( 0.18,  0.18, 0.460, -PI * 0.42, 2); // Sweeping exit plunge off Pretzel Loop

  // 17..23: TURN-HEAVY, EXPANSIVE SECOND HALF ACROSS FULL 2-HEX REAL ESTATE
  // A) Wide sweeping turnaround out toward the far-left hex perimeter
  add(-0.35,  0.28, 0.250, -0.35,      3);
  add(-0.74,  0.12, 0.175, -0.78,      3);
  add(-0.92, -0.14, 0.165, -0.86,      3); // Far-left turnaround apex
  add(-0.84, -0.38, 0.210, -0.52,      3);

  // B) Expansive S-curve & 360° inline heartline flying roll across back-center span
  add(-0.48, -0.44, 0.320,  PI * 0.45, 3);
  add(-0.12, -0.34, 0.360,  PI * 1.25, 3); // Inline heartline flying twist mid-roll
  add( 0.22, -0.22, 0.285,  PI * 2.00, 3); // Completing 360° inline flying roll (+2*PI)

  // C) Wide, low-to-the-ground overbanked horseshoe/helix turn spanning the entire right hex tile
  add( 0.58, -0.24, 0.195,  PI * 2.00 - 0.72, 3);
  add( 0.88, -0.04, 0.165,  PI * 2.00 - 0.85, 3); // Far-right perimeter apex
  add( 0.86,  0.26, 0.175,  PI * 2.00 - 0.82, 3); // Front-right horseshoe sweep
  add( 0.56,  0.42, 0.215,  PI * 2.00 - 0.58, 0);

  // D) Broad front-right perimeter sweep, uncrowded figure-eight crossover & outer-left return bend
  add( 0.14,  0.34, 0.295,  PI * 2.00 - 0.22, 0); // Climbing toward crossover bridge
  add(-0.16,  0.04, 0.310,  PI * 2.00 + 0.12, 0); // Elevated figure-eight crossover (z = 0.31 over z = 0.15)
  add(-0.48, -0.18, 0.225,  PI * 2.00 + 0.45, 3); // Sweeping out toward outer-left perimeter bend
  add(-0.88, -0.08, 0.175,  PI * 2.00 + 0.52, 3); // Outer-left perimeter bend apex
  add(-0.92,  0.16, 0.158,  PI * 2.00 + 0.18, 4); // Aligning into straight magnetic brake run
  add(-0.88,  0.34, 0.148,  PI * 2.00,        4); // Dual-catwalk magnetic brake run -> Station #0

  return W;
}

const FLYING_ANCHORS = buildFlyingCoasterWaypoints();

function flyLayout(R, mode) {
  flyLayout._c = flyLayout._c || {};
  const key = mode + '|' + R;
  if (flyLayout._c[key]) return flyLayout._c[key];

  const side = mode === 'side';
  const N = 1240;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  // Side-by-side elevation reduced by 50% (0.50 vs 0.94) so it sits sleek and proportional on its 2 hexes
  const zsc = (side ? 0.50 : 0.94) * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  const ax = side ? [1, 0] : [0.706, 0.709];
  const lt = side ? [0, -1] : [0.706, -0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = FLYING_ANCHORS, m = W.length, dense = [];
  const totalBankTurn = Math.PI * 2;
  const getPt = idx => {
    const wraps = Math.floor(idx / m);
    const baseIdx = ((idx % m) + m) % m;
    const pt = W[baseIdx];
    return [pt[0], pt[1], pt[2], pt[3] + wraps * totalBankTurn, pt[4]];
  };

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 32;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.06, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      const bkVal = cr(p0[3], p1[3], p2[3], p3[3]);
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        bk: bkVal,
        flag: p1[4],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    bk: dense[0].bk + totalBankTurn,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], bank = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    bank.push(A0.bk + (A1.bk - A0.bk) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-4) {
      const pW = g[(i + N - 14) % N], qW = g[(i + 14) % N];
      dx = qW[0] - pW[0];
      dy = qW[1] - pW[1];
    }
    const mLen = Math.hypot(dx, dy) || 1;
    n.push([-dy / mLen, dx / mLen]);
  }

  return (flyLayout._c[key] = { N, g, z, bank, n, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Single-train B&M Flying Coaster cycle profile:
//   1. Boarded / Dwell (~2.4s) — cars tilted upright in boarding station
//   2. Dispatching (Tilt) — cars tilt smoothly into prone flying position as train exits station
//   3. Chain Lift — steady climb up the inclined hill in flying position
//   4. First Drop! -> Pretzel Loop! (hangtime at top entrance -> intense high-G dive through bottom valley!)
//   5. Flying Helix & Twist -> Perimeter Sweep -> Magnetic Brakes -> smooth stop & tilt back upright in station
function buildFlyingCycleProfile() {
  if (buildFlyingCycleProfile._cache) return buildFlyingCycleProfile._cache;
  const L = flyLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Flying Helix & Twist';

    if (seg >= 0.0 && seg < 2.8) {
      const tOut = smoothstep(1.15, 2.8, seg);
      spd = 0.20 + 0.15 * tOut;
      label = 'Dispatching (Tilt)';
    } else if (flg === 1 || (seg >= 2.8 && seg < 7.8)) {
      spd = 0.30;
      label = 'Chain Lift';
    } else if (seg >= 7.8 && seg < 10.6) {
      const tDrop = smoothstep(7.8, 10.2, seg);
      spd = 0.45 + 0.65 * tDrop;
      label = 'First Drop!';
    } else if (seg >= 10.6 && seg < 16.5) {
      const valleyFactor = Math.exp(-Math.pow((seg - 13.0) / 1.45, 2));
      spd = 0.72 + 0.82 * valleyFactor;
      label = 'Pretzel Loop!';
    } else if (flg === 4 || seg >= 31.8) {
      const rem = seg >= 31.8 ? (34.0 - seg) / 2.2 : (1.15 - seg) / 2.2;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.16 + 0.72 * (tBrake * tBrake);
      label = 'Magnetic Brakes';
    } else {
      spd = 1.04 + 0.36 * (1 - zNorm);
      label = seg < 24.5 ? 'Flying Helix & Twist' : 'Perimeter Sweep';
    }

    vArr[u] = Math.max(0.15, spd);
    stateArr[u] = label;
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 14.2 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.4;
  const totalSec = dwellSec + rawT[N];

  return (buildFlyingCycleProfile._cache = { N, stCenter, rawT, stateArr, dwellSec, totalSec });
}

function sampleFlyingCycle(cycleSec) {
  const C = buildFlyingCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell', dwellRatio: 1.0 };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo], dwellRatio: 0.0 };
}

function fcDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#dc2626';
  const supCol  = op.support || '#2563eb';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const L       = flyLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const side    = mode === 'side';
  const hw      = R * 0.0170 * k;
  const spUp    = R * (side ? 0.0145 : 0.0185) * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i], b = L.bank[i], cb = Math.cos(b), sb = Math.sin(b);
    const lx = n[0] * cb, ly = n[1] * cb - sb;
    const dx = n[0] * sb, dy = n[1] * sb + cb;
    const R1 = [p[0] + lx * hw, p[1] + ly * hw];
    const R2 = [p[0] - lx * hw, p[1] - ly * hw];
    const SP = [p[0] - dx * spUp, p[1] - dy * spUp];
    ED.push({ p, R1, R2, SP, lx, ly, dx, dy });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.042, R * 0.030);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.28, y = p[1] + z * 0.14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.18)';
  ctx.lineWidth = R * 0.048 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const isLightSup = (() => {
    if (!supCol || supCol[0] !== '#') return false;
    const n = parseInt(supCol.slice(1), 16);
    const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return lum > 0.62;
  })();

  const supHi   = isLightSup ? '#ffffff' : shade(supCol, 0.32);
  const supMid  = supCol;
  const supDark = isLightSup ? '#94a3b8' : shade(supCol, -0.38);
  const spDark  = shade(accent, -0.45);
  const spMid   = accent;
  const spLight = shade(accent, 0.34);

  const drawColumn = (foot, topPt, rBase, rTop) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(foot[0] + R * 0.008 * k, foot[1] + R * 0.005 * k, rBase * 1.9, rBase * 0.85, 0, 0, 7);
    ctx.fill();
    const fw = rBase * 1.55, fh = rBase * 0.72, fz = R * 0.011 * k;
    poly([
      [foot[0] - fw, foot[1]],
      [foot[0], foot[1] + fh],
      [foot[0] + fw, foot[1]],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] - fw, foot[1] - fz]
    ], '#94a3b8');
    poly([
      [foot[0] - fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] - fh - fz]
    ], '#cbd5e1', '#64748b', R * 0.003 * k);

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const f0 = [foot[0], foot[1] - R * 0.010 * k];

    poly([
      [f0[0] - px * rBase, f0[1] - py * rBase],
      [f0[0] + px * rBase, f0[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], supMid);
    line(
      [f0[0] + px * rBase * 0.62, f0[1] + py * rBase * 0.62],
      [topPt[0] + px * rTop * 0.62, topPt[1] + py * rTop * 0.62],
      supDark, rTop * 0.72
    );
    line(
      [f0[0] - px * rBase * 0.42, f0[1] - py * rBase * 0.42],
      [topPt[0] - px * rTop * 0.42, topPt[1] - py * rTop * 0.42],
      supHi, rTop * 0.65
    );
  };

  // =========================================================================
  // 2. SIGNATURE B&M HEAVY A-FRAME BENTS UNDER LIFT CREST, DROP, PRETZEL LOOP & ROLL
  // =========================================================================
  const bentTargets = [
    { seg: 6.2,  spread: 0.24, rCol: 0.0145 }, // Upper chain lift A-frame
    { seg: 7.8,  spread: 0.27, rCol: 0.0165 }, // Lift hill crest A-frame
    { seg: 9.2,  spread: 0.25, rCol: 0.0155 }, // Sweeping first drop A-frame
    { seg: 11.2, spread: 0.27, rCol: 0.0165 }, // Pretzel Loop top entrance A-frame
    { seg: 14.8, spread: 0.26, rCol: 0.0155 }, // Pretzel Loop top exit A-frame
    { seg: 21.8, spread: 0.22, rCol: 0.0135 }, // Back-span inline flying roll A-frame
    { seg: 29.0, spread: 0.21, rCol: 0.0130 }  // Crossover bridge A-frame
  ];

  bentTargets.forEach(bt => {
    let bestI = 0, bestDiff = 1e9;
    for (let i = 0; i < N; i++) {
      const diff = Math.abs(L.segIdx[i] - bt.seg);
      if (diff < bestDiff) { bestDiff = diff; bestI = i; }
    }
    const gPt = L.g[bestI], nVec = L.n[bestI], spPt = ED[bestI].SP;
    const spDist = R * bt.spread * k;
    const footA = [gPt[0] - nVec[0] * spDist, gPt[1] - nVec[1] * spDist];
    const footB = [gPt[0] + nVec[0] * spDist, gPt[1] + nVec[1] * spDist];
    const key = gPt[1] + L.z[bestI] * 0.05 - 0.008;

    items.push({ k: key, f: () => {
      const rB = R * bt.rCol * k;
      const rT = rB * 0.74;
      drawColumn(footA, spPt, rB, rT);
      drawColumn(footB, spPt, rB, rT);
      const mA = [footA[0] + (spPt[0] - footA[0]) * 0.56, footA[1] + (spPt[1] - footA[1]) * 0.56];
      const mB = [footB[0] + (spPt[0] - footB[0]) * 0.56, footB[1] + (spPt[1] - footB[1]) * 0.56];
      line(mA, mB, supDark, rT * 1.25);
      line(mA, mB, supHi,   rT * 0.55);
    }});
  });

  // =========================================================================
  // 3. CONICAL B&M STEEL COLUMNS ALONG LIFT HILL, PRETZEL LOOP & WIDE SWEEPS
  // =========================================================================
  let acc = 0;
  const minZCol = R * (side ? 0.052 : 0.095);
  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const flg = L.flagArr[i];
    const zi  = L.z[i];
    const sg  = L.segIdx[i];

    if (bentTargets.some(bt => Math.abs(sg - bt.seg) < 0.70)) continue;
    if (sg > 11.8 && sg < 14.3) continue;

    const sp = (flg === 1 ? R * 0.17 : zi > R * 0.35 ? R * 0.21 : R * 0.24) * k;
    if (acc < sp || zi < minZCol) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], spPt = ED[i].SP;
    const key = gPt[1] + zi * 0.05 - 0.004;

    items.push({ k: key, f: () => {
      const foot = [gPt[0] + nVec[0] * R * 0.015 * k, gPt[1] + nVec[1] * R * 0.015 * k];
      const rBase = R * (zi > R * 0.45 ? 0.0155 : 0.013) * k;
      const rTop  = rBase * 0.74;
      drawColumn(foot, spPt, rBase, rTop);
    }});
  }

  // =========================================================================
  // 4. B&M OVERHEAD BOX-GIRDER SPINE, FLARED RIBS, LIFT CATWALK & BRAKES
  // =========================================================================
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05 + 0.012;

    items.push({ k: key, f: () => {
      line(ei.SP, ej.SP, spDark, R * 0.0185 * k);
      line([ei.SP[0] - R * 0.0022, ei.SP[1] - R * 0.0022], [ej.SP[0] - R * 0.0022, ej.SP[1] - R * 0.0022], spMid, R * 0.0115 * k);
      line([ei.SP[0] - R * 0.0032, ei.SP[1] - R * 0.0032], [ej.SP[0] - R * 0.0032, ej.SP[1] - R * 0.0032], spLight, R * 0.0045 * k);

      if (i % 2 === 0) {
        line(ei.SP, ei.R1, spDark,  R * 0.0056 * k);
        line(ei.SP, ei.R2, spDark,  R * 0.0056 * k);
        line(ei.SP, ei.R1, spMid,   R * 0.0038 * k);
        line(ei.SP, ei.R2, spLight, R * 0.0038 * k);
      }

      line(ei.R1, ej.R1, spDark,  R * 0.0070 * k);
      line(ei.R2, ej.R2, spDark,  R * 0.0070 * k);
      line(ei.R1, ej.R1, spMid,   R * 0.0050 * k);
      line(ei.R2, ej.R2, spMid,   R * 0.0050 * k);
      line(ei.R1, ej.R1, spLight, R * 0.0022 * k);
      line(ei.R2, ej.R2, spLight, R * 0.0022 * k);

      if (flg === 1) {
        line(ei.p, ej.p, '#1e293b', R * 0.0050 * k);
        const cw1 = [ei.R2[0] - ei.lx * hw * 1.15, ei.R2[1] - ei.ly * hw * 1.15];
        const cw2 = [ej.R2[0] - ei.lx * hw * 1.15, ej.R2[1] - ej.ly * hw * 1.15];
        line(cw1, cw2, '#475569', R * 0.011 * k);
        const railH = R * (side ? 0.012 : 0.018) * k;
        if (i % 2 === 0) {
          line(ei.R2, cw1, '#64748b', R * 0.004 * k);
          line(cw1, [cw1[0], cw1[1] - railH], '#facc15', R * 0.0026 * k);
        }
        line([cw1[0], cw1[1] - railH], [cw2[0], cw2[1] - railH], '#facc15', R * 0.0030 * k);
      }

      if (flg === 4) {
        const cwL1 = [ei.R1[0] + ei.lx * hw * 1.1, ei.R1[1] + ei.ly * hw * 1.1];
        const cwL2 = [ej.R1[0] + ei.lx * hw * 1.1, ej.R1[1] + ei.ly * hw * 1.1];
        const cwR1 = [ei.R2[0] - ei.lx * hw * 1.1, ei.R2[1] - ei.ly * hw * 1.1];
        const cwR2 = [ej.R2[0] - ei.lx * hw * 1.1, ej.R2[1] - ej.ly * hw * 1.1];
        line(cwL1, cwL2, '#475569', R * 0.009 * k);
        line(cwR1, cwR2, '#475569', R * 0.009 * k);
        if (i % 2 === 0) {
          line(ei.p, ej.p, '#facc15', R * 0.0068 * k);
        }
      }
    }});
  }

  // =========================================================================
  // 5. OPEN-AIR FLYING COASTER BOARDING STATION (FRONT-LEFT)
  // =========================================================================
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.082, wFront = -Rk * 0.084;
  const zScaleSt = side ? 0.58 : 1.0;
  const zDeck = Rk * 0.022 * zScaleSt, zEave = Rk * 0.175 * zScaleSt, zPeak = Rk * 0.215 * zScaleSt;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#334155');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.006);
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, zDeck), pf(gx, wBack * 0.9, zEave), '#94a3b8', Rk * 0.011);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.28, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, zDeck), pf(gx, wFront * 0.9, zEave), '#cbd5e1', Rk * 0.011);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], '#cbd5e1', '#64748b', Rk * 0.006);
    poly([rB0, rF0, rM0], '#64748b');
    poly([rB1, rF1, rM1], '#94a3b8');
    poly([rM0, rM1, rF1, rF0], '#f8fafc', '#64748b', Rk * 0.007);
    line(rF0, rF1, accent, Rk * 0.011);
    line(rM0, rM1, accent, Rk * 0.009);
  }});

  // =========================================================================
  // 6. SINGLE 5-CAR SUSPENDED 4-ACROSS B&M FLYING COASTER TRAIN
  // =========================================================================
  const drawFlyingCar = (i, isLead) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];
    const seg = L.segIdx[idx];

    let flyTilt = 1.0;
    if (seg < 2.4) {
      const t = Math.max(0, Math.min(1, (seg - 1.55) / 0.85));
      flyTilt = t * t * (3 - 2 * t);
    } else if (seg > 32.8) {
      const t = Math.max(0, Math.min(1, (34.0 - seg) / 1.2));
      flyTilt = t * t * (3 - 2 * t);
    }

    const dropDist = Rk * (side ? 0.019 : 0.025);
    const c = [p[0] + ei.dx * dropDist, p[1] + ei.dy * dropDist];
    const lx = Rk * 0.023, wy = Rk * 0.048;

    const q = (a, bb, dz) => [
      c[0] + tx * a + ei.lx * bb + ei.dx * dz,
      c[1] + ty * a + ei.ly * bb + ei.dy * dz
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.005, f: () => {
      line(ei.R1, q(0, -wy * 0.35, -Rk * 0.003), '#1e293b', Rk * 0.0065);
      line(ei.R2, q(0,  wy * 0.35, -Rk * 0.003), '#1e293b', Rk * 0.0065);
      line(p,     q(0,  0,         -Rk * 0.002), '#64748b', Rk * 0.0055);

      line(q(0, -wy * 0.92, 0), q(0, wy * 0.92, 0), '#1e293b', Rk * 0.010);
      line(q(0, -wy * 0.92, -Rk * 0.002), q(0, wy * 0.92, -Rk * 0.002), '#94a3b8', Rk * 0.0038);

      if (isLead) {
        const noseReach = lx * (0.95 + 0.55 * flyTilt);
        const noseDrop  = Rk * (0.018 * (1 - flyTilt) + 0.005 * flyTilt);
        poly([
          q(0, -wy * 0.85, 0),
          q(noseReach, -wy * 0.25, noseDrop),
          q(noseReach * 1.12, 0, noseDrop),
          q(noseReach,  wy * 0.25, noseDrop),
          q(0,  wy * 0.85, 0)
        ], accent, '#f8fafc', Rk * 0.003);
      }

      [-0.84, -0.48, 0.48, 0.84].forEach((d, rIdx) => {
        const legPt   = q(-lx * (0.12 + 0.78 * flyTilt), d * wy, Rk * (0.026 * (1 - flyTilt) + 0.004 * flyTilt));
        const torsoPt = q( lx * (0.05 + 0.38 * flyTilt), d * wy, Rk * (0.013 * (1 - flyTilt) + 0.006 * flyTilt));
        const headPt  = q( lx * (0.14 + 0.72 * flyTilt), d * wy, Rk * (0.002 * (1 - flyTilt) + 0.007 * flyTilt));

        line(legPt, torsoPt, '#0f172a', Rk * 0.0105);
        line(legPt, torsoPt, shade(accent, -0.15), Rk * 0.0055);

        ctx.fillStyle = ['#38bdf8', '#facc15', '#ef4444', '#22c55e'][(idx + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torsoPt[0], torsoPt[1], Rk * 0.0085, 0, 7);
        ctx.fill();

        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(headPt[0], headPt[1], Rk * 0.0076, 0, 7);
        ctx.fill();
      });
    }});
  };

  const sp = Math.round(Rk * 0.050 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 5; cIdx++) drawFlyingCar(headIdx - cIdx * sp, cIdx === 0);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function flyingCoasterSprite(R, mode, dir, accent, support, pFrac, scale) {
  flyingCoasterSprite._c = flyingCoasterSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#2563eb';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const key = [mode, dir, R, accent, sup, pQuant, sc].join('|');
  if (flyingCoasterSprite._c[key]) return flyingCoasterSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 2.15 : 3.30) * R);
  const oy = (side ? 1.45 : 2.25) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  fcDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000 }, mode);
  g.restore();

  const keys = Object.keys(flyingCoasterSprite._c);
  if (keys.length > 180) delete flyingCoasterSprite._c[keys[0]];
  return (flyingCoasterSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawFlyingCoasterSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = flyingCoasterSprite(R, 'side', 'NW-SE', o.accent || '#dc2626', o.support || '#2563eb', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function drawFlyingCoasterDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = flyingCoasterSprite(R, 'diag', d, o.accent || '#dc2626', o.support || '#2563eb', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function flyingCoasterFootprint(R, mode, dir) {
  const L = flyLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: drawFlyingCoasterSide, diag: drawFlyingCoasterDiag, sample: sampleFlyingCycle };
    })(),
    invert: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.52,ry:0.34};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.5+rnd()*((tmax||1)-0.5);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== B&M INVERTED COASTER (2-HEX) =====
 * Modeled directly after Banshee, OzIris, Monster, and Montu across BOTH hex tiles:
 *   1. Overhead B&M Trapezoidal Box-Girder Spine & Flared Crosstie Ribs:
 *      - Shaded trapezoidal box-girder spine rides ABOVE the twin tubular running rails
 *        (leaving the underside completely clear for suspended inverted trains!).
 *   2. Open-Air Boarding Station + Straight Chain Lift + Classic B&M Pre-Drop Dip + Curved Drop:
 *      - Front-left boarding station (s = -0.82 -> -0.48, v = +0.44) with suspended retractable
 *        floor pit, boarding gates, and gabled roof canopy.
 *      - Long straight inclined B&M chain lift hill spanning diagonally across the left/center
 *        hex toward the upper-right hex (z = 0.095 -> 0.88) with right-side steel maintenance
 *        catwalk, yellow safety handrail, and conical steel columns + A-frame crest bent.
 *      - Authentic B&M Pre-Drop at the lift crest (s = +0.34 -> +0.54): levels off over the crest,
 *        dips down a crisp flat/angled pre-drop shelf (z = 0.88 -> 0.785) to disengage the chain
 *        dog before banking into a sweeping, twisted curved first drop down to the far-right
 *        perimeter (s = +0.88, z = 0.145).
 *   3. Towering Teardrop Vertical Loop (Right Hex):
 *      - Out of the first drop valley on the right hex, pulls straight up into a tall,
 *        teardrop-shaped B&M Vertical Loop (z rising to 0.76) with full 360° pitch inversion
 *        (overhead spine on the outside of the loop, suspended train on the inside!), braced
 *        by signature angled B&M A-frame loop supports with horizontal collar cross-ties.
 *   4. Signature 360° Zero-G Roll & Expansive Two-Tile Second Half:
 *      - Climbs out of the vertical loop into a 360° Zero-G Roll (heartline barrel roll over the
 *        middle of the layout where the train rotates 360° around the overhead spine).
 *      - Uses ALL available space across BOTH tiles: sweeps wide out to the far-left overbanked
 *        turnaround (s = -0.92), climbs into an elevated figure-eight crossover helix/turnaround
 *        across the back-left & center, and glides into a straight dual-catwalk magnetic brake run.
 *   5. Single 5-Car Suspended 4-Across B&M Inverted Train:
 *      - Suspended beneath the track via heavy wheel bogies & drop-down spine arms, with B&M's
 *        sculpted aerodynamic lead nose shield/grille, 4-across open-leg seats, and OTSRs.
 */

// Flags:
//   0 = normal overhead B&M box-girder track
//   1 = straight chain lift hill (catwalk + handrail + anti-rollback chain)
//   2 = B&M Pre-Drop dip & sweeping curved first drop
//   3 = towering teardrop Vertical Loop (360° pitch loop)
//   4 = 360° Zero-G Roll & expansive perimeter sweeps
//   5 = final magnetic brake run with dual catwalks
function buildInvertCoasterWaypoints() {
  const W = [];
  // [s, v, z, bankRad, pitchFlipRad, flag]
  const add = (s, v, z, bk = 0, pf = 0, flag = 0) => W.push([s, v, z, bk, pf, flag]);
  const PI = Math.PI;

  // 0..2: Front-Left Open-Air Boarding Station (s = -0.82 -> -0.48, v = +0.44)
  add(-0.82,  0.44, 0.095,  0.00, 0.00, 0);
  add(-0.65,  0.44, 0.095,  0.00, 0.00, 0);
  add(-0.48,  0.44, 0.095,  0.00, 0.00, 0);

  // 3..7: LONG STRAIGHT INCLINED B&M CHAIN LIFT HILL (rising diagonally to upper-right crest)
  add(-0.36,  0.38, 0.130,  0.00, 0.00, 1); // Lift base transition
  add(-0.18,  0.22, 0.310,  0.00, 0.00, 1); // Lower straight chain lift
  add( 0.00,  0.05, 0.510,  0.00, 0.00, 1); // Mid straight chain lift
  add( 0.18, -0.12, 0.710,  0.00, 0.00, 1); // Upper straight chain lift
  add( 0.34, -0.26, 0.880,  0.00, 0.00, 1); // Lift crest (z = 0.88)

  // 8..13: SIGNATURE B&M PRE-DROP DIP & SWEEPING CURVED FIRST DROP
  add( 0.44, -0.32, 0.855,  0.04, 0.00, 2); // Pre-drop dip slope (releasing chain tension!)
  add( 0.54, -0.34, 0.785,  0.22, 0.00, 2); // Pre-drop flat/curved turnaround shelf
  add( 0.72, -0.28, 0.640,  0.66, 0.00, 2); // Curved first drop upper banking turn
  add( 0.88, -0.10, 0.360,  0.74, 0.00, 2); // Steep sweeping curved drop plunge (far right)
  add( 0.88,  0.16, 0.145,  0.42, 0.00, 2); // Drop pull-out along front-right hex
  add( 0.74,  0.34, 0.115,  0.08, 0.00, 0); // Valley entry straight into Vertical Loop

  // 14..18: TOWERING TEARDROP B&M VERTICAL LOOP (Right Hex, z = 0.12 -> 0.76 -> 0.13)
  // Full 360° pitch inversion: overhead spine on outside of loop, suspended train on inside!
  add( 0.58,  0.32, 0.380,  0.00, PI * 0.45, 3); // Vertical Loop ascending limb (pitch up)
  add( 0.53,  0.22, 0.760,  0.00, PI * 1.00, 3); // Vertical Loop inverted teardrop crown (z = 0.76!)
  add( 0.50,  0.10, 0.400,  0.00, PI * 1.55, 3); // Vertical Loop descending limb (diving down)
  add( 0.44,  0.00, 0.135,  0.00, PI * 2.00, 3); // Vertical Loop pull-out valley (upright again!)
  add( 0.28, -0.06, 0.220, -0.35, PI * 2.00, 0); // Climbing out of loop toward center Zero-G Roll

  // 19..23: SIGNATURE 360° ZERO-G ROLL (Center/Left Transition, bank = -2*PI)
  add( 0.10, -0.04, 0.390, -PI * 0.55, PI * 2.00, 4); // Zero-G Roll entry climbing & rolling
  add(-0.10,  0.02, 0.460, -PI * 1.05, PI * 2.00, 4); // Zero-G Roll inverted weightless apex (z = 0.46)
  add(-0.30,  0.08, 0.370, -PI * 1.60, PI * 2.00, 4); // Zero-G Roll unrolling exit
  add(-0.52,  0.14, 0.175, -PI * 2.00 - 0.58, PI * 2.00, 4); // Diving low onto left hex

  // 24..30: EXPANSIVE TWO-TILE SECOND HALF (Far-Left Overbank Sweep + Back Figure-8 Crossover)
  add(-0.78,  0.14, 0.125, -PI * 2.00 - 0.84, PI * 2.00, 4); // Wide low overbanked sweep (front-left)
  add(-0.92, -0.10, 0.165, -PI * 2.00 - 0.78, PI * 2.00, 4); // Far-left perimeter apex
  add(-0.78, -0.34, 0.275, -PI * 2.00 - 0.56, PI * 2.00, 4); // Rising along back-left perimeter
  add(-0.46, -0.36, 0.345, -PI * 2.00 - 0.25, PI * 2.00, 4); // Elevated back-edge crossover bridge (z = 0.345)
  add(-0.22, -0.22, 0.240, -PI * 2.00 + 0.42, PI * 2.00, 4); // Sweeping inward figure-eight helix curve
  add(-0.46, -0.12, 0.180, -PI * 2.00 + 0.52, PI * 2.00, 4); // Tight inner S-bend around lift/station
  add(-0.76, -0.08, 0.140, -PI * 2.00 + 0.36, PI * 2.00, 0); // Lining up for west perimeter brake turn

  // 31..32: STRAIGHT DUAL-CATWALK MAGNETIC BRAKE RUN -> STATION #0
  add(-0.88,  0.12, 0.112, -PI * 2.00 + 0.06, PI * 2.00, 5); // Entering dual-catwalk magnetic brakes
  add(-0.88,  0.34, 0.098, -PI * 2.00,        PI * 2.00, 5); // Straight brake run aligned with station

  return W;
}

const INVERT_ANCHORS = buildInvertCoasterWaypoints();

function invLayout(R, mode) {
  invLayout._c = invLayout._c || {};
  const key = mode + '|' + R;
  if (invLayout._c[key]) return invLayout._c[key];

  const side = mode === 'side';
  const N = 1280;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  const zsc = 0.94 * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  const ax = side ? [1, 0] : [0.706, 0.709];
  const lt = side ? [0, -1] : [0.706, -0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = INVERT_ANCHORS, m = W.length, dense = [];
  const totalBankTurn = -Math.PI * 2;
  const totalPitchTurn = Math.PI * 2;

  const getPt = idx => {
    const wraps = Math.floor(idx / m);
    const baseIdx = ((idx % m) + m) % m;
    const pt = W[baseIdx];
    return [
      pt[0],
      pt[1],
      pt[2],
      pt[3] + wraps * totalBankTurn,
      pt[4] + wraps * totalPitchTurn,
      pt[5]
    ];
  };

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 32;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.055, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      const bkVal = cr(p0[3], p1[3], p2[3], p3[3]);
      const pfVal = cr(p0[4], p1[4], p2[4], p3[4]);
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        bk: bkVal,
        pf: pfVal,
        flag: p1[5],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    bk: dense[0].bk + totalBankTurn,
    pf: dense[0].pf + totalPitchTurn,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], bank = [], pflip = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    bank.push(A0.bk + (A1.bk - A0.bk) * t);
    pflip.push(A0.pf + (A1.pf - A0.pf) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-4) {
      const pW = g[(i + N - 14) % N], qW = g[(i + 14) % N];
      dx = qW[0] - pW[0];
      dy = qW[1] - pW[1];
    }
    const mLen = Math.hypot(dx, dy) || 1;
    n.push([-dy / mLen, dx / mLen]);
  }

  return (invLayout._c[key] = { N, g, z, bank, pflip, n, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Single-train B&M Inverted Coaster cycle profile:
//   1. Boarded / Dwell (~2.4s in front-left boarding station)
//   2. Dispatching (~0.34x speed out of station onto chain lift base)
//   3. Chain Lift (~0.30x steady climb up the long diagonal lift hill)
//   4. B&M Pre-Drop (brief release & acceleration over the B&M pre-drop shelf)
//   5. Sweeping First Drop! (high-speed sweeping curved drop into the right-hex valley)
//   6. Vertical Loop! (soaring teardrop 360° vertical loop on the right hex)
//   7. Zero-G Roll! (weightless 360° heartline roll over the center)
//   8. Perimeter Sweep & Crossover (expansive two-tile perimeter & figure-eight crossover)
//   9. Magnetic Brakes (smooth deceleration into the station)
function buildInvertCycleProfile() {
  if (buildInvertCycleProfile._cache) return buildInvertCycleProfile._cache;
  const L = invLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Zero-G Roll!';

    if (seg >= 0.0 && seg < 2.8) {
      const tOut = smoothstep(1.15, 2.8, seg);
      spd = 0.20 + 0.14 * tOut;
      label = 'Dispatching';
    } else if (flg === 1 || (seg >= 2.8 && seg < 7.6)) {
      spd = 0.30;
      label = 'Chain Lift';
    } else if (seg >= 7.6 && seg < 9.5) {
      // Classic B&M Pre-Drop shelf releasing chain tension before main drop
      const tPre = smoothstep(7.6, 9.5, seg);
      spd = 0.34 + 0.34 * tPre;
      label = 'B&M Pre-Drop';
    } else if (seg >= 9.5 && seg < 13.4) {
      // Sweeping curved first drop acceleration
      const tDrop = smoothstep(9.5, 13.2, seg);
      spd = 0.68 + 0.78 * (tDrop * tDrop);
      label = 'Sweeping First Drop!';
    } else if (seg >= 13.4 && seg < 18.0) {
      // Towering teardrop Vertical Loop (fast entry/exit, realistic G-load crest)
      spd = 0.94 + 0.44 * (1 - zNorm);
      label = 'Vertical Loop!';
    } else if (seg >= 18.0 && seg < 23.0) {
      // 360° Zero-G Roll over center
      spd = 0.98 + 0.36 * (1 - zNorm);
      label = 'Zero-G Roll!';
    } else if (flg === 5 || seg >= 30.6) {
      // Dual-catwalk magnetic brake run
      const rem = seg >= 30.6 ? (33.0 - seg) / 2.4 : (1.15 - seg) / 2.4;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.16 + 0.72 * (tBrake * tBrake);
      label = 'Magnetic Brakes';
    } else {
      // Wide two-tile perimeter sweep & figure-eight crossover
      spd = 0.96 + 0.34 * (1 - zNorm);
      label = 'Perimeter Sweep & Crossover';
    }

    vArr[u] = Math.max(0.15, spd);
    stateArr[u] = label;
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 12.8 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.4;
  const totalSec = dwellSec + rawT[N];

  return (buildInvertCycleProfile._cache = { N, stCenter, rawT, stateArr, dwellSec, totalSec });
}

function sampleInvertCycle(cycleSec) {
  const C = buildInvertCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell' };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo] };
}

function invDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#c026d3';
  const supCol  = op.support || '#6366f1';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const L       = invLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const hw      = R * 0.0175 * k;
  const spD     = R * 0.0185 * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  // Overhead B&M Inverted Track Orientation:
  //   SP = trapezoidal box-girder spine ABOVE the running rails (+upDir * spD)
  //   R1, R2 = twin tubular steel running rails BELOW the spine
  //   upDir rotates by both bank (roll) AND pflip (360° vertical loop pitch inversion!),
  //   so at the crown of the Vertical Loop (pflip = PI), SP is on the OUTSIDE/TOP of the loop
  //   and the suspended train hangs on the INSIDE/UNDERSIDE!
  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i], b = L.bank[i], pf = L.pflip[i];
    const cb = Math.cos(b), sb = Math.sin(b);
    const cp = Math.cos(pf);
    const lx = n[0] * cb, ly = n[1] * cb - sb;
    const ux = (-n[0] * sb) * cp, uy = (-n[1] * sb - cb) * cp;
    const R1 = [p[0] + lx * hw, p[1] + ly * hw];
    const R2 = [p[0] - lx * hw, p[1] - ly * hw];
    const SP = [p[0] + ux * spD, p[1] + uy * spD];
    ED.push({ p, R1, R2, SP, lx, ly, ux, uy, cp });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.042, R * 0.030);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.28, y = p[1] + z * 0.14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.18)';
  ctx.lineWidth = R * 0.048 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const isLightSup = (() => {
    if (!supCol || supCol[0] !== '#') return false;
    const n = parseInt(supCol.slice(1), 16);
    const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return lum > 0.62;
  })();

  const supHi   = isLightSup ? '#ffffff' : shade(supCol, 0.34);
  const supMid  = supCol;
  const supDark = isLightSup ? '#94a3b8' : shade(supCol, -0.38);
  const spDark  = shade(accent, -0.45);
  const spMid   = accent;
  const spLight = shade(accent, 0.36);

  const drawColumn = (foot, topPt, rBase, rTop) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(foot[0] + R * 0.008 * k, foot[1] + R * 0.005 * k, rBase * 1.9, rBase * 0.85, 0, 0, 7);
    ctx.fill();
    const fw = rBase * 1.55, fh = rBase * 0.72, fz = R * 0.011 * k;
    poly([
      [foot[0] - fw, foot[1]],
      [foot[0], foot[1] + fh],
      [foot[0] + fw, foot[1]],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] - fw, foot[1] - fz]
    ], '#94a3b8');
    poly([
      [foot[0] - fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] - fh - fz]
    ], '#cbd5e1', '#64748b', R * 0.003 * k);

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const f0 = [foot[0], foot[1] - R * 0.010 * k];

    poly([
      [f0[0] - px * rBase, f0[1] - py * rBase],
      [f0[0] + px * rBase, f0[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], supMid);
    line(
      [f0[0] + px * rBase * 0.62, f0[1] + py * rBase * 0.62],
      [topPt[0] + px * rTop * 0.62, topPt[1] + py * rTop * 0.62],
      supDark, rTop * 0.72
    );
    line(
      [f0[0] - px * rBase * 0.42, f0[1] - py * rBase * 0.42],
      [topPt[0] - px * rTop * 0.42, topPt[1] - py * rTop * 0.42],
      supHi, rTop * 0.65
    );
  };

  // =========================================================================
  // 2. SIGNATURE B&M ANGLED A-FRAME BENTS (LIFT CREST, PRE-DROP, LOOP & ZERO-G)
  // =========================================================================
  const bentTargets = [
    { seg: 6.2,  spread: 0.24, rCol: 0.015 }, // Upper chain lift A-frame
    { seg: 7.4,  spread: 0.28, rCol: 0.017 }, // Lift hill crest / Pre-Drop A-frame
    { seg: 10.6, spread: 0.26, rCol: 0.016 }, // Sweeping curved first drop A-frame
    { seg: 14.3, spread: 0.25, rCol: 0.016 }, // Towering Vertical Loop ascending A-frame
    { seg: 15.8, spread: 0.25, rCol: 0.016 }, // Towering Vertical Loop descending A-frame
    { seg: 20.5, spread: 0.22, rCol: 0.014 }  // Zero-G Roll exit A-frame
  ];

  bentTargets.forEach(bt => {
    let bestI = 0, bestDiff = 1e9;
    for (let i = 0; i < N; i++) {
      const diff = Math.abs(L.segIdx[i] - bt.seg);
      if (diff < bestDiff) { bestDiff = diff; bestI = i; }
    }
    const gPt = L.g[bestI], nVec = L.n[bestI], spPt = ED[bestI].SP;
    const spDist = R * bt.spread * k;
    const footA = [gPt[0] - nVec[0] * spDist, gPt[1] - nVec[1] * spDist];
    const footB = [gPt[0] + nVec[0] * spDist, gPt[1] + nVec[1] * spDist];
    const key = gPt[1] + L.z[bestI] * 0.05 - 0.008;

    items.push({ k: key, f: () => {
      const rB = R * bt.rCol * k;
      const rT = rB * 0.74;
      drawColumn(footA, spPt, rB, rT);
      drawColumn(footB, spPt, rB, rT);
      // Signature horizontal A-frame cross-tie collar at ~56% height
      const mA = [footA[0] + (spPt[0] - footA[0]) * 0.56, footA[1] + (spPt[1] - footA[1]) * 0.56];
      const mB = [footB[0] + (spPt[0] - footB[0]) * 0.56, footB[1] + (spPt[1] - footB[1]) * 0.56];
      line(mA, mB, supDark, rT * 1.25);
      line(mA, mB, supHi,   rT * 0.55);
    }});
  });

  // =========================================================================
  // 3. CONICAL B&M STEEL COLUMNS ALONG LIFT HILL, PRE-DROP, ROLL & CROSSOVER
  // =========================================================================
  let acc = 0;
  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const flg = L.flagArr[i];
    const zi  = L.z[i];
    const sg  = L.segIdx[i];

    // Skip near A-frame bents, inside Vertical Loop crown (supported by lateral A-frames),
    // and inside the suspended boarding station pit
    if (bentTargets.some(bt => Math.abs(sg - bt.seg) < 0.68)) continue;
    if (sg > 14.5 && sg < 15.6) continue;
    if (sg < 2.2 || sg > 32.2) continue;

    const sp = (flg === 1 ? R * 0.165 : zi > R * 0.35 ? R * 0.21 : R * 0.235) * k;
    if (acc < sp || zi < R * 0.085) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], spPt = ED[i].SP;
    const key = gPt[1] + zi * 0.05 - 0.004;

    items.push({ k: key, f: () => {
      const foot = [gPt[0] + nVec[0] * R * 0.013 * k, gPt[1] + nVec[1] * R * 0.013 * k];
      const rBase = R * (zi > R * 0.45 ? 0.0155 : 0.013) * k;
      const rTop  = rBase * 0.74;
      drawColumn(foot, spPt, rBase, rTop);
    }});
  }

  // =========================================================================
  // 4. OVERHEAD B&M BOX-GIRDER SPINE, FLARED RIBS, LIFT CATWALK & BRAKES
  // =========================================================================
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05;

    items.push({ k: key, f: () => {
      // Twin tubular steel running rails BELOW the overhead spine
      line(ei.R1, ej.R1, spDark,  R * 0.0070 * k);
      line(ei.R2, ej.R2, spDark,  R * 0.0070 * k);
      line(ei.R1, ej.R1, spMid,   R * 0.0050 * k);
      line(ei.R2, ej.R2, spMid,   R * 0.0050 * k);
      line(ei.R1, ej.R1, spLight, R * 0.0022 * k);
      line(ei.R2, ej.R2, spLight, R * 0.0022 * k);

      // Flared B&M trapezoidal crosstie ribs reaching down from overhead spine to rails
      if (i % 2 === 0) {
        line(ei.SP, ei.R1, spDark,  R * 0.0058 * k);
        line(ei.SP, ei.R2, spDark,  R * 0.0058 * k);
        line(ei.SP, ei.R1, spMid,   R * 0.0038 * k);
        line(ei.SP, ei.R2, spLight, R * 0.0038 * k);
      }

      // Shaded B&M Trapezoidal Box-Girder Spine ABOVE the running rails
      line(ei.SP, ej.SP, spDark, R * 0.0195 * k);
      line([ei.SP[0] - R * 0.0022, ei.SP[1] - R * 0.0022], [ej.SP[0] - R * 0.0022, ej.SP[1] - R * 0.0022], spMid, R * 0.0122 * k);
      line([ei.SP[0] - R * 0.0034, ei.SP[1] - R * 0.0034], [ej.SP[0] - R * 0.0034, ej.SP[1] - R * 0.0034], spLight, R * 0.0048 * k);

      // Straight Chain Lift Hill: overhead chain drive + right-side steel maintenance catwalk & yellow handrail
      if (flg === 1) {
        line(ei.p, ej.p, '#1e293b', R * 0.0050 * k);
        const cw1 = [ei.R2[0] - ei.lx * hw * 1.15, ei.R2[1] - ei.ly * hw * 1.15];
        const cw2 = [ej.R2[0] - ei.lx * hw * 1.15, ej.R2[1] - ei.ly * hw * 1.15];
        line(cw1, cw2, '#475569', R * 0.011 * k);
        if (i % 2 === 0) {
          line(ei.R2, cw1, '#64748b', R * 0.004 * k);
          line(cw1, [cw1[0], cw1[1] - R * 0.018 * k], '#facc15', R * 0.0026 * k);
        }
        line([cw1[0], cw1[1] - R * 0.018 * k], [cw2[0], cw2[1] - R * 0.018 * k], '#facc15', R * 0.0030 * k);
      }

      // Final Magnetic Brake Run with dual service catwalks & yellow magnetic brake fins
      if (flg === 5) {
        const cwL1 = [ei.R1[0] + ei.lx * hw * 1.1, ei.R1[1] + ei.ly * hw * 1.1];
        const cwL2 = [ej.R1[0] + ei.lx * hw * 1.1, ej.R1[1] + ei.ly * hw * 1.1];
        const cwR1 = [ei.R2[0] - ei.lx * hw * 1.1, ei.R2[1] - ei.ly * hw * 1.1];
        const cwR2 = [ej.R2[0] - ei.lx * hw * 1.1, ej.R2[1] - ei.ly * hw * 1.1];
        line(cwL1, cwL2, '#475569', R * 0.009 * k);
        line(cwR1, cwR2, '#475569', R * 0.009 * k);
        if (i % 2 === 0) {
          line(ei.p, ej.p, '#facc15', R * 0.0068 * k);
        }
      }
    }});
  }

  // =========================================================================
  // 5. B&M INVERTED COASTER BOARDING STATION WITH RETRACTABLE FLOOR PIT
  // =========================================================================
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.084, wFront = -Rk * 0.086;
  const zDeck = Rk * 0.022, zEave = Rk * 0.148, zPeak = Rk * 0.188;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    // Station base & recessed suspended floor pit
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#1e293b');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.006);
    // Dark recessed pit channel under the suspended train
    const pB0 = pf(g0, wBack * 0.42, zDeck * 1.02), pB1 = pf(g1, wBack * 0.42, zDeck * 1.02);
    const pF1 = pf(g1, wFront * 0.42, zDeck * 1.02), pF0 = pf(g0, wFront * 0.42, zDeck * 1.02);
    poly([pB0, pB1, pF1, pF0], '#0f172a', '#475569', Rk * 0.003);

    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, zDeck), pf(gx, wBack * 0.9, zEave), supDark, Rk * 0.011);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.25, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, zDeck), pf(gx, wFront * 0.9, zEave), supMid, Rk * 0.011);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], '#cbd5e1', '#64748b', Rk * 0.006);
    poly([rB0, rF0, rM0], '#64748b');
    poly([rB1, rF1, rM1], '#94a3b8');
    poly([rM0, rM1, rF1, rF0], '#f8fafc', '#64748b', Rk * 0.007);
    line(rF0, rF1, accent, Rk * 0.011);
    line(rM0, rM1, supMid, Rk * 0.009);
  }});

  // =========================================================================
  // 6. SINGLE 5-CAR SUSPENDED 4-ACROSS B&M INVERTED COASTER TRAIN
  // =========================================================================
  const drawInvertCar = (i, isLead) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];

    // Carriage hangs BELOW the running rails (-ei.ux, -ei.uy)
    const bogiePt = [p[0] - ei.ux * Rk * 0.006, p[1] - ei.uy * Rk * 0.006];
    const seatCenter = [p[0] - ei.ux * Rk * 0.025, p[1] - ei.uy * Rk * 0.025];
    const lx = Rk * 0.024, wy = Rk * 0.044;

    const q = (a, bb, dropOff) => [
      seatCenter[0] + tx * a + ei.lx * bb - ei.ux * dropOff,
      seatCenter[1] + ty * a + ei.ly * bb - ei.uy * dropOff
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.018, f: () => {
      // Heavy steel wheel bogie clamping onto the overhead running rails
      poly([
        [bogiePt[0] - tx * lx * 0.65 - ei.lx * hw * 1.15, bogiePt[1] - ty * lx * 0.65 - ei.ly * hw * 1.15],
        [bogiePt[0] + tx * lx * 0.65 - ei.lx * hw * 1.15, bogiePt[1] + ty * lx * 0.65 - ei.ly * hw * 1.15],
        [bogiePt[0] + tx * lx * 0.65 + ei.lx * hw * 1.15, bogiePt[1] + ty * lx * 0.65 + ei.ly * hw * 1.15],
        [bogiePt[0] - tx * lx * 0.65 + ei.lx * hw * 1.15, bogiePt[1] - ty * lx * 0.65 + ei.ly * hw * 1.15]
      ], '#1e293b', '#94a3b8', Rk * 0.0025);

      // Drop-down structural suspension spine arm linking wheel bogie to 4-across seat chassis
      line(bogiePt, seatCenter, '#334155', Rk * 0.0115);
      line(bogiePt, seatCenter, '#cbd5e1', Rk * 0.0045);

      // Transverse 4-across seat carrier beam & headrest frame
      line(q(-lx * 0.15, -wy * 0.92, 0), q(-lx * 0.15, wy * 0.92, 0), '#1e293b', Rk * 0.0105);
      line(q(-lx * 0.15, -wy * 0.92, -Rk * 0.002), q(-lx * 0.15, wy * 0.92, -Rk * 0.002), '#f8fafc', Rk * 0.0045);

      // 4-Across Suspended Open-Leg Seats, Riders & Over-The-Shoulder Restraints (OTSRs)
      [-0.78, -0.28, 0.28, 0.78].forEach((d, rIdx) => {
        const seatBack = q(-lx * 0.25, d * wy, 0);
        const torso    = q( lx * 0.05, d * wy, Rk * 0.006);
        const head     = q(-lx * 0.02, d * wy, -Rk * 0.006);
        const legs     = q( lx * 0.35, d * wy, Rk * 0.016);

        // Seat shell
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(seatBack[0], seatBack[1], Rk * 0.010, 0, 7);
        ctx.fill();

        // Dangling open legs (iconic inverted coaster detail!)
        line(torso, legs, '#1e293b', Rk * 0.0048);

        // Rider torso
        ctx.fillStyle = ['#38bdf8', '#facc15', '#22c55e', '#f43f5e'][(idx + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], Rk * 0.0085, 0, 7);
        ctx.fill();

        // Rider head & OTSR restraint collar
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], Rk * 0.0074, 0, 7);
        ctx.fill();
        line(q(-lx * 0.15, d * wy - wy * 0.12, -Rk * 0.004), q(lx * 0.12, d * wy - wy * 0.08, Rk * 0.005), '#f8fafc', Rk * 0.0026);
      });

      // B&M Sculpted Aerodynamic Lead Nose Fairing / Grille on Car #0
      if (isLead) {
        poly([
          q(lx * 0.20, -wy * 0.88, Rk * 0.002),
          q(lx * 1.38, -wy * 0.36, Rk * 0.004),
          q(lx * 1.38,  wy * 0.36, Rk * 0.004),
          q(lx * 0.20,  wy * 0.88, Rk * 0.002)
        ], accent, '#1e293b', Rk * 0.0032);
        // Metallic silver intake grille stripes on lead nose
        line(q(lx * 0.45, -wy * 0.55, Rk * 0.003), q(lx * 1.25, -wy * 0.22, Rk * 0.004), '#f8fafc', Rk * 0.003);
        line(q(lx * 0.45,  wy * 0.55, Rk * 0.003), q(lx * 1.25,  wy * 0.22, Rk * 0.004), '#f8fafc', Rk * 0.003);
      }
    }});
  };

  const sp = Math.round(Rk * 0.052 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 5; cIdx++) drawInvertCar(headIdx - cIdx * sp, cIdx === 0);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function invertCoasterSprite(R, mode, dir, accent, support, pFrac, scale) {
  invertCoasterSprite._c = invertCoasterSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#6366f1';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const key = [mode, dir, R, accent, sup, pQuant, sc].join('|');
  if (invertCoasterSprite._c[key]) return invertCoasterSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 2.60 : 3.25) * R);
  const oy = (side ? 1.90 : 2.20) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  invDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000 }, mode);
  g.restore();

  const keys = Object.keys(invertCoasterSprite._c);
  if (keys.length > 180) delete invertCoasterSprite._c[keys[0]];
  return (invertCoasterSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawInvertCoasterSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = invertCoasterSprite(R, 'side', 'NW-SE', o.accent || '#c026d3', o.support || '#6366f1', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function drawInvertCoasterDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = invertCoasterSprite(R, 'diag', d, o.accent || '#c026d3', o.support || '#6366f1', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function invertCoasterFootprint(R, mode, dir) {
  const L = invLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: drawInvertCoasterSide, diag: drawInvertCoasterDiag, sample: sampleInvertCycle };
    })(),
    wing: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.52,ry:0.34};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.5+rnd()*((tmax||1)-0.5);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== B&M WING COASTER (2-HEX) ===== */
function buildWingCoasterWaypoints() {
  const W = [];
  const add = (s, v, z, bank, flag = 0) => W.push([s, v, z, bank, flag]);
  const PI = Math.PI;

  // 0..2: Dual-Sided Open-Air Boarding Station (front-left, s = -0.78 -> -0.44, v = +0.44)
  add(-0.78,  0.44, 0.080,  0.00, 0);
  add(-0.61,  0.44, 0.080,  0.00, 0);
  add(-0.44,  0.44, 0.080,  0.00, 0);

  // 3..7: TALL STRAIGHT B&M CHAIN LIFT HILL (spanning diagonally to upper-right apex)
  add(-0.32,  0.38, 0.115,  0.00, 1);
  add(-0.14,  0.22, 0.300,  0.00, 1);
  add( 0.04,  0.05, 0.510,  0.00, 1);
  add( 0.22, -0.12, 0.720,  0.00, 1);
  add( 0.40, -0.28, 0.880,  0.00, 1);

  // 8..13: SIGNATURE 180° WING-OVER DIVE DROP (crest roll upside-down -> vertical dive pullout)
  add( 0.56, -0.36, 0.900,  PI * 0.45, 2);
  add( 0.72, -0.34, 0.860,  PI * 0.98, 2);
  add( 0.84, -0.20, 0.640,  PI * 0.72, 2);
  add( 0.86,  0.02, 0.340,  PI * 0.32, 2);
  add( 0.78,  0.24, 0.125, -0.22,      2);
  add( 0.56,  0.34, 0.110, -0.48,      0);

  // 14..18: 360° ZERO-G ROLL OVER CENTER
  add( 0.32,  0.24, 0.240, -0.65,      3);
  add( 0.12,  0.06, 0.420, -PI * 0.65, 3);
  add(-0.08, -0.10, 0.460, -PI * 1.15, 3);
  add(-0.28, -0.24, 0.340, -PI * 1.65, 3);
  add(-0.50, -0.34, 0.155, -PI * 2.00 - 0.52, 0);

  // 19..32: WIDE, BREATHING SECOND HALF ACROSS FULL 2-HEX FOOTPRINT
  // Wide sweeping far-left overbanked turnaround
  add(-0.78, -0.32, 0.115, -PI * 2.00 - 0.82, 3);
  add(-0.92, -0.02, 0.145, -PI * 2.00 - 0.72, 3);
  add(-0.80,  0.24, 0.185, -PI * 2.00 - 0.42, 0);

  // Expansive parabolic airtime hill & wide low-to-the-ground sweep toward right/back perimeter
  add(-0.46,  0.22, 0.330, -PI * 2.00 - 0.18, 0);
  add(-0.08,  0.14, 0.245, -PI * 2.00 + 0.15, 0);
  add( 0.30,  0.02, 0.140, -PI * 2.00 + 0.55, 3);
  add( 0.68, -0.08, 0.115, -PI * 2.00 + 0.85, 3);
  add( 0.86, -0.30, 0.165, -PI * 2.00 + 0.88, 3);
  add( 0.62, -0.46, 0.225, -PI * 2.00 + 0.65, 0);
  add( 0.18, -0.44, 0.230, -PI * 2.00 + 0.42, 0);

  // Clean wide crossover loop & straight dual-catwalk magnetic brake run into Station #0
  add(-0.26, -0.26, 0.175, -PI * 2.00 + 0.36, 0);
  add(-0.60, -0.10, 0.130, -PI * 2.00 + 0.24, 0);
  add(-0.86,  0.14, 0.100, -PI * 2.00 + 0.06, 4);
  add(-0.88,  0.36, 0.084, -PI * 2.00,        4);

  return W;
}

const WING_ANCHORS = buildWingCoasterWaypoints();

function wcLayout(R, mode) {
  wcLayout._c = wcLayout._c || {};
  const key = mode + '|' + R;
  if (wcLayout._c[key]) return wcLayout._c[key];

  const side = mode === 'side';
  const N = 1160;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  const zsc = 0.94 * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  const ax = side ? [1, 0] : [0.706, 0.709];
  const lt = side ? [0, -1] : [0.706, -0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = WING_ANCHORS, m = W.length, dense = [];
  const totalBankTurn = -Math.PI * 2;
  const getPt = idx => {
    const wraps = Math.floor(idx / m);
    const baseIdx = ((idx % m) + m) % m;
    const pt = W[baseIdx];
    return [pt[0], pt[1], pt[2], pt[3] + wraps * totalBankTurn, pt[4]];
  };

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 32;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.05, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      const bkVal = cr(p0[3], p1[3], p2[3], p3[3]);
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        bk: bkVal,
        flag: p1[4],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    bk: dense[0].bk + totalBankTurn,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], bank = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    bank.push(A0.bk + (A1.bk - A0.bk) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-4) {
      const pW = g[(i + N - 14) % N], qW = g[(i + 14) % N];
      dx = qW[0] - pW[0];
      dy = qW[1] - pW[1];
    }
    const mLen = Math.hypot(dx, dy) || 1;
    n.push([-dy / mLen, dx / mLen]);
  }

  return (wcLayout._c[key] = { N, g, z, bank, n, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

function buildWingCycleProfile() {
  if (buildWingCycleProfile._cache) return buildWingCycleProfile._cache;
  const L = wcLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Zero-G Roll';

    if (seg >= 0.0 && seg < 2.8) {
      const tOut = smoothstep(1.15, 2.8, seg);
      spd = 0.20 + 0.15 * tOut;
      label = 'Dispatching';
    } else if (flg === 1 || (seg >= 2.8 && seg < 7.8)) {
      spd = 0.30;
      label = 'Chain Lift';
    } else if (seg >= 7.8 && seg < 10.2) {
      const tRoll = smoothstep(7.8, 10.2, seg);
      spd = 0.36 + 0.28 * tRoll;
      label = 'Wing-Over Roll!';
    } else if (seg >= 10.2 && seg < 13.5) {
      const tDive = smoothstep(10.2, 13.2, seg);
      spd = 0.64 + 0.84 * (tDive * tDive);
      label = 'Wing-Over Drop!';
    } else if (flg === 4 || seg >= 30.8) {
      const rem = seg >= 30.8 ? (33.0 - seg) / 2.2 : (1.15 - seg) / 2.2;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.16 + 0.72 * (tBrake * tBrake);
      label = 'Magnetic Brakes';
    } else {
      spd = 1.04 + 0.36 * (1 - zNorm);
      label = seg < 19.0 ? 'Zero-G Roll' : seg < 24.5 ? 'Airtime & Sweep' : 'Wide Helix & Crossover';
    }

    vArr[u] = Math.max(0.15, spd);
    stateArr[u] = label;
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 13.5 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.4;
  const totalSec = dwellSec + rawT[N];

  return (buildWingCycleProfile._cache = { N, stCenter, rawT, stateArr, dwellSec, totalSec });
}

function sampleWingCycle(cycleSec) {
  const C = buildWingCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell' };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo] };
}

function wcDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#0284c7';
  const supCol  = op.support || '#e2e8f0';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const L       = wcLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const hw      = R * 0.0175 * k;
  const spD     = R * 0.0185 * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i], b = L.bank[i], cb = Math.cos(b), sb = Math.sin(b);
    const lx = n[0] * cb, ly = n[1] * cb - sb;
    const dx = n[0] * sb, dy = n[1] * sb + cb;
    const R1 = [p[0] + lx * hw, p[1] + ly * hw];
    const R2 = [p[0] - lx * hw, p[1] - ly * hw];
    const SP = [p[0] + dx * spD, p[1] + dy * spD];
    ED.push({ p, R1, R2, SP, lx, ly, dx, dy });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.042, R * 0.030);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.28, y = p[1] + z * 0.14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.18)';
  ctx.lineWidth = R * 0.048 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const isLightSup = (() => {
    if (!supCol || supCol[0] !== '#') return false;
    const n = parseInt(supCol.slice(1), 16);
    const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return lum > 0.62;
  })();

  const supHi   = isLightSup ? '#ffffff' : shade(supCol, 0.32);
  const supMid  = supCol;
  const supDark = isLightSup ? '#94a3b8' : shade(supCol, -0.38);
  const spDark  = shade(accent, -0.45);
  const spMid   = accent;
  const spLight = shade(accent, 0.34);

  const drawColumn = (foot, topPt, rBase, rTop) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(foot[0] + R * 0.008 * k, foot[1] + R * 0.005 * k, rBase * 1.9, rBase * 0.85, 0, 0, 7);
    ctx.fill();
    const fw = rBase * 1.55, fh = rBase * 0.72, fz = R * 0.011 * k;
    poly([
      [foot[0] - fw, foot[1]],
      [foot[0], foot[1] + fh],
      [foot[0] + fw, foot[1]],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] - fw, foot[1] - fz]
    ], '#94a3b8');
    poly([
      [foot[0] - fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] - fh - fz]
    ], '#cbd5e1', '#64748b', R * 0.003 * k);

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const f0 = [foot[0], foot[1] - R * 0.010 * k];

    poly([
      [f0[0] - px * rBase, f0[1] - py * rBase],
      [f0[0] + px * rBase, f0[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], supMid);
    line(
      [f0[0] + px * rBase * 0.62, f0[1] + py * rBase * 0.62],
      [topPt[0] + px * rTop * 0.62, topPt[1] + py * rTop * 0.62],
      supDark, rTop * 0.72
    );
    line(
      [f0[0] - px * rBase * 0.42, f0[1] - py * rBase * 0.42],
      [topPt[0] - px * rTop * 0.42, topPt[1] - py * rTop * 0.42],
      supHi, rTop * 0.65
    );
  };

  // 2. Signature B&M Heavy A-Frame Bents under Lift Crest, Wing-Over, Zero-G & Airtime Hill
  const bentTargets = [
    { seg: 6.2,  spread: 0.25, rCol: 0.015 },
    { seg: 7.8,  spread: 0.28, rCol: 0.017 },
    { seg: 10.2, spread: 0.27, rCol: 0.016 },
    { seg: 16.0, spread: 0.22, rCol: 0.014 },
    { seg: 22.0, spread: 0.21, rCol: 0.0135 }
  ];

  bentTargets.forEach(bt => {
    let bestI = 0, bestDiff = 1e9;
    for (let i = 0; i < N; i++) {
      const diff = Math.abs(L.segIdx[i] - bt.seg);
      if (diff < bestDiff) { bestDiff = diff; bestI = i; }
    }
    const gPt = L.g[bestI], nVec = L.n[bestI], spPt = ED[bestI].SP;
    const spDist = R * bt.spread * k;
    const footA = [gPt[0] - nVec[0] * spDist, gPt[1] - nVec[1] * spDist];
    const footB = [gPt[0] + nVec[0] * spDist, gPt[1] + nVec[1] * spDist];
    const key = gPt[1] + L.z[bestI] * 0.05 - 0.008;

    items.push({ k: key, f: () => {
      const rB = R * bt.rCol * k;
      const rT = rB * 0.74;
      drawColumn(footA, spPt, rB, rT);
      drawColumn(footB, spPt, rB, rT);
      const mA = [footA[0] + (spPt[0] - footA[0]) * 0.56, footA[1] + (spPt[1] - footA[1]) * 0.56];
      const mB = [footB[0] + (spPt[0] - footB[0]) * 0.56, footB[1] + (spPt[1] - footB[1]) * 0.56];
      line(mA, mB, supDark, rT * 1.25);
      line(mA, mB, supHi,   rT * 0.55);
    }});
  });

  // 3. Conical B&M Steel Columns along Lift Hill, Drop, Rolls & Crossover
  let acc = 0;
  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const flg = L.flagArr[i];
    const zi  = L.z[i];
    const sg  = L.segIdx[i];

    if (bentTargets.some(bt => Math.abs(sg - bt.seg) < 0.72)) continue;
    if (sg > 8.6 && sg < 9.9) continue;

    const sp = (flg === 1 ? R * 0.17 : zi > R * 0.35 ? R * 0.21 : R * 0.24) * k;
    if (acc < sp || zi < R * 0.075) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], spPt = ED[i].SP;
    const key = gPt[1] + zi * 0.05 - 0.004;

    items.push({ k: key, f: () => {
      const foot = [gPt[0] + nVec[0] * R * 0.013 * k, gPt[1] + nVec[1] * R * 0.013 * k];
      const rBase = R * (zi > R * 0.45 ? 0.0155 : 0.013) * k;
      const rTop  = rBase * 0.74;
      drawColumn(foot, spPt, rBase, rTop);
    }});
  }

  // 4. B&M Trapezoidal Box-Girder Spine, Flared Ribs, Lift Catwalk & Brakes
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05;

    items.push({ k: key, f: () => {
      line(ei.SP, ej.SP, spDark, R * 0.0185 * k);
      line([ei.SP[0] - R * 0.0022, ei.SP[1] - R * 0.0022], [ej.SP[0] - R * 0.0022, ej.SP[1] - R * 0.0022], spMid, R * 0.0115 * k);
      line([ei.SP[0] - R * 0.0032, ei.SP[1] - R * 0.0032], [ej.SP[0] - R * 0.0032, ej.SP[1] - R * 0.0032], spLight, R * 0.0045 * k);

      if (i % 2 === 0) {
        line(ei.SP, ei.R1, spDark,  R * 0.0056 * k);
        line(ei.SP, ei.R2, spDark,  R * 0.0056 * k);
        line(ei.SP, ei.R1, spMid,   R * 0.0038 * k);
        line(ei.SP, ei.R2, spLight, R * 0.0038 * k);
      }

      line(ei.R1, ej.R1, spDark,  R * 0.0070 * k);
      line(ei.R2, ej.R2, spDark,  R * 0.0070 * k);
      line(ei.R1, ej.R1, spMid,   R * 0.0050 * k);
      line(ei.R2, ej.R2, spMid,   R * 0.0050 * k);
      line(ei.R1, ej.R1, spLight, R * 0.0022 * k);
      line(ei.R2, ej.R2, spLight, R * 0.0022 * k);

      if (flg === 1) {
        line(ei.p, ej.p, '#1e293b', R * 0.0050 * k);
        const cw1 = [ei.R2[0] - ei.lx * hw * 1.15, ei.R2[1] - ei.ly * hw * 1.15];
        const cw2 = [ej.R2[0] - ej.lx * hw * 1.15, ej.R2[1] - ej.ly * hw * 1.15];
        line(cw1, cw2, '#475569', R * 0.011 * k);
        if (i % 2 === 0) {
          line(ei.R2, cw1, '#64748b', R * 0.004 * k);
          line(cw1, [cw1[0], cw1[1] - R * 0.018 * k], '#facc15', R * 0.0026 * k);
        }
        line([cw1[0], cw1[1] - R * 0.018 * k], [cw2[0], cw2[1] - R * 0.018 * k], '#facc15', R * 0.0030 * k);
      }

      if (flg === 4) {
        const cwL1 = [ei.R1[0] + ei.lx * hw * 1.1, ei.R1[1] + ei.ly * hw * 1.1];
        const cwL2 = [ej.R1[0] + ei.lx * hw * 1.1, ej.R1[1] + ej.ly * hw * 1.1];
        const cwR1 = [ei.R2[0] - ei.lx * hw * 1.1, ei.R2[1] - ei.ly * hw * 1.1];
        const cwR2 = [ej.R2[0] - ei.lx * hw * 1.1, ej.R2[1] - ej.ly * hw * 1.1];
        line(cwL1, cwL2, '#475569', R * 0.009 * k);
        line(cwR1, cwR2, '#475569', R * 0.009 * k);
        if (i % 2 === 0) {
          line(ei.p, ej.p, '#facc15', R * 0.0068 * k);
        }
      }
    }});
  }

  // 5. Dual-Sided Wing Coaster Boarding Station (Front-Left)
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.082, wFront = -Rk * 0.084;
  const zDeck = Rk * 0.022, zEave = Rk * 0.130, zPeak = Rk * 0.168;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#334155');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.006);
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, zDeck), pf(gx, wBack * 0.9, zEave), '#94a3b8', Rk * 0.011);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.25, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, zDeck), pf(gx, wFront * 0.9, zEave), '#cbd5e1', Rk * 0.011);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], '#cbd5e1', '#64748b', Rk * 0.006);
    poly([rB0, rF0, rM0], '#64748b');
    poly([rB1, rF1, rM1], '#94a3b8');
    poly([rM0, rM1, rF1, rF0], '#f8fafc', '#64748b', Rk * 0.007);
    line(rF0, rF1, accent, Rk * 0.011);
    line(rM0, rM1, accent, Rk * 0.009);
  }});

  // 6. Single 5-Car 4-Across Cantilevered B&M Wing Coaster Train
  const drawWingCar = (i, isLead) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];
    const c = [p[0] - ei.dx * Rk * 0.009, p[1] - ei.dy * Rk * 0.009];
    const lx = Rk * 0.025, wy = Rk * 0.052;
    const q = (a, bb, dz) => [
      c[0] + tx * a + ei.lx * bb - ei.dx * dz,
      c[1] + ty * a + ei.ly * bb - ei.dy * dz
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.018, f: () => {
      line(q(-lx * 0.15, -wy * 0.94, 0), q(-lx * 0.15, wy * 0.94, 0), '#1e293b', Rk * 0.011);
      line(q(-lx * 0.15, -wy * 0.94, Rk * 0.002), q(-lx * 0.15, wy * 0.94, Rk * 0.002), '#94a3b8', Rk * 0.004);

      poly([
        q(-lx * 0.95, -wy * 0.22, 0),
        q(lx * (isLead ? 1.45 : 0.95), -wy * (isLead ? 0.08 : 0.20), 0),
        q(lx * (isLead ? 1.45 : 0.95),  wy * (isLead ? 0.08 : 0.20), 0),
        q(-lx * 0.95,  wy * 0.22, 0)
      ], '#f8fafc', '#334155', Rk * 0.003);

      [-0.86, -0.52, 0.52, 0.86].forEach((d, rIdx) => {
        const seatBase = q(-lx * 0.15, d * wy, 0);
        const torso    = q(-lx * 0.12, d * wy, Rk * 0.005);
        const head     = q(-lx * 0.06, d * wy, Rk * 0.017);
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(seatBase[0], seatBase[1], Rk * 0.011, 0, 7);
        ctx.fill();
        ctx.fillStyle = ['#ef4444', '#38bdf8', '#facc15', '#22c55e'][(idx + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], Rk * 0.0088, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], Rk * 0.0078, 0, 7);
        ctx.fill();
      });

      [-1, 1].forEach(sideSign => {
        poly([
          q(-lx * 0.65, sideSign * wy * 0.96, 0),
          q( lx * 0.45, sideSign * wy * 0.96, 0),
          q( lx * 0.45, sideSign * wy * 0.96, Rk * 0.009),
          q(-lx * 0.65, sideSign * wy * 0.96, Rk * 0.009)
        ], accent);
      });
      if (isLead) {
        poly([
          q(lx * 0.35, -wy * 0.18, Rk * 0.003),
          q(lx * 1.42, -wy * 0.06, Rk * 0.003),
          q(lx * 1.42,  wy * 0.06, Rk * 0.003),
          q(lx * 0.35,  wy * 0.18, Rk * 0.003)
        ], accent);
      }
    }});
  };

  const sp = Math.round(Rk * 0.052 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 5; cIdx++) drawWingCar(headIdx - cIdx * sp, cIdx === 0);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function wingCoasterSprite(R, mode, dir, accent, support, pFrac, scale) {
  wingCoasterSprite._c = wingCoasterSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#e2e8f0';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const key = [mode, dir, R, accent, sup, pQuant, sc].join('|');
  if (wingCoasterSprite._c[key]) return wingCoasterSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 2.60 : 3.25) * R);
  const oy = (side ? 1.90 : 2.20) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  wcDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000 }, mode);
  g.restore();

  const keys = Object.keys(wingCoasterSprite._c);
  if (keys.length > 180) delete wingCoasterSprite._c[keys[0]];
  return (wingCoasterSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawWingCoasterSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = wingCoasterSprite(R, 'side', 'NW-SE', o.accent || '#0284c7', o.support || '#e2e8f0', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function drawWingCoasterDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = wingCoasterSprite(R, 'diag', d, o.accent || '#0284c7', o.support || '#e2e8f0', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function wingCoasterFootprint(R, mode, dir) {
  const L = wcLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: drawWingCoasterSide, diag: drawWingCoasterDiag, sample: sampleWingCycle };
    })(),
    '4d_coaster': (() => {

/* ===== THEME PACK CORE (shared by every theme pack; copy once into engine.js) ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.52,ry:0.34};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.5+rnd()*((tmax||1)-0.5);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== ARROW / S&S 4TH DIMENSION (4D) COASTER (2-Hex) =====
 * Modeled after X2 (Six Flags Magic Mountain), Dinoconda (China Dinosaurs Park), and Eejanaika:
 *   1. 4-Rail Arrow/S&S 4D Track: Wide outer main tubular running rails paired with inner
 *      seat-rotation control rails, joined by closely spaced steel ladder crosstie rungs.
 *   2. Heavy Multi-Column Steel Box-Truss Support Towers: Vertical 4-leg / 2-leg box truss
 *      columns with horizontal struts and diagonal X-bracing under the lift hill, near-vertical
 *      first drop, Outside Raven Turn, and Inside Raven Turn, plus conical columns on concrete
 *      footings along lower turnaround curves.
 *   3. Signature 4D Layout:
 *      - Dual-sided open-air boarding station along front-right.
 *      - Steep chain lift hill with right-side maintenance catwalk & handrails climbing to crest.
 *      - Massive near-vertical first drop plunging into a sweeping low-ground turnaround.
 *      - Towering Outside Raven Turn (upward half-loop crest into vertical dive).
 *      - High-speed mid-course airtime camelback hill.
 *      - Second Inside Raven Turn leading into a wide, rounded figure-eight crossover loop
 *        in the upper-left clearing that crosses cleanly underneath the elevated outbound track
 *        onto a straight magnetic fin brake run aligned directly into the station.
 *   4. Cantilevered 4D Wing Trains with Independent Seat-Pod Pitch Rotation:
 *      Two 5-car trains featuring central aerodynamic chassis bogies and wide cantilevered
 *      outrigger seat pods flanking both sides of the track (2 riders per wing, 4 across) that
 *      independently pitch/flip forward and backward along the drop, Raven Turns, and airtime hill.
 *
 * Public API:
 *   draw4DCoasterSide(ctx, cx, cy, R, {accent, support, phase, scale})
 *   draw4DCoasterDiag(ctx, cx, cy, R, {accent, support, dir, phase, scale})
 *   fourDCoasterFootprint(R, mode, dir)
 *   footprintForTile(fp, i)
 *   sceneryInFront(circles, x, y)
 */

// Build the 3D Arrow/S&S 4D Coaster layout in normalized `(s, v, z, bank, seatPitch, flag)` coordinates
// Flags: 0 = normal, 1 = 4D chain lift hill, 2 = near-vertical first drop, 3 = raven turn, 4 = magnetic brake run
function build4DCoasterWaypoints() {
  const W = [];
  const add = (s, v, z, bank, pitch, flag = 0) => W.push([s, v, z, bank, pitch, flag]);

  // 0..2: Dual-Sided Boarding Station (front-right, s = -0.10 -> +0.34 along v = +0.52)
  add(-0.10,  0.52, 0.085,  0.00,  0.00, 0);
  add( 0.12,  0.52, 0.085,  0.00,  0.00, 0);
  add( 0.34,  0.52, 0.085,  0.00,  0.00, 0);

  // 3..4: Pre-Lift Turnaround on front-right (seats tilt slightly back for lift ascent)
  add( 0.64,  0.46, 0.080, -0.35, -0.35, 0);
  add( 0.74,  0.14, 0.105, -0.40, -0.55, 0);

  // 5..8: STEEP 4D CHAIN LIFT HILL climbing diagonally from right to back-left (z -> 1.02)
  //       Riders ascend lying back at ~35-55° ("lying on your back looking at the sky")
  add( 0.56, -0.18, 0.250,  0.00, -0.65, 1);
  add( 0.26, -0.35, 0.520,  0.00, -0.75, 1);
  add(-0.04, -0.52, 0.790,  0.00, -0.80, 1);
  add(-0.30, -0.66, 1.020,  0.00, -0.55, 1); // Lift Summit Crest

  // 9..13: MASSIVE NEAR-VERTICAL FIRST DROP (Signature X2 / Dinoconda head-first plunge!)
  //        Seats pitch aggressively forward past vertical so riders face straight down at the ground!
  add(-0.46, -0.66, 1.010,  0.15,  0.45, 2); // Pre-drop crest
  add(-0.62, -0.61, 0.840,  0.28,  1.45, 2); // Pitching face-down over the drop
  add(-0.76, -0.51, 0.520,  0.32,  1.85, 2); // Near-vertical head-first dive
  add(-0.88, -0.37, 0.220,  0.30,  1.20, 2); // High-G pullout at bottom of drop
  add(-0.92, -0.16, 0.095,  0.22,  0.25, 0); // Valley recovery

  // 14..16: Sweeping Low-to-Ground Turnaround feeding into Outside Raven Turn
  add(-0.82,  0.06, 0.110, -0.55, -0.20, 0);
  add(-0.64,  0.22, 0.140, -0.65, -0.45, 0);
  add(-0.46,  0.14, 0.240, -0.25, -0.95, 0);

  // 17..22: SIGNATURE OUTSIDE RAVEN TURN (Half-loop climb -> inverted crest -> vertical plunge!)
  //         Track arcs up and over without twisting; 4D seats execute a full 360° backflip!
  add(-0.32, -0.02, 0.480,  0.00, -1.75, 3); // Steep climb into Outside Raven Turn
  add(-0.20, -0.16, 0.720,  0.00, -2.75, 3); // Approaching Raven Turn apex
  add(-0.04, -0.22, 0.780,  0.00, -3.45, 3); // Outside Raven Turn Crest (riders upside-down outside arc)
  add( 0.12, -0.18, 0.620,  0.00, -4.40, 3); // Vertical downward Raven Turn plunge
  add( 0.22, -0.06, 0.340,  0.00, -5.45, 3); // Lower Raven Turn pullout
  add( 0.32,  0.06, 0.140,  0.00, -6.283, 0); // Full 360° flip completed

  // 23..25: High-Speed Mid-Course Airtime Camelback Hill (with forward seat-pitch pop!)
  add( 0.50,  0.14, 0.280, -0.22, -5.85, 0);
  add( 0.68,  0.12, 0.440, -0.35, -5.20, 0); // Airtime camelback apex
  add( 0.84, -0.02, 0.260, -0.45, -5.95, 0);

  // 26..30: SECOND INSIDE RAVEN TURN (Far-right tower turn flipping riders back upright!)
  add( 0.90, -0.22, 0.420, -0.25, -6.95, 3); // Climbing into Inside Raven Turn
  add( 0.84, -0.42, 0.640, -0.10, -8.10, 3); // Inside Raven Turn Crest (z = 0.64)
  add( 0.66, -0.48, 0.520,  0.00, -9.25, 3); // Sweeping downward arc
  add( 0.46, -0.36, 0.320,  0.18, -10.30, 3); // Pullout from Inside Raven Turn
  add( 0.24, -0.22, 0.245,  0.28, -11.30, 0); // Elevated outbound crossover approach

  // 31..37: WIDE FIGURE-EIGHT CROSSOVER FINALE & MAGNETIC BRAKE RUN INTO STATION #0
  //         Sweeps forward-left at z ~ 0.24, loops generously around the upper-left grass clearing,
  //         crosses cleanly underneath the elevated outbound track (z = 0.105 vs 0.245, dz = 0.14),
  //         and aligns collinearly onto the straight magnetic brake run into Station #0.
  add(-0.08, -0.06, 0.235,  0.34, -12.05, 0); // Elevated crossover over lower return leg
  add(-0.42,  0.08, 0.205,  0.42, -12.40, 0); // Sweeping forward-left into clearing
  add(-0.74,  0.20, 0.172,  0.48, -12.566, 0); // Entering upper-left turnaround arc
  add(-0.88,  0.34, 0.142,  0.42, -12.566, 0); // Outer-left turnaround apex
  add(-0.78,  0.46, 0.118,  0.25, -12.566, 0); // Sweeping southeast toward crossover
  add(-0.56,  0.515, 0.102, 0.06, -12.566, 4); // Passing cleanly under elevated track onto brake run
  add(-0.32,  0.520, 0.088, 0.00, -12.566, 4); // Straight magnetic fin brake run -> Station #0

  return W;
}

const FOUR_D_ANCHORS = build4DCoasterWaypoints();

function fdLayout(R, mode) {
  fdLayout._c = fdLayout._c || {};
  const key = mode + '|' + R;
  if (fdLayout._c[key]) return fdLayout._c[key];

  const side = mode === 'side';
  const N = 1160;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  const zsc = 0.94 * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  const ax = side ? [1, 0] : [0.706, 0.709];
  const lt = side ? [0, -1] : [0.706, -0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = FOUR_D_ANCHORS, m = W.length, dense = [];
  const totalPitchTurn = -Math.PI * 4; // Two complete 360° 4D seat-pod pitch flips per circuit
  const getPt = idx => {
    const wraps = Math.floor(idx / m);
    const baseIdx = ((idx % m) + m) % m;
    const pt = W[baseIdx];
    return [pt[0], pt[1], pt[2], pt[3], pt[4] + wraps * totalPitchTurn, pt[5]];
  };

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 32;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.05, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      const bkVal = cr(p0[3], p1[3], p2[3], p3[3]);
      const ptVal = cr(p0[4], p1[4], p2[4], p3[4]);
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        bk: bkVal,
        pitch: ptVal,
        flag: p1[5],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    bk: dense[0].bk,
    pitch: dense[0].pitch + totalPitchTurn,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], bank = [], pitch = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    bank.push(A0.bk + (A1.bk - A0.bk) * t);
    pitch.push(A0.pitch + (A1.pitch - A0.pitch) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-4) {
      const pW = g[(i + N - 14) % N], qW = g[(i + 14) % N];
      dx = qW[0] - pW[0];
      dy = qW[1] - pW[1];
    }
    const mLen = Math.hypot(dx, dy) || 1;
    n.push([-dy / mLen, dx / mLen]);
  }

  return (fdLayout._c[key] = { N, g, z, bank, pitch, n, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Precompute cumulative travel-time kinematics table for 1-train station dwell, slow dispatch,
// steady chain-lift climb, gravity-driven main layout speed, and smooth brake deceleration.
function build4DCycleProfile() {
  if (build4DCycleProfile._cache) return build4DCycleProfile._cache;
  const L = fdLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  // Locate station center index (midpoint of station segment 0..2)
  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  // Build speed multiplier v(i) around the circuit starting from stCenter (offset u = 0..N-1)
  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Drop & Raven Turns';

    if (seg >= 0.0 && seg < 2.2) {
      // Exiting boarding station: smooth ramp up to 0.35x dispatch speed
      const ramp = smoothstep(1.15, 2.1, seg);
      spd = 0.14 + 0.21 * ramp;
      label = 'Dispatching';
    } else if (seg >= 2.2 && seg < 4.9) {
      // Pre-lift turnaround at slow ~0.35x speed
      spd = 0.35;
      label = 'Dispatching';
    } else if (flg === 1 || (seg >= 4.9 && seg < 8.95)) {
      // Steady slow chain-lift climb (~0.30x normal speed)
      spd = 0.30;
      label = 'Chain Lift';
    } else if (seg >= 8.95 && seg < 9.6) {
      // Smooth crest transition into near-vertical first drop
      const t = smoothstep(8.95, 9.6, seg);
      spd = 0.30 + 0.85 * t;
      label = 'Drop & Raven Turns';
    } else if (flg === 4 || seg >= 35.2) {
      // Final magnetic brake run decelerating smoothly into station stop
      const rem = seg >= 35.2 ? (38.0 - seg) / 2.8 : (1.15 - seg) / 2.8;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.14 + 0.66 * (tBrake * tBrake);
      label = 'Brake Run';
    } else {
      // Gravity-driven main layout speed (1.0x - 1.35x boosted down drops/valleys)
      spd = 1.02 + 0.33 * (1 - zNorm);
      label = 'Drop & Raven Turns';
    }

    vArr[u] = spd;
    stateArr[u] = label;
  }

  // Integrate motion travel time across N steps (base motion duration ~ 12.5 seconds at 1.0x)
  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 12.5 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.5;
  const totalSec = dwellSec + rawT[N];

  return (build4DCycleProfile._cache = { N, stCenter, rawT, stateArr, dwellSec, totalSec });
}

function sample4DCycle(cycleSec) {
  const C = build4DCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell' };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo] };
}

function fdDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#dc2626';
  const supCol  = op.support || '#334155';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const L       = fdLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const hwOuter = R * 0.0195 * k;   // Wide outer 4D running rails
  const hwInner = R * 0.0085 * k;   // Inner 4D seat-rotation control rails
  const spD     = R * 0.0185 * k;   // Spine girder depth below running rails

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  // Precompute 4-rail 4D track & seat-rotation pitch geometry
  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i], b = L.bank[i], pt = L.pitch[i];
    const cb = Math.cos(b), sb = Math.sin(b);
    const lx = n[0] * cb, ly = n[1] * cb - sb;
    const dx = n[0] * sb, dy = n[1] * sb + cb;
    const O1 = [p[0] + lx * hwOuter, p[1] + ly * hwOuter];
    const O2 = [p[0] - lx * hwOuter, p[1] - ly * hwOuter];
    const I1 = [p[0] + lx * hwInner, p[1] + ly * hwInner];
    const I2 = [p[0] - lx * hwInner, p[1] - ly * hwInner];
    const SP = [p[0] + dx * spD, p[1] + dy * spD];
    ED.push({ p, O1, O2, I1, I2, SP, lx, ly, dx, dy, pt });
  }

  // 1. Soft Continuous Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.042, R * 0.030);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.28, y = p[1] + z * 0.14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.18)';
  ctx.lineWidth = R * 0.048 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const supHi   = shade(supCol, 0.34);
  const supMid  = supCol;
  const supDark = shade(supCol, -0.38);
  const spDark  = shade(accent, -0.45);
  const spMid   = accent;
  const spLight = shade(accent, 0.34);

  // Helper to draw a concrete footer pad + tapered tubular steel column
  const drawFooterAndCol = (foot, topPt, rBase, rTop, hasFooter = true) => {
    if (hasFooter) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.ellipse(foot[0] + R * 0.008 * k, foot[1] + R * 0.005 * k, rBase * 1.9, rBase * 0.85, 0, 0, 7);
      ctx.fill();
      const fw = rBase * 1.55, fh = rBase * 0.72, fz = R * 0.011 * k;
      poly([
        [foot[0] - fw, foot[1]],
        [foot[0], foot[1] + fh],
        [foot[0] + fw, foot[1]],
        [foot[0] + fw, foot[1] - fz],
        [foot[0], foot[1] + fh - fz],
        [foot[0] - fw, foot[1] - fz]
      ], '#94a3b8');
      poly([
        [foot[0] - fw, foot[1] - fz],
        [foot[0], foot[1] + fh - fz],
        [foot[0] + fw, foot[1] - fz],
        [foot[0], foot[1] - fh - fz]
      ], '#cbd5e1', '#64748b', R * 0.003 * k);
    }

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const f0 = [foot[0], foot[1] - (hasFooter ? R * 0.010 * k : 0)];

    poly([
      [f0[0] - px * rBase, f0[1] - py * rBase],
      [f0[0] + px * rBase, f0[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], supMid);
    line(
      [f0[0] + px * rBase * 0.65, f0[1] + py * rBase * 0.65],
      [topPt[0] + px * rTop * 0.65, topPt[1] + py * rTop * 0.65],
      supDark, rTop * 0.75
    );
    line(
      [f0[0] - px * rBase * 0.45, f0[1] - py * rBase * 0.45],
      [topPt[0] - px * rTop * 0.45, topPt[1] - py * rTop * 0.45],
      supHi, rTop * 0.65
    );
  };

  // =========================================================================
  // 2. HEAVY MULTI-COLUMN 4D BOX-TRUSS TOWERS WITH DIAGONAL X-BRACING
  // =========================================================================
  const towerTargets = [
    { seg: 6.2,  wHalf: 0.052, rCol: 0.013 },
    { seg: 8.1,  wHalf: 0.062, rCol: 0.015 },
    { seg: 10.4, wHalf: 0.060, rCol: 0.015 },
    { seg: 11.8, wHalf: 0.056, rCol: 0.014 },
    { seg: 19.5, wHalf: 0.054, rCol: 0.013 },
    { seg: 27.8, wHalf: 0.052, rCol: 0.013 }
  ];

  towerTargets.forEach(tw => {
    let bestI = 0, bestDiff = 1e9;
    for (let i = 0; i < N; i++) {
      const diff = Math.abs(L.segIdx[i] - tw.seg);
      if (diff < bestDiff) { bestDiff = diff; bestI = i; }
    }
    const gPt = L.g[bestI], nVec = L.n[bestI], spPt = ED[bestI].SP;
    const zH = L.z[bestI];
    const wh = R * tw.wHalf * k;
    const footA = [gPt[0] - nVec[0] * wh, gPt[1] - nVec[1] * wh];
    const footB = [gPt[0] + nVec[0] * wh, gPt[1] + nVec[1] * wh];
    const topA  = [spPt[0] - nVec[0] * wh * 0.85, spPt[1] - nVec[1] * wh * 0.85];
    const topB  = [spPt[0] + nVec[0] * wh * 0.85, spPt[1] + nVec[1] * wh * 0.85];
    const key   = gPt[1] + zH * 0.05 - 0.009;

    items.push({ k: key, f: () => {
      const rB = R * tw.rCol * k;
      const rT = rB * 0.78;
      drawFooterAndCol(footA, topA, rB, rT, true);
      drawFooterAndCol(footB, topB, rB, rT, true);

      const tiers = Math.max(2, Math.min(7, Math.floor(zH / (R * 0.14 * k))));
      for (let tIdx = 0; tIdx < tiers; tIdx++) {
        const f0 = tIdx / tiers;
        const f1 = (tIdx + 1) / tiers;
        const a0 = [footA[0] + (topA[0] - footA[0]) * f0, footA[1] + (topA[1] - footA[1]) * f0];
        const b0 = [footB[0] + (topB[0] - footB[0]) * f0, footB[1] + (topB[1] - footB[1]) * f0];
        const a1 = [footA[0] + (topA[0] - footA[0]) * f1, footA[1] + (topA[1] - footA[1]) * f1];
        const b1 = [footB[0] + (topB[0] - footB[0]) * f1, footB[1] + (topB[1] - footB[1]) * f1];

        line(a1, b1, supMid, rT * 0.85);
        line(a0, b1, supDark, rT * 0.52);
        line(b0, a1, supHi,   rT * 0.52);
      }

      const capMid = [(topA[0] + topB[0]) * 0.5, (topA[1] + topB[1]) * 0.5];
      line(topA, topB, supHi, rT * 1.1);
      line(capMid, spPt, supMid, rT * 1.0);
    }});
  });

  // =========================================================================
  // 3. TUBULAR STEEL COLUMNS ALONG LIFT, CURVES & VALLEYS
  // =========================================================================
  let acc = 0;
  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const flg = L.flagArr[i];
    const zi  = L.z[i];
    const sg  = L.segIdx[i];

    if ((flg === 2 && sg > 9.8 && sg < 13.0) || (flg === 3 && zi > R * 0.24)) continue;
    if (towerTargets.some(tw => Math.abs(sg - tw.seg) < 0.65)) continue;

    const sp = (flg === 1 ? R * 0.17 : zi > R * 0.35 ? R * 0.20 : R * 0.24) * k;
    if (acc < sp || zi < R * 0.075) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], spPt = ED[i].SP;
    const key = gPt[1] + zi * 0.05 - 0.004;

    items.push({ k: key, f: () => {
      const foot = [gPt[0] + nVec[0] * R * 0.014 * k, gPt[1] + nVec[1] * R * 0.014 * k];
      const rBase = R * (zi > R * 0.45 ? 0.016 : 0.013) * k;
      const rTop  = rBase * 0.74;
      drawFooterAndCol(foot, spPt, rBase, rTop, true);
    }});
  }

  // =========================================================================
  // 4. 4-RAIL 4D TRACK (OUTER RUNNING RAILS + INNER CONTROL RAILS + LADDER RIBS)
  // =========================================================================
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05;

    items.push({ k: key, f: () => {
      line(ei.SP, ej.SP, spDark, R * 0.0115 * k);
      line([ei.SP[0] - R * 0.0018, ei.SP[1] - R * 0.0018], [ej.SP[0] - R * 0.0018, ej.SP[1] - R * 0.0018], spLight, R * 0.0042 * k);

      if (i % 2 === 0) {
        line(ei.SP, ei.O1, spDark,  R * 0.0046 * k);
        line(ei.SP, ei.O2, spDark,  R * 0.0046 * k);
        line(ei.O1, ei.O2, spMid,   R * 0.0036 * k);
        line(ei.SP, ei.O1, spMid,   R * 0.0032 * k);
        line(ei.SP, ei.O2, spLight, R * 0.0032 * k);
      }

      line(ei.I1, ej.I1, supDark, R * 0.0042 * k);
      line(ei.I2, ej.I2, supDark, R * 0.0042 * k);
      line(ei.I1, ej.I1, '#cbd5e1', R * 0.0024 * k);
      line(ei.I2, ej.I2, '#cbd5e1', R * 0.0024 * k);

      line(ei.O1, ej.O1, spDark,  R * 0.0068 * k);
      line(ei.O2, ej.O2, spDark,  R * 0.0068 * k);
      line(ei.O1, ej.O1, spMid,   R * 0.0048 * k);
      line(ei.O2, ej.O2, spMid,   R * 0.0048 * k);
      line(ei.O1, ej.O1, spLight, R * 0.0020 * k);
      line(ei.O2, ej.O2, spLight, R * 0.0020 * k);

      if (flg === 1) {
        line(ei.p, ej.p, '#0f172a', R * 0.0060 * k);
        const cwOff = R * 0.025 * k;
        const cw1 = [ei.O2[0] - ei.lx * cwOff, ei.O2[1] - ei.ly * cwOff];
        const cw2 = [ej.O2[0] - ej.lx * cwOff, ej.O2[1] - ej.ly * cwOff];
        poly([ei.O2, ej.O2, cw2, cw1], '#64748b');
        if (i % 3 === 0) {
          const hr1 = [cw1[0], cw1[1] - R * 0.016 * k];
          const hr2 = [cw2[0], cw2[1] - R * 0.016 * k];
          line(cw1, hr1, '#94a3b8', R * 0.0035 * k);
          line(hr1, hr2, '#e2e8f0', R * 0.0040 * k);
        }
      }

      if (flg === 4 && i % 2 === 0) {
        line(ei.p, ej.p, '#facc15', R * 0.0068 * k);
      }
    }});
  }

  // =========================================================================
  // 5. OPEN-AIR 4D BOARDING STATION (Split Platform + Swept Canopy)
  // =========================================================================
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.084, wFront = -Rk * 0.088;
  const zDeck = Rk * 0.022, zEave = Rk * 0.128, zPeak = Rk * 0.165;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#334155');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.006);
    line(pf(g0, wBack * 0.55, zDeck), pf(g1, wBack * 0.55, zDeck), '#facc15', Rk * 0.005);
    line(pf(g0, wFront * 0.55, zDeck), pf(g1, wFront * 0.55, zDeck), '#facc15', Rk * 0.005);
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.92, zDeck), pf(gx, wBack * 0.92, zEave), '#94a3b8', Rk * 0.011);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.25, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.92, zDeck), pf(gx, wFront * 0.92, zEave), '#cbd5e1', Rk * 0.011);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], '#cbd5e1', '#64748b', Rk * 0.006);
    poly([rB0, rF0, rM0], '#64748b');
    poly([rB1, rF1, rM1], '#94a3b8');
    poly([rM0, rM1, rF1, rF0], '#f8fafc', '#64748b', Rk * 0.007);
    line(rF0, rF1, accent, Rk * 0.012);
    line(rM0, rM1, accent, Rk * 0.009);
  }});

  // =========================================================================
  // 6. SINGLE 5-CAR CANTILEVERED 4D WING TRAIN WITH INDEPENDENT SEAT PITCH
  // =========================================================================
  const draw4DCar = (i, isLead) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];
    const c = [p[0] - ei.dx * Rk * 0.011, p[1] - ei.dy * Rk * 0.011];

    const lx = Rk * 0.024;
    const wyCenter = Rk * 0.015;
    const wyWing   = Rk * 0.056;
    const podR     = Rk * 0.016;
    const ptAngle  = ei.pt;
    const fFwd     = Math.sin(ptAngle);
    const fUp      = Math.cos(ptAngle);

    const q = (a, bb, dz) => [
      c[0] + tx * a + ei.lx * bb - ei.dx * dz,
      c[1] + ty * a + ei.ly * bb - ei.dy * dz
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.019, f: () => {
      line(
        [c[0] - ei.lx * wyWing, c[1] - ei.ly * wyWing],
        [c[0] + ei.lx * wyWing, c[1] + ei.ly * wyWing],
        '#0f172a', Rk * 0.0065
      );
      line(
        [c[0] - ei.lx * wyWing, c[1] - ei.ly * wyWing],
        [c[0] + ei.lx * wyWing, c[1] + ei.ly * wyWing],
        '#94a3b8', Rk * 0.0026
      );

      poly([
        q(-lx, -wyCenter, 0),
        q( lx * (isLead ? 1.38 : 1.0), -wyCenter * (isLead ? 0.42 : 1.0), 0),
        q( lx * (isLead ? 1.38 : 1.0),  wyCenter * (isLead ? 0.42 : 1.0), 0),
        q(-lx,  wyCenter, 0)
      ], '#f8fafc', '#475569', Rk * 0.003);

      poly([
        q(lx * 0.15, -wyCenter * 0.85, Rk * 0.002),
        q(lx * (isLead ? 1.35 : 0.95), -wyCenter * (isLead ? 0.36 : 0.85), Rk * 0.002),
        q(lx * (isLead ? 1.35 : 0.95),  wyCenter * (isLead ? 0.36 : 0.85), Rk * 0.002),
        q(lx * 0.15,  wyCenter * 0.85, Rk * 0.002)
      ], isLead ? accent : shade(accent, -0.15));

      [-0.84, -0.54, 0.54, 0.84].forEach((wingFrac, rIdx) => {
        const axPt = [
          c[0] + ei.lx * (wingFrac * wyWing),
          c[1] + ei.ly * (wingFrac * wyWing)
        ];
        const podCenter = [
          axPt[0] + tx * (fFwd * podR * 0.55) - ei.dx * (fUp * podR * 0.55),
          axPt[1] + ty * (fFwd * podR * 0.55) - ei.dy * (fUp * podR * 0.55)
        ];
        const headPt = [
          podCenter[0] + tx * (fFwd * podR * 0.85) - ei.dx * (fUp * podR * 0.95),
          podCenter[1] + ty * (fFwd * podR * 0.85) - ei.dy * (fUp * podR * 0.95)
        ];
        const seatColor = ['#ef4444', '#38bdf8', '#facc15', '#22c55e'][(idx + rIdx) % 4];

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(podCenter[0], podCenter[1], Rk * 0.0095, 0, 7);
        ctx.fill();

        ctx.fillStyle = seatColor;
        ctx.beginPath();
        ctx.arc(podCenter[0] - tx * Rk * 0.002, podCenter[1] + Rk * 0.003, Rk * 0.0072, 0, 7);
        ctx.fill();

        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(headPt[0], headPt[1], Rk * 0.0078, 0, 7);
        ctx.fill();
      });
    }});
  };

  const sp = Math.round(Rk * 0.054 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 5; cIdx++) draw4DCar(headIdx - cIdx * sp, cIdx === 0);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

/**
 * HiDPI Supersampled Sprite Renderer for the 2-Hex Arrow / S&S 4D Coaster
 */
function fourDCoasterSprite(R, mode, dir, accent, support, pFrac, scale) {
  fourDCoasterSprite._c = fourDCoasterSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#334155';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const key = [mode, dir, R, accent, sup, pQuant, sc].join('|');
  if (fourDCoasterSprite._c[key]) return fourDCoasterSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 2.40 : 3.10) * R);
  const oy = (side ? 1.70 : 2.05) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  fdDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000 }, mode);
  g.restore();

  const keys = Object.keys(fourDCoasterSprite._c);
  if (keys.length > 180) delete fourDCoasterSprite._c[keys[0]];
  return (fourDCoasterSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function draw4DCoasterSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = fourDCoasterSprite(R, 'side', 'NW-SE', o.accent || '#dc2626', o.support || '#334155', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function draw4DCoasterDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = fourDCoasterSprite(R, 'diag', d, o.accent || '#dc2626', o.support || '#334155', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function fourDCoasterFootprint(R, mode, dir) {
  const L = fdLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: draw4DCoasterSide, diag: draw4DCoasterDiag, sample: sample4DCycle };
    })(),
    advanced_wood: (() => {


/* ===== ADVANCED WOODEN COASTER (GCI style, gwisted layout, gwo hexes, static) ===== */
const GW_ACCENT='#d9342b',GW_TRAIN='#d9342b',GW_SUPPORT='#fff';
function gwShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const GW_TH=Math.PI/3;
function gwControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{z=z>0.1?0.1+(z-0.1)*1.18:z;z=z>0.06?0.06+(z-0.06)*0.5:z;C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  /* station (east end, back lane, heading west) */
  add(1.42,-0.48,0.06,0,'stA');add(1.10,-0.48,0.06);add(0.80,-0.48,0.06,0,'stB');
  /* lift along the back wall */
  add(0.55,-0.48,0.10,0,'lift0');add(0.25,-0.48,0.28);add(-0.05,-0.48,0.46);add(-0.35,-0.50,0.64);add(-0.65,-0.52,0.82);add(-0.90,-0.54,0.97);add(-1.02,-0.56,1.00,0,'lift1');
  /* crest: banked right-hand turn away from the viewer, then the first drop runs east BEHIND the lift */
  add(-1.14,-0.62,0.99);add(-1.20,-0.74,0.97);add(-1.10,-0.84,0.90,0,'crest');add(-0.95,-0.88,0.72);add(-0.78,-0.88,0.45);add(-0.55,-0.80,0.20,0,'under0');
  /* swoop UNDER the lift in a banked left, weave through the west hex (an overbanked curl that crosses back OVER its own path), then gwo airtime hills and a big descending turn home */
  add(-0.38,-0.62,0.13,0,'under1');add(-0.28,-0.40,0.13);add(-0.30,-0.10,0.16);add(-0.42,0.22,0.24);add(-0.62,0.52,0.42);add(-0.92,0.72,0.58,0,'westhill');add(-1.24,0.64,0.46);add(-1.48,0.42,0.32);add(-1.52,0.12,0.30);add(-1.32,-0.10,0.32);add(-1.05,-0.12,0.50);add(-0.75,-0.05,0.62);add(-0.40,-0.02,0.50,0,'cross');add(-0.12,0.05,0.30);
  add(0.15,0.24,0.22);add(0.40,0.40,0.55,0,'hill1');add(0.68,0.60,0.26);add(0.90,0.66,0.50,0,'hill2');
  /* descending overbanked helix on the east hex (one full left-hand turn), then the final banked turn into the station */
  for(let k=0;k<=22;k++){const t=k/22,th=(90-360*t)*Math.PI/180,r=0.34-0.02*t;add(1.05+r*Math.cos(th),0.30+r*Math.sin(th),0.52-0.32*t);}
  add(1.32,0.60,0.18);add(1.52,0.46,0.14);add(1.64,0.20,0.11);add(1.62,-0.15,0.09);add(1.52,-0.40,0.07);
  return{pts:C,tags:T};}
function gwSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n],t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function gwLayout(mode,dir){gwLayout._c=gwLayout._c||{};const key=mode+dir;if(gwLayout._c[key])return gwLayout._c[key];
  const th=mode==='side'?0:GW_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=gwControl(),raw=gwSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  /* local frames */
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  /* auto plan-curvature bank on top of the base roll */
  const out=[];
  for(let i=0;i<N;i++){const W6=5,t=T3[i],t2=T3[(i+W6)%N],t0=T3[(i-W6+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(2*W6*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-1.2,Math.min(1.2,kap*0.23))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),gw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[gw[0],gw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const hexes=mode==='side'?[[-0.866,0],[0.866,0]]:[[-0.433,-0.75],[0.433,0.75]];
  return gwLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:hexes.map(h=>[(mir?-h[0]:h[0]),h[1]]),mapV};}
/* ---- ride cycle ---- */
function gwCycle(){if(gwCycle._c)return gwCycle._c;const L=gwLayout('side','NW-SE'),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=tg.stA+5;for(let i=tg.stA;i<N;i++)if(S[i].u<=0.97){stop=i;break;}
  const O=j=>(stop+j)%N,jc=(tg.lift1-stop+N)%N,zc=S[O(jc)].Z,vl=0.34,vc=0.26,g=2.2,vs=0.10,ab=0.8,aa=0.45,v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;if(j<jc)sp=Math.min(vl,Math.sqrt(2*aa*(j+1)*ds+0.0025));
    else{const fr=(j-jc)/(N-jc),Eh=Math.max(0,vc*vc+2*g*(zc-o.Z)*(1-0.42*fr));sp=Math.max(Math.sqrt(Eh),0.34);}
    sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*(N-j)*ds));v[j]=Math.max(0.05,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.2,total=tm[N]+dwell;
  const names=[[0,tg.lift0,'Departing'],[tg.lift0,tg.lift1,'Chain lift hill'],[tg.lift1,tg.under0,'Crest and first drop'],[tg.under0,tg.cross,'Swoop under the lift'],[tg.cross,tg.hill1,'Twisting airtime'],[tg.hill1,tg.hill2+10,'Airtime hills'],[tg.hill2+10,tg.hill2+300,'Overbanked helix'],[tg.hill2+300,N,'Brake run']];
  const stateAt=i=>{for(const[a,b,n] of names)if(i>=a&&i<b)return n;return'Brake run';};
  return gwCycle._c={N,stop,total,dwell,tm,stateAt};}
function gwSample(time){const C=gwCycle(),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding'};
  const tt=t-C.dwell;let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:C.stateAt(Math.floor(head))};}

function gwBuild(R,mode,dir,accent){gwBuild._c=gwBuild._c||{};const key=[mode,dir,R,accent].join('|');if(gwBuild._c[key])return gwBuild._c[key];let ctx=null;
  const L=gwLayout(mode,dir),N=L.N,S=L.S,hw=0.0165,thk=0.014,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const line=(a,b,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();};
  const poly=(pts,fill,stroke,lw)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=0.7;ctx.stroke();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||R*0.006;ctx.stroke();}};
  const P=i=>{const o=S[(i+N)%N];return sc(o.X,o.Y,o.Z);},Gd=i=>{const o=S[(i+N)%N];return[o.X*R,0.58*o.Y*R];};
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const SB={u0:0.92,u1:1.42,v0:-0.65,v1:-0.56};   /* station platform + roof behind the track */
  const ED=S.map(o=>{const Lx=o.L,Nn=o.N,e=(s,w,n)=>sc(o.X+Lx[0]*hw*w*s+Nn[0]*n,o.Y+Lx[1]*hw*w*s+Nn[1]*n,o.Z+Lx[2]*hw*w*s+Nn[2]*n);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:sc(o.X,o.Y,o.Z),E1:e(1,1,0),E2:e(-1,1,0),R1:e(1,0.78,0.0065),R2:e(-1,0.78,0.0065),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const items=[],woodL='#d8bf94',woodD='#7a6244',lev=R*0.05;
  /* ---- lattice trestle under the whole track: ledgers (chunked so they depth-sort), posts, X-bracing ---- */
  const maxZ=Math.max(...S.map(o=>o.Z))*R,Mlev=Math.floor(maxZ/lev),CH=22,step=Math.max(3,Math.round(0.046/L.ds));
  for(let c0=0;c0<N;c0+=CH){const c1=Math.min(N,c0+CH+1);let sy=0,sz=0,n=0;for(let i=c0;i<c1;i++){const o=S[i%N];sy+=0.58*o.Y;sz+=o.Z;n++;}const kk=sy/n+sz/n*0.02-0.012;
    items.push({k:kk-0.004,f:()=>{ctx.beginPath();for(let i=c0;i<c1;i++){const q=Gd(i);i===c0?ctx.moveTo(q[0],q[1]):ctx.lineTo(q[0],q[1]);}for(let i=c1-1;i>=c0;i--){const q=Gd(i);ctx.lineTo(q[0],q[1]-S[i%N].Z*R);}ctx.closePath();ctx.fillStyle='rgba(222,200,160,0.07)';ctx.fill();}});
    items.push({k:kk,f:()=>{for(let m=1;m<=Mlev;m++){const hz=m*lev;let pen=false;ctx.beginPath();for(let i=c0;i<c1;i++){const q=Gd(i),zi=S[i%N].Z*R;if(zi>=hz+R*0.012){pen?ctx.lineTo(q[0],q[1]-hz):ctx.moveTo(q[0],q[1]-hz);pen=true;}else pen=false;}
      ctx.strokeStyle='rgba(110,86,56,.4)';ctx.lineWidth=R*0.0055;ctx.save();ctx.translate(R*0.002,R*0.0025);ctx.stroke();ctx.restore();ctx.strokeStyle=woodL;ctx.lineWidth=R*0.0045;ctx.stroke();}}});}
  for(let i=0;i<N;i+=step){const j=(i+step)%N,oi=S[i],oj=S[j],zi=oi.Z*R,zj=oj.Z*R;if(Math.max(zi,zj)<R*0.05)continue;const gi=Gd(i),gj=Gd(j);if(Math.hypot(gi[0]-gj[0],gi[1]-gj[1])>R*0.2)continue;const kk=(gi[1]+gj[1])/2+(zi+zj)/2*0.02-0.01;
    items.push({k:kk/R,f:()=>{ctx.strokeStyle=woodD;ctx.globalAlpha=0.4;ctx.lineWidth=R*0.0065;ctx.beginPath();ctx.moveTo(gi[0]+R*0.002,gi[1]+R*0.002);ctx.lineTo(gi[0]+R*0.002,gi[1]-zi+R*0.012);ctx.stroke();ctx.globalAlpha=1;line(gi,[gi[0],gi[1]-zi+R*0.012],'#d3b98e',R*0.0048);
      const lo=Math.min(zi,zj)-R*0.012,nm=Math.floor(lo/lev);for(let m=0;m<nm;m++){const za=m*lev,zb=(m+1)*lev;line([gi[0],gi[1]-za],[gj[0],gj[1]-zb],'#c9ae84',R*0.0034);line([gj[0],gj[1]-za],[gi[0],gi[1]-zb],'#c9ae84',R*0.0034);}
      const top=nm*lev;if(zj-R*0.012>top+R*0.01)line([gi[0],gi[1]-top],[gj[0],gj[1]-Math.min(zj-R*0.012,top+lev)],'#c9ae84',R*0.0034);if(zi-R*0.012>top+R*0.01)line([gj[0],gj[1]-top],[gi[0],gi[1]-Math.min(zi-R*0.012,top+lev)],'#c9ae84',R*0.0034);}});}
  /* GCI cap beams: a short lateral cap under the deck on every 4th bay, with raked outriggers down to the posts */
  for(let i=6;i<N;i+=step*3){const o=S[i];if(o.Z<0.08)continue;const lm=Math.hypot(o.L[0],0.58*o.L[1]),lu=[o.L[0]/lm,0.58*o.L[1]/lm],g=Gd(i),top=[ED[i].p[0],ED[i].p[1]+R*0.016],w=R*0.052;
    items.push({k:0.58*o.Y+o.Z*0.05-0.003,f:()=>{line([top[0]-lu[0]*w,top[1]-lu[1]*w],[top[0]+lu[0]*w,top[1]+lu[1]*w],'#b9996a',R*0.0075);[-1,1].forEach(s=>{const a=[top[0]+lu[0]*w*s,top[1]+lu[1]*w*s],b=[top[0]+lu[0]*w*0.15*s,top[1]+R*0.06];line(a,b,'#c9ae84',R*0.0034);});}});}
  /* ---- track: laminated wood deck, steel rails in the land colour ---- */
  const liftA=L.tg.lift0,liftB=L.tg.lift1,railD=gwShade(accent,-0.55);
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],o=S[i];if(o.u>SB.u0&&o.u<SB.u1&&false)continue;const key=0.58*o.Y+o.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:key,f:()=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly([ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],'#4a3322');
        poly([ei.E1,ej.E1,ej.E2,ei.E2],'#8c6a45');
        line(ei.R1,ej.R1,railD,R*0.0062);line(ei.R2,ej.R2,railD,R*0.0062);line(ei.R1,ej.R1,accent,R*0.0042);line(ei.R2,ej.R2,accent,R*0.0042);
        if(lift&&i%3===0)line(ei.E1,ei.E2,'#2a1a10',R*0.0045);}
      else{poly([ei.E1,ej.E1,ej.E2,ei.E2],'#5a3f27');line(ei.R1,ej.R1,railD,R*0.005);line(ei.R2,ej.R2,railD,R*0.005);line(ei.R1,ej.R1,gwShade(accent,-0.2),R*0.0032);line(ei.R2,ej.R2,gwShade(accent,-0.2),R*0.0032);}}});}
  /* ---- station: boarding platform and a roof (land colour) behind the track ---- */
  const face=(pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);if(n[1]+0.58*nrm[2]<=0.02)return;poly(pts3.map(p=>W(p[0],p[1],p[2])),col,gwShade(col,-0.35),R*0.005);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*bm[1]-0.03,f:()=>{const {u0,u1,v0,v1}=SB,zb=0.15,zf=0.105;
    poly([W(u0,v0,0.05),W(u1,v0,0.05),W(u1,v1,0.05),W(u0,v1,0.05)],'#cdb892','#8f7650',R*0.005);
    face([[u0,v1,0],[u1,v1,0],[u1,v1,0.05],[u0,v1,0.05]],[0,1,0],'#8f7650');
    /* back wall (wood), then posts and a sloping shed roof in the land colour */
    face([[u0,v0,0.05],[u1,v0,0.05],[u1,v0,zb],[u0,v0,zb]],[0,1,0],'#a88a63');face([[u1,v0,0.05],[u1,v1,0.05],[u1,v1,zf],[u1,v0,zb]],[1,0,0],'#8f7650');face([[u0,v0,0.05],[u0,v1,0.05],[u0,v1,zf],[u0,v0,zb]],[-1,0,0],'#8f7650');
    [u0+0.02,(u0+u1)/2,u1-0.02].forEach(u=>line(W(u,v1-0.005,0.05),W(u,v1-0.005,zf),'#a88a63',R*0.008));
    poly([W(u0-0.025,v0-0.02,zb+0.006),W(u1+0.025,v0-0.02,zb+0.006),W(u1+0.025,v1+0.035,zf),W(u0-0.025,v1+0.035,zf)],gwShade(accent,0.08),gwShade(accent,-0.35),R*0.006);
    poly([W(u0-0.025,v1+0.035,zf),W(u1+0.025,v1+0.035,zf),W(u1+0.025,v1+0.035,zf-0.02),W(u0-0.025,v1+0.035,zf-0.02)],gwShade(accent,-0.32));}});
  items.sort((a,b)=>a.k-b.k);return gwBuild._c[key]={items,L,setCtx:c=>{ctx=c;}};}

function gwCars(L,head,count){const N=L.N,spc=0.074/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function gwDrawCar(c,R,cr,col){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.031,hw2=0.023,h0=0.010,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],gwShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],gwShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],col],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],gwShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],gwShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],gwShade(col,-0.18)]];
  const vv=m=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,gwShade(fc,-0.35),R*0.003);});
  [-0.011,0.014].forEach(a=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.003);c.fillStyle='#2a1a10';c.beginPath();c.ellipse(b[0],b[1],R*0.0068,R*0.0038,0,0,7);c.fill();});});
}
function gwRender(ctx,cx,cy,R,mode,dir,o){o=o||{};const acc=o.accent||GW_ACCENT,B=gwBuild(R,mode,dir,acc),L=B.L,train=o.train||GW_TRAIN;B.setCtx(ctx);
  const cars=o.head==null?[]:gwCars(L,o.head,5).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){gwDrawCar(ctx,R,cars[ci].cr,train);ci++;}it.f();}
  while(ci<cars.length){gwDrawCar(ctx,R,cars[ci].cr,train);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Two-hex ride. (cx,cy) = midpoint of the two hex centres; R = hex radius in px. Ride only (no ground), live-animated train.
   drawGciCoasterSide(ctx,cx,cy,R,{accent,support,train,head})
   drawGciCoasterDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent,support,train,head})
   head = float sample index of the lead car (use gciCoasterSample(seconds).head), omit for no train. */
function drawGciCoasterSide(ctx,cx,cy,R,o){o=o||{};gwRender(ctx,cx,cy,R,'side','NW-SE',o);}
function drawGciCoasterDiag(ctx,cx,cy,R,o){o=o||{};gwRender(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o);}
function gciCoasterSample(t){return gwSample(t);}
const GW_COLORWAYS=[['#d9342b','#f3f0e8','#d9342b','Red rails'],['#2563eb','#f3f0e8','#1e3a8a','Blue rails'],['#16a34a','#f3f0e8','#14532d','Green rails'],['#f59e0b','#f3f0e8','#7c2d12','Amber rails'],['#7c3aed','#f3f0e8','#3b0764','Purple rails'],['#334155','#f3f0e8','#b91c1c','Charcoal rails, red train']];
const GW_BAKE={};
function bakeGciCoaster(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||GW_ACCENT,s=opts.support||GW_SUPPORT,tr=opts.train||GW_TRAIN,hd=opts.head==null?gwCycle().stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(GW_BAKE[key])return GW_BAKE[key];
  const W=Math.ceil(R*6*pr),H=Math.ceil(R*5*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE';gwRender(c,ax/pr,ay/pr,R,mode,dir,{accent:a,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return GW_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawGciCoasterBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
function gciCoasterCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=gwLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawGciCoasterSide, diag: drawGciCoasterDiag, sample: gciCoasterSample };
    })(),
    launch: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.52,ry:0.34};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.5+rnd()*((tmax||1)-0.5);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== INTAMIN BLITZ LAUNCH COASTER (2-Hex) =====
 * Modeled after Intamin Blitz Coasters (Maverick, Taron, Velocicoaster, iSpeed):
 *   1. No Lift Hill — Station Launch into Soaring Top-Hat / Launch Hump:
 *      Train boards in the open-air station, accelerates rapidly along a low LSM/LIM launch
 *      strip straight out of the station (with glowing stator fins), and rockets up into a
 *      soaring **Top-Hat / Launch Hump** (z ~ 0.96) with a steep drop and overbanked crest.
 *   2. Signature Intamin Blitz Track & Supports:
 *      Compact tubular steel backbone with closely spaced triangular/angled crosstie ribs,
 *      twin running rails, tubular steel columns with A-frame / diagonal V-bracing under
 *      high-G transitions, whippy S-bends, overbanked turns, a rounded upper-left crossover
 *      loop, and a straight magnetic fin brake run feeding back into the station.
 *   3. Single Traditional 5-Car Coaster Train:
 *      Sleek aerodynamic nose cone and 4 trailing inline cars seating two riders per row
 *      with lap-bar/vest restraints, dwelling in the station, launching briskly out of the
 *      station, running at full blitz speed through the layout, and stopping smoothly in the station.
 */

// Flags: 0 = normal, 1 = LSM launch strip, 2 = top-hat / launch hump, 3 = whippy overbank/s-bend, 4 = magnetic brake run
function buildBlitzCoasterWaypoints() {
  const W = [];
  const add = (s, v, z, bank, flag = 0) => W.push([s, v, z, bank, flag]);

  // 0..2: Open-Air Boarding Station (front-right, s = -0.06 -> +0.36 along v = +0.50)
  add(-0.06,  0.50, 0.080,  0.00, 0);
  add( 0.15,  0.50, 0.080,  0.00, 0);
  add( 0.36,  0.50, 0.080,  0.00, 0);

  // 3..5: NO LIFT HILL — STRAIGHT LSM/LIM LAUNCH ACCELERATION RUNWAY (front-right -> right)
  add( 0.62,  0.48, 0.080,  0.00, 1);
  add( 0.84,  0.42, 0.085, -0.18, 1);
  add( 0.94,  0.16, 0.110, -0.45, 1);

  // 6..11: LOW-PROFILE LAUNCH HUMP (snappy low-to-medium launch crest & whippy drop)
  add( 0.78, -0.14, 0.230, -0.60, 2);
  add( 0.50, -0.34, 0.400, -0.50, 2);
  add( 0.22, -0.48, 0.480, -0.32, 2); // Low-profile launch hump crest (z = 0.48)
  add(-0.06, -0.56, 0.420,  0.25, 2); // Snappy Blitz drop off launch hump
  add(-0.34, -0.58, 0.260,  0.60, 2);
  add(-0.62, -0.50, 0.150,  0.52, 0);

  // 12..15: Whippy Low-to-Ground S-Bend & Overbanked Left Turnaround on Far Left
  add(-0.86, -0.32, 0.115,  0.72, 3);
  add(-0.92, -0.04, 0.150,  0.85, 3);
  add(-0.76,  0.18, 0.240,  0.60, 3);
  add(-0.50,  0.14, 0.140, -0.45, 3);

  // 16..21: High-Speed Airtime Camelback & Whippy Right-Side Overbanked Turn
  add(-0.22, -0.04, 0.340, -0.35, 0);
  add( 0.08, -0.16, 0.480, -0.25, 0); // Mid-course blitz airtime hill
  add( 0.38, -0.12, 0.200, -0.68, 3);
  add( 0.68, -0.04, 0.320, -0.82, 3); // Whippy right overbanked turn
  add( 0.82, -0.30, 0.440, -0.55, 0);
  add( 0.54, -0.38, 0.250,  0.15, 0);

  // 22..31: ROUNDED UPPER-LEFT CROSSOVER LOOP & STRAIGHT BRAKE RUN INTO STATION #0
  add( 0.16, -0.14, 0.238,  0.24, 0);
  add(-0.22,  0.12, 0.242,  0.34, 0);
  add(-0.54,  0.34, 0.232,  0.46, 0); // Elevated outer-left bend
  add(-0.76,  0.14, 0.210,  0.64, 0);
  add(-0.78, -0.16, 0.185,  0.66, 0);
  add(-0.66, -0.40, 0.160,  0.52, 0); // Rounded upper-left clearing loop
  add(-0.46, -0.34, 0.138,  0.36, 0);
  add(-0.46, -0.02, 0.118,  0.20, 0);
  add(-0.56,  0.24, 0.102,  0.08, 0); // Clean underpass below elevated track
  add(-0.62,  0.46, 0.088,  0.00, 4); // Smooth entry into brake run
  add(-0.34,  0.50, 0.082,  0.00, 4); // Straight magnetic brake run -> Station #0

  return W;
}

const BLITZ_ANCHORS = buildBlitzCoasterWaypoints();

function blLayout(R, mode) {
  blLayout._c = blLayout._c || {};
  const key = mode + '|' + R;
  if (blLayout._c[key]) return blLayout._c[key];

  const side = mode === 'side';
  const N = 1120;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  const zsc = 0.94 * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  const ax = side ? [1, 0] : [0.706, 0.709];
  const lt = side ? [0, -1] : [0.706, -0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = BLITZ_ANCHORS, m = W.length, dense = [];
  const totalBankTurn = Math.PI * 2;
  const getPt = idx => {
    const wraps = Math.floor(idx / m);
    const baseIdx = ((idx % m) + m) % m;
    const pt = W[baseIdx];
    return [pt[0], pt[1], pt[2], pt[3] + wraps * totalBankTurn, pt[4]];
  };

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 32;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.05, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      const bkVal = cr(p0[3], p1[3], p2[3], p3[3]);
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        bk: bkVal,
        flag: p1[4],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    bk: dense[0].bk + totalBankTurn,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], bank = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    bank.push(A0.bk + (A1.bk - A0.bk) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-4) {
      const pW = g[(i + N - 14) % N], qW = g[(i + 14) % N];
      dx = qW[0] - pW[0];
      dy = qW[1] - pW[1];
    }
    const mLen = Math.hypot(dx, dy) || 1;
    n.push([-dy / mLen, dx / mLen]);
  }

  return (blLayout._c[key] = { N, g, z, bank, n, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Single-train launch coaster cycle profile:
// 1. Station dwell (~2.4s)
// 2. Brisk LSM launch right out of the station (no lift hill)
// 3. Full-speed Intamin Blitz layout (top-hat hump, steep drop, whippy S-bends, crossover)
// 4. Smooth magnetic brake run deceleration back into station stop
function buildBlitzCycleProfile() {
  if (buildBlitzCycleProfile._cache) return buildBlitzCycleProfile._cache;
  const L = blLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Blitz Layout';

    if (seg >= 0.0 && seg < 2.2) {
      // Smooth initial roll-out from station before LSM launch strip
      const tOut = smoothstep(1.15, 2.2, seg);
      spd = 0.22 + 0.38 * tOut;
      label = 'LSM Launch';
    } else if (flg === 1 || (seg >= 2.2 && seg < 6.0)) {
      // Punchy LSM launch acceleration straight out of station (0.65x -> 1.35x)
      const tLaunch = smoothstep(2.2, 5.8, seg);
      spd = 0.65 + 0.70 * tLaunch;
      label = 'LSM Launch';
    } else if (flg === 4 || seg >= 30.2) {
      // Magnetic brake run slowing smoothly to stop in station
      const rem = seg >= 30.2 ? (33.0 - seg) / 2.8 : (1.15 - seg) / 2.8;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.14 + 0.68 * (tBrake * tBrake);
      label = 'Brake Run';
    } else {
      // Fast Intamin Blitz layout speed with gravity boost on drops
      spd = 1.05 + 0.35 * (1 - zNorm);
      label = 'Blitz Layout';
    }

    vArr[u] = spd;
    stateArr[u] = label;
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 10.5 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.4;
  const totalSec = dwellSec + rawT[N];

  return (buildBlitzCycleProfile._cache = { N, stCenter, rawT, stateArr, dwellSec, totalSec });
}

function sampleBlitzCycle(cycleSec) {
  const C = buildBlitzCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell' };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo] };
}

function blDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#2563eb';
  const supCol  = op.support || '#e2e8f0';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const L       = blLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const hw      = R * 0.0165 * k;
  const spD     = R * 0.0155 * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i], b = L.bank[i], cb = Math.cos(b), sb = Math.sin(b);
    const lx = n[0] * cb, ly = n[1] * cb - sb;
    const dx = n[0] * sb, dy = n[1] * sb + cb;
    const R1 = [p[0] + lx * hw, p[1] + ly * hw];
    const R2 = [p[0] - lx * hw, p[1] - ly * hw];
    const SP = [p[0] + dx * spD, p[1] + dy * spD];
    ED.push({ p, R1, R2, SP, lx, ly, dx, dy });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.042, R * 0.030);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.28, y = p[1] + z * 0.14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.18)';
  ctx.lineWidth = R * 0.046 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const isLightSup = (() => {
    if (!supCol || supCol[0] !== '#') return false;
    const n = parseInt(supCol.slice(1), 16);
    const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return lum > 0.62;
  })();

  const supHi   = isLightSup ? '#ffffff' : shade(supCol, 0.30);
  const supMid  = supCol;
  const supDark = isLightSup ? '#94a3b8' : shade(supCol, -0.35);
  const spDark  = shade(accent, -0.45);
  const spMid   = accent;
  const spLight = shade(accent, 0.34);

  const drawColumn = (foot, topPt, rBase, rTop) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(foot[0] + R * 0.008 * k, foot[1] + R * 0.005 * k, rBase * 1.9, rBase * 0.85, 0, 0, 7);
    ctx.fill();
    const fw = rBase * 1.55, fh = rBase * 0.72, fz = R * 0.011 * k;
    poly([
      [foot[0] - fw, foot[1]],
      [foot[0], foot[1] + fh],
      [foot[0] + fw, foot[1]],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] - fw, foot[1] - fz]
    ], '#94a3b8');
    poly([
      [foot[0] - fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] - fh - fz]
    ], '#cbd5e1', '#64748b', R * 0.003 * k);

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const f0 = [foot[0], foot[1] - R * 0.010 * k];

    poly([
      [f0[0] - px * rBase, f0[1] - py * rBase],
      [f0[0] + px * rBase, f0[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], supMid);
    line(
      [f0[0] + px * rBase * 0.62, f0[1] + py * rBase * 0.62],
      [topPt[0] + px * rTop * 0.62, topPt[1] + py * rTop * 0.62],
      supDark, rTop * 0.72
    );
    line(
      [f0[0] - px * rBase * 0.42, f0[1] - py * rBase * 0.42],
      [topPt[0] - px * rTop * 0.42, topPt[1] - py * rTop * 0.42],
      supHi, rTop * 0.65
    );
  };

  // 2. Intamin A-Frame / V-Brace Supports under Top-Hat & Whippy Overbanks
  const bentTargets = [
    { seg: 7.4,  spread: 0.24, rCol: 0.014 },
    { seg: 9.2,  spread: 0.28, rCol: 0.016 },
    { seg: 19.2, spread: 0.22, rCol: 0.014 }
  ];

  bentTargets.forEach(bt => {
    let bestI = 0, bestDiff = 1e9;
    for (let i = 0; i < N; i++) {
      const diff = Math.abs(L.segIdx[i] - bt.seg);
      if (diff < bestDiff) { bestDiff = diff; bestI = i; }
    }
    const gPt = L.g[bestI], nVec = L.n[bestI], spPt = ED[bestI].SP;
    const spDist = R * bt.spread * k;
    const footA = [gPt[0] - nVec[0] * spDist, gPt[1] - nVec[1] * spDist];
    const footB = [gPt[0] + nVec[0] * spDist, gPt[1] + nVec[1] * spDist];
    const key = gPt[1] + L.z[bestI] * 0.05 - 0.008;

    items.push({ k: key, f: () => {
      const rB = R * bt.rCol * k;
      const rT = rB * 0.74;
      drawColumn(footA, spPt, rB, rT);
      drawColumn(footB, spPt, rB, rT);
      const mA = [footA[0] + (spPt[0] - footA[0]) * 0.56, footA[1] + (spPt[1] - footA[1]) * 0.56];
      const mB = [footB[0] + (spPt[0] - footB[0]) * 0.56, footB[1] + (spPt[1] - footB[1]) * 0.56];
      line(mA, mB, supDark, rT * 1.2);
      line(mA, mB, supHi,   rT * 0.55);
    }});
  });

  // 3. Tubular Steel Columns along Launch Strip, Top-Hat & Curves
  let acc = 0;
  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const flg = L.flagArr[i];
    const zi  = L.z[i];
    const sg  = L.segIdx[i];

    if (bentTargets.some(bt => Math.abs(sg - bt.seg) < 0.65)) continue;
    const sp = (flg === 1 ? R * 0.16 : zi > R * 0.35 ? R * 0.20 : R * 0.23) * k;
    if (acc < sp || zi < R * 0.075) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], spPt = ED[i].SP;
    const key = gPt[1] + zi * 0.05 - 0.004;

    items.push({ k: key, f: () => {
      const foot = [gPt[0] + nVec[0] * R * 0.013 * k, gPt[1] + nVec[1] * R * 0.013 * k];
      const rBase = R * (zi > R * 0.45 ? 0.015 : 0.0125) * k;
      const rTop  = rBase * 0.74;
      drawColumn(foot, spPt, rBase, rTop);
    }});
  }

  // 4. Intamin Backbone, Angled Crosstie Ribs, Twin Rails, LSM Launch Strip & Brakes
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05;

    items.push({ k: key, f: () => {
      line(ei.SP, ej.SP, spDark, R * 0.0135 * k);
      line([ei.SP[0] - R * 0.002, ei.SP[1] - R * 0.002], [ej.SP[0] - R * 0.002, ej.SP[1] - R * 0.002], spLight, R * 0.0050 * k);

      if (i % 2 === 0) {
        line(ei.SP, ei.R1, spDark,  R * 0.0052 * k);
        line(ei.SP, ei.R2, spDark,  R * 0.0052 * k);
        line(ei.SP, ei.R1, spMid,   R * 0.0034 * k);
        line(ei.SP, ei.R2, spLight, R * 0.0034 * k);
      }

      line(ei.R1, ej.R1, spDark,  R * 0.0068 * k);
      line(ei.R2, ej.R2, spDark,  R * 0.0068 * k);
      line(ei.R1, ej.R1, spMid,   R * 0.0048 * k);
      line(ei.R2, ej.R2, spMid,   R * 0.0048 * k);
      line(ei.R1, ej.R1, spLight, R * 0.0020 * k);
      line(ei.R2, ej.R2, spLight, R * 0.0020 * k);

      // LSM/LIM Launch Stator Strip (no lift hill — launches directly out of station)
      if (flg === 1) {
        line(ei.p, ej.p, '#38bdf8', R * 0.0072 * k);
        if (i % 2 === 0) {
          line(ei.R1, ei.R2, '#7dd3fc', R * 0.0045 * k);
        }
      }

      // Magnetic Brake Fins on Final Brake Run
      if (flg === 4 && i % 2 === 0) {
        line(ei.p, ej.p, '#facc15', R * 0.0065 * k);
      }
    }});
  }

  // 5. Open-Air Boarding Station
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.074, wFront = -Rk * 0.078;
  const zDeck = Rk * 0.022, zEave = Rk * 0.125, zPeak = Rk * 0.162;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#334155');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.006);
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, zDeck), pf(gx, wBack * 0.9, zEave), '#94a3b8', Rk * 0.011);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.24, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, zDeck), pf(gx, wFront * 0.9, zEave), '#cbd5e1', Rk * 0.011);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], '#cbd5e1', '#64748b', Rk * 0.006);
    poly([rB0, rF0, rM0], '#64748b');
    poly([rB1, rF1, rM1], '#94a3b8');
    poly([rM0, rM1, rF1, rF0], '#f8fafc', '#64748b', Rk * 0.007);
    line(rF0, rF1, accent, Rk * 0.011);
    line(rM0, rM1, accent, Rk * 0.009);
  }});

  // 6. Single Traditional 5-Car Coaster Train (rides above track spine)
  const drawBlitzCar = (i, isLead) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];
    const c = [p[0] - ei.dx * Rk * 0.011, p[1] - ei.dy * Rk * 0.011];
    const lx = Rk * 0.027, wy = Rk * 0.020;
    const q = (a, bb, dz) => [
      c[0] + tx * a + ei.lx * bb - ei.dx * dz,
      c[1] + ty * a + ei.ly * bb - ei.dy * dz
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.017, f: () => {
      poly([
        q(-lx, wy, 0),
        q(lx * (isLead ? 1.32 : 1.0), wy * (isLead ? 0.45 : 1.0), 0),
        q(lx * (isLead ? 1.32 : 1.0), wy * (isLead ? 0.45 : 1.0), Rk * 0.011),
        q(-lx, wy, Rk * 0.011)
      ], '#1e293b');
      poly([
        q(-lx, -wy, 0),
        q(lx * (isLead ? 1.32 : 1.0), -wy * (isLead ? 0.45 : 1.0), 0),
        q(lx * (isLead ? 1.32 : 1.0),  wy * (isLead ? 0.45 : 1.0), 0),
        q(-lx,  wy, 0)
      ], '#f8fafc', '#475569', Rk * 0.003);
      poly([
        q(lx * 0.22, -wy * 0.85, Rk * 0.002),
        q(lx * (isLead ? 1.28 : 0.92), -wy * (isLead ? 0.38 : 0.85), Rk * 0.002),
        q(lx * (isLead ? 1.28 : 0.92),  wy * (isLead ? 0.38 : 0.85), Rk * 0.002),
        q(lx * 0.22,  wy * 0.85, Rk * 0.002)
      ], isLead ? accent : shade(accent, -0.15));

      [-0.45, 0.45].forEach((d, rIdx) => {
        const torso = q(-lx * 0.12, d * wy, Rk * 0.004);
        const head  = q(-lx * 0.06, d * wy, Rk * 0.017);
        ctx.fillStyle = ['#ef4444', '#38bdf8', '#facc15', '#22c55e'][(idx + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], Rk * 0.0092, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], Rk * 0.0082, 0, 7);
        ctx.fill();
      });
    }});
  };

  const sp = Math.round(Rk * 0.052 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 5; cIdx++) drawBlitzCar(headIdx - cIdx * sp, cIdx === 0);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function blitzCoasterSprite(R, mode, dir, accent, support, pFrac, scale) {
  blitzCoasterSprite._c = blitzCoasterSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#e2e8f0';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const key = [mode, dir, R, accent, sup, pQuant, sc].join('|');
  if (blitzCoasterSprite._c[key]) return blitzCoasterSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 2.40 : 3.10) * R);
  const oy = (side ? 1.70 : 2.05) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  blDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000 }, mode);
  g.restore();

  const keys = Object.keys(blitzCoasterSprite._c);
  if (keys.length > 180) delete blitzCoasterSprite._c[keys[0]];
  return (blitzCoasterSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawBlitzCoasterSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = blitzCoasterSprite(R, 'side', 'NW-SE', o.accent || '#2563eb', o.support || '#e2e8f0', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function drawBlitzCoasterDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = blitzCoasterSprite(R, 'diag', d, o.accent || '#2563eb', o.support || '#e2e8f0', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function blitzCoasterFootprint(R, mode, dir) {
  const L = blLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: drawBlitzCoasterSide, diag: drawBlitzCoasterDiag, sample: sampleBlitzCycle };
    })(),
    hydro_launch: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.52,ry:0.34};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.5+rnd()*((tmax||1)-0.5);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== INTAMIN HYDRAULIC LAUNCH / STRATA COASTER (KINGDA KA STYLE — 2-HEX) =====
 * Modeled directly after Kingda Ka (Six Flags Great Adventure) & Top Thrill Dragster:
 *   1. Open-Air Boarding Station at front-left (s = -0.78 -> -0.50, v = +0.44).
 *   2. Straight Hydraulic Cable-Launch Runway along the front perimeter (s = -0.44 -> +0.58):
 *      - Features the signature central hydraulic catch-car slot and retractable magnetic
 *        rollback brake fins along the launch track.
 *   3. Towering Vertical Top Hat & Box-Truss Support Tower on the right (s ~ +0.84, z -> 1.18):
 *      - 90° vertical ascent into a tight rounded crest (slowing near the top!), followed by a
 *        90° vertical drop with Kingda Ka's signature 270° spiral twist, braced by a tall
 *        multi-tier steel box-truss tower with horizontal tiers, diagonal X-bracing, and
 *        a red aviation beacon at the apex.
 *   4. Soaring Second Airtime Camelback Hill across the back span (z ~ 0.44) supported by
 *      tall tubular steel columns with A-frame diagonal struts.
 *   5. Long Magnetic Fin Brake Run descending smoothly into a tight 180° turnaround loop at
 *      the far-left end feeding straight back into the boarding station.
 */

// Flags:
//   0 = normal Intamin box-truss track
//   1 = straight hydraulic launch runway (catch-car channel + retractable brake fins)
//   2 = towering vertical Top Hat (90° climb -> slow crest -> 270° spiral plunge)
//   3 = second airtime camelback hill
//   4 = final magnetic brake run
function buildKingdaKaWaypoints() {
  const W = [];
  const add = (s, v, z, bank, flag = 0) => W.push([s, v, z, bank, flag]);

  // 0..2: Open-Air Boarding Station (front-left, s = -0.78 -> -0.50, v = +0.42)
  add(-0.78,  0.42, 0.080,  0.00, 0);
  add(-0.64,  0.42, 0.080,  0.00, 0);
  add(-0.50,  0.42, 0.080,  0.00, 0);

  // 3..7: STRAIGHT HYDRAULIC LAUNCH RUNWAY (front-left -> front-right, s = -0.34 -> +0.56)
  //       Straight, level track where the hydraulic catch-car rockets the train to full speed
  add(-0.34,  0.42, 0.080,  0.00, 1);
  add(-0.12,  0.42, 0.080,  0.00, 1);
  add( 0.12,  0.42, 0.080,  0.00, 1);
  add( 0.36,  0.42, 0.080,  0.00, 1);
  add( 0.56,  0.42, 0.080,  0.00, 1);

  // 8..16: TOWERING VERTICAL TOP HAT (90° climb -> slow crest -> 270° spiral plunge)
  add( 0.72,  0.38, 0.160,  0.00, 2); // Smooth upward pull-up curve into vertical tower
  add( 0.80,  0.24, 0.560,  0.00, 2); // Vertical ascent lower
  add( 0.82,  0.14, 1.080,  0.00, 2); // Vertical ascent mid
  add( 0.82,  0.04, 1.560,  0.00, 2); // Vertical ascent upper (train decelerates sharply)
  add( 0.82, -0.08, 1.760,  0.00, 2); // TOP HAT CREST (z = 1.76 — soaring strata tower peak!)
  add( 0.82, -0.20, 1.520,  1.25, 2); // Beginning 270° spiral downward drop
  add( 0.82, -0.26, 1.020,  3.14, 2); // Mid-drop spiral (180° twist)
  add( 0.80, -0.28, 0.480,  4.71, 2); // Lower-drop spiral (270° twist)
  add( 0.68, -0.24, 0.140,  6.283, 0); // Smooth valley pull-out at base of Top Hat

  // 17..20: SOARING SECOND AIRTIME CAMELBACK HILL (Kingda Ka's signature second hill, z = 0.54)
  add( 0.44, -0.18, 0.340,  6.283, 3); // Climbing second hill
  add( 0.16, -0.14, 0.540,  6.283, 3); // Second airtime camelback crest (z = 0.54)
  add(-0.12, -0.10, 0.350,  6.283, 3); // Descending off second hill
  add(-0.38, -0.04, 0.140,  6.283, 0); // Leveling out into magnetic brake run

  // 21..26: LONG MAGNETIC FIN BRAKE RUN & 180° TURNAROUND INTO STATION #0
  add(-0.62,  0.02, 0.105,  6.283, 4); // Magnetic brake run entry
  add(-0.82,  0.08, 0.092,  6.283, 4); // Magnetic brake run mid
  add(-0.94,  0.18, 0.085,  6.283 + 0.25, 4); // Left turnaround entry
  add(-0.96,  0.32, 0.082,  6.283 + 0.32, 0); // Left 180° turnaround apex
  add(-0.88,  0.41, 0.080,  6.283 + 0.12, 0); // Collinear alignment into Station #0

  return W;
}

const KINGDA_ANCHORS = buildKingdaKaWaypoints();

function kkLayout(R, mode) {
  kkLayout._c = kkLayout._c || {};
  const key = mode + '|' + R;
  if (kkLayout._c[key]) return kkLayout._c[key];

  const side = mode === 'side';
  const N = 1120;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  const zsc = 0.94 * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  // In diagonal mode, orient the main longitudinal axis (+u) from the near lower hex
  // toward the far upper hex so the boarding station sits on the near tile and the
  // towering vertical Top Hat sits on the far tile.
  const ax = side ? [1, 0] : [-0.706, -0.709];
  const lt = side ? [0, -1] : [-0.706, 0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = KINGDA_ANCHORS, m = W.length, dense = [];
  const totalBankTurn = Math.PI * 2;
  const getPt = idx => {
    const wraps = Math.floor(idx / m);
    const baseIdx = ((idx % m) + m) % m;
    const pt = W[baseIdx];
    return [pt[0], pt[1], pt[2], pt[3] + wraps * totalBankTurn, pt[4]];
  };

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const subSteps = 32;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.05, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      const bkVal = cr(p0[3], p1[3], p2[3], p3[3]);
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        bk: bkVal,
        flag: p1[4],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    bk: dense[0].bk + totalBankTurn,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], bank = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    bank.push(A0.bk + (A1.bk - A0.bk) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-4) {
      const pW = g[(i + N - 14) % N], qW = g[(i + 14) % N];
      dx = qW[0] - pW[0];
      dy = qW[1] - pW[1];
    }
    const mLen = Math.hypot(dx, dy) || 1;
    n.push([-dy / mLen, dx / mLen]);
  }

  return (kkLayout._c[key] = { N, g, z, bank, n, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Authentic Kingda Ka Physics & Kinematics Profile:
//   1. Station Dwell (~2.2s)
//   2. Hydraulic Launch: Rockets down the straight launch track (accelerates rapidly to 1.65x)
//   3. Vertical Climb: Decelerates sharply against gravity as it climbs the 90° tower
//   4. Top Hat Crest: Crawls slowly over the apex (0.20x speed — signature Kingda Ka hangtime!)
//   5. 270° Spiral Plunge: Accelerates rapidly down the vertical drop to 1.60x
//   6. Second Camelback Hill: Crests the airtime hill smoothly and speeds down into the brakes
//   7. Magnetic Brake Run: Decelerates smoothly after the hill and glides into the station
function buildKingdaCycleProfile() {
  if (buildKingdaCycleProfile._cache) return buildKingdaCycleProfile._cache;
  const L = kkLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Airtime Hill';

    if (seg >= 0.0 && seg < 2.6) {
      // Rolling out of station onto hydraulic launch strip
      const tOut = smoothstep(1.15, 2.6, seg);
      spd = 0.24 + 0.30 * tOut;
      label = 'Hydraulic Launch!';
    } else if (flg === 1 || (seg >= 2.6 && seg < 7.8)) {
      // Straight Hydraulic Launch: Explosive acceleration to 1.68x at base of tower
      const tLaunch = smoothstep(2.6, 7.6, seg);
      spd = 0.54 + 1.14 * (tLaunch * tLaunch);
      label = 'Hydraulic Launch!';
    } else if (seg >= 7.8 && seg < 11.4) {
      // Climbing 90° Vertical Top Hat: Gravity slows train sharply as height increases
      const tClimb = smoothstep(7.8, 11.4, seg);
      spd = 1.68 - 1.46 * Math.pow(tClimb, 0.85);
      label = 'Climbing Top Hat';
    } else if (seg >= 11.4 && seg < 12.6) {
      // Slowly going over the top of the Top Hat (0.20x hangtime crest!)
      spd = 0.20;
      label = 'Top Hat Crest';
    } else if (seg >= 12.6 && seg < 16.5) {
      // Speeding up going down the 270° spiral plunge
      const tDrop = smoothstep(12.6, 16.2, seg);
      spd = 0.22 + 1.42 * (tDrop * tDrop);
      label = '270° Spiral Drop!';
    } else if (flg === 3 || (seg >= 16.5 && seg < 20.5)) {
      // Soaring over the second camelback hill & speeding down the back side
      spd = 1.48 - 0.65 * (zNorm * 2.1);
      spd = Math.max(0.75, spd);
      label = 'Airtime Hill';
    } else if (flg === 4 || seg >= 20.5) {
      // Braking after the hill and gliding around turnaround into station
      const rem = seg >= 20.5 ? (26.0 - seg) / 5.5 : (1.15 - seg) / 5.5;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.18 + 0.95 * (tBrake * tBrake);
      label = 'Magnetic Brakes';
    }

    vArr[u] = Math.max(0.16, spd);
    stateArr[u] = label;
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 10.5 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.2;
  const totalSec = dwellSec + rawT[N];

  return (buildKingdaCycleProfile._cache = { N, stCenter, rawT, stateArr, dwellSec, totalSec });
}

function sampleKingdaCycle(cycleSec) {
  const C = buildKingdaCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell' };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo] };
}

function kkDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#22c55e';
  const supCol  = op.support || '#0d9488';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const L       = kkLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const hw      = R * 0.0165 * k;
  const spD     = R * 0.0175 * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.55; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.006; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i], b = L.bank[i], cb = Math.cos(b), sb = Math.sin(b);
    const lx = n[0] * cb, ly = n[1] * cb - sb;
    const dx = n[0] * sb, dy = n[1] * sb + cb;
    const R1 = [p[0] + lx * hw, p[1] + ly * hw];
    const R2 = [p[0] - lx * hw, p[1] - ly * hw];
    const SP = [p[0] + dx * spD, p[1] + dy * spD];
    ED.push({ p, R1, R2, SP, lx, ly, dx, dy });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.042, R * 0.030);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.24, y = p[1] + z * 0.12; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.18)';
  ctx.lineWidth = R * 0.046 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const supHi   = shade(supCol, 0.30);
  const supMid  = supCol;
  const supDark = shade(supCol, -0.36);
  const hillCol = '#334155'; // Signature dark charcoal columns on the second airtime hill (like Kingda Ka)
  const spDark  = shade(accent, -0.45);
  const spMid   = accent;
  const spLight = shade(accent, 0.34);

  const drawColumn = (foot, topPt, rBase, rTop, colBase = supMid, colHi = supHi, colDark = supDark) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(foot[0] + R * 0.008 * k, foot[1] + R * 0.005 * k, rBase * 1.9, rBase * 0.85, 0, 0, 7);
    ctx.fill();
    const fw = rBase * 1.55, fh = rBase * 0.72, fz = R * 0.011 * k;
    poly([
      [foot[0] - fw, foot[1]],
      [foot[0], foot[1] + fh],
      [foot[0] + fw, foot[1]],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] - fw, foot[1] - fz]
    ], '#94a3b8');
    poly([
      [foot[0] - fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] - fh - fz]
    ], '#cbd5e1', '#64748b', R * 0.003 * k);

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const f0 = [foot[0], foot[1] - R * 0.010 * k];

    poly([
      [f0[0] - px * rBase, f0[1] - py * rBase],
      [f0[0] + px * rBase, f0[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], colBase);
    line(
      [f0[0] + px * rBase * 0.62, f0[1] + py * rBase * 0.62],
      [topPt[0] + px * rTop * 0.62, topPt[1] + py * rTop * 0.62],
      colDark, rTop * 0.72
    );
    line(
      [f0[0] - px * rBase * 0.42, f0[1] - py * rBase * 0.42],
      [topPt[0] - px * rTop * 0.42, topPt[1] - py * rTop * 0.42],
      colHi, rTop * 0.65
    );
  };

  // =========================================================================
  // 2. SIGNATURE MULTI-TIER BOX-TRUSS TOP HAT TOWER (KINGDA KA STYLE)
  // =========================================================================
  let topI = 0, maxZ = -1;
  for (let i = 0; i < N; i++) {
    if (L.z[i] > maxZ) { maxZ = L.z[i]; topI = i; }
  }
  const topGPt = L.g[topI];
  const topTrackPt = P(topI);
  const towerSpread = R * 0.088 * k;
  const towerDepth  = R * 0.036 * k;

  // 4-leg box-truss footprint centered directly beneath the Top Hat
  const tFootFL = [topGPt[0] - L.ax[0] * towerDepth - L.lt[0] * towerSpread, topGPt[1] - L.ax[1] * towerDepth - L.lt[1] * towerSpread];
  const tFootFR = [topGPt[0] + L.ax[0] * towerDepth - L.lt[0] * towerSpread, topGPt[1] + L.ax[1] * towerDepth - L.lt[1] * towerSpread];
  const tFootBL = [topGPt[0] - L.ax[0] * towerDepth + L.lt[0] * towerSpread, topGPt[1] - L.ax[1] * towerDepth + L.lt[1] * towerSpread];
  const tFootBR = [topGPt[0] + L.ax[0] * towerDepth + L.lt[0] * towerSpread, topGPt[1] + L.ax[1] * towerDepth + L.lt[1] * towerSpread];

  const towerH = maxZ * 0.94;
  const tTopFL = [tFootFL[0], tFootFL[1] - towerH];
  const tTopFR = [tFootFR[0], tFootFR[1] - towerH];
  const tTopBL = [tFootBL[0], tFootBL[1] - towerH];
  const tTopBR = [tFootBR[0], tFootBR[1] - towerH];

  items.push({ k: topGPt[1] + maxZ * 0.05 - 0.012, f: () => {
    const rLeg = R * 0.0105 * k;
    // Back legs
    drawColumn(tFootBL, tTopBL, rLeg, rLeg * 0.85, supDark, supMid, supDark);
    drawColumn(tFootBR, tTopBR, rLeg, rLeg * 0.85, supDark, supMid, supDark);

    // 10 Horizontal Lattice Tiers + Diagonal X-Bracing + Central Elevator Core
    const tiers = 10;
    for (let t = 0; t < tiers; t++) {
      const f0 = t / tiers;
      const f1 = (t + 1) / tiers;
      const lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

      const fl0 = lerp(tFootFL, tTopFL, f0), fr0 = lerp(tFootFR, tTopFR, f0);
      const bl0 = lerp(tFootBL, tTopBL, f0), br0 = lerp(tFootBR, tTopBR, f0);
      const fl1 = lerp(tFootFL, tTopFL, f1), fr1 = lerp(tFootFR, tTopFR, f1);
      const bl1 = lerp(tFootBL, tTopBL, f1), br1 = lerp(tFootBR, tTopBR, f1);

      // Diagonal X-bracing on back and front bays
      line(bl0, br1, supDark, rLeg * 0.45);
      line(br0, bl1, supDark, rLeg * 0.45);
      line(fl0, br1, supDark, rLeg * 0.42);
      line(bl0, fr1, supDark, rLeg * 0.42);
      line(fl0, fr1, supMid,  rLeg * 0.50);
      line(fr0, fl1, supHi,   rLeg * 0.50);

      // Horizontal perimeter ring girders at each tier
      line(bl1, br1, supDark, rLeg * 0.65);
      line(fl1, bl1, supMid,  rLeg * 0.65);
      line(fr1, br1, supMid,  rLeg * 0.65);
      line(fl1, fr1, supHi,   rLeg * 0.72);
    }

    // Central vertical lattice mast & red aviation beacon above the Top Hat crest
    const coreBase = [topGPt[0], topGPt[1]];
    const coreTop  = [topTrackPt[0], topTrackPt[1] - R * 0.055 * k];
    line(coreBase, coreTop, '#cbd5e1', rLeg * 0.55);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(coreTop[0], coreTop[1], R * 0.0085 * k, 0, 7);
    ctx.fill();

    // Front legs & lateral tie-arms bracing the ascending & descending Top Hat track
    drawColumn(tFootFL, tTopFL, rLeg, rLeg * 0.85, supMid, supHi, supDark);
    drawColumn(tFootFR, tTopFR, rLeg, rLeg * 0.85, supMid, supHi, supDark);
    line(tTopFL, [topTrackPt[0] - L.lt[0] * R * 0.055 * k, topTrackPt[1] + R * 0.05 * k], supHi, rLeg * 0.65);
    line(tTopFR, [topTrackPt[0] + L.lt[0] * R * 0.055 * k, topTrackPt[1] + R * 0.05 * k], supHi, rLeg * 0.65);
  }});

  // =========================================================================
  // 3. SECOND AIRTIME CAMELBACK HILL SUPPORTS (CHARCOAL COLUMNS & A-FRAMES)
  // =========================================================================
  let acc = 0;
  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const flg = L.flagArr[i];
    const zi  = L.z[i];

    // Skip vertical Top Hat legs (handled by the box-truss tower above)
    if (flg === 2 && zi > R * 0.16) continue;

    const sp = (flg === 1 ? R * 0.15 : flg === 3 ? R * 0.18 : R * 0.22) * k;
    if (acc < sp || zi < R * 0.072) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], spPt = ED[i].SP;
    const key = gPt[1] + zi * 0.05 - 0.004;
    const isHill = flg === 3 || zi > R * 0.18;

    items.push({ k: key, f: () => {
      const foot = [gPt[0] + nVec[0] * R * 0.012 * k, gPt[1] + nVec[1] * R * 0.012 * k];
      const rBase = R * (isHill ? 0.0135 : 0.011) * k;
      const rTop  = rBase * 0.74;

      if (isHill) {
        // Dark charcoal columns + angled A-frame diagonal brace like Kingda Ka's second hill
        drawColumn(foot, spPt, rBase, rTop, hillCol, '#64748b', '#0f172a');
        if (zi > R * 0.24) {
          const braceFoot = [foot[0] - L.ax[0] * R * 0.09 * k, foot[1] - L.ax[1] * R * 0.09 * k];
          const midCol = [foot[0] + (spPt[0] - foot[0]) * 0.62, foot[1] + (spPt[1] - foot[1]) * 0.62];
          line(braceFoot, midCol, '#1e293b', rTop * 1.15);
          line(braceFoot, midCol, '#475569', rTop * 0.45);
        }
      } else {
        drawColumn(foot, spPt, rBase, rTop, supMid, supHi, supDark);
      }
    }});
  }

  // =========================================================================
  // 4. INTAMIN TRIANGULAR BOX-TRUSS TRACK, HYDRAULIC LAUNCH & BRAKE FINS
  // =========================================================================
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.05;

    items.push({ k: key, f: () => {
      // Bottom backbone tube
      line(ei.SP, ej.SP, spDark, R * 0.0125 * k);
      line([ei.SP[0] - R * 0.0018, ei.SP[1] - R * 0.0018], [ej.SP[0] - R * 0.0018, ej.SP[1] - R * 0.0018], spLight, R * 0.0046 * k);

      // Closely-spaced Intamin triangular crosstie web ribs
      if (i % 2 === 0) {
        line(ei.SP, ei.R1, spDark,  R * 0.0048 * k);
        line(ei.SP, ei.R2, spDark,  R * 0.0048 * k);
        line(ei.SP, ei.R1, spMid,   R * 0.0032 * k);
        line(ei.SP, ei.R2, spLight, R * 0.0032 * k);
      }

      // Twin tubular running rails
      line(ei.R1, ej.R1, spDark,  R * 0.0066 * k);
      line(ei.R2, ej.R2, spDark,  R * 0.0066 * k);
      line(ei.R1, ej.R1, spMid,   R * 0.0046 * k);
      line(ei.R2, ej.R2, spMid,   R * 0.0046 * k);
      line(ei.R1, ej.R1, spLight, R * 0.0020 * k);
      line(ei.R2, ej.R2, spLight, R * 0.0020 * k);

      // Straight Hydraulic Launch Runway (central cable trough + cyan/teal retractable brake fins)
      if (flg === 1) {
        line(ei.p, ej.p, '#0f172a', R * 0.0062 * k);
        if (i % 2 === 0) {
          line(ei.R1, ei.R2, '#06b6d4', R * 0.0042 * k);
        }
      }

      // Final Magnetic Fin Brake Run (after second hill)
      if (flg === 4 && i % 2 === 0) {
        line(ei.p, ej.p, '#facc15', R * 0.0065 * k);
      }
    }});
  }

  // =========================================================================
  // 5. OPEN-AIR BOARDING STATION (FRONT-LEFT)
  // =========================================================================
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.074, wFront = -Rk * 0.078;
  const zDeck = Rk * 0.022, zEave = Rk * 0.125, zPeak = Rk * 0.162;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], '#334155');
    poly([dB0, dB1, dF1, dF0], '#e2e8f0', '#64748b', Rk * 0.006);
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, zDeck), pf(gx, wBack * 0.9, zEave), '#94a3b8', Rk * 0.011);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.24, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, zDeck), pf(gx, wFront * 0.9, zEave), '#cbd5e1', Rk * 0.011);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], '#cbd5e1', '#64748b', Rk * 0.006);
    poly([rB0, rF0, rM0], '#64748b');
    poly([rB1, rF1, rM1], '#94a3b8');
    poly([rM0, rM1, rF1, rF0], '#f8fafc', '#64748b', Rk * 0.007);
    line(rF0, rF1, accent, Rk * 0.011);
    line(rM0, rM1, accent, Rk * 0.009);
  }});

  // =========================================================================
  // 6. SINGLE 5-CAR INTAMIN HYDRAULIC ROCKET TRAIN
  // =========================================================================
  const drawRocketCar = (i, isLead) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];
    const c = [p[0] - ei.dx * Rk * 0.011, p[1] - ei.dy * Rk * 0.011];
    const lx = Rk * 0.027, wy = Rk * 0.020;
    const q = (a, bb, dz) => [
      c[0] + tx * a + ei.lx * bb - ei.dx * dz,
      c[1] + ty * a + ei.ly * bb - ei.dy * dz
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.017, f: () => {
      poly([
        q(-lx, wy, 0),
        q(lx * (isLead ? 1.36 : 1.0), wy * (isLead ? 0.42 : 1.0), 0),
        q(lx * (isLead ? 1.36 : 1.0), wy * (isLead ? 0.42 : 1.0), Rk * 0.011),
        q(-lx, wy, Rk * 0.011)
      ], '#1e293b');
      poly([
        q(-lx, -wy, 0),
        q(lx * (isLead ? 1.36 : 1.0), -wy * (isLead ? 0.42 : 1.0), 0),
        q(lx * (isLead ? 1.36 : 1.0),  wy * (isLead ? 0.42 : 1.0), 0),
        q(-lx,  wy, 0)
      ], '#f8fafc', '#475569', Rk * 0.003);
      poly([
        q(lx * 0.22, -wy * 0.85, Rk * 0.002),
        q(lx * (isLead ? 1.32 : 0.92), -wy * (isLead ? 0.36 : 0.85), Rk * 0.002),
        q(lx * (isLead ? 1.32 : 0.92),  wy * (isLead ? 0.36 : 0.85), Rk * 0.002),
        q(lx * 0.22,  wy * 0.85, Rk * 0.002)
      ], isLead ? accent : shade(accent, -0.15));

      [-0.45, 0.45].forEach((d, rIdx) => {
        const torso = q(-lx * 0.12, d * wy, Rk * 0.004);
        const head  = q(-lx * 0.06, d * wy, Rk * 0.017);
        ctx.fillStyle = ['#f97316', '#38bdf8', '#facc15', '#ef4444'][(idx + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], Rk * 0.0092, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], Rk * 0.0082, 0, 7);
        ctx.fill();
      });
    }});
  };

  const sp = Math.round(Rk * 0.052 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 5; cIdx++) drawRocketCar(headIdx - cIdx * sp, cIdx === 0);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function kingdaCoasterSprite(R, mode, dir, accent, support, pFrac, scale) {
  kingdaCoasterSprite._c = kingdaCoasterSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#0d9488';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const key = [mode, dir, R, accent, sup, pQuant, sc].join('|');
  if (kingdaCoasterSprite._c[key]) return kingdaCoasterSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 3.00 : 3.65) * R);
  const oy = (side ? 2.30 : 2.60) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  kkDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000 }, mode);
  g.restore();

  const keys = Object.keys(kingdaCoasterSprite._c);
  if (keys.length > 180) delete kingdaCoasterSprite._c[keys[0]];
  return (kingdaCoasterSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawKingdaCoasterSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = kingdaCoasterSprite(R, 'side', 'NW-SE', o.accent || '#22c55e', o.support || '#0d9488', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function drawKingdaCoasterDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = kingdaCoasterSprite(R, 'diag', d, o.accent || '#22c55e', o.support || '#0d9488', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function kingdaCoasterFootprint(R, mode, dir) {
  const L = kkLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: drawKingdaCoasterSide, diag: drawKingdaCoasterDiag, sample: sampleKingdaCycle };
    })(),
    steel_hybrid: (() => {

/* ===== THEME PACK CORE ===== */
// Deterministic seeded PRNG (Mulberry32) for consistent scenery layout
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

// Adjust hex color brightness by a fractional amount (-1 to +1)
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.54,ry:0.35};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.52+rnd()*((tmax||1)-0.52);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== RMC HYBRID I-BOX COASTER (2-HEX) ===== */
// Define 30 spline control anchors [s, v, z, bankRad, flag] across the 2-hex circuit
function buildRMCHybridWaypoints() {
  const W = [];
  const add = (s, v, z, bk = 0, flag = 0) => W.push([s, v, z, bk, flag]);

  // 0..2: Wooden Boarding Station (front-left)
  add(-0.84,  0.44, 0.080,  0.00, 0);
  add(-0.67,  0.44, 0.080,  0.00, 0);
  add(-0.50,  0.44, 0.080,  0.00, 0);

  // 3..6: Steep RMC Chain Lift Hill (rising to z = 0.84)
  add(-0.36,  0.34, 0.140,  0.00, 1);
  add(-0.18,  0.16, 0.400,  0.00, 1);
  add( 0.00, -0.02, 0.660,  0.00, 1);
  add( 0.16, -0.18, 0.840,  0.05, 1);

  // 7..11: Near-Vertical Twisted First Drop & Outward-Banked Wave Turn (Right Hex)
  add( 0.34, -0.32, 0.720,  0.22, 2);
  add( 0.56, -0.38, 0.280, -0.35, 2);
  add( 0.80, -0.26, 0.140, -0.62, 2);
  add( 0.92,  0.02, 0.380, -0.74, 2);
  add( 0.78,  0.32, 0.175,  0.48, 2);

  // 12..15: Inverted Zero-G Stall / Barrel Roll over Center
  add( 0.48,  0.38, 0.240,  1.15, 3);
  add( 0.26,  0.16, 0.460,  2.35, 3);
  add( 0.06, -0.08, 0.560,  3.14, 3);
  add(-0.16, -0.26, 0.360,  4.85, 3);

  // 16..27: Tangled, Twisted, Winding Second Half
  add(-0.44, -0.44, 0.220,  6.28 + 0.78, 3);
  add(-0.74, -0.34, 0.320,  6.28 - 0.52, 3);
  add(-0.88, -0.10, 0.155,  6.28 + 0.72, 3);
  add(-0.62,  0.08, 0.210,  6.28 - 0.65, 3);
  add(-0.28, -0.02, 0.300,  6.28 + 0.45, 3);
  add( 0.08,  0.16, 0.150,  6.28 - 0.70, 3);
  add( 0.38,  0.10, 0.260,  6.28 + 0.82, 3);
  add( 0.18, -0.24, 0.165,  6.28 - 0.58, 3);
  add(-0.14, -0.36, 0.230,  6.28 + 0.64, 3);
  add(-0.52, -0.18, 0.145,  6.28 - 0.68, 3);
  add(-0.86,  0.08, 0.165,  6.28 + 0.74, 3);

  // 28..29: Straight Magnetic Brake Run -> Station #0
  add(-0.92,  0.26, 0.095,  6.28, 4);
  add(-0.89,  0.38, 0.082,  6.28, 4);

  return W;
}

const RMC_ANCHORS = buildRMCHybridWaypoints();

// Interpolate Catmull-Rom spline into N uniform arc-length samples for side or diag view
function rmcLayout(R, mode) {
  rmcLayout._c = rmcLayout._c || {};
  const key = mode + '|' + R;
  if (rmcLayout._c[key]) return rmcLayout._c[key];

  const side = mode === 'side';
  const N = 1350;
  const A = side ? 1.44 * R : 1.02 * R;
  const B = side ? 0.48 * R : 0.36 * R;
  const zsc = (side ? 0.56 : 0.94) * Math.min(1.05, A / (1.44 * R) + 0.08);
  const k = side ? 1.0 : 0.90;
  const ax = side ? [1, 0] : [0.706, 0.709];
  const lt = side ? [0, -1] : [0.706, -0.709];
  const hexes = side ? [[-0.866 * R, 0], [0.866 * R, 0]] : [[-0.433 * R, -0.435 * R], [0.433 * R, 0.435 * R]];

  const W = RMC_ANCHORS, m = W.length, dense = [];
  const getPt = idx => W[((idx % m) + m) % m];

  for (let i = 0; i < m; i++) {
    const p0 = getPt(i - 1), p1 = getPt(i), p2 = getPt(i + 1), p3 = getPt(i + 2);
    const b0 = p0[3] - (i === 0 ? Math.PI * 2 : 0);
    const b1 = p1[3];
    const b2 = p2[3] + (i === m - 1 ? Math.PI * 2 : 0);
    const b3 = p3[3] + (i >= m - 2 ? Math.PI * 2 : 0);
    const subSteps = 34;

    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const uVal = cr(p0[0], p1[0], p2[0], p3[0]) * A;
      const vVal = -cr(p0[1], p1[1], p2[1], p3[1]) * B;
      const zVal = Math.max(0.06, cr(p0[2], p1[2], p2[2], p3[2])) * zsc * R;
      dense.push({
        gx: ax[0] * uVal + lt[0] * vVal,
        gy: ax[1] * uVal + lt[1] * vVal,
        z: zVal,
        bk: cr(b0, b1, b2, b3),
        flag: p1[4],
        seg: i + t
      });
    }
  }

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, (dense[i].z - dense[i - 1].z) * 0.72));
  }
  const last = dense[dense.length - 1];
  const Lt = cum[cum.length - 1] + Math.hypot(dense[0].gx - last.gx, dense[0].gy - last.gy, (dense[0].z - last.z) * 0.72);
  dense.push({
    gx: dense[0].gx,
    gy: dense[0].gy,
    z: dense[0].z,
    bk: Math.PI * 2,
    flag: dense[0].flag,
    seg: m
  });
  cum.push(Lt);

  const g = [], z = [], bk = [], flagArr = [], segIdx = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    bk.push(A0.bk + (A1.bk - A0.bk) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
  }

  const n = [];
  for (let i = 0; i < N; i++) {
    const p = g[(i + N - 2) % N], q = g[(i + 2) % N];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const mLen = Math.hypot(dx, dy) || 1;
    dx /= mLen; dy /= mLen;
    n.push([-dy, dx]);
  }

  return (rmcLayout._c[key] = { N, g, z, n, bk, flagArr, segIdx, hexes, Lt, k, ds: Lt / N, lt, ax, A, B, zsc });
}

// Build time-to-phase lookup table with station dwell, dispatch, chain lift, drop, elements & brakes
function buildRMCCycleProfile() {
  if (buildRMCCycleProfile._cache) return buildRMCCycleProfile._cache;
  const L = rmcLayout(100, 'side');
  const N = L.N;
  const zMax = Math.max(...L.z);
  const zMin = Math.min(...L.z);

  let stCenter = 0, bestStDiff = 1e9;
  for (let i = 0; i < N; i++) {
    const d = Math.abs(L.segIdx[i] - 1.15);
    if (d < bestStDiff) { bestStDiff = d; stCenter = i; }
  }

  const vArr = new Float64Array(N);
  const stateArr = new Array(N);
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / ((e1 - e0) || 1)));
    return t * t * (3 - 2 * t);
  };

  for (let u = 0; u < N; u++) {
    const idx = (stCenter + u) % N;
    const seg = L.segIdx[idx];
    const flg = L.flagArr[idx];
    const zNorm = (L.z[idx] - zMin) / ((zMax - zMin) || 1);

    let spd = 1.0;
    let label = 'Twisted Winding Finale';

    if (seg >= 0.0 && seg < 2.8) {
      const tOut = smoothstep(1.15, 2.8, seg);
      spd = 0.22 + 0.14 * tOut;
      label = 'Dispatching';
    } else if (flg === 1 || (seg >= 2.8 && seg < 6.8)) {
      spd = 0.30;
      label = 'Chain Lift';
    } else if (seg >= 6.8 && seg < 9.8) {
      spd = 1.08 + 0.44 * (1 - zNorm);
      label = 'Steep First Drop!';
    } else if (seg >= 9.8 && seg < 12.2) {
      spd = 1.12 + 0.24 * (1 - zNorm);
      label = 'Outward-Banked Wave';
    } else if (seg >= 12.2 && seg < 15.6) {
      spd = 0.90 + 0.22 * (1 - zNorm);
      label = 'Zero-G Stall!';
    } else if (flg === 4 || seg >= 26.8) {
      const rem = seg >= 26.8 ? (29.0 - seg) / 2.2 : (1.15 - seg) / 2.2;
      const tBrake = Math.max(0, Math.min(1, rem));
      spd = 0.16 + 0.72 * (tBrake * tBrake);
      label = 'Magnetic Brakes';
    } else {
      spd = 1.02 + 0.34 * (1 - zNorm);
      label = 'Twisted Winding Finale';
    }

    vArr[u] = Math.max(0.15, spd);
    stateArr[u] = label;
  }

  const rawT = new Float64Array(N + 1);
  for (let u = 0; u < N; u++) {
    rawT[u + 1] = rawT[u] + (1 / N) / vArr[u];
  }
  const motionScale = 14.2 / rawT[N];
  for (let u = 0; u <= N; u++) rawT[u] *= motionScale;

  const dwellSec = 2.4;
  const totalSec = dwellSec + rawT[N];

  return (buildRMCCycleProfile._cache = { N, stCenter, rawT, vArr, stateArr, dwellSec, totalSec });
}

function sampleRMCCycle(cycleSec) {
  const C = buildRMCCycleProfile();
  const t = ((cycleSec % C.totalSec) + C.totalSec) % C.totalSec;
  if (t < C.dwellSec) {
    return { phase: C.stCenter / C.N, state: 'Boarded / Dwell', speed: 0 };
  }
  const tm = t - C.dwellSec;
  let lo = 0, hi = C.N;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (C.rawT[mid] <= tm) lo = mid;
    else hi = mid;
  }
  const span = (C.rawT[lo + 1] - C.rawT[lo]) || 1;
  const frac = (tm - C.rawT[lo]) / span;
  const uPos = (lo + frac) % C.N;
  const idx = (C.stCenter + uPos) % C.N;
  return { phase: idx / C.N, state: C.stateArr[lo], speed: C.vArr[lo] };
}

// Render RMC Hybrid track, thick multi-tiered timber bents/bracing, station & 5-car train
function rmcDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#dc2626';
  const woodCol = op.support || '#c89658';
  const fl      = op.flip ? -1 : 1;
  const pFrac   = typeof op.phase === 'number' ? op.phase : 0;
  const L       = rmcLayout(R, mode), N = L.N, k = L.k, Rk = R * k;
  const side    = mode === 'side';
  const hw      = R * 0.0185 * k;
  const spD     = R * (side ? 0.0145 : 0.018) * k;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.65; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.007; ctx.stroke(); }
  };
  const P = i => { i = (i + N) % N; return [L.g[i][0], L.g[i][1] - L.z[i]]; };

  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i), n = L.n[i], bk = L.bk[i];
    const cb = Math.cos(bk), sb = Math.sin(bk);
    const lx = n[0] * cb, ly = n[1] * cb - sb;
    const ux = -n[0] * sb, uy = -n[1] * sb - cb;
    const R1 = [p[0] + lx * hw, p[1] + ly * hw];
    const R2 = [p[0] - lx * hw, p[1] - ly * hw];
    const SP = [p[0] - ux * spD, p[1] - uy * spD];
    const W1 = [SP[0] + lx * hw * 1.24, SP[1] + ly * hw * 1.24];
    const W2 = [SP[0] - lx * hw * 1.24, SP[1] - ly * hw * 1.24];
    ED.push({ p, R1, R2, SP, W1, W2, lx, ly, ux, uy, cb });
  }

  // 1. Soft Ground Shadow
  ctx.save();
  ctx.translate(fl * R * 0.044, R * 0.032);
  ctx.beginPath();
  L.g.forEach((p, i) => { const z = L.z[i], x = p[0] + fl * z * 0.28, y = p[1] + z * 0.14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(12, 20, 32, 0.24)';
  ctx.lineWidth = R * 0.060 * k;
  ctx.stroke();
  ctx.restore();

  const items = [];
  const woodHi   = shade(woodCol, 0.30);
  const woodMid  = woodCol;
  const woodDark = shade(woodCol, -0.38);
  const woodDeep = shade(woodCol, -0.58);

  const railDark  = shade(accent, -0.44);
  const railMid   = accent;
  const railLight = shade(accent, 0.36);

  // 2. Heavy Multi-Tiered Wooden Timber Bents & X-Braced Ledger Grid
  const bents = [];
  let acc = 0;
  const minZBent = R * (side ? 0.034 : 0.062);

  for (let i = 0; i < N; i++) {
    acc += L.ds;
    const zi = L.z[i];
    const sg = L.segIdx[i];

    if (sg < 2.2 || sg > 28.4) continue;

    const sp = (zi > R * 0.30 ? R * 0.082 : R * 0.108) * k;
    if (acc < sp || zi < minZBent) continue;
    acc = 0;

    const gPt = L.g[i], nVec = L.n[i], ei = ED[i];
    const zFrac = Math.min(1, zi / (R * 0.72));
    const topHalf = hw * 1.32;
    const baseHalf = topHalf + R * (0.036 + 0.165 * zFrac) * k;

    const footL = [gPt[0] - nVec[0] * baseHalf, gPt[1] - nVec[1] * baseHalf];
    const footR = [gPt[0] + nVec[0] * baseHalf, gPt[1] + nVec[1] * baseHalf];
    const topL  = [ei.SP[0] - nVec[0] * topHalf, ei.SP[1] - nVec[1] * topHalf];
    const topR  = [ei.SP[0] + nVec[0] * topHalf, ei.SP[1] + nVec[1] * topHalf];

    const hasCenterPost = zi > R * 0.18;
    const hasInnerPosts = zi > R * 0.42;
    const footC = gPt;
    const topC  = ei.SP;
    const footIL = [gPt[0] - nVec[0] * baseHalf * 0.46, gPt[1] - nVec[1] * baseHalf * 0.46];
    const topIL  = [ei.SP[0] - nVec[0] * topHalf * 0.50,  ei.SP[1] - nVec[1] * topHalf * 0.50];
    const footIR = [gPt[0] + nVec[0] * baseHalf * 0.46, gPt[1] + nVec[1] * baseHalf * 0.46];
    const topIR  = [ei.SP[0] + nVec[0] * topHalf * 0.50,  ei.SP[1] + nVec[1] * topHalf * 0.50];

    const tiers = Math.max(2, Math.min(8, Math.round(zi / (R * 0.085 * k))));
    const key = gPt[1] + zi * 0.04 - 0.008;

    bents.push({ gPt, footL, footR, topL, topR, zi, sg, tiers });

    items.push({ k: key, f: () => {
      const rPost  = R * 0.0115 * k;
      const rInner = R * 0.0082 * k;
      const rBrace = R * 0.0064 * k;
      const rCap   = R * 0.0135 * k;

      [footL, footR, ...(hasCenterPost ? [footC] : [])].forEach(ft => {
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.ellipse(ft[0], ft[1] + rPost * 0.25, rPost * 1.95, rPost * 1.05, 0, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.ellipse(ft[0], ft[1] - rPost * 0.1, rPost * 1.55, rPost * 0.80, 0, 0, 7);
        ctx.fill();
      });

      line(footL, topL, woodDeep, rPost * 1.38);
      line(footL, topL, woodMid,  rPost * 0.96);
      line(footL, topL, woodHi,   rPost * 0.42);

      line(footR, topR, woodDeep, rPost * 1.38);
      line(footR, topR, woodDark, rPost * 0.98);
      line(footR, topR, woodMid,  rPost * 0.44);

      if (hasCenterPost) {
        line(footC, topC, woodDeep, rInner * 1.35);
        line(footC, topC, woodDark, rInner * 0.90);
      }
      if (hasInnerPosts) {
        line(footIL, topIL, woodDeep, rInner * 1.15);
        line(footIL, topIL, woodMid,  rInner * 0.72);
        line(footIR, topIR, woodDeep, rInner * 1.15);
        line(footIR, topIR, woodDark, rInner * 0.72);
      }

      line(topL, topR, woodDeep, rCap * 1.40);
      line(topL, topR, woodMid,  rCap * 0.95);
      line(topL, topR, woodHi,   rCap * 0.45);

      for (let b = 0; b < tiers; b++) {
        const t0 = b / tiers;
        const t1 = (b + 1) / tiers;
        const pL0 = [footL[0] + (topL[0] - footL[0]) * t0, footL[1] + (topL[1] - footL[1]) * t0];
        const pR0 = [footR[0] + (topR[0] - footR[0]) * t0, footR[1] + (topR[1] - footR[1]) * t0];
        const pL1 = [footL[0] + (topL[0] - footL[0]) * t1, footL[1] + (topL[1] - footL[1]) * t1];
        const pR1 = [footR[0] + (topR[0] - footR[0]) * t1, footR[1] + (topR[1] - footR[1]) * t1];

        line(pL0, pR1, woodDeep, rBrace * 1.25);
        line(pL0, pR1, woodDark, rBrace * 0.85);
        line(pR0, pL1, woodDeep, rBrace * 1.25);
        line(pR0, pL1, woodMid,  rBrace * 0.85);

        line(pL0, pR0, woodDeep, rBrace * 1.45);
        line(pL0, pR0, woodMid,  rBrace * 0.95);
        line(pL0, pR0, woodHi,   rBrace * 0.40);
      }
    }});
  }

  // Longitudinal timber ledgers, tie-beams & diagonal sway bracing between bents
  for (let b = 0; b < bents.length - 1; b++) {
    const B0 = bents[b], B1 = bents[b + 1];
    if (Math.abs(B1.sg - B0.sg) > 1.3) continue;
    const minZ = Math.min(B0.zi, B1.zi);
    if (minZ < R * 0.11) continue;
    const levels = Math.max(2, Math.min(6, Math.floor(minZ / (R * 0.10 * k))));
    const key = Math.min(B0.gPt[1], B1.gPt[1]) + minZ * 0.035 - 0.010;

    items.push({ k: key, f: () => {
      const rStr = R * 0.0064 * k;
      for (let lv = 1; lv <= levels; lv++) {
        const f = lv / (levels + 0.30);
        const fPrev = (lv - 1) / (levels + 0.30);

        const L0 = [B0.footL[0] + (B0.topL[0] - B0.footL[0]) * f, B0.footL[1] + (B0.topL[1] - B0.footL[1]) * f];
        const L1 = [B1.footL[0] + (B1.topL[0] - B1.footL[0]) * f, B1.footL[1] + (B1.topL[1] - B1.footL[1]) * f];
        const R0 = [B0.footR[0] + (B0.topR[0] - B0.footR[0]) * f, B0.footR[1] + (B0.topR[1] - B0.footR[1]) * f];
        const R1 = [B1.footR[0] + (B1.topR[0] - B1.footR[0]) * f, B1.footR[1] + (B1.topR[1] - B1.footR[1]) * f];
        const C0 = [B0.gPt[0] + (B0.topL[0] + B0.topR[0] - 2 * B0.gPt[0]) * 0.5 * f, B0.gPt[1] + (B0.topL[1] + B0.topR[1] - 2 * B0.gPt[1]) * 0.5 * f];
        const C1 = [B1.gPt[0] + (B1.topL[0] + B1.topR[0] - 2 * B1.gPt[0]) * 0.5 * f, B1.gPt[1] + (B1.topL[1] + B1.topR[1] - 2 * B1.gPt[1]) * 0.5 * f];

        const L0p = [B0.footL[0] + (B0.topL[0] - B0.footL[0]) * fPrev, B0.footL[1] + (B0.topL[1] - B0.footL[1]) * fPrev];
        const L1p = [B1.footL[0] + (B1.topL[0] - B1.footL[0]) * fPrev, B1.footL[1] + (B1.topL[1] - B1.footL[1]) * fPrev];
        const R0p = [B0.footR[0] + (B0.topR[0] - B0.footR[0]) * fPrev, B0.footR[1] + (B0.topR[1] - B0.footR[1]) * fPrev];
        const R1p = [B1.footR[0] + (B1.topR[0] - B1.footR[0]) * fPrev, B1.footR[1] + (B1.topR[1] - B1.footR[1]) * fPrev];

        line(L0, L1, woodDeep, rStr * 1.35);
        line(L0, L1, woodMid,  rStr * 0.90);
        line(R0, R1, woodDeep, rStr * 1.35);
        line(R0, R1, woodDark, rStr * 0.90);
        if (minZ > R * 0.28) {
          line(C0, C1, woodDark, rStr * 0.78);
        }

        line(L0p, L1, woodDeep, rStr * 1.05);
        line(L0p, L1, woodDark, rStr * 0.68);
        line(L1p, L0, woodDeep, rStr * 1.05);
        line(L1p, L0, woodMid,  rStr * 0.68);

        line(R0p, R1, woodDeep, rStr * 0.95);
        line(R1p, R0, woodDark, rStr * 0.62);
      }
    }});
  }

  // 3. Bright Painted Steel I-Box Rails + Thick Wooden Track Ledger + Catwalks
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, ei = ED[i], ej = ED[j];
    const flg = L.flagArr[i];
    const inv = ei.cb < 0;
    const key = L.g[i][1] + L.z[i] * 0.05;

    items.push({ k: key, f: () => {
      poly([ei.W1, ej.W1, ej.W2, ei.W2], inv ? woodDeep : woodMid, woodDeep, R * 0.0042 * k);
      if (i % 2 === 0) {
        line(ei.W1, ei.W2, woodDeep, R * 0.0068 * k);
        line(ei.W1, ei.W2, woodHi,   R * 0.0028 * k);
      }

      line(ei.W1, ei.R1, railDark, R * 0.0056 * k);
      line(ei.W2, ei.R2, railDark, R * 0.0056 * k);

      line(ei.R1, ej.R1, railDark,  R * 0.0086 * k);
      line(ei.R2, ej.R2, railDark,  R * 0.0086 * k);
      line(ei.R1, ej.R1, railMid,   R * 0.0060 * k);
      line(ei.R2, ej.R2, railMid,   R * 0.0060 * k);
      line(ei.R1, ej.R1, railLight, R * 0.0025 * k);
      line(ei.R2, ej.R2, railLight, R * 0.0025 * k);

      if (flg === 1) {
        line(ei.p, ej.p, '#1e293b', R * 0.0050 * k);
        const cw1 = [ei.R2[0] - ei.lx * hw * 1.2, ei.R2[1] - ei.ly * hw * 1.2];
        const cw2 = [ej.R2[0] - ei.lx * hw * 1.2, ej.R2[1] - ei.ly * hw * 1.2];
        line(cw1, cw2, woodDeep, R * 0.0145 * k);
        line(cw1, cw2, woodHi,   R * 0.0080 * k);
        const railH = R * (side ? 0.012 : 0.017) * k;
        if (i % 2 === 0) {
          line(ei.R2, cw1, woodDeep, R * 0.0052 * k);
          line(cw1, [cw1[0], cw1[1] - railH], '#facc15', R * 0.0028 * k);
        }
        line([cw1[0], cw1[1] - railH], [cw2[0], cw2[1] - railH], '#facc15', R * 0.0030 * k);
      }

      if (flg === 4) {
        const cwL1 = [ei.R1[0] + ei.lx * hw * 1.15, ei.R1[1] + ei.ly * hw * 1.15];
        const cwL2 = [ej.R1[0] + ei.lx * hw * 1.15, ej.R1[1] + ei.ly * hw * 1.15];
        const cwR1 = [ei.R2[0] - ei.lx * hw * 1.15, ei.R2[1] - ei.ly * hw * 1.15];
        const cwR2 = [ej.R2[0] - ei.lx * hw * 1.15, ej.R2[1] - ei.ly * hw * 1.15];
        line(cwL1, cwL2, woodDeep, R * 0.0110 * k);
        line(cwR1, cwR2, woodDeep, R * 0.0110 * k);
        if (i % 2 === 0) {
          line(ei.p, ej.p, '#facc15', R * 0.0068 * k);
        }
      }
    }});
  }

  // 4. Wooden-Framed RMC Boarding Station
  let stI0 = 0, stI1 = Math.round(0.055 * N);
  for (let i = 0; i < N; i++) {
    if (Math.abs(L.segIdx[i] - 0.15) < 0.08) stI0 = i;
    if (Math.abs(L.segIdx[i] - 1.95) < 0.08) stI1 = i;
  }
  const b = L.lt, g0 = L.g[stI0], g1 = L.g[stI1];
  const stMaxY = Math.max(g0[1], g1[1]), stMinY = Math.min(g0[1], g1[1]);
  const pf = (gx, off, up) => [gx[0] + b[0] * off, gx[1] + b[1] * off - up];
  const wBack = Rk * 0.080, wFront = -Rk * 0.082;
  const zScaleSt = side ? 0.62 : 1.0;
  const zDeck = Rk * 0.068 * zScaleSt, zEave = Rk * 0.185 * zScaleSt, zPeak = Rk * 0.228 * zScaleSt;

  items.push({ k: stMinY - Rk * 0.08, f: () => {
    const dB0 = pf(g0, wBack, zDeck), dB1 = pf(g1, wBack, zDeck);
    const dF1 = pf(g1, wFront, zDeck), dF0 = pf(g0, wFront, zDeck);
    poly([dF0, dF1, [dF1[0], dF1[1] + zDeck], [dF0[0], dF0[1] + zDeck]], woodDeep);
    poly([dB0, dB1, dF1, dF0], woodHi, woodDark, Rk * 0.006);
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wBack * 0.9, 0), pf(gx, wBack * 0.9, zEave), woodDeep, Rk * 0.013);
    });
  }});

  items.push({ k: stMaxY + Rk * 0.30, f: () => {
    [0.08, 0.5, 0.92].forEach(t => {
      const gx = [g0[0] + (g1[0] - g0[0]) * t, g0[1] + (g1[1] - g0[1]) * t];
      line(pf(gx, wFront * 0.9, 0), pf(gx, wFront * 0.9, zEave), woodMid, Rk * 0.013);
    });
    const rB0 = pf(g0, wBack * 1.05, zEave),  rB1 = pf(g1, wBack * 1.05, zEave);
    const rF0 = pf(g0, wFront * 1.05, zEave), rF1 = pf(g1, wFront * 1.05, zEave);
    const rM0 = pf(g0, 0, zPeak),             rM1 = pf(g1, 0, zPeak);

    poly([rB0, rB1, rM1, rM0], shade(accent, -0.25), '#334155', Rk * 0.006);
    poly([rB0, rF0, rM0], woodDark);
    poly([rB1, rF1, rM1], woodMid);
    poly([rM0, rM1, rF1, rF0], accent, '#334155', Rk * 0.007);
    line(rF0, rF1, '#f8fafc', Rk * 0.009);
    line(rM0, rM1, '#facc15', Rk * 0.008);
  }});

  // 5. Single 5-Car 2x2 RMC Hybrid Train
  const drawRMCCar = (i, isLead) => {
    const idx = ((i % N) + N) % N;
    const p = P(idx), pn = P(idx + 2), pp = P(idx - 2);
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const ei = ED[idx];
    const lx = Rk * 0.025, wy = Rk * 0.022;
    const c = [p[0] + ei.ux * Rk * 0.011, p[1] + ei.uy * Rk * 0.011];
    const q = (a, bb, dz) => [
      c[0] + tx * a + ei.lx * bb + ei.ux * dz,
      c[1] + ty * a + ei.ly * bb + ei.uy * dz
    ];

    items.push({ k: L.g[idx][1] + L.z[idx] * 0.05 + 0.018, f: () => {
      poly([
        q(-lx * 1.05, -wy * 0.96, -Rk * 0.007),
        q( lx * 1.08, -wy * 0.90, -Rk * 0.007),
        q( lx * 1.08,  wy * 0.90, -Rk * 0.007),
        q(-lx * 1.05,  wy * 0.96, -Rk * 0.007)
      ], '#1e293b');

      const noseL = lx * (isLead ? 1.38 : 1.06);
      const hBody = Rk * 0.009;
      poly([
        q(-lx * 1.00, -wy * 0.92, hBody),
        q( noseL,     -wy * (isLead ? 0.56 : 0.86), hBody),
        q( noseL,      wy * (isLead ? 0.56 : 0.86), hBody),
        q(-lx * 1.00,  wy * 0.92, hBody)
      ], '#f8fafc', '#334155', Rk * 0.0028);

      poly([
        q(-lx * 0.90, -wy * 0.82, hBody + Rk * 0.001),
        q( noseL * 0.96, -wy * (isLead ? 0.48 : 0.76), hBody + Rk * 0.001),
        q( noseL * 0.96,  wy * (isLead ? 0.48 : 0.76), hBody + Rk * 0.001),
        q(-lx * 0.90,  wy * 0.82, hBody + Rk * 0.001)
      ], accent);

      if (isLead) {
        poly([
          q(noseL * 0.45, -wy * 0.42, hBody + Rk * 0.002),
          q(noseL * 1.04, -wy * 0.24, hBody - Rk * 0.001),
          q(noseL * 1.04,  wy * 0.24, hBody - Rk * 0.001),
          q(noseL * 0.45,  wy * 0.42, hBody + Rk * 0.002)
        ], '#1e293b', '#facc15', Rk * 0.002);
      }

      [
        [-lx * 0.48, -wy * 0.42, 0],
        [-lx * 0.48,  wy * 0.42, 1],
        [ lx * 0.16, -wy * 0.42, 2],
        [ lx * 0.16,  wy * 0.42, 3]
      ].forEach(([rx, ry, rIdx]) => {
        const torso = q(rx, ry, hBody + Rk * 0.004);
        const head  = q(rx + lx * 0.04, ry, hBody + Rk * 0.012);
        ctx.fillStyle = ['#38bdf8', '#facc15', '#22c55e', '#f43f5e'][(idx + rIdx) % 4];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], Rk * 0.0066, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], Rk * 0.0056, 0, 7);
        ctx.fill();
      });
    }});
  };

  const sp = Math.round(Rk * 0.056 / L.ds);
  const headIdx = Math.round((((pFrac % 1) + 1) % 1) * N) % N;
  for (let cIdx = 0; cIdx < 5; cIdx++) drawRMCCar(headIdx - cIdx * sp, cIdx === 0);

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function rmcHybridSprite(R, mode, dir, accent, support, pFrac, scale) {
  rmcHybridSprite._c = rmcHybridSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const sup = support || '#c89658';
  const pQuant = Math.round((((pFrac || 0) % 1) + 1) % 1 * 1000);
  const key = [mode, dir, R, accent, sup, pQuant, sc].join('|');
  if (rmcHybridSprite._c[key]) return rmcHybridSprite._c[key];

  const side = mode === 'side';
  const W = Math.ceil((side ? 3.65 : 2.75) * R);
  const H = Math.ceil((side ? 2.15 : 3.15) * R);
  const oy = (side ? 1.45 : 2.10) * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  if (dir === 'NE-SW') g.scale(-1, 1);
  rmcDraw(g, 0, 0, R, { accent, support: sup, flip: dir === 'NE-SW', phase: pQuant / 1000 }, mode);
  g.restore();

  const keys = Object.keys(rmcHybridSprite._c);
  if (keys.length > 180) delete rmcHybridSprite._c[keys[0]];
  return (rmcHybridSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawRMCHybridSide(ctx, cx, cy, R, o) {
  o = o || {};
  const s = rmcHybridSprite(R, 'side', 'NW-SE', o.accent || '#dc2626', o.support || '#c89658', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function drawRMCHybridDiag(ctx, cx, cy, R, o) {
  o = o || {};
  const d = o.dir === 'NE-SW' ? 'NE-SW' : 'NW-SE';
  const s = rmcHybridSprite(R, 'diag', d, o.accent || '#dc2626', o.support || '#c89658', o.phase || 0, o.scale);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function rmcHybridFootprint(R, mode, dir) {
  const L = rmcLayout(R, mode), m = dir === 'NE-SW' ? -1 : 1, c = [];
  for (let i = 0; i < L.N; i += 5) c.push({ x: L.g[i][0] * m, y: L.g[i][1], r: R * 0.11 * L.k });
  return { tiles: L.hexes.map(h => [h[0] * m, h[1]]), circles: c };
}
      return { side: drawRMCHybridSide, diag: drawRMCHybridDiag, sample: sampleRMCCycle };
    })(),
    boomerang: (() => {


/* ===== VEKOMA BOOMERANG (shuttle coaster, ONE hex tile, animated train) =====
 * Layout (local frame: u along the long axis, v toward the viewer). Forward = +u:
 *   cable-lift spike (west) -> drop -> station on the flat -> vertical loop -> cobra roll (two inversions) -> second spike (east).
 * The train is pulled backwards up the first spike, released, runs the whole circuit forward up the far spike, rolls back through
 * everything in reverse, climbs the first spike backwards a little way and finally rolls forward into the station brakes. */
const VB_ACCENT='#b91c1c',VB_SUPPORT='#374151',VB_TRAIN='#e5e7eb';
function vbShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const VB_MU=0.008,VB_CD=0.004;const VB_TH=Math.PI/3,VB_CARS=5,VB_SPC=0.056;
function vbLoop(P,a,r,shift,fwd,n,z0,b){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,f=r*Math.sin(ph)+fwd*t;out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),b||0]);}return out;}
function vbHalf(P,a,r,shift,n,z0,b){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*Math.PI,f=r*Math.sin(ph);out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),b||0]);}return out;}
function vbControl(){const C=[],T={};let B=0;const add=(u,v,z,b,tag)=>{C.push([u,v,z,(b==null?B:b)]);if(tag)T[tag]=C.length-1;};const all=(a,t0,t1)=>{a.forEach((p,i)=>{C.push(p);if(i===0&&t0)T[t0]=C.length-1;if(i===a.length-1&&t1)T[t1]=C.length-1;});};
  /* first spike (the cable lift pulls the train backwards up it) and the drop onto the station flat */
  add(-0.82,0,0.80,0,'top1');add(-0.67,0,0.55);add(-0.52,0,0.29);add(-0.43,0,0.16);add(-0.35,0,0.09);add(-0.27,0,0.06,0,'stA');add(-0.14,0,0.06);add(0.0,0,0.06,0,'stB');
  /* vertical loop */
  all(vbLoop([0,0],0,0.21,0.08,0.18,26,0.06,0),'loop0','loop1');
  /* cobra roll: half loop + half roll back west, then a second half loop + half roll forward again */
  add(0.22,0.08,0.06,0,'cobra0');
  all(vbHalf([0.22,0.08],0,0.18,0,16,0.06,0),'halfA0','topA');
  add(0.10,0.115,0.37,15);add(0.02,0.20,0.29,55);add(-0.07,0.26,0.20,105);add(-0.14,0.295,0.12,150);add(-0.18,0.32,0.07,180,'rollA');B=180;
  all(vbHalf([-0.18,0.32],Math.PI,0.18,0,16,0.07,180),'halfB0','topB');
  add(-0.08,0.30,0.37,165);add(0.03,0.28,0.29,125);add(0.14,0.25,0.21,75);add(0.25,0.22,0.15,30);add(0.35,0.19,0.11,0);add(0.43,0.15,0.09,0,'rollB');B=0;
  /* second spike */
  add(0.50,0.14,0.11);add(0.58,0.14,0.23);add(0.66,0.14,0.42);add(0.75,0.14,0.62);add(0.84,0.14,0.80,0,'top2');
  return{pts:C,tags:T};}
/* open centripetal Catmull-Rom with shortest-angle interpolation of the bank (4th) component */
function vbSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n-1;i++){const p1=P[i],un=p=>{const q=p.slice();q[3]+=360*Math.round((p1[3]-p[3])/360);return q;},p2=un(P[i+1]);
    const p0=i>0?un(P[i-1]):p1.map((v,k)=>k===3?p1[3]:2*v-p2[k]),p3=i<n-2?un(P[i+2]):p2.map((v,k)=>k===3?p2[3]:2*v-p1[k]);
    const t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  out.push({p:P[n-1].slice(),ci:n-1});return out;}
function vbLayout(mode,dir){vbLayout._c=vbLayout._c||{};const key=mode+dir;if(vbLayout._c[key])return vbLayout._c[key];
  const th=mode==='side'?0:VB_TH,mir=dir==='NE-SW',c=Math.cos(th),s=Math.sin(th);
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const {pts,tags}=vbControl(),raw=vbSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<M;i++){const a=raw[i-1].p,b=raw[i].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M-1],step=0.011,N=Math.round(tot/step)+1,ds=tot/(N-1),S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/(N-1)*tot;while(j<M-2&&Lc[j+1]<sl)j++;const f=Math.min(1,(sl-Lc[j])/(Lc[j+1]-Lc[j]||1)),a=raw[j],b=raw[j+1];S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(b.ci-a.ci)*f});}
  const Q=S.map(x=>x.p),T3=[],NB=[];const idxS=ci=>{let bi=0,bd=1e9;S.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};const tg={};Object.keys(tags).forEach(k=>tg[k]=idxS(tags[k]));
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nz=v=>{const m=Math.hypot(...v)||1;return v.map(x=>x/m);};
  let pn=[0,0,1];
  for(let i=0;i<N;i++){const a=Q[Math.max(i-1,0)],b=Q[Math.min(i+1,N-1)];let t=nz([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);T3.push(t);const d=dot(pn,t);pn=nz([pn[0]-d*t[0],pn[1]-d*t[1],pn[2]-d*t[2]]);NB.push(pn);}
  const bankOf=i=>{const t=T3[i],t2=T3[Math.min(i+2,N-1)],t0=T3[Math.max(i-2,0)];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(4*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1;if((i>=tg.halfA0&&i<=tg.rollA)||(i>=tg.halfB0&&i<=tg.rollB))return base;return base-sg*Math.max(-0.95,Math.min(0.95,kap*0.2))*hh;};
  const frame=(i,bank)=>{const t=T3[i],n0=NB[i],l0=crs(n0,t),cb=Math.cos(bank),sb=Math.sin(bank);return{L:[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],N:[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb]};};
  /* twist correction: parallel transport drifts a little around every inversion, so pin the frame to the true up/down at checkpoints
     and spread the correction linearly in between */
  const cps=[[0,1],[tg.cobra0,1],[tg.topA-5,-1],[tg.rollA,1],[tg.topB-5,-1],[tg.rollB,1]],cp=[];let cprev=0,iprev=0;
  const corr=new Array(N).fill(0);
  cps.forEach(([ic,sg],k)=>{const t=T3[ic],up=nz([0-dot([0,0,1],t)*t[0],0-dot([0,0,1],t)*t[1],1-dot([0,0,1],t)*t[2]]),tgt=up.map(x=>x*sg),n0=NB[ic],l0=crs(n0,t);
    let b=Math.atan2(-dot(tgt,l0),dot(tgt,n0))-Q[ic][3]*Math.PI/180;while(b-cprev>Math.PI)b-=2*Math.PI;while(b-cprev<-Math.PI)b+=2*Math.PI;
    if(k===0){b=0;}for(let i=iprev;i<=ic;i++){const f=ic===iprev?1:(i-iprev)/(ic-iprev);corr[i]=cprev+(b-cprev)*f;}cprev=b;iprev=ic;});
  for(let i=iprev;i<N;i++)corr[i]=cprev;
  const out=[];
  for(let i=0;i<N;i++){const fr=frame(i,bankOf(i)+corr[i]),t=T3[i],Lv=fr.L,Nv=fr.N;
    const w2=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w2[0],Y:w2[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  return vbLayout._c[key]={N,ds,S:out,tg,th,mir,hexes:[[0,0]],mapV};}
/* ---- ride cycle: a small physics run (gravity, rolling friction, brakes) over the open track ---- */
function vbCycle(){if(vbCycle._c)return vbCycle._c;const L=vbLayout('side','NW-SE'),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  const spc=VB_SPC/ds,Ltr=(VB_CARS-1)*spc,half=Ltr/2,xmin=3+half,xmax=N-4-half;
  let iSt=tg.stB;const xSt=iSt-half;
  const zT=x=>{x=Math.max(0,Math.min(N-1.001,x));const i=Math.floor(x),f=x-i;return S[i].T[2]*(1-f)+S[i+1].T[2]*f;};
  const g=2.0,mu=VB_MU,cd=VB_CD,vl=0.5,dt=1/240,T=[],X=[],ST=[];let t=0,x=xSt,v=0,phase=0;
  const rec=(ph)=>{T.push(t);X.push(x);ST.push(ph);};
  /* boarding */
  for(let k=0;k<3.2/dt;k+=4){rec(0);t+=dt*4;}
  /* cable lift: pulled backwards up the first spike */
  while(x>xmin){const rem=(x-xmin)*ds,dist=(xSt-x)*ds,sp=Math.min(vl,Math.sqrt(2*0.9*dist+0.0004),Math.sqrt(2*1.1*rem+0.0004));x-=sp*dt/ds;t+=dt;rec(1);}
  x=xmin;for(let k=0;k<1.6/dt;k+=4){rec(2);t+=dt*4;}
  /* release: free run under gravity */
  let turns=0,braking=false;v=0;
  for(let step=0;step<240*70;step++){const sg=v>0?1:v<0?-1:0;let a=-g*zT(x)-mu*g*sg-cd*v*Math.abs(v);
    if(turns>=2&&v>0&&x>=xSt-0.5/ds){braking=true;}
    if(braking){const rem=Math.max(0.002,(xSt-x)*ds);a=-v*v/(2*rem);}
    const v0=v;v+=a*dt;if(v0*v<0&&!braking){turns++;}
    x+=v*dt/ds;if(x>xmax){x=xmax;v=-Math.abs(v)*0.3;}if(x<xmin){x=xmin;v=Math.abs(v)*0.3;}
    t+=dt;if(step%2===0)rec(braking?4:3);
    if(braking&&(v<0.03||x>=xSt)){x=xSt;rec(4);t+=0.05;break;}}
  const total=t;
  const zone=(xx)=>xx<tg.stA?'s1':xx<tg.loop0?'st':xx<=tg.loop1?'lp':xx<tg.rollB?'cb':'s2';
  const stateOf=(ph,xx,vv)=>{if(ph===0)return'Boarding';if(ph===1)return'Cable lift, backwards up the spike';if(ph===2)return'Held at the top';if(ph===4)return'Braking into the station';
    const z=zone(xx),fw=vv>=0;
    if(fw)return z==='s1'?'Released':z==='st'?'Through the station':z==='lp'?'Vertical loop':z==='cb'?'Cobra roll':'Up the far spike';
    return z==='s2'?'Falling back':z==='cb'?'Cobra roll, in reverse':z==='lp'?'Loop, in reverse':z==='st'?'Back through the station':'Up the first spike, backwards';};
  return vbCycle._c={N,T,X,ST,total,half,xSt,stop:xSt+half,stateOf};}
function vbSample(time){const C=vbCycle(),t=((time%C.total)+C.total)%C.total;let lo=0,hi=C.T.length-1;while(lo<hi-1){const m=(lo+hi)>>1;if(C.T[m]<=t)lo=m;else hi=m;}
  const f=Math.max(0,Math.min(1,(t-C.T[lo])/((C.T[hi]-C.T[lo])||1))),x=C.X[lo]+(C.X[hi]-C.X[lo])*f,vv=C.X[hi]-C.X[lo];
  return{head:x+C.half,state:C.stateOf(C.ST[lo],x,vv)};}

/* static layer (track, supports, station) cached as a depth-sorted item list; the train is merged in per frame */
function vbBuild(R,mode,dir,o){vbBuild._c=vbBuild._c||{};const key=[mode,dir,R,o.accent,o.support].join('|');if(vbBuild._c[key])return vbBuild._c[key];
  const accent=o.accent,sup=o.support,L=vbLayout(mode,dir),N=L.N,S=L.S,hw=0.0175,thk=0.012,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const ctx0=null;const items=[];
  const line=(c,a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
  const poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=0.7;c.stroke();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||R*0.006;c.stroke();}};
  const P=i=>{const q=S[(i+N)%N];return sc(q.X,q.Y,q.Z);};
  const ED=S.map(q=>{const c=sc(q.X,q.Y,q.Z),Lx=q.L,Nn=q.N,e=(s,w)=>sc(q.X+Lx[0]*hw*w*s,q.Y+Lx[1]*hw*w*s,q.Z+Lx[2]*hw*w*s);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:c,E1:e(1,1),E2:e(-1,1),R1:e(1,0.8),R2:e(-1,0.8),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  const rail=vbShade(accent,0.28),dk=vbShade(accent,-0.45),mid=vbShade(accent,-0.25);
  const liftA=0,liftB=0;
  for(let i=0;i<N-1;i++){const j=i+1,ei=ED[i],ej=ED[j],q=S[i],kk=0.58*q.Y+q.Z*0.05,lift=i>=liftA&&i<liftB;
    items.push({k:kk,f:c=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly(c,[ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],dk);
        line(c,[ei.p[0]+off[0]*0.6,ei.p[1]+off[1]*0.6],[ej.p[0]+off[0]*0.6,ej.p[1]+off[1]*0.6],mid,R*0.0095);
        poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],accent);
        if(i%3===0)line(c,ei.E1,ei.E2,dk,R*0.0042);
        line(c,ei.R1,ej.R1,rail,R*0.0072);line(c,ei.R2,ej.R2,rail,R*0.0072);line(c,ei.R1,ej.R1,'rgba(255,255,255,.45)',R*0.0022);line(c,ei.R2,ej.R2,'rgba(255,255,255,.45)',R*0.0022);
        if(lift&&i%4===0)line(c,ei.E1,ei.E2,'#141a28',R*0.005);}
      else{poly(c,[ei.E1,ej.E1,ej.E2,ei.E2],dk);line(c,ei.R1,ej.R1,mid,R*0.0068);line(c,ei.R2,ej.R2,mid,R*0.0068);}}});}
  /* supports: white tubular bents */
  const tubeC=vbShade(sup,-0.38),tubeH=vbShade(sup,0.45),braceC=vbShade(sup,-0.18);
  const tube=(c,a,b,w)=>{line(c,a,b,tubeC,w);line(c,[a[0]-w*0.2,a[1]],[b[0]-w*0.2,b[1]],tubeH,w*0.5);};
  const foot=(c,g)=>{c.fillStyle='rgba(20,28,40,.30)';c.beginPath();c.ellipse(g[0],g[1]+R*0.003,R*0.028,R*0.011,0,0,7);c.fill();c.fillStyle=vbShade(sup,-0.5);c.beginPath();c.ellipse(g[0],g[1],R*0.017,R*0.0075,0,0,7);c.fill();};
  const chordC=vbShade(sup,-0.3),diagC=vbShade(sup,-0.1),chordH=vbShade(sup,0.4);
  const tower=(c,G,top,lu,tu,wT,wB,dep)=>{const H=G[1]-top[1],n=Math.max(2,Math.round(H/(R*0.05)));
    const ch=(side,off,col,wd)=>{const s=side;const b=[G[0]+lu[0]*wB*s+tu[0]*off,G[1]+lu[1]*wB*s+tu[1]*off],t=[top[0]+lu[0]*wT*s+tu[0]*off,top[1]+lu[1]*wT*s+tu[1]*off];line(c,b,t,col,wd);return[b,t];};
    const P=(side,off,f)=>{const w=wB+(wT-wB)*f;return[G[0]+(top[0]-G[0])*f+lu[0]*w*side+tu[0]*off,G[1]+(top[1]-G[1])*f+lu[1]*w*side+tu[1]*off];};
    const lat=(off,col,wd,dcol)=>{for(let k=0;k<n;k++){const f0=k/n,f1=(k+1)/n;line(c,P(-1,off,f0),P(1,off,f0),dcol,R*0.0028);if(k%2)line(c,P(-1,off,f0),P(1,off,f1),dcol,R*0.0032);else line(c,P(1,off,f0),P(-1,off,f1),dcol,R*0.0032);}
      line(c,P(-1,off,1),P(1,off,1),dcol,R*0.0034);ch(-1,off,col,wd);ch(1,off,col,wd);};
    if(dep>0){lat(-dep,vbShade(sup,-0.5),R*0.0046,vbShade(sup,-0.42));foot(c,[G[0]+lu[0]*wB+tu[0]*-dep,G[1]+lu[1]*wB+tu[1]*-dep]);foot(c,[G[0]-lu[0]*wB+tu[0]*-dep,G[1]-lu[1]*wB+tu[1]*-dep]);
      for(let k=0;k<n;k+=2){const f=k/n;line(c,P(-1,0,f),P(-1,-dep,f),vbShade(sup,-0.4),R*0.0026);line(c,P(1,0,f),P(1,-dep,f),vbShade(sup,-0.4),R*0.0026);}}
    foot(c,[G[0]+lu[0]*wB,G[1]+lu[1]*wB]);foot(c,[G[0]-lu[0]*wB,G[1]-lu[1]*wB]);
    lat(0,chordC,R*0.0058,diagC);ch(-1,0,chordH,R*0.0022);ch(1,0,chordH,R*0.0022);
    line(c,[top[0]-lu[0]*(wT+R*0.02),top[1]-lu[1]*(wT+R*0.02)],[top[0]+lu[0]*(wT+R*0.02),top[1]+lu[1]*(wT+R*0.02)],chordH,R*0.008);};
  /* the two spikes each get a leaning lattice mast behind the top of the track */
  [[10,-1],[N-11,1]].forEach(([iT,dir])=>{const q=S[iT],Th=Math.hypot(q.T[0],q.T[1])||1,ox=q.T[0]/Th*dir,oy=q.T[1]/Th*dir,G=sc(q.X+ox*0.07,q.Y+oy*0.07,0),top=[ED[iT].p[0],ED[iT].p[1]+thk*R*1.6];
    const Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],Tv=[q.T[0],0.58*q.T[1]],tm=Math.hypot(Tv[0],Tv[1])||1,tu=[Tv[0]/tm,Tv[1]/tm];
    items.push({k:0.58*q.Y+q.Z*0.05-0.03,f:c=>tower(c,G,top,lu,tu,R*0.02,R*0.042,R*0.045)});});
  const l0=L.tg.loop0,l1=L.tg.loop1;
  let apex=l0,az=0;for(let i=l0;i<=l1;i++)if(S[i].Z>az){az=S[i].Z;apex=i;}const apexes=[apex,L.tg.topA,L.tg.topB];
  const SB={u0:-0.30,u1:0.02,v0:-0.12,v1:0.10};
  const inSB=q=>q.u>SB.u0-0.02&&q.u<SB.u1+0.02&&q.v>SB.v0&&q.v<SB.v1+0.04&&q.Z<0.12;
  let acc=0,lastG=null,bent=0;
  for(let i=0;i<N;i++){const q=S[i];acc+=L.ds;const sl=q.slope,inLoop=i>=l0&&i<=l1,isApex=apexes.includes(i);
    const sp=isApex?0:sl>0.7?0.30:inLoop?0.24:q.Z>0.25?0.34:0.5;
    if((!isApex&&(acc<sp||q.Z<0.07))||inSB(q))continue;
    const G=sc(q.X,q.Y,0);if(!isApex&&lastG&&Math.hypot(G[0]-lastG[0],G[1]-lastG[1])<R*0.14)continue;acc=0;lastG=G;bent++;
    const H=ED[i].p,top=[H[0],H[1]+thk*R*1.2],kk=0.58*q.Y+q.Z*0.05-0.002,Lv=[q.L[0],0.58*q.L[1]],lm=Math.hypot(Lv[0],Lv[1])||1,lu=[Lv[0]/lm,Lv[1]/lm],Tv=[q.T[0],0.58*q.T[1]],tm=Math.hypot(Tv[0],Tv[1])||1,tu=[Tv[0]/tm,Tv[1]/tm],zf=Math.min(1,q.Z/0.8),par=bent%2?1:-1;
    items.push({k:kk,f:c=>{
      if(isApex){const sg=R*0.05,st=R*0.016;const legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg,G[1]+lu[1]*s*sg],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
        legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*0.026));
        [[0.18,0.5],[0.52,0.82]].forEach(([f0,f1])=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.008);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.008);});
        line(c,[top[0]-lu[0]*R*0.065,top[1]-lu[1]*R*0.065],[top[0]+lu[0]*R*0.065,top[1]+lu[1]*R*0.065],tubeH,R*0.013);return;}
      const sg=R*(0.026+0.06*zf),ln=R*0.045*zf*par,st=R*0.016,legs=[-1,1].map(s=>({b:[G[0]+lu[0]*s*sg+tu[0]*ln,G[1]+lu[1]*s*sg+tu[1]*ln],t:[top[0]+lu[0]*s*st,top[1]+lu[1]*s*st]}));
      if(q.Z<0.3){foot(c,G);tube(c,G,[(G[0]+top[0])/2,(G[1]+top[1])/2],R*0.02);tube(c,[(G[0]+top[0])/2,(G[1]+top[1])/2],top,R*0.014);line(c,[top[0]-lu[0]*R*0.04,top[1]-lu[1]*R*0.04],[top[0]+lu[0]*R*0.04,top[1]+lu[1]*R*0.04],tubeH,R*0.009);return;}
      legs.forEach(l=>foot(c,l.b));legs.forEach(l=>tube(c,l.b,l.t,R*(0.015+0.007*zf)));
      const X=(f0,f1)=>{const p=(l,f)=>[l.b[0]+(l.t[0]-l.b[0])*f,l.b[1]+(l.t[1]-l.b[1])*f];line(c,p(legs[0],f0),p(legs[1],f1),braceC,R*0.0065);line(c,p(legs[1],f0),p(legs[0],f1),braceC,R*0.0065);};
      X(0.12,0.46);if(q.Z>0.45)X(0.52,0.86);
      line(c,[top[0]-lu[0]*R*0.045,top[1]-lu[1]*R*0.045],[top[0]+lu[0]*R*0.045,top[1]+lu[1]*R*0.045],tubeH,R*0.01);}});}
  /* station: open-front platform hall (back wall, posts, roof), platform slab in front */
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const face=(c,pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);const vis=n[1]+0.58*nrm[2]>0.02;if(!vis)return;poly(c,pts3.map(p=>W(p[0],p[1],p[2])),col,vbShade(col,-0.3),R*0.004);};
  const box=(c,u0,u1,v0,v1,z0,z1,top,fr,sd)=>{face(c,[[u0,v1,z0],[u1,v1,z0],[u1,v1,z1],[u0,v1,z1]],[0,1,0],fr);face(c,[[u1,v0,z0],[u1,v1,z0],[u1,v1,z1],[u1,v0,z1]],[1,0,0],sd);face(c,[[u0,v0,z0],[u0,v1,z0],[u0,v1,z1],[u0,v0,z1]],[-1,0,0],sd);face(c,[[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],[0,0,1],top);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v0);
  items.push({k:0.58*bm[1]+0.001,f:c=>{box(c,SB.u0,SB.u1,SB.v0,SB.v0+0.03,0,0.13,'#dfe4ee','#cfd6e2','#b3bccb');
    for(let q=0;q<4;q++){const u=SB.u0+0.03+q*(SB.u1-SB.u0-0.06)/3;box(c,u-0.007,u+0.007,-0.085,-0.07,0,0.13,'#e8ecf4','#d6dce8','#b3bccb');}
    box(c,SB.u0-0.025,SB.u1+0.025,-0.14,-0.04,0.13,0.15,'#e4e8f0',accent,vbShade(accent,-0.3));}});
  const pm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*pm[1]+0.04,f:c=>{box(c,SB.u0-0.02,SB.u1+0.02,0.04,0.13,0,0.03,'#c9c2b2','#b0a995','#968f7c');
    for(let q=0;q<5;q++){const u=SB.u0+0.02+q*(SB.u1-SB.u0-0.04)/4;box(c,u-0.004,u+0.004,0.108,0.116,0.03,0.07,'#e8ecf4','#d6dce8','#b3bccb');}
    face(c,[[SB.u0,0.116,0.062],[SB.u1,0.116,0.062],[SB.u1,0.116,0.07],[SB.u0,0.116,0.07]],[0,1,0],'#aab3c4');}});
  /* load/brake fins (little signs) */
  items.sort((a,b)=>a.k-b.k);
  return vbBuild._c[key]={items,L,sc};}
/* train: 4 cars, 2 rows x 2 seats each; car box in the track frame */
function vbCars(L,head,count){const N=L.N,spc=VB_SPC/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=Math.max(0,Math.min(N-1.001,h));const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[i+1];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function vbDrawCar(c,R,cr,col,accent){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.026,hw2=0.032,h0=0.008,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],vbShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],vbShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],vbShade(col,0.0)],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],vbShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],vbShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],vbShade(col,-0.18)]];
  const vv=(m)=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  /* wheel carriage / underframe */
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  poly([pt(-hl*0.8,-hw2*0.6,0),pt(hl*0.8,-hw2*0.6,0),pt(hl*0.8,hw2*0.6,0),pt(-hl*0.8,hw2*0.6,0)].map(p=>p),'#2a3144');
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,vbShade(fc,-0.35),R*0.0035);});
  /* seat rows: two seat backs with riders' heads, lap bars */
  if(vv([0,0,1])>-0.3||true){[-0.011,0.011].forEach((a,ri)=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.004),hd=pt(a-0.006,s*hw2*0.5,h1+0.024);
    c.fillStyle='#2a3144';c.beginPath();c.ellipse(b[0],b[1],R*0.0075,R*0.0042,0,0,7);c.fill();});});}
  const noseA=pt(hl,0,h1-0.012),noseB=pt(hl,0,h1);c.strokeStyle=vbShade(col,0.5);c.lineWidth=R*0.003;c.beginPath();c.moveTo(noseA[0],noseA[1]);c.lineTo(noseB[0],noseB[1]);c.stroke();
}
function vbRender(ctx,cx,cy,R,mode,dir,o){o=o||{};const op={accent:o.accent||VB_ACCENT,support:o.support||VB_SUPPORT},B=vbBuild(R,mode,dir,op),L=B.L,train=o.train||VB_TRAIN;
  const cars=o.head==null||o.noTrain?[]:vbCars(L,o.head,VB_CARS).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){vbDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}it.f(ctx);}
  while(ci<cars.length){vbDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   One-tile ride. (cx,cy) = the hex centre; R = hex radius in px. Ride only (no ground), live-animated train.
   drawBoomerangSide(ctx,cx,cy,R,{accent,support,train,head})
   drawBoomerangDiag(ctx,cx,cy,R,{dir:'NW-SE'|'NE-SW',accent,support,train,head})
   head = float sample index of the lead car (use boomerangSample(seconds).head), omit for no train. */
function drawBoomerangSide(ctx,cx,cy,R,o){o=o||{};vbRender(ctx,cx,cy,R,'side','NW-SE',o);}
function drawBoomerangDiag(ctx,cx,cy,R,o){o=o||{};vbRender(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o);}
function boomerangSample(t){return vbSample(t);}
const VB_COLORWAYS=[['#b91c1c','#374151','#e5e7eb','Red track, charcoal supports'],['#2563eb','#f4f6fa','#facc15','Blue track, white supports, yellow train'],['#f59e0b','#1f2937','#1f2937','Orange track, black train'],['#16a34a','#e2e8f0','#f8fafc','Green track, white supports'],['#7c3aed','#cbd5e1','#f97316','Purple track, orange train'],['#0f172a','#cbd5e1','#ef4444','Black track, silver supports, red train']];
const VB_BAKE={};
function bakeBoomerang(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||VB_ACCENT,s=opts.support||VB_SUPPORT,tr=opts.train||VB_TRAIN,hd=opts.head==null?vbCycle().stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(VB_BAKE[key])return VB_BAKE[key];
  const W=Math.ceil(R*3.8*pr),H=Math.ceil(R*3.8*pr),ax=W/2,ay=H*0.72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE';vbRender(c,ax/pr,ay/pr,R,mode,dir,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return VB_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawBoomerangBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
function boomerangCircles(kind,R){const mode=kind==='side'?'side':'diag',dir=kind==='diag-nesw'?'NE-SW':'NW-SE',L=vbLayout(mode,dir),c=[];for(let i=0;i<L.N;i+=6){const o=L.S[i];c.push({x:o.X*R,y:o.Y*R*0.58,r:R*0.105});}return{tiles:L.hexes.map(h=>[h[0]*R,h[1]*R*0.58]),circles:c};}
      return { side: drawBoomerangSide, diag: drawBoomerangDiag, sample: boomerangSample };
    })(),
    power_splash: (() => {

/* ===== THEME PACK CORE ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){
  if(!hex || hex[0]!=='#') return hex || '#888888';
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(amt<0?c*(1+amt):c+(255-c)*amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const TH={
  ln(ctx,a,b,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();},
  ell(ctx,x,y,rx,ry,c,rot){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.fill();},
  poly(ctx,pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}},
  iso(x,y,u,X,Y,Z){return[x+(X-Y)*0.7*u,y+(X+Y)*0.35*u-Z*u];},
  box(ctx,x,y,u,x0,x1,y0,y1,z0,z1,cf,ce,ct){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);
    TH.poly(ctx,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cf);TH.poly(ctx,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],ce);
    TH.poly(ctx,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],ct);},
  blob(ctx,x,y,rx,ry,col,rnd,n){const pts=[];n=n||8;for(let k=0;k<n;k++){const a=k/n*6.283,rr=0.78+rnd()*0.3;pts.push([x+Math.cos(a)*rx*rr,y+Math.sin(a)*ry*rr]);}
    TH.poly(ctx,pts,col);ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.ellipse(x-rx*0.25,y-ry*0.3,rx*0.45,ry*0.35,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();}
};

/* ===== FRONTIER PACK ===== */
const F={wood:'#8a5a33',woodD:'#5a3b22',woodL:'#b07a46',bark:'#6b4a2b',endc:'#d9b27a',pine:'#2f5f3a',pineL:'#3d7348',pineD:'#26503a'};
const fsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(12,34,14,.32)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
function frFir(c,x,y,u,s){const H=u*6.2*s,tiers=6;fsh(c,x,y,u*1.6*s,H);TH.ln(c,[x,y],[x,y-u*1.2*s],'#4a3320',u*0.5*s);
  for(let k=0;k<tiers;k++){const t=k/(tiers-1),by=y-u*1.0*s-H*0.76*t,w=u*(1.75-1.2*t)*s,h=u*1.5*s;
    TH.poly(c,[[x-w,by+h*0.2],[x-w*0.35,by-h*0.3],[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x,by+h*0.55]],k%2?F.pine:F.pineL);
    TH.poly(c,[[x,by-h*1.15],[x+w*0.35,by-h*0.3],[x+w,by+h*0.2],[x+w*0.3,by+h*0.35]],'rgba(8,30,18,.4)');}}
const FRONTIER_PACK={id:'frontier',name:'Frontier',ground:'#7d955d',groundDark:'#6b8350',border:'#566e42',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  pebbleBar:{cat:'decal',w:2.0,tier:1,weight:3,cost:0,draw(c,x,y,u,v){const r=mulberry(v+5);TH.ell(c,x,y,u*2.0,u*0.9,'#b9b4a2');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.8*rr,y+Math.sin(a)*u*0.8*rr,u*0.14,u*0.09,['#8a8f96','#a8a290','#c9c3b0','#6f747a'][k%4]);}}},
  pineNeedles:{cat:'decal',w:2.2,tier:1,weight:3.5,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.2,u*0.95,'#6b4f32');for(let k=0;k<26;k++){const a=r()*6.283,rr=Math.sqrt(r()),px=x+Math.cos(a)*u*2.0*rr,py=y+Math.sin(a)*u*0.85*rr;TH.ln(c,[px,py],[px+u*0.28,py-u*0.1],k%3?'#4a3320':'#8a6a45',u*0.04);}}},
  pineTree:{cat:'tree',w:1.8,tier:2,weight:3.5,cost:2,max:2,draw(c,x,y,u,v){frFir(c,x,y,u,1.3+(v%3)*0.12);}},
  firGrove:{cat:'tree',w:2.3,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){[[-1.1,0.2,0.8],[1.0,0.3,0.92],[0.0,-0.5,0.7]].sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,s])=>frFir(c,x+dx*u,y+dy*u,u,s));}},
  berryBush:{cat:'plant',w:1.4,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*3+6);fsh(c,x,y,u*1.4,u);[[-0.7,-0.5,0.85,'#3f7a45'],[0.7,-0.5,0.8,'#4a8a4c'],[0,-0.95,0.95,'#559858']].forEach(([dx,dy,s,col])=>TH.blob(c,x+dx*u,y+dy*u,u*s,u*s*0.72,col,r,9));}},
  boulders:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);fsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#80858d'],[-1.0,0.2,0.65,0.6,'#6f747c'],[0.9,0.25,0.6,0.55,'#8f949b']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  fallenLog:{cat:'plant',w:2.2,tier:1,weight:3,cost:1,max:2,draw(c,x,y,u){const I=(X,Y,Z)=>TH.iso(x,y,u,X,Y,Z);fsh(c,x,y,u*2.2,u*1.4);const a=I(-2.0,0,0.45),b=I(2.0,0,0.45);TH.ln(c,a,b,'#4a3320',u*1.1);TH.ln(c,a,b,F.bark,u*0.9);TH.ell(c,b[0],b[1],u*0.45,u*0.55,F.endc);}}
  }};
const FRONTIER_HEIGHT={berryBush:'low',fallenLog:'low',boulders:'low',pineTree:'mid',firGrove:'mid'};
Object.keys(FRONTIER_PACK.assets).forEach(id=>{FRONTIER_PACK.assets[id].h=FRONTIER_HEIGHT[id]||'low';});

/* ===== JUNGLE PACK ===== */
const J={st:'#bdb9a0',stD:'#8e8a72',stL:'#dad7c3'};
const jbox=(c,x,y,u,x0,x1,y0,y1,z0,z1)=>TH.box(c,x,y,u,x0,x1,y0,y1,z0,z1,J.st,J.stD,J.stL);
const jsh=(c,x,y,rx,h)=>{c.fillStyle='rgba(8,26,10,.36)';c.beginPath();c.ellipse(x+h*0.16,y+rx*0.06,rx,rx*0.38,0,0,7);c.fill();};
const JUNGLE_PACK={id:'jungle',name:'Jungle',ground:'#587c48',groundDark:'#456a3a',border:'#35552c',
  tiers:{1:{budget:4,decals:2,landmark:0,pool:[]},2:{budget:7,decals:3,landmark:0,pool:[]},3:{budget:11,decals:4,landmark:0,pool:[]},4:{budget:15,decals:5,landmark:0,pool:[]}},
  assets:{
  leafLitter:{cat:'decal',w:2.2,tier:1,weight:4,cost:0,draw(c,x,y,u,v){const r=mulberry(v+8);TH.ell(c,x,y,u*2.1,u*0.9,'#3f5f36');for(let k=0;k<22;k++){const a=r()*6.283,rr=Math.sqrt(r());TH.ell(c,x+Math.cos(a)*u*1.9*rr,y+Math.sin(a)*u*0.8*rr,u*0.17,u*0.08,['#6a5a2e','#4e7a3a','#8a6a30'][k%3],r()*3);}}},
  lilyPond:{cat:'decal',w:2.2,tier:1,weight:2.5,cost:0,draw(c,x,y,u){TH.ell(c,x,y,u*2.2,u*1.0,'#3a5a3a');TH.ell(c,x,y,u*1.95,u*0.86,'#2f7f78');TH.ell(c,x-u*0.2,y-u*0.05,u*1.5,u*0.6,'#3a9a8e');}},
  fernCluster:{cat:'flora',w:1.6,tier:1,weight:4,cost:1,draw(c,x,y,u,v){const r=mulberry(v*5+2);jsh(c,x,y,u*1.6,u*1.5);for(let k=0;k<8;k++){const a=-3.1+k*0.45,l=u*(1.7+r()*0.7),ex=x+Math.cos(a)*l,ey=y-Math.abs(Math.sin(a))*l*0.9-u*0.2;c.strokeStyle=k%2?'#3f8f45':'#4aa14e';c.lineWidth=u*0.07;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(ex-x)*0.45,y-l*0.95,ex,ey);c.stroke();}}},
  palmTree:{cat:'tree',w:1.8,tier:2,weight:3,cost:2,max:2,draw(c,x,y,u,v){const r=mulberry(v*9+4),H=u*(6.2+r()*1.2),lean=(r()-0.5)*u*1.8;jsh(c,x,y,u*2.0,H);c.strokeStyle='#6a5236';c.lineWidth=u*0.52;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+lean*0.2,y-H*0.5,x+lean,y-H);c.stroke();
    const tx=x+lean,ty=y-H;for(let k=0;k<8;k++){const a=-3.1+k*0.55,l=u*2.6,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*0.5+u*0.8;c.strokeStyle=k%2?'#2f7f3a':'#3f9a48';c.lineWidth=u*0.18;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+(ex-tx)*0.55,ty-u*1.1,ex,ey);c.stroke();}}},
  mossBoulder:{cat:'rock',w:1.6,tier:1,weight:3.5,cost:1,draw(c,x,y,u,v){const r=mulberry(v*13+3);jsh(c,x,y,u*1.9,u*1.4);[[0.0,0.0,1.0,1.0,'#7d7f70'],[-1.0,0.2,0.65,0.6,'#6e7062'],[0.9,0.25,0.6,0.55,'#8a8c7c']].forEach(([dx,dy,sx,sy,col])=>TH.blob(c,x+dx*u,y-u*0.55*sy+dy*u,u*0.9*sx,u*0.75*sy,col,r,9));}},
  glyphBlock:{cat:'ruin',w:1.3,tier:1,weight:3.5,cost:1,draw(c,x,y,u){jsh(c,x,y,u*1.4,u*2);jbox(c,x,y,u,-1.0,1.0,-0.8,0.8,0,1.6);}}
  }};
const JUNGLE_HEIGHT={fernCluster:'low',mossBoulder:'low',glyphBlock:'low',palmTree:'mid'};
Object.keys(JUNGLE_PACK.assets).forEach(id=>{JUNGLE_PACK.assets[id].h=JUNGLE_HEIGHT[id]||'low';});

const KEEP_OUT={rx:0.52,ry:0.34};
function placeThemeAssets(pack,tier,R,seed,opts){
  opts=opts||{};const avoid=opts.avoid||null;
  const rnd=mulberry(seed*7919+tier*131), u=R*0.068, T=pack.tiers[tier], out=[], decals=[], TAU=Math.PI*2;
  if(!T)return {assets:out,decals,u};
  const inside=(x,y,k)=>{const X=Math.abs(x)/R,Y=Math.abs(y)/(0.58*R);return X<=0.866*k&&Y<=k-X/1.732;};
  const ids=Object.keys(pack.assets), cnt={};
  const free=(x,y,w)=>out.every(o=>Math.hypot(o.x-x,(o.y-y)*1.7)>(o.w+w)*u*0.8);
  const clearOfCenter=(x,y,w,h)=>{if(avoid){const kk=h==='tall'?0.75:0.85;for(const a of avoid){if(Math.hypot(x-a.x,(y-a.y)*1.7)<a.r+w*u*kk)return false;}return true;}const kx=h==='tall'?0.28:0.75,ky=h==='tall'?0.18:0.4,ex=R*KEEP_OUT.rx+w*u*kx,ey=R*KEEP_OUT.ry+w*u*ky;return x*x/(ex*ex)+y*y/(ey*ey)>1;};
  const zoneOK=(a,x,y)=>{const h=a.h||'low';if(h==='low')return true;const ax=Math.abs(x)/R;if(y>R*0.12)return h==='mid'&&ax>0.5;if(y>=-R*0.12)return h==='mid'||ax>0.55;return true;};
  const ringPoint=(tmax)=>{const th=rnd()*TAU,dx=Math.cos(th),dy=Math.sin(th);let lo=0,hi=R*1.2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(inside(dx*m,dy*m,0.9))lo=m;else hi=m;}const t=0.5+rnd()*((tmax||1)-0.5);return[dx*lo*t,dy*lo*t];};
  const spot=a=>{for(let i=0;i<120;i++){const p=ringPoint(a.h==='mid'?0.92:1);if(clearOfCenter(p[0],p[1],a.w,a.h)&&zoneOK(a,p[0],p[1])&&free(p[0],p[1],a.w))return p;}return null;};
  const add=(id,x,y)=>{const a=pack.assets[id];out.push({id,x,y,v:Math.floor(rnd()*1000),w:a.w});cnt[id]=(cnt[id]||0)+1;};
  for(let i=0;i<Math.round(T.decals*(opts.decalScale==null?1:opts.decalScale));i++){const pool=ids.filter(id=>pack.assets[id].cat==='decal'&&pack.assets[id].tier<=tier),id=pool[Math.floor(rnd()*pool.length)];
    for(let t=0;t<40;t++){const p=ringPoint();if(clearOfCenter(p[0],p[1],pack.assets[id].w*0.5)){decals.push({id,x:p[0],y:p[1],v:Math.floor(rnd()*1000)});break;}}}
  let budget=Math.max(0,Math.round(T.budget*(opts.budgetScale==null?1:opts.budgetScale)));const maxW=opts.maxW==null?1e9:opts.maxW;
  let guard=0;while(budget>0&&guard++<500){const pool=ids.filter(id=>{const a=pack.assets[id];return a.cat!=='decal'&&a.cat!=='landmark'&&a.tier<=tier&&a.cost<=budget&&a.w<=maxW&&(cnt[id]||0)<(a.max||3);});
    if(!pool.length)break;let tot=0;pool.forEach(id=>tot+=pack.assets[id].weight);let pick=rnd()*tot,id=pool[0];for(const q of pool){pick-=pack.assets[q].weight;if(pick<=0){id=q;break;}}
    const a=pack.assets[id],p=spot(a);if(p){add(id,p[0],p[1]);budget-=a.cost;}else{cnt[id]=99;}}
  return {assets:out,decals,u};
}
function drawThemeGround(ctx,cx,cy,R,pack,border){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i+30);ctx[i?'lineTo':'moveTo'](cx+R*Math.cos(a),cy+R*Math.sin(a)*0.58);}ctx.closePath();
  ctx.fillStyle=pack.ground;ctx.fill();ctx.lineWidth=Math.max(1.5,R*0.03);ctx.strokeStyle=border||pack.border;ctx.stroke();}
function drawThemeDecals(ctx,cx,cy,pack,pl,tm){pl.decals.forEach(d=>pack.assets[d.id].draw(ctx,cx+d.x,cy+d.y,pl.u,d.v,tm||0));}
/* ===== END PACK CODE ===== */

/* ===== MACK POWER SPLASH SHUTTLE LAUNCH WATER COASTER (1-HEX) =====
 * Modeled after Aquaman: Power Wave (Six Flags Over Texas) & Pulsar (Walibi Belgium):
 *   1. Tight Single-Tile Pointy-Top Isometric Hex Footprint (`hexes = [[0, 0]]`, `ry = 0.58 * R`):
 *      - Pulled inward (`s` in [-0.64, +0.64], compact lateral footprint) so the turntable station,
 *        splashdown lagoon, spikes, and all support footings sit comfortably inside the single hex
 *        border across all 3 orientation modes ('std' NW-SE, 'rot' 120° N-S, and 'mir' NE-SW).
 *   2. Lower-Profile Twin Shuttle Spikes & Slim Tubular Steel A-Frame Supports:
 *      - Peak spike height reduced by ~35% (`z` up to `0.56 * R` on Rear Spike, `0.73 * R` on Forward Spike).
 *      - Slim tubular steel columns (`rBase` ~ `0.0085 * R`) and tighter A-frame leg spread
 *        (`0.065 * R` to `0.105 * R`) with footings clamped strictly inside the hex tile.
 */

// Open-ended shuttle track curve parameter u in [0, 1]:
function mpsLayout(R, mode) {
  mpsLayout._c = mpsLayout._c || {};
  const key = mode + '|' + R;
  if (mpsLayout._c[key]) return mpsLayout._c[key];

  // Orient axis vectors inside the single pointy-top hex (ry = 0.58 * R)
  let ax, lt;
  if (mode === 'rot') {
    // Rotated 120° orientation (front-right to back-left-top)
    ax = [-0.28, -0.55];
    lt = [0.88, -0.18];
  } else if (mode === 'mir') {
    // Mirrored NE-SW orientation (front-right station -> back-left tall spike)
    ax = [-0.82, -0.34];
    lt = [-0.36, 0.52];
  } else {
    // Standard NW-SE orientation (front-left station -> back-right tall spike)
    ax = [0.82, -0.34];
    lt = [0.36, 0.52];
  }

  // Tighter longitudinal span (s in [-0.64, +0.64]) & ~35% lower spike heights (zMax = 0.73)
  // [s, v, z, flag] where flag: 1=rear spike, 2=station turntable, 3=LSM launch & splashdown pool, 4=forward spike
  const W = [
    [-0.64,  0.00, 0.550, 1], // 0: Top of Rear Spike (compact ~80° incline)
    [-0.59,  0.00, 0.405, 1], // 1: Upper Rear Spike
    [-0.53,  0.00, 0.235, 1], // 2: Mid Rear Spike
    [-0.44,  0.00, 0.088, 1], // 3: Rear Spike pull-out transition
    [-0.34,  0.00, 0.058, 2], // 4: Turntable Boarding Station Entry
    [-0.23,  0.00, 0.058, 2], // 5: Turntable Boarding Station Center
    [-0.12,  0.00, 0.050, 3], // 6: LSM Launch & Lagoon Entry
    [ 0.04,  0.00, 0.038, 3], // 7: Splashdown Lagoon Center (lowest dip in water basin)
    [ 0.21,  0.00, 0.038, 3], // 8: Splashdown Lagoon Exit / LSM Booster
    [ 0.36,  0.00, 0.055, 3], // 9: Splashdown Plunge Pull-out
    [ 0.47,  0.00, 0.145, 4], // 10: Forward Spike lower transition
    [ 0.55,  0.00, 0.340, 4], // 11: Forward Spike mid climb
    [ 0.60,  0.00, 0.545, 4], // 12: Forward Spike upper climb
    [ 0.64,  0.00, 0.730, 4]  // 13: Top of Forward Spike (~35% shorter, proportional to 1 hex)
  ];

  const N = 420;
  const m = W.length;
  const dense = [];

  for (let i = 0; i < m - 1; i++) {
    const p0 = W[Math.max(0, i - 1)];
    const p1 = W[i];
    const p2 = W[i + 1];
    const p3 = W[Math.min(m - 1, i + 2)];
    const subSteps = 32;
    for (let q = 0; q < subSteps; q++) {
      const t = q / subSteps, t2 = t * t, t3 = t2 * t;
      const cr = (v0, v1, v2, v3) => 0.5 * ((2 * v1) + (-v0 + v2) * t + (2 * v0 - 5 * v1 + 4 * v2 - v3) * t2 + (-v0 + 3 * v1 - 3 * v2 + v3) * t3);
      const sVal = cr(p0[0], p1[0], p2[0], p3[0]) * R;
      const vVal = cr(p0[1], p1[1], p2[1], p3[1]) * R;
      const zVal = Math.max(0.035, cr(p0[2], p1[2], p2[2], p3[2])) * R;
      dense.push({
        gx: ax[0] * sVal + lt[0] * vVal,
        gy: ax[1] * sVal + lt[1] * vVal,
        z: zVal,
        sNorm: cr(p0[0], p1[0], p2[0], p3[0]),
        flag: p1[3],
        seg: i + t
      });
    }
  }
  const pLast = W[m - 1];
  dense.push({
    gx: ax[0] * pLast[0] * R,
    gy: ax[1] * pLast[0] * R,
    z: pLast[2] * R,
    sNorm: pLast[0],
    flag: pLast[3],
    seg: m - 1
  });

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].gx - dense[i - 1].gx, dense[i].gy - dense[i - 1].gy, dense[i].z - dense[i - 1].z));
  }
  const Lt = cum[cum.length - 1];

  const g = [], z = [], flagArr = [], segIdx = [], sNormArr = [];
  let j = 0;
  for (let i = 0; i < N; i++) {
    const d = (i / (N - 1)) * Lt;
    while (j < cum.length - 2 && cum[j + 1] < d) j++;
    const t = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
    const A0 = dense[j], A1 = dense[j + 1];
    g.push([A0.gx + (A1.gx - A0.gx) * t, A0.gy + (A1.gy - A0.gy) * t]);
    z.push(A0.z + (A1.z - A0.z) * t);
    flagArr.push(A0.flag);
    segIdx.push(A0.seg + (A1.seg - A0.seg) * t);
    sNormArr.push(A0.sNorm + (A1.sNorm - A0.sNorm) * t);
  }

  // Lateral normal in ground plane
  const axLen = Math.hypot(ax[0], ax[1]) || 1;
  const ux = ax[0] / axLen, uy = ax[1] / axLen;
  const nVec = [-uy, ux];

  // Find key track indices matched to the tighter sNorm range
  let stationIdx = 0, poolStartIdx = 0, poolEndIdx = N - 1;
  for (let i = 0; i < N; i++) {
    if (Math.abs(sNormArr[i] - (-0.25)) < 0.03) stationIdx = i;
    if (Math.abs(sNormArr[i] - (-0.09)) < 0.03) poolStartIdx = i;
    if (Math.abs(sNormArr[i] - (0.37)) < 0.03) poolEndIdx = i;
  }

  return (mpsLayout._c[key] = {
    N, g, z, flagArr, segIdx, sNormArr,
    ax, lt, nVec, Lt, ds: Lt / N,
    stationIdx, poolStartIdx, poolEndIdx,
    hexes: [[0, 0]]
  });
}

// Authentic Mack Power Splash (Aquaman: Power Wave / Pulsar) multi-pass shuttle kinematics:
// Track normalized position u in [0, 1]:
//   u = 0.04 : Top of Rear Spike
//   u = 0.30 : Turntable Boarding Station
//   u = 0.56 : Splashdown Lagoon Basin
//   u = 0.96 : Top of Towering Forward Spike
function samplePowerSplashCycle(cycleSec) {
  const totalSec = 15.2;
  const t = ((cycleSec % totalSec) + totalSec) % totalSec;
  const uStation = 0.305;
  const smooth = x => x * x * (3 - 2 * x);
  const easeOut = x => 1 - Math.pow(1 - x, 2.2);
  const easeIn = x => Math.pow(x, 2.1);

  let u = uStation;
  let state = 'Boarded / Dwell';
  let splash = 0;
  let dir = 1; // +1 = forward toward tall spike, -1 = backward toward rear spike
  let turntableAngle = 0;

  if (t < 2.2) {
    // 1. Boarded / Dwell on the turntable boarding station (subtle turntable indexing at end of dwell)
    u = uStation;
    state = 'Boarded / Dwell';
    if (t > 1.3) {
      turntableAngle = smooth((t - 1.3) / 0.9) * Math.PI * 0.5;
    }
  } else if (t < 4.1) {
    // 2. Launch 1 (Forward): LSM launch halfway up the Forward Spike (u: 0.305 -> 0.72)
    const p = (t - 2.2) / 1.9;
    u = uStation + (0.72 - uStation) * easeOut(p);
    state = 'Launch 1 (Forward)';
    dir = 1;
    // Light splash wake passing through the lagoon on Launch 1
    if (u > 0.44 && u < 0.64) splash = 0.35 * Math.sin(((u - 0.44) / 0.20) * Math.PI);
  } else if (t < 6.4) {
    // 3. Reverse Boost (Backward): Rolls back from Forward Spike & boosts high up Rear Spike (u: 0.72 -> 0.06)
    const p = (t - 4.1) / 2.3;
    // Slight hangtime at u=0.72 then fast reverse boost through station up rear spike
    const curve = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    u = 0.72 + (0.06 - 0.72) * curve;
    state = 'Reverse Boost (Backward)';
    dir = -1;
    if (u > 0.44 && u < 0.64) splash = 0.45 * Math.sin(((u - 0.44) / 0.20) * Math.PI);
  } else if (t < 9.3) {
    // 4. Max LSM Launch (Top Speed!): Plunges down Rear Spike & launches to top of Forward Spike (u: 0.06 -> 0.965)
    const p = (t - 6.4) / 2.9;
    const curve = p < 0.45 ? (p / 0.45) * (p / 0.45) * 0.45 : 0.45 + 0.55 * easeOut((p - 0.45) / 0.55);
    u = 0.06 + (0.965 - 0.06) * curve;
    state = u > 0.84 ? 'Vertical Spike Crest!' : 'Max LSM Launch!';
    dir = 1;
    if (u > 0.42 && u < 0.66) splash = 0.55 * Math.sin(((u - 0.42) / 0.24) * Math.PI);
  } else if (t < 11.4) {
    // 5. Splashdown Plunge!: Drops vertically from Forward Spike crest into the water lagoon (u: 0.965 -> 0.42)
    const p = (t - 9.3) / 2.1;
    const dropCurve = easeIn(Math.min(1, p / 0.68));
    if (p < 0.68) {
      u = 0.965 + (0.54 - 0.965) * dropCurve;
    } else {
      const pRun = (p - 0.68) / 0.32;
      u = 0.54 + (0.40 - 0.54) * easeOut(pRun);
    }
    state = 'Splashdown Plunge!';
    dir = -1;
    // Dramatic white-water splash plume when hitting the lagoon around u = 0.62 -> 0.44!
    if (p > 0.42) {
      const spT = (p - 0.42) / 0.58;
      splash = Math.sin(Math.min(1, spT) * Math.PI) * 1.15;
    }
  } else if (t < 13.6) {
    // 6. Gentle rollback & Magnetic Brake Return onto Turntable Station (u: 0.40 -> 0.24 -> 0.305)
    const p = (t - 11.4) / 2.2;
    if (p < 0.45) {
      u = 0.40 - 0.14 * smooth(p / 0.45);
    } else {
      u = 0.26 + (uStation - 0.26) * smooth((p - 0.45) / 0.55);
    }
    state = 'Magnetic Brakes & Return';
    dir = p < 0.45 ? -1 : 1;
    if (p < 0.35) splash = 0.28 * (1 - p / 0.35);
  } else {
    // 7. Settled back on turntable boarding station
    u = uStation;
    state = 'Boarded / Dwell';
    dir = 1;
  }

  return { u, state, splash, dir, turntableAngle, timeSec: t };
}

function mpsDraw(ctx, cx, cy, R, op, mode) {
  const accent  = op.accent || '#0284c7';
  const supCol  = op.support || '#1d4ed8';
  const boatCol = op.boat || '#f59e0b';
  const uPos    = typeof op.u === 'number' ? op.u : 0.305;
  const splash  = typeof op.splash === 'number' ? op.splash : 0;
  const timeSec = typeof op.timeSec === 'number' ? op.timeSec : 0;
  const turnAng = typeof op.turntableAngle === 'number' ? op.turntableAngle : 0;

  const L = mpsLayout(R, mode);
  const N = L.N;
  const hw = R * 0.0175;
  const spD = R * 0.014;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const poly = (pts, fill, stroke, lw) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = fill; ctx.lineWidth = 0.5; ctx.stroke(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || R * 0.005; ctx.stroke(); }
  };

  const P = i => {
    i = Math.max(0, Math.min(N - 1, i));
    return [L.g[i][0], L.g[i][1] - L.z[i]];
  };

  // Precompute track spine & outer running rail coordinates
  const ED = [];
  for (let i = 0; i < N; i++) {
    const p = P(i);
    const pn = P(Math.min(N - 1, i + 1));
    const pp = P(Math.max(0, i - 1));
    let tx = pn[0] - pp[0], ty = pn[1] - pp[1];
    const tLen = Math.hypot(tx, ty) || 1;
    tx /= tLen; ty /= tLen;

    // Lateral axis across the track
    const lx = L.nVec[0], ly = L.nVec[1];
    // Track local up-normal perpendicular to tangent in screen projection
    let ux = -ty, uy = tx;
    if (uy > 0) { ux = -ux; uy = -uy; }

    const R1 = [p[0] + lx * hw, p[1] + ly * hw];
    const R2 = [p[0] - lx * hw, p[1] - ly * hw];
    const SP = [p[0] - ux * spD, p[1] - uy * spD];
    ED.push({ p, R1, R2, SP, lx, ly, ux, uy, tx, ty });
  }

  const supHi   = shade(supCol, 0.34);
  const supMid  = supCol;
  const supDark = shade(supCol, -0.40);
  const trDark  = shade(accent, -0.44);
  const trMid   = accent;
  const trLight = shade(accent, 0.38);

  const items = [];

  // =========================================================================
  // 1. BUILT-IN TURQUOISE SPLASHDOWN LAGOON BASIN & CONCRETE SEAWALL CURBS
  // =========================================================================
  const iPool0 = L.poolStartIdx;
  const iPool1 = L.poolEndIdx;
  const gP0 = L.g[iPool0];
  const gP1 = L.g[iPool1];
  const lx = L.nVec[0], ly = L.nVec[1];
  const poolHalfW = R * 0.112;
  const wallH = R * 0.018;

  const poolCorners = [
    [gP0[0] + lx * poolHalfW, gP0[1] + ly * poolHalfW],
    [gP1[0] + lx * poolHalfW, gP1[1] + ly * poolHalfW],
    [gP1[0] - lx * poolHalfW, gP1[1] - ly * poolHalfW],
    [gP0[0] - lx * poolHalfW, gP0[1] - ly * poolHalfW]
  ];
  const poolMidY = (gP0[1] + gP1[1]) * 0.5;

  items.push({ k: poolMidY - R * 0.25, f: () => {
    // Outer concrete basin apron & seawall curb
    const outerPad = poolCorners.map(pt => [
      pt[0] + (pt[0] - (gP0[0] + gP1[0]) * 0.5) * 0.16,
      pt[1] + (pt[1] - (gP0[1] + gP1[1]) * 0.5) * 0.16
    ]);
    poly(outerPad, '#cbd5e1', '#64748b', R * 0.005);

    // Deep aquamarine/turquoise lagoon water fill
    poly(poolCorners, '#0284c7', '#0369a1', R * 0.004);
    const innerWater = poolCorners.map(pt => [
      pt[0] - (pt[0] - (gP0[0] + gP1[0]) * 0.5) * 0.14,
      pt[1] - (pt[1] - (gP0[1] + gP1[1]) * 0.5) * 0.14
    ]);
    poly(innerWater, '#0ea5e9');

    // Shimmering water caustic bands & animated ripples
    const poolCx = (gP0[0] + gP1[0]) * 0.5;
    const poolCy = (gP0[1] + gP1[1]) * 0.5;
    for (let r = 0; r < 3; r++) {
      const phaseR = ((timeSec * 0.65 + r * 0.33) % 1);
      const radX = R * (0.04 + phaseR * 0.16);
      const radY = radX * 0.46;
      ctx.strokeStyle = `rgba(224, 242, 254, ${(1 - phaseR) * (0.35 + splash * 0.45)})`;
      ctx.lineWidth = R * (0.004 + splash * 0.004);
      ctx.beginPath();
      ctx.ellipse(poolCx, poolCy, radX, radY, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Raised concrete seawall coping along the front edge
    poly([
      poolCorners[2],
      poolCorners[3],
      [poolCorners[3][0], poolCorners[3][1] - wallH * 0.55],
      [poolCorners[2][0], poolCorners[2][1] - wallH * 0.55]
    ], '#94a3b8', '#475569', R * 0.003);
  }});

  // =========================================================================
  // 2. SLIM TUBULAR STEEL A-FRAME SUPPORTS BRACING BOTH SHUTTLE SPIKES
  // =========================================================================
  // Helper to keep every support footing strictly inside the pointy-top hex (ry = 0.58 * R)
  const clampInsideHex = (pt, margin = 0.84) => {
    const X = Math.abs(pt[0]) / R;
    const Y = Math.abs(pt[1]) / (0.58 * R);
    const maxX = 0.866 * margin;
    let sx = 1, sy = 1;
    if (X > maxX) sx = maxX / X;
    const Xc = X * sx;
    const maxY = margin - Xc / 1.732;
    if (Y > maxY && maxY > 0.05) sy = maxY / Y;
    const scale = Math.min(sx, sy);
    return [pt[0] * scale, pt[1] * scale];
  };

  const drawSteelColumn = (foot, topPt, rBase, rTop) => {
    // Concrete footer pad
    ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
    ctx.beginPath();
    ctx.ellipse(foot[0] + R * 0.004, foot[1] + R * 0.003, rBase * 1.65, rBase * 0.78, 0, 0, 7);
    ctx.fill();

    const fw = rBase * 1.38, fh = rBase * 0.64, fz = R * 0.008;
    poly([
      [foot[0] - fw, foot[1]],
      [foot[0], foot[1] + fh],
      [foot[0] + fw, foot[1]],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] - fw, foot[1] - fz]
    ], '#94a3b8');
    poly([
      [foot[0] - fw, foot[1] - fz],
      [foot[0], foot[1] + fh - fz],
      [foot[0] + fw, foot[1] - fz],
      [foot[0], foot[1] - fh - fz]
    ], '#cbd5e1', '#64748b', R * 0.0025);

    const dx = topPt[0] - foot[0], dy = topPt[1] - foot[1];
    const len = Math.hypot(dx, dy) || 1;
    const px = -dy / len, py = dx / len;
    const f0 = [foot[0], foot[1] - R * 0.007];

    poly([
      [f0[0] - px * rBase, f0[1] - py * rBase],
      [f0[0] + px * rBase, f0[1] + py * rBase],
      [topPt[0] + px * rTop, topPt[1] + py * rTop],
      [topPt[0] - px * rTop, topPt[1] - py * rTop]
    ], supMid);
    line(
      [f0[0] + px * rBase * 0.58, f0[1] + py * rBase * 0.58],
      [topPt[0] + px * rTop * 0.58, topPt[1] + py * rTop * 0.58],
      supDark, rTop * 0.65
    );
    line(
      [f0[0] - px * rBase * 0.40, f0[1] - py * rBase * 0.40],
      [topPt[0] - px * rTop * 0.40, topPt[1] - py * rTop * 0.40],
      supHi, rTop * 0.55
    );
  };

  // Slimmer, tighter A-frame bents tucked cleanly inside the single hex boundary
  const spikeBents = [
    { uFrac: 0.02, spread: 0.095, rCol: 0.0092 }, // Rear Spike Crown A-Frame
    { uFrac: 0.11, spread: 0.082, rCol: 0.0086 }, // Rear Spike Mid A-Frame
    { uFrac: 0.20, spread: 0.068, rCol: 0.0078 }, // Rear Spike Lower Bent
    { uFrac: 0.78, spread: 0.072, rCol: 0.0080 }, // Forward Spike Lower Bent
    { uFrac: 0.88, spread: 0.090, rCol: 0.0090 }, // Forward Spike Mid A-Frame
    { uFrac: 0.98, spread: 0.110, rCol: 0.0102 }  // Forward Spike Crown A-Frame
  ];

  spikeBents.forEach(bt => {
    const idx = Math.round(bt.uFrac * (N - 1));
    const gPt = L.g[idx];
    const spPt = ED[idx].SP;
    const spDist = R * bt.spread;
    // Slight inward longitudinal kick toward the lagoon center so footings stay well inside the tile
    const kickDir = bt.uFrac < 0.5 ? 1 : -1;
    const axLen = Math.hypot(L.ax[0], L.ax[1]) || 1;
    const kickX = (L.ax[0] / axLen) * R * 0.036 * kickDir;
    const kickY = (L.ax[1] / axLen) * R * 0.036 * kickDir;

    const footA = clampInsideHex([gPt[0] - lx * spDist + kickX, gPt[1] - ly * spDist + kickY], 0.83);
    const footB = clampInsideHex([gPt[0] + lx * spDist + kickX, gPt[1] + ly * spDist + kickY], 0.83);
    const key = gPt[1] + L.z[idx] * 0.03 - 0.008;

    items.push({ k: key, f: () => {
      const rB = R * bt.rCol;
      const rT = rB * 0.74;
      drawSteelColumn(footA, spPt, rB, rT);
      drawSteelColumn(footB, spPt, rB, rT);

      // Horizontal structural cross-tie collar at ~54% height
      const mA = [footA[0] + (spPt[0] - footA[0]) * 0.54, footA[1] + (spPt[1] - footA[1]) * 0.54];
      const mB = [footB[0] + (spPt[0] - footB[0]) * 0.54, footB[1] + (spPt[1] - footB[1]) * 0.54];
      line(mA, mB, supDark, rT * 1.15);
      line(mA, mB, supHi,   rT * 0.52);
    }});
  });

  // =========================================================================
  // 3. MACK BI-RAIL BOX-SPINE TRACK & COPPER/GOLD LSM LAUNCH STATORS
  // =========================================================================
  for (let i = 0; i < N - 1; i++) {
    const ei = ED[i], ej = ED[i + 1];
    const flg = L.flagArr[i];
    const key = L.g[i][1] + L.z[i] * 0.04;

    items.push({ k: key, f: () => {
      // Central Mack rectangular/tubular spine chord
      line(ei.SP, ej.SP, trDark,  R * 0.0155);
      line(ei.SP, ej.SP, trMid,   R * 0.0102);
      line(ei.SP, ej.SP, trLight, R * 0.0040);

      // Structural cross-ties connecting spine to outer running rails
      if (i % 2 === 0) {
        line(ei.SP, ei.R1, trDark,  R * 0.0052);
        line(ei.SP, ei.R2, trDark,  R * 0.0052);
        line(ei.SP, ei.R1, trMid,   R * 0.0034);
        line(ei.SP, ei.R2, trLight, R * 0.0034);
      }

      // Twin outer tubular steel running rails
      line(ei.R1, ej.R1, trDark,  R * 0.0068);
      line(ei.R2, ej.R2, trDark,  R * 0.0068);
      line(ei.R1, ej.R1, trMid,   R * 0.0048);
      line(ei.R2, ej.R2, trMid,   R * 0.0048);
      line(ei.R1, ej.R1, trLight, R * 0.0020);
      line(ei.R2, ej.R2, trLight, R * 0.0020);

      // Copper/Gold LSM Linear Synchronous Motor stator fins in the launch & lagoon channel
      if ((flg === 2 || flg === 3) && i % 2 === 0) {
        line(ei.p, ej.p, '#f59e0b', R * 0.0065);
        line(ei.p, ej.p, '#fef08a', R * 0.0024);
      }
    }});
  }

  // =========================================================================
  // 4. OPEN-AIR ROTATING TURNTABLE BOARDING STATION (AQUAMAN / PULSAR STYLE)
  // =========================================================================
  const stIdx = L.stationIdx;
  const gSt = L.g[stIdx];
  const stRadX = R * 0.132;
  const stRadY = stRadX * 0.58;
  const zDeck = R * 0.028;
  const zEave = R * 0.125;
  const zPeak = R * 0.158;

  // Back half of circular turntable deck & rear roof columns
  items.push({ k: gSt[1] - R * 0.04, f: () => {
    // Cylindrical concrete turntable base
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.ellipse(gSt[0], gSt[1], stRadX, stRadY, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rotating circular turntable platform top surface
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = R * 0.005;
    ctx.beginPath();
    ctx.ellipse(gSt[0], gSt[1] - zDeck, stRadX * 0.96, stRadY * 0.96, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rotating turntable indexing spokes & safety hazard ring
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = R * 0.003;
    for (let s = 0; s < 4; s++) {
      const a = turnAng + (s * Math.PI) / 2;
      line(
        [gSt[0], gSt[1] - zDeck],
        [gSt[0] + Math.cos(a) * stRadX * 0.90, gSt[1] - zDeck + Math.sin(a) * stRadY * 0.90],
        '#94a3b8',
        R * 0.0032
      );
    }
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = R * 0.0035;
    ctx.beginPath();
    ctx.ellipse(gSt[0], gSt[1] - zDeck, stRadX * 0.86, stRadY * 0.86, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Rear canopy posts
    [-0.7, 0.7].forEach(s => {
      const px = gSt[0] - lx * stRadX * 0.78 + (L.ax[0] * R * 0.09 * s);
      const py = gSt[1] - ly * stRadY * 0.78 + (L.ax[1] * R * 0.09 * s);
      line([px, py - zDeck], [px, py - zEave], supDark, R * 0.011);
    });
  }});

  // Front canopy posts & pitched open-air boarding canopy roof
  items.push({ k: gSt[1] + R * 0.16, f: () => {
    const axLen = Math.hypot(L.ax[0], L.ax[1]) || 1;
    const ux = L.ax[0] / axLen, uy = L.ax[1] / axLen;
    const span = R * 0.108;
    const w = R * 0.092;

    const p0 = [gSt[0] - ux * span, gSt[1] - uy * span];
    const p1 = [gSt[0] + ux * span, gSt[1] + uy * span];

    // Front canopy columns
    [p0, p1].forEach(pt => {
      line([pt[0] + lx * w * 0.85, pt[1] + ly * w * 0.85 - zDeck], [pt[0] + lx * w * 0.85, pt[1] + ly * w * 0.85 - zEave], supMid, R * 0.011);
    });

    const rB0 = [p0[0] - lx * w, p0[1] - ly * w - zEave];
    const rB1 = [p1[0] - lx * w, p1[1] - ly * w - zEave];
    const rF0 = [p0[0] + lx * w, p0[1] + ly * w - zEave];
    const rF1 = [p1[0] + lx * w, p1[1] + ly * w - zEave];
    const rM0 = [p0[0], p0[1] - zPeak];
    const rM1 = [p1[0], p1[1] - zPeak];

    poly([rB0, rB1, rM1, rM0], shade(accent, -0.25), '#334155', R * 0.005);
    poly([rB0, rF0, rM0], '#475569');
    poly([rB1, rF1, rM1], '#64748b');
    poly([rM0, rM1, rF1, rF0], accent, '#334155', R * 0.006);
    line(rF0, rF1, '#f8fafc', R * 0.008);
    line(rM0, rM1, '#facc15', R * 0.007);
  }});

  // =========================================================================
  // 5. SINGLE 20-PASSENGER WIDE-BODIED MACK POWER SPLASH BOAT
  // =========================================================================
  const bIdx = Math.max(0, Math.min(N - 1, Math.round(uPos * (N - 1))));
  const bp = P(bIdx);
  const bpn = P(Math.min(N - 1, bIdx + 3));
  const bpp = P(Math.max(0, bIdx - 3));
  let btx = bpn[0] - bpp[0], bty = bpn[1] - bpp[1];
  const bm = Math.hypot(btx, bty) || 1;
  btx /= bm; bty /= bm;
  const bei = ED[bIdx];

  const boatCenter = [bp[0] + bei.ux * R * 0.010, bp[1] + bei.uy * R * 0.010];
  const halfLen = R * 0.072;
  const halfWid = R * 0.036;

  const qBoat = (a, bb, dz) => [
    boatCenter[0] + btx * a + bei.lx * bb + bei.ux * dz,
    boatCenter[1] + bty * a + bei.ly * bb + bei.uy * dz
  ];

  const boatHullDark  = shade(boatCol, -0.35);
  const boatHullLight = shade(boatCol, 0.32);

  items.push({ k: L.g[bIdx][1] + L.z[bIdx] * 0.04 + 0.025, f: () => {
    // Under-boat steel wheel bogie frame clamping onto rails
    poly([
      qBoat(-halfLen * 0.72, -halfWid * 0.62, -R * 0.005),
      qBoat( halfLen * 0.72, -halfWid * 0.62, -R * 0.005),
      qBoat( halfLen * 0.72,  halfWid * 0.62, -R * 0.005),
      qBoat(-halfLen * 0.72,  halfWid * 0.62, -R * 0.005)
    ], '#1e293b', '#475569', R * 0.0025);

    // Lower sculpted fiberglass boat hull & side splash-deflector sponsons
    const hullPts = [
      qBoat(-halfLen * 1.12,  0,               R * 0.004), // Pointed hydrodynamic stern
      qBoat(-halfLen * 0.78, -halfWid * 1.05,  R * 0.004),
      qBoat( halfLen * 0.78, -halfWid * 1.05,  R * 0.004),
      qBoat( halfLen * 1.14,  0,               R * 0.006), // Pointed hydrodynamic bow
      qBoat( halfLen * 0.78,  halfWid * 1.05,  R * 0.004),
      qBoat(-halfLen * 0.78,  halfWid * 1.05,  R * 0.004)
    ];
    poly(hullPts, boatHullDark, '#1e293b', R * 0.0035);

    // Upper boat gunwale deck & white inner cockpit liner
    const deckPts = [
      qBoat(-halfLen * 1.05,  0,               R * 0.013),
      qBoat(-halfLen * 0.74, -halfWid * 0.96,  R * 0.013),
      qBoat( halfLen * 0.74, -halfWid * 0.96,  R * 0.013),
      qBoat( halfLen * 1.08,  0,               R * 0.015),
      qBoat( halfLen * 0.74,  halfWid * 0.96,  R * 0.013),
      qBoat(-halfLen * 0.74,  halfWid * 0.96,  R * 0.013)
    ];
    poly(deckPts, boatCol, boatHullLight, R * 0.003);

    const cockpitPts = [
      qBoat(-halfLen * 0.76, -halfWid * 0.74,  R * 0.014),
      qBoat( halfLen * 0.72, -halfWid * 0.74,  R * 0.014),
      qBoat( halfLen * 0.72,  halfWid * 0.74,  R * 0.014),
      qBoat(-halfLen * 0.76,  halfWid * 0.74,  R * 0.014)
    ];
    poly(cockpitPts, '#f8fafc', '#64748b', R * 0.002);

    // 4 Rows of 4-Across Riders (16–20 passengers inside the Mack Power Splash boat!)
    const rowOffsets = [-0.54, -0.18, 0.18, 0.54];
    const seatOffsets = [-0.54, -0.18, 0.18, 0.54];
    const shirtColors = ['#38bdf8', '#ef4444', '#22c55e', '#a855f7', '#ec4899'];

    rowOffsets.forEach((rxFrac, rIdx) => {
      seatOffsets.forEach((ryFrac, sIdx) => {
        const torso = qBoat(rxFrac * halfLen, ryFrac * halfWid, R * 0.018);
        const head  = qBoat(rxFrac * halfLen, ryFrac * halfWid, R * 0.026);
        ctx.fillStyle = shirtColors[(rIdx + sIdx) % shirtColors.length];
        ctx.beginPath();
        ctx.arc(torso[0], torso[1], R * 0.0062, 0, 7);
        ctx.fill();
        ctx.fillStyle = '#fde4c8';
        ctx.beginPath();
        ctx.arc(head[0], head[1], R * 0.0052, 0, 7);
        ctx.fill();
      });
    });

    // Dramatic Animated Twin-Wing White-Water Splashdown Plumes!
    if (splash > 0.02) {
      [-1, 1].forEach(sideSign => {
        const plumeBase1 = qBoat(-halfLen * 0.35, sideSign * halfWid * 0.95, R * 0.010);
        const plumeBase2 = qBoat( halfLen * 0.45, sideSign * halfWid * 0.95, R * 0.010);
        const plumeTip1  = qBoat(-halfLen * 0.65, sideSign * halfWid * (1.85 + splash * 1.45), R * (0.045 + splash * 0.135));
        const plumeTip2  = qBoat( halfLen * 0.55, sideSign * halfWid * (1.75 + splash * 1.35), R * (0.040 + splash * 0.125));

        poly([plumeBase1, plumeBase2, plumeTip2, plumeTip1], 'rgba(224, 242, 254, 0.86)');
        poly([
          qBoat(-halfLen * 0.25, sideSign * halfWid * 0.92, R * 0.012),
          qBoat( halfLen * 0.35, sideSign * halfWid * 0.92, R * 0.012),
          qBoat( halfLen * 0.42, sideSign * halfWid * (1.45 + splash * 1.05), R * (0.030 + splash * 0.095)),
          qBoat(-halfLen * 0.45, sideSign * halfWid * (1.50 + splash * 1.05), R * (0.035 + splash * 0.105))
        ], 'rgba(255, 255, 255, 0.94)');

        // Airborne water spray droplets
        for (let d = 0; d < 7; d++) {
          const fAlong = -0.6 + d * 0.22;
          const dropPt = qBoat(
            halfLen * fAlong,
            sideSign * halfWid * (1.5 + splash * (1.1 + (d % 3) * 0.35)),
            R * (0.03 + splash * (0.08 + ((d * 7) % 5) * 0.022))
          );
          ctx.fillStyle = d % 2 ? 'rgba(255,255,255,0.92)' : 'rgba(186,230,253,0.85)';
          ctx.beginPath();
          ctx.arc(dropPt[0], dropPt[1], R * (0.0045 + splash * 0.0045), 0, 7);
          ctx.fill();
        }
      });
    }
  }});

  items.sort((a, b) => a.k - b.k).forEach(it => it.f());
  ctx.restore();
}

function mackPowerSplashSprite(R, mode, accent, support, boat, uPos, splash, timeSec, turnAng, scale) {
  mackPowerSplashSprite._c = mackPowerSplashSprite._c || {};
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio > 1) ? devicePixelRatio : 1;
  const sc = scale || Math.max(2.5, Math.min(3.5, dpr * 2.0));
  const uQuant = Math.round((uPos || 0) * 1000);
  const sQuant = Math.round((splash || 0) * 100);
  const tQuant = Math.round((timeSec || 0) * 20);
  const key = [mode, R, accent, support, boat, uQuant, sQuant, tQuant, sc].join('|');
  if (mackPowerSplashSprite._c[key]) return mackPowerSplashSprite._c[key];

  const W = Math.ceil(2.15 * R);
  const H = Math.ceil(2.40 * R);
  const oy = 1.62 * R;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(W * sc);
  cv.height = Math.ceil(H * sc);
  const g = cv.getContext('2d');
  g.scale(sc, sc);
  g.save();
  g.translate(W / 2, oy);
  mpsDraw(g, 0, 0, R, { accent, support, boat, u: uPos, splash, timeSec, turntableAngle: turnAng }, mode);
  g.restore();

  const keys = Object.keys(mackPowerSplashSprite._c);
  if (keys.length > 180) delete mackPowerSplashSprite._c[keys[0]];
  return (mackPowerSplashSprite._c[key] = { canvas: cv, ox: W / 2, oy, w: W, h: H });
}

function drawMackPowerSplash(ctx, cx, cy, R, o) {
  o = o || {};
  const s = mackPowerSplashSprite(
    R,
    o.mode || 'std',
    o.accent || '#0284c7',
    o.support || '#1d4ed8',
    o.boat || '#f59e0b',
    o.u ?? 0.305,
    o.splash ?? 0,
    o.timeSec ?? 0,
    o.turntableAngle ?? 0,
    o.scale
  );
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(s.canvas, cx - s.ox, cy - s.oy, s.w, s.h);
  ctx.restore();
}

function mackPowerSplashFootprint(R, mode) {
  const L = mpsLayout(R, mode);
  const c = [];
  for (let i = 0; i < L.N; i += 6) {
    c.push({ x: L.g[i][0], y: L.g[i][1], r: R * 0.115 });
  }
  return { tiles: L.hexes, circles: c };
}
      return { draw: drawMackPowerSplash, sample: samplePowerSplashCycle };
    })(),
    legendary_wood: (() => {


/* ===== WOOD COASTER (two lifts, two helixes, three hex tiles, animated train) =====
 * Canonical layout (u along the three-tile line, v toward the viewer): U-turn and station at the west end on the back lane, tall straight
 * lift, a huge first drop, a low swooping S-curve and one long airtime hill, a tall overbanked turnaround on the east tile, then long drawn-out airtime hills
 * back west weaving past the outbound track into a swooping final turn and the brakes. The other footprints bend or rotate this layout.
 * kinds: line, diag, up, down  (+ '-m' = mirrored). */
const WD_ACCENT='#d9342b',WD_SUPPORT='#d8bf94',WD_TRAIN='#d9342b';
function wdShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
const WD_TH=Math.PI/3,WD_CARS=4,WD_SPC=0.080;
function wdHills(C,u0,u1,v,hs,z0,n){const m=hs.length;for(let k=0;k<m;k++)for(let q=1;q<=n;q++){const t=q/n,a=u0+(u1-u0)*(k+t)/m,z=z0+hs[k]*(1-Math.cos(2*Math.PI*t))/2;C.push([a,v(a),z,0]);}}
function wdLoop(P,a,r,shift,fwd,n,z0){const d=[Math.cos(a),Math.sin(a)],l=[-Math.sin(a),Math.cos(a)],out=[];
  for(let k=1;k<=n;k++){const t=k/n,ph=t*2*Math.PI,f=r*Math.sin(ph)+fwd*t;out.push([P[0]+d[0]*f+l[0]*shift*t,P[1]+d[1]*f+l[1]*shift*t,z0+r*(1-Math.cos(ph)),0]);}return out;}
function wdControl(){const C=[],T={};const add=(u,v,z,b,tag)=>{C.push([u,v,z,b||0]);if(tag)T[tag]=C.length-1;};
  const ease=t=>(1-Math.cos(Math.PI*Math.max(0,Math.min(1,t))))/2;
  const knots=K=>u=>{const s=K[0][0]<K[K.length-1][0]?1:-1;for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(s*(u-a[0])>=0&&s*(u-b[0])<=0)return a[1]+(b[1]-a[1])*ease((u-a[0])/(b[0]-a[0]));}return u*s<K[0][0]*s?K[0][1]:K[K.length-1][1];};
  const hill=(u,u0,u1,h)=>u<=u0||u>=u1?0:h*(1-Math.cos(2*Math.PI*(u-u0)/(u1-u0)))/2;
  const helix=(cu,cv,r,th0,deg,z0,z1,n,t0,t1)=>{for(let k=1;k<=n;k++){const t=k/n,th=(th0+deg*t)*Math.PI/180,env=Math.min(1,Math.sin(Math.PI*t)*5);add(cu+r*Math.cos(th),cv+r*Math.sin(th),z0+(z1-z0)*t,-42*env,k===1?t0:k===n?t1:null);}};
  /* station on the back lane (heading east), then lift hill 1 */
  add(-1.70,-0.32,0.06,0,'stA');add(-1.48,-0.32,0.06);add(-1.28,-0.32,0.06,0,'stB');
  add(-1.16,-0.32,0.08,0,'lift0');add(-1.02,-0.32,0.16);add(-0.88,-0.32,0.26);add(-0.74,-0.32,0.36);add(-0.60,-0.32,0.46);add(-0.50,-0.32,0.52,0,'lift1');
  add(-0.40,-0.32,0.55,0,'crest');add(-0.30,-0.32,0.49);add(-0.18,-0.31,0.35);add(-0.06,-0.29,0.20);add(0.06,-0.25,0.10);add(0.16,-0.20,0.07,0,'dropEnd');
  /* weaving outbound: airtime hill, a swerve to the far lane and back, a hump up into the first helix */
  {const vO=knots([[0.16,-0.20],[0.45,0.00],[0.80,-0.16],[1.10,-0.34],[1.50,-0.30]]);
   const zO=u=>0.07+hill(u,0.16,0.78,0.26)+hill(u,0.78,1.20,0.09)+0.26*ease((u-1.20)/0.34);
   for(let k=1;k<=26;k++){const u=0.16+1.40*k/26;add(u,vO(u),zO(u),0,k===26?'h1pre':null);}}
  /* mid-ride helix, one and a half turns on the far tile, dropping from the hump */
  helix(1.82,0,0.30,-90,540,0.34,0.17,56,'h1a','h1b');
  /* second lift hill back toward the west, then a long drop */
  add(1.52,0.30,0.17,0,'lift2a');add(1.34,0.30,0.24);add(1.16,0.29,0.31);add(1.00,0.29,0.39);add(0.86,0.29,0.46);add(0.76,0.29,0.50,0,'lift2b');
  add(0.64,0.29,0.50,0,'crest2');add(0.54,0.29,0.43);add(0.44,0.28,0.30);add(0.34,0.27,0.17);add(0.24,0.26,0.09,0,'drop2End');
  /* swerving return: low S-turns and a hill into the second helix on the middle tile */
  {const vR=knots([[0.24,0.26],[0.10,0.40],[-0.05,0.34]]);for(let k=1;k<=6;k++){const u=0.24-0.29*k/6;add(u,vR(u),0.09+0.21*ease((0.24-u)/0.29),u>0?-6:0);}}
  add(-0.34,0.36,0.30);
  helix(-0.58,0.10,0.26,90,720,0.30,0.12,72,'h2a','h2b');
  add(-0.86,0.35,0.10);add(-1.16,0.32,0.08);add(-1.46,0.30,0.07,0,'brakeA');
  {const pts=[[-1.66,0.32,0.08,-8],[-1.92,0.30,0.13,-18],[-2.14,0.21,0.18,-28],[-2.26,0.03,0.20,-30],[-2.23,-0.16,0.16,-26],[-2.07,-0.29,0.11,-18],[-1.88,-0.33,0.07,-8]];pts.forEach((p,i)=>add(p[0],p[1],p[2],p[3],i===0?'fturn0':i===pts.length-1?'fturn1':null));}
  return{pts:C,tags:T};}
/* centripetal Catmull-Rom with shortest-angle interpolation of the bank (4th) component */
function wdSpline(P){const n=P.length,out=[],S=12,d3=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))||1e-3;
  for(let i=0;i<n;i++){const p1=P[i],un=p=>{const q=p.slice();q[3]+=360*Math.round((p1[3]-p[3])/360);return q;},p0=un(P[(i-1+n)%n]),p2=un(P[(i+1)%n]),p3=un(P[(i+2)%n]),t0=0,t1=t0+d3(p0,p1),t2=t1+d3(p1,p2),t3=t2+d3(p2,p3);
    for(let k=0;k<S;k++){const t=t1+(t2-t1)*k/S,lp=(a,b,ta,tb)=>a.map((v,q)=>v*(tb-t)/(tb-ta)+b[q]*(t-ta)/(tb-ta));
      const A1=lp(p0,p1,t0,t1),A2=lp(p1,p2,t1,t2),A3=lp(p2,p3,t2,t3),B1=lp(A1,A2,t0,t2),B2=lp(A2,A3,t1,t3);out.push({p:lp(B1,B2,t1,t2),ci:i+k/S});}}
  return out;}
function wdLayout(kind){wdLayout._c=wdLayout._c||{};if(wdLayout._c[kind])return wdLayout._c[kind];
  const shape=kind.split('-')[0],mir=/-m$/.test(kind),th=shape==='diag'?WD_TH:0,c=Math.cos(th),s=Math.sin(th),beta=shape==='up'?-WD_TH:shape==='down'?WD_TH:0;
  const mapV=(a,b)=>{const x=a*c-b*s,y=a*s+b*c;return[mir?-x:x,y];};
  const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  let {pts,tags}=wdControl();
  if(beta)pts=pts.map(p=>{const a=beta*sm((p[0]-0.35)/0.8),ca=Math.cos(a),sa=Math.sin(a);return[p[0]*ca-p[1]*sa,p[0]*sa+p[1]*ca,p[2],p[3]];});
  const raw=wdSpline(pts),M=raw.length,Lc=[0];for(let i=1;i<=M;i++){const a=raw[i-1].p,b=raw[i%M].p;Lc.push(Lc[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));}
  const tot=Lc[M],step=0.011,N=Math.round(tot/step),ds=tot/N,S=[];let j=0;
  for(let m=0;m<N;m++){const sl=m/N*tot;while(Lc[j+1]<sl)j++;const f=(sl-Lc[j])/(Lc[j+1]-Lc[j]||1),a=raw[j],b=raw[(j+1)%M];let cb=b.ci;if(cb<a.ci)cb+=pts.length;S.push({p:a.p.map((v,q)=>v+(b.p[q]-v)*f),ci:a.ci+(cb-a.ci)*f});}
  const Q=S.map(x=>x.p),T3=[],L0=[];let prev=null;
  for(let i=0;i<N;i++){const a=Q[(i-1+N)%N],b=Q[(i+1)%N];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const m=Math.hypot(...t)||1;t=t.map(v=>v/m);T3.push(t);
    const hh=Math.hypot(t[0],t[1]);let l=hh>0.05?[-t[1]/hh,t[0]/hh]:(prev||[0,1]);if(prev&&l[0]*prev[0]+l[1]*prev[1]<0)l=[-l[0],-l[1]];prev=l;L0.push(l);}
  const out=[];
  for(let i=0;i<N;i++){const t=T3[i],t2=T3[(i+2)%N],t0=T3[(i-2+N)%N];const hh=Math.hypot(t[0],t[1]),h0=Math.hypot(t0[0],t0[1]),h2=Math.hypot(t2[0],t2[1]);
    let kap=0;if(hh>0.5&&h0>0.5&&h2>0.5){const a0=Math.atan2(t0[1],t0[0]),a2=Math.atan2(t2[1],t2[0]);let da=a2-a0;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;kap=da/(4*ds);}
    const base=Q[i][3]*Math.PI/180,sg=Math.cos(base)>=0?1:-1,auto=-sg*Math.max(-0.95,Math.min(0.95,kap*0.2))*hh,bank=base+auto;
    const l0=[L0[i][0],L0[i][1],0],n0=[t[1]*l0[2]-t[2]*l0[1],t[2]*l0[0]-t[0]*l0[2],t[0]*l0[1]-t[1]*l0[0]];
    const cb=Math.cos(bank),sb=Math.sin(bank),Lv=[l0[0]*cb+n0[0]*sb,l0[1]*cb+n0[1]*sb,l0[2]*cb+n0[2]*sb],Nv=[n0[0]*cb-l0[0]*sb,n0[1]*cb-l0[1]*sb,n0[2]*cb-l0[2]*sb];
    const w=mapV(Q[i][0],Q[i][1]),lw=mapV(Lv[0],Lv[1]),nw=mapV(Nv[0],Nv[1]),tw=mapV(t[0],t[1]);
    out.push({X:w[0],Y:w[1],Z:Q[i][2],u:Q[i][0],v:Q[i][1],L:[lw[0],lw[1],Lv[2]],N:[nw[0],nw[1],Nv[2]],T:[tw[0],tw[1],t[2]],ci:S[i].ci,slope:Math.abs(t[2])});}
  const idx=ci=>{let bi=0,bd=1e9;out.forEach((o,i)=>{const d=Math.abs(o.ci-ci);if(d<bd){bd=d;bi=i;}});return bi;};
  const tg={};Object.keys(tags).forEach(k=>tg[k]=idx(tags[k]));
  const cC=shape==='up'?[0.866,-1.5]:shape==='down'?[0.866,1.5]:[1.732,0],hexes=[[-1.732,0],[0,0],cC];
  return wdLayout._c[kind]={N,ds,S:out,tg,th,mir,kind,hexes:hexes.map(h=>mapV(h[0],h[1])),mapV};}
/* ---- ride cycle: speed profile along the circuit, head = float sample index of the lead car ---- */
function wdCycle(kind){kind=kind||'line';wdCycle._c=wdCycle._c||{};if(wdCycle._c[kind])return wdCycle._c[kind];const L=wdLayout(kind),N=L.N,ds=L.ds,S=L.S,tg=L.tg;
  let stop=tg.stB;for(let i=tg.stA;i<N;i++)if(S[i].u>=-1.36){stop=i;break;}
  const O=j=>(stop+j)%N,rel=k=>(tg[k]-stop+N)%N,g=2.4,vch=0.30,vs=0.10,ab=0.9;
  const j1=rel('lift0'),j2=rel('lift1'),j3=rel('lift2a'),j4=rel('lift2b'),zc1=S[O(j2)].Z,zc2=S[O(j4)].Z;
  const v=new Array(N);
  for(let j=0;j<N;j++){const o=S[O(j)];let sp;
    if(j<j1)sp=Math.sqrt(0.0009+2*0.05*j*ds*3);
    else if(j<j2||(j>=j3&&j<j4))sp=vch;
    else if(j<j3){const fr=(j-j2)/(j3-j2),Eh=vch*vch+2*g*(zc1-o.Z)*(1-0.30*fr);sp=Math.max(Math.sqrt(Math.max(Eh,0)),0.26);}
    else{const fr=(j-j4)/(N-j4),Eh=vch*vch+2*g*(zc2-o.Z)*(1-0.35*fr);sp=Math.max(Math.sqrt(Math.max(Eh,0)),0.24);}
    sp=Math.min(sp,Math.sqrt(vs*vs+2*ab*(N-j)*ds));v[j]=Math.max(0.06,sp);}
  const tm=[0];for(let j=0;j<N;j++)tm.push(tm[j]+ds/((v[j]+v[(j+1)%N])*0.5));
  const dwell=3.4,total=tm[N]+dwell;
  const names=[[0,tg.lift0,'Departing'],[tg.lift0,tg.lift1,'Lift hill'],[tg.lift1,tg.dropEnd,'First drop'],[tg.dropEnd,tg.h1a,'Airtime hills and turns'],[tg.h1a,tg.h1b+1,'Mid-ride helix'],[tg.h1b+1,tg.lift2b+1,'Second lift hill'],[tg.lift2b+1,tg.drop2End,'Second drop'],[tg.drop2End,tg.h2a,'Swerving turns'],[tg.h2a,tg.h2b+1,'Final helix'],[tg.h2b+1,tg.fturn0,'Brake run'],[tg.fturn0,N,'Final turn into the station']];
  const stateAt=i=>{const ii=(i+N)%N;for(const[a,b,n] of names)if(ii>=a&&ii<b)return n;return'Final turn into the station';};
  return wdCycle._c[kind]={N,stop,total,dwell,tm,stateAt};}
function wdSample(time,kind){const C=wdCycle(kind),t=((time%C.total)+C.total)%C.total;if(t<C.dwell)return{head:C.stop,state:'Boarding'};
  const tt=t-C.dwell;let lo=0,hi=C.N;while(lo<hi-1){const m=(lo+hi)>>1;if(C.tm[m]<=tt)lo=m;else hi=m;}const f=(tt-C.tm[lo])/((C.tm[lo+1]-C.tm[lo])||1),head=(C.stop+lo+f)%C.N;
  return{head,state:C.stateAt(Math.floor(head))};}

/* static layer (track, supports, station) cached as a depth-sorted item list; the train is merged in per frame */
function wdBuild(R,kind,o){wdBuild._c=wdBuild._c||{};const key=[kind,R,o.accent,o.support].join('|');if(wdBuild._c[key])return wdBuild._c[key];
  const accent=o.accent,sup=o.support,L=wdLayout(kind),N=L.N,S=L.S,hw=0.0175,thk=0.012,sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R];
  const ctx0=null;const items=[];
  const line=(c,a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();};
  const poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();c.strokeStyle=fill;c.lineWidth=0.7;c.stroke();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||R*0.006;c.stroke();}};
  const P=i=>{const q=S[(i+N)%N];return sc(q.X,q.Y,q.Z);};
  const ED=S.map(q=>{const c=sc(q.X,q.Y,q.Z),Lx=q.L,Nn=q.N,e=(s,w)=>sc(q.X+Lx[0]*hw*w*s,q.Y+Lx[1]*hw*w*s,q.Z+Lx[2]*hw*w*s);
    const vis=Nn[1]+0.58*Nn[2]>0.02;return{p:c,E1:e(1,1),E2:e(-1,1),R1:e(1,0.8),R2:e(-1,0.8),vis,off:[-Nn[0]*thk*R,-(0.58*Nn[1]-Nn[2])*thk*R]};});
  let ctx=null;const push=o=>items.push({k:o.k,f:c=>{ctx=c;o.f();}});
  const Gd=i=>{const o=S[(i+N)%N];return[o.X*R,0.58*o.Y*R];};
  const woodL=sup,woodD=wdShade(sup,-0.45),woodM=wdShade(sup,-0.12),lev=R*0.05,railD=wdShade(accent,-0.55);
  const lifts=i=>(i>=L.tg.lift0&&i<L.tg.lift1)||(i>=L.tg.lift2a&&i<L.tg.lift2b);
  /* lattice trestle under the whole track: ledgers (chunked so they depth-sort), posts, X-bracing */
  const maxZ=Math.max(...S.map(o=>o.Z))*R,Mlev=Math.floor(maxZ/lev),CH=22,step=Math.max(3,Math.round(0.046/L.ds));
  for(let c0=0;c0<N;c0+=CH){const c1=Math.min(N,c0+CH+1);let sy=0,sz=0,n=0;for(let i=c0;i<c1;i++){const o=S[i%N];sy+=0.58*o.Y;sz+=o.Z;n++;}const kk=sy/n+sz/n*0.02-0.012;
    push({k:kk-0.004,f:()=>{ctx.beginPath();for(let i=c0;i<c1;i++){const q=Gd(i);i===c0?ctx.moveTo(q[0],q[1]):ctx.lineTo(q[0],q[1]);}for(let i=c1-1;i>=c0;i--){const q=Gd(i);ctx.lineTo(q[0],q[1]-S[i%N].Z*R);}ctx.closePath();ctx.fillStyle='rgba(222,200,160,0.07)';ctx.fill();}});
    push({k:kk,f:()=>{for(let m=1;m<=Mlev;m++){const hz=m*lev;let pen=false;ctx.beginPath();for(let i=c0;i<c1;i++){const q=Gd(i),zi=S[i%N].Z*R;if(zi>=hz+R*0.012){pen?ctx.lineTo(q[0],q[1]-hz):ctx.moveTo(q[0],q[1]-hz);pen=true;}else pen=false;}
      ctx.strokeStyle='rgba(110,86,56,.4)';ctx.lineWidth=R*0.0055;ctx.save();ctx.translate(R*0.002,R*0.0025);ctx.stroke();ctx.restore();ctx.strokeStyle=woodL;ctx.lineWidth=R*0.0045;ctx.stroke();}}});}
  for(let i=0;i<N;i+=step){const j=(i+step)%N,oi=S[i],oj=S[j],zi=oi.Z*R,zj=oj.Z*R;if(Math.max(zi,zj)<R*0.05)continue;const gi=Gd(i),gj=Gd(j);if(Math.hypot(gi[0]-gj[0],gi[1]-gj[1])>R*0.2)continue;
    if(oi.u>-1.80&&oi.u<-1.24&&oi.v>-0.46&&oi.v<-0.18&&oi.Z<0.12)continue;const kk=(gi[1]+gj[1])/2+(zi+zj)/2*0.02-0.01;
    push({k:kk/R,f:()=>{ctx.strokeStyle=woodD;ctx.globalAlpha=0.4;ctx.lineWidth=R*0.0065;ctx.beginPath();ctx.moveTo(gi[0]+R*0.002,gi[1]+R*0.002);ctx.lineTo(gi[0]+R*0.002,gi[1]-zi+R*0.012);ctx.stroke();ctx.globalAlpha=1;line(ctx,gi,[gi[0],gi[1]-zi+R*0.012],woodL,R*0.0048);
      const lo=Math.min(zi,zj)-R*0.012,nm=Math.floor(lo/lev);for(let m=0;m<nm;m++){const za=m*lev,zb=(m+1)*lev;line(ctx,[gi[0],gi[1]-za],[gj[0],gj[1]-zb],woodM,R*0.0034);line(ctx,[gj[0],gj[1]-za],[gi[0],gi[1]-zb],woodM,R*0.0034);}
      const top=nm*lev;if(zj-R*0.012>top+R*0.01)line(ctx,[gi[0],gi[1]-top],[gj[0],gj[1]-Math.min(zj-R*0.012,top+lev)],woodM,R*0.0034);if(zi-R*0.012>top+R*0.01)line(ctx,[gj[0],gj[1]-top],[gi[0],gi[1]-Math.min(zi-R*0.012,top+lev)],woodM,R*0.0034);}});}
  /* cap beams under the deck with raked outriggers */
  for(let i=6;i<N;i+=step*3){const o=S[i];if(o.Z<0.08)continue;const lm=Math.hypot(o.L[0],0.58*o.L[1]),lu=[o.L[0]/lm,0.58*o.L[1]/lm],top=[ED[i].p[0],ED[i].p[1]+R*0.016],w=R*0.052;
    push({k:0.58*o.Y+o.Z*0.05-0.003,f:()=>{line(ctx,[top[0]-lu[0]*w,top[1]-lu[1]*w],[top[0]+lu[0]*w,top[1]+lu[1]*w],wdShade(sup,-0.25),R*0.0075);[-1,1].forEach(s=>{const a=[top[0]+lu[0]*w*s,top[1]+lu[1]*w*s],b=[top[0]+lu[0]*w*0.15*s,top[1]+R*0.06];line(ctx,a,b,woodM,R*0.0034);});}});}
  /* track: laminated wood deck, steel rails, chain-lift ratchet ties */
  for(let i=0;i<N;i++){const j=(i+1)%N,ei=ED[i],ej=ED[j],o=S[i],key=0.58*o.Y+o.Z*0.05,lift=lifts(i);
    push({k:key,f:()=>{const off=ei.off;
      if(ei.vis){const nearE1=(ei.E1[1]+ej.E1[1])>(ei.E2[1]+ej.E2[1]),ea=nearE1?ei.E1:ei.E2,eb=nearE1?ej.E1:ej.E2;
        poly(ctx,[ea,eb,[eb[0]+off[0],eb[1]+off[1]],[ea[0]+off[0],ea[1]+off[1]]],'#4a3322');
        poly(ctx,[ei.E1,ej.E1,ej.E2,ei.E2],'#8c6a45');
        line(ctx,ei.R1,ej.R1,railD,R*0.0062);line(ctx,ei.R2,ej.R2,railD,R*0.0062);line(ctx,ei.R1,ej.R1,accent,R*0.0042);line(ctx,ei.R2,ej.R2,accent,R*0.0042);
        if(lift&&i%3===0)line(ctx,ei.E1,ei.E2,'#2a1a10',R*0.0045);}
      else{poly(ctx,[ei.E1,ej.E1,ej.E2,ei.E2],'#5a3f27');line(ctx,ei.R1,ej.R1,railD,R*0.005);line(ctx,ei.R2,ej.R2,railD,R*0.005);line(ctx,ei.R1,ej.R1,wdShade(accent,-0.2),R*0.0032);line(ctx,ei.R2,ej.R2,wdShade(accent,-0.2),R*0.0032);}}});}
  const SB={u0:-1.76,u1:-1.28,v0:-0.44,v1:-0.22};
  /* station: open-front platform hall (back wall, posts, roof), platform slab in front */
  const W=(u,v,z)=>{const m=L.mapV(u,v);return sc(m[0],m[1],z);};
  const face=(c,pts3,nrm,col)=>{const n=L.mapV(nrm[0],nrm[1]);const vis=n[1]+0.58*nrm[2]>0.02;if(!vis)return;poly(c,pts3.map(p=>W(p[0],p[1],p[2])),col,wdShade(col,-0.3),R*0.004);};
  const box=(c,u0,u1,v0,v1,z0,z1,top,fr,sd)=>{face(c,[[u0,v1,z0],[u1,v1,z0],[u1,v1,z1],[u0,v1,z1]],[0,1,0],fr);face(c,[[u1,v0,z0],[u1,v1,z0],[u1,v1,z1],[u1,v0,z1]],[1,0,0],sd);face(c,[[u0,v0,z0],[u0,v1,z0],[u0,v1,z1],[u0,v0,z1]],[-1,0,0],sd);face(c,[[u0,v0,z1],[u1,v0,z1],[u1,v1,z1],[u0,v1,z1]],[0,0,1],top);};
  const bm=L.mapV((SB.u0+SB.u1)/2,SB.v0);
  items.push({k:0.58*bm[1]+0.001,f:c=>{box(c,SB.u0,SB.u1,SB.v0,SB.v0+0.03,0,0.13,'#dfe4ee','#cfd6e2','#b3bccb');
    for(let q=0;q<4;q++){const u=SB.u0+0.03+q*(SB.u1-SB.u0-0.06)/3;box(c,u-0.007,u+0.007,-0.405,-0.39,0,0.13,'#e8ecf4','#d6dce8','#b3bccb');}
    box(c,SB.u0-0.025,SB.u1+0.025,-0.46,-0.36,0.13,0.15,'#e4e8f0',accent,wdShade(accent,-0.3));}});
  const pm=L.mapV((SB.u0+SB.u1)/2,SB.v1);
  items.push({k:0.58*pm[1]+0.04,f:c=>{box(c,SB.u0-0.02,SB.u1+0.02,-0.28,-0.19,0,0.03,'#c9c2b2','#b0a995','#968f7c');
    for(let q=0;q<5;q++){const u=SB.u0+0.02+q*(SB.u1-SB.u0-0.04)/4;box(c,u-0.004,u+0.004,-0.212,-0.204,0.03,0.07,'#e8ecf4','#d6dce8','#b3bccb');}
    face(c,[[SB.u0,-0.204,0.062],[SB.u1,-0.204,0.062],[SB.u1,-0.204,0.07],[SB.u0,-0.204,0.07]],[0,1,0],'#aab3c4');}});
  /* load/brake fins (little signs) */
  items.sort((a,b)=>a.k-b.k);
  return wdBuild._c[key]={items,L,sc};}
/* train: 4 cars, 2 rows x 2 seats each; car box in the track frame */
function wdCars(L,head,count){const N=L.N,spc=WD_SPC/L.ds,out=[];for(let q=0;q<count;q++){let h=head-q*spc;h=((h%N)+N)%N;const i=Math.floor(h),f=h-i,A=L.S[i],B=L.S[(i+1)%N];
  const mix=(x,y)=>x.map((v,k)=>v+(y[k]-v)*f),nrm=v=>{const m=Math.hypot(...v)||1;return v.map(a=>a/m);};
  out.push({X:A.X+(B.X-A.X)*f,Y:A.Y+(B.Y-A.Y)*f,Z:A.Z+(B.Z-A.Z)*f,T:nrm(mix(A.T,B.T)),L:nrm(mix(A.L,B.L)),N:nrm(mix(A.N,B.N)),lead:q===0,idx:q});}return out;}
function wdDrawCar(c,R,cr,col,accent){const sc=(X,Y,Z)=>[X*R,(0.58*Y-Z)*R],t=cr.T,l=cr.L,n=cr.N;
  const pt=(a,b,h)=>sc(cr.X+t[0]*a+l[0]*b+n[0]*h,cr.Y+t[1]*a+l[1]*b+n[1]*h,cr.Z+t[2]*a+l[2]*b+n[2]*h);
  const hl=0.036,hw2=0.027,h0=0.008,h1=0.030;
  const faces=[[[0,0,1],[[-hl,-hw2,h1],[hl,-hw2,h1],[hl,hw2,h1],[-hl,hw2,h1]],wdShade(col,0.12)],[[0,0,-1],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,hw2,h0],[-hl,hw2,h0]],wdShade(col,-0.6)],
    [[1,0,0],[[hl,-hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[hl,-hw2,h1]],wdShade(col,0.0)],[[-1,0,0],[[-hl,-hw2,h0],[-hl,hw2,h0],[-hl,hw2,h1],[-hl,-hw2,h1]],wdShade(col,-0.3)],
    [[0,1,0],[[-hl,hw2,h0],[hl,hw2,h0],[hl,hw2,h1],[-hl,hw2,h1]],wdShade(col,-0.18)],[[0,-1,0],[[-hl,-hw2,h0],[hl,-hw2,h0],[hl,-hw2,h1],[-hl,-hw2,h1]],wdShade(col,-0.18)]];
  const vv=(m)=>{const w=[t[0]*m[0]+l[0]*m[1]+n[0]*m[2],t[1]*m[0]+l[1]*m[1]+n[1]*m[2],t[2]*m[0]+l[2]*m[1]+n[2]*m[2]];return w[1]+0.58*w[2];};
  /* wheel carriage / underframe */
  const poly=(pts,fill,st,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=st||fill;c.lineWidth=lw||0.6;c.stroke();};
  poly([pt(-hl*0.8,-hw2*0.6,0),pt(hl*0.8,-hw2*0.6,0),pt(hl*0.8,hw2*0.6,0),pt(-hl*0.8,hw2*0.6,0)].map(p=>p),'#2a3144');
  faces.forEach(([m,pts,fc])=>{if(vv(m)>0.02)poly(pts.map(p=>pt(p[0],p[1],p[2])),fc,wdShade(fc,-0.35),R*0.0035);});
  /* seat rows: two seat backs with riders' heads, lap bars */
  if(vv([0,0,1])>-0.3||true){[-0.019,0.019].forEach((a,ri)=>{[-1,1].forEach(s=>{const b=pt(a,s*hw2*0.5,h1+0.004),hd=pt(a-0.006,s*hw2*0.5,h1+0.024);
    c.fillStyle='#2a3144';c.beginPath();c.ellipse(b[0],b[1],R*0.0075,R*0.0042,0,0,7);c.fill();});});}
  const noseA=pt(hl,0,h1-0.012),noseB=pt(hl,0,h1);c.strokeStyle=wdShade(col,0.5);c.lineWidth=R*0.003;c.beginPath();c.moveTo(noseA[0],noseA[1]);c.lineTo(noseB[0],noseB[1]);c.stroke();
}
function wdRender(ctx,cx,cy,R,kind,o){o=o||{};const op={accent:o.accent||WD_ACCENT,support:o.support||WD_SUPPORT},B=wdBuild(R,kind,op),L=B.L,train=o.train||WD_TRAIN;
  const cars=o.head==null||o.noTrain?[]:wdCars(L,o.head,WD_CARS).map(cr=>({k:0.58*cr.Y+0.05*cr.Z+0.012,cr}));cars.sort((a,b)=>a.k-b.k);
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';let ci=0;
  for(const it of B.items){while(ci<cars.length&&cars[ci].k<=it.k){wdDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}it.f(ctx);}
  while(ci<cars.length){wdDrawCar(ctx,R,cars[ci].cr,train,op.accent);ci++;}
  ctx.restore();}

/* ===== PACK API =====
   Three-tile ride. (cx,cy) = centre of the MIDDLE hex tile; R = hex radius in px. Ride only (no ground), live-animated train.
   drawWoodCoaster(ctx,cx,cy,R,{kind,accent,support,train,head})
   kind: 'line' (3 side by side), 'diag' (3 on a diagonal; NW-SE), 'up' (2 side by side + 1 diagonal up), 'down' (2 side by side + 1 diagonal down),
         each also as a mirror image with a '-m' suffix ('line-m','diag-m' = NE-SW,'up-m','down-m').
   head = float sample index of the lead car: woodCoasterSample(seconds,kind).head, omit for no train. */
function drawWoodCoaster(ctx,cx,cy,R,o){o=o||{};wdRender(ctx,cx,cy,R,o.kind||'line',o);}
function woodCoasterSample(t,kind){return wdSample(t,kind);}
const WD_COLORWAYS=[['#d9342b','#d8bf94','#d9342b','Red rails, natural timber'],['#2563eb','#d8bf94','#1e3a8a','Blue rails'],['#16a34a','#d8bf94','#14532d','Green rails'],['#f59e0b','#d8bf94','#7c2d12','Amber rails'],['#e5e7eb','#f3f0e8','#b91c1c','White-painted trestle'],['#334155','#a98458','#b91c1c','Charcoal rails, dark timber']];
const WD_BAKE={};
function bakeWoodCoaster(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,a=opts.accent||WD_ACCENT,s=opts.support||WD_SUPPORT,tr=opts.train||WD_TRAIN,hd=opts.head==null?wdCycle(kind).stop:opts.head,key=[kind,R,a,s,tr,pr,hd].join('|');if(WD_BAKE[key])return WD_BAKE[key];
  const W=Math.ceil(R*8*pr),H=Math.ceil(R*7*pr),ax=W/2,ay=H*0.6,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);
  wdRender(c,ax/pr,ay/pr,R,kind,{accent:a,support:s,train:tr,head:hd});
  const d=cv.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,bx=Math.max(0,x0-pad),by=Math.max(0,y0-pad),bw=Math.min(W,x1+pad+1)-bx,bh=Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return WD_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawWoodCoasterBaked(ctx,cx,cy,sp){ctx.drawImage(sp.canvas,cx-sp.ox,cy-sp.oy,sp.w,sp.h);}
      return { draw: drawWoodCoaster, sample: woodCoasterSample };
    })(),
  };
  const tracked = {
    river_cruise: (() => {


/* ===== RIVER CRUISE (generic skin): 3 clustered hexes, one closed river loop around an island =====
 * Plane coordinates are in units of the hex radius R with the cluster centroid at (0,0); screen = (x*R, 0.58*y*R - z*R).
 * Two orientations (kind 'up' = apex hex at the top, 'down' = the same layout turned 180 deg; the buildings keep facing the camera).
 */
const RC_DATA={"outer":[[-0.105,-1.232],[-0.148,-1.225],[-0.188,-1.211],[-0.226,-1.187],[-0.259,-1.156],[-0.284,-1.12],[-0.312,-1.084],[-0.34,-1.051],[-0.367,-1.01],[-0.394,-0.966],[-0.421,-0.923],[-0.448,-0.877],[-0.479,-0.832],[-0.506,-0.784],[-0.532,-0.733],[-0.556,-0.682],[-0.58,-0.63],[-0.601,-0.578],[-0.623,-0.526],[-0.646,-0.474],[-0.669,-0.422],[-0.693,-0.371],[-0.719,-0.32],[-0.747,-0.271],[-0.778,-0.223],[-0.812,-0.179],[-0.847,-0.137],[-0.886,-0.099],[-0.927,-0.063],[-0.969,-0.031],[-1.013,0.0],[-1.057,0.03],[-1.101,0.06],[-1.144,0.091],[-1.187,0.122],[-1.229,0.155],[-1.266,0.193],[-1.301,0.234],[-1.332,0.279],[-1.358,0.326],[-1.38,0.377],[-1.396,0.431],[-1.409,0.486],[-1.418,0.541],[-1.423,0.597],[-1.422,0.653],[-1.415,0.708],[-1.4,0.76],[-1.378,0.805],[-1.347,0.845],[-1.311,0.879],[-1.267,0.906],[-1.219,0.928],[-1.168,0.943],[-1.114,0.954],[-1.059,0.962],[-1.004,0.965],[-0.949,0.965],[-0.895,0.959],[-0.843,0.946],[-0.793,0.927],[-0.746,0.902],[-0.702,0.873],[-0.66,0.84],[-0.618,0.805],[-0.577,0.77],[-0.535,0.738],[-0.493,0.709],[-0.451,0.682],[-0.408,0.657],[-0.364,0.638],[-0.32,0.62],[-0.275,0.605],[-0.231,0.593],[-0.185,0.58],[-0.136,0.571],[-0.09,0.568],[-0.043,0.561],[0.006,0.56],[0.051,0.564],[0.099,0.566],[0.146,0.572],[0.191,0.582],[0.236,0.589],[0.283,0.602],[0.325,0.62],[0.372,0.632],[0.418,0.65],[0.461,0.671],[0.507,0.688],[0.553,0.711],[0.596,0.737],[0.64,0.76],[0.68,0.791],[0.717,0.826],[0.756,0.859],[0.796,0.892],[0.835,0.92],[0.879,0.942],[0.925,0.959],[0.976,0.967],[1.029,0.967],[1.082,0.962],[1.136,0.951],[1.188,0.939],[1.239,0.922],[1.288,0.902],[1.334,0.877],[1.373,0.845],[1.407,0.807],[1.432,0.764],[1.451,0.716],[1.462,0.665],[1.464,0.609],[1.459,0.554],[1.452,0.498],[1.439,0.443],[1.425,0.388],[1.407,0.334],[1.386,0.283],[1.36,0.235],[1.33,0.192],[1.294,0.155],[1.255,0.121],[1.211,0.093],[1.164,0.07],[1.115,0.05],[1.066,0.03],[1.019,0.007],[0.973,-0.019],[0.929,-0.049],[0.888,-0.084],[0.849,-0.123],[0.815,-0.167],[0.784,-0.214],[0.755,-0.263],[0.729,-0.314],[0.704,-0.365],[0.681,-0.417],[0.659,-0.469],[0.636,-0.521],[0.614,-0.573],[0.59,-0.624],[0.565,-0.676],[0.539,-0.726],[0.51,-0.775],[0.479,-0.822],[0.446,-0.868],[0.41,-0.912],[0.374,-0.954],[0.335,-0.993],[0.295,-1.031],[0.254,-1.067],[0.213,-1.102],[0.17,-1.134],[0.126,-1.164],[0.08,-1.19],[0.033,-1.214],[-0.016,-1.23],[-0.061,-1.236]],"hole":[[-0.08,-0.795],[-0.031,-0.802],[0.017,-0.8],[0.064,-0.79],[0.109,-0.772],[0.151,-0.746],[0.191,-0.714],[0.227,-0.676],[0.261,-0.635],[0.292,-0.591],[0.322,-0.546],[0.35,-0.5],[0.377,-0.452],[0.403,-0.405],[0.43,-0.357],[0.455,-0.309],[0.482,-0.262],[0.51,-0.216],[0.54,-0.171],[0.571,-0.127],[0.604,-0.084],[0.638,-0.043],[0.673,-0.003],[0.709,0.036],[0.744,0.075],[0.779,0.113],[0.814,0.15],[0.848,0.188],[0.882,0.227],[0.918,0.262],[0.951,0.3],[0.983,0.34],[1.009,0.381],[1.023,0.421],[1.026,0.456],[1.015,0.486],[0.99,0.512],[0.958,0.527],[0.915,0.533],[0.867,0.529],[0.818,0.521],[0.77,0.508],[0.722,0.494],[0.677,0.475],[0.63,0.459],[0.583,0.44],[0.538,0.421],[0.492,0.4],[0.446,0.381],[0.399,0.362],[0.352,0.345],[0.304,0.33],[0.254,0.318],[0.203,0.309],[0.15,0.302],[0.097,0.296],[0.044,0.294],[-0.008,0.296],[-0.061,0.301],[-0.112,0.309],[-0.163,0.319],[-0.213,0.332],[-0.262,0.346],[-0.311,0.36],[-0.359,0.374],[-0.408,0.389],[-0.456,0.404],[-0.504,0.419],[-0.553,0.434],[-0.6,0.451],[-0.646,0.47],[-0.693,0.488],[-0.739,0.507],[-0.786,0.526],[-0.833,0.542],[-0.881,0.554],[-0.924,0.555],[-0.958,0.544],[-0.983,0.524],[-0.998,0.495],[-1.0,0.461],[-0.989,0.42],[-0.966,0.376],[-0.937,0.334],[-0.906,0.293],[-0.886,0.261],[-0.875,0.236],[-0.878,0.212],[-0.891,0.191],[-0.908,0.167],[-0.924,0.146],[-0.936,0.132],[-0.933,0.115],[-0.915,0.101],[-0.889,0.096],[-0.853,0.089],[-0.813,0.084],[-0.775,0.076],[-0.741,0.061],[-0.711,0.039],[-0.683,0.008],[-0.653,-0.037],[-0.624,-0.084],[-0.597,-0.131],[-0.571,-0.179],[-0.549,-0.228],[-0.528,-0.277],[-0.509,-0.327],[-0.491,-0.377],[-0.473,-0.428],[-0.453,-0.477],[-0.43,-0.525],[-0.403,-0.569],[-0.373,-0.61],[-0.339,-0.648],[-0.302,-0.683],[-0.262,-0.714],[-0.219,-0.74],[-0.174,-0.763],[-0.128,-0.781]],"center":[[0.847,0.01],[0.906,0.061],[0.969,0.118],[1.03,0.181],[1.089,0.248],[1.14,0.32],[1.18,0.395],[1.201,0.469],[1.198,0.538],[1.175,0.599],[1.13,0.647],[1.062,0.676],[0.969,0.681],[0.865,0.671],[0.757,0.647],[0.649,0.614],[0.546,0.575],[0.455,0.537],[0.38,0.504],[0.325,0.485],[0.279,0.47],[0.239,0.458],[0.204,0.449],[0.174,0.443],[0.145,0.439],[0.119,0.436],[0.094,0.434],[0.069,0.433],[0.046,0.433],[0.023,0.433],[0.0,0.433],[-0.023,0.435],[-0.047,0.436],[-0.071,0.439],[-0.096,0.442],[-0.122,0.446],[-0.15,0.453],[-0.181,0.461],[-0.214,0.468],[-0.251,0.479],[-0.293,0.492],[-0.341,0.509],[-0.402,0.533],[-0.483,0.569],[-0.576,0.607],[-0.678,0.644],[-0.783,0.673],[-0.886,0.691],[-0.984,0.696],[-1.066,0.683],[-1.121,0.644],[-1.156,0.591],[-1.171,0.527],[-1.167,0.457],[-1.152,0.385],[-1.127,0.313],[-1.092,0.243],[-1.045,0.178],[-0.992,0.117],[-0.938,0.062],[-0.887,0.013],[-0.836,-0.033],[-0.788,-0.074],[-0.746,-0.112],[-0.714,-0.148],[-0.691,-0.183],[-0.671,-0.217],[-0.652,-0.249],[-0.635,-0.283],[-0.619,-0.315],[-0.604,-0.349],[-0.589,-0.384],[-0.573,-0.419],[-0.558,-0.455],[-0.541,-0.491],[-0.524,-0.528],[-0.507,-0.567],[-0.487,-0.606],[-0.464,-0.645],[-0.439,-0.684],[-0.412,-0.721],[-0.383,-0.76],[-0.35,-0.797],[-0.316,-0.835],[-0.278,-0.871],[-0.237,-0.905],[-0.194,-0.936],[-0.149,-0.961],[-0.101,-0.977],[-0.052,-0.986],[-0.002,-0.985],[0.048,-0.976],[0.097,-0.957],[0.143,-0.932],[0.188,-0.904],[0.229,-0.873],[0.268,-0.838],[0.303,-0.803],[0.335,-0.765],[0.365,-0.727],[0.393,-0.689],[0.417,-0.65],[0.439,-0.611],[0.46,-0.574],[0.48,-0.538],[0.498,-0.502],[0.516,-0.467],[0.533,-0.433],[0.549,-0.4],[0.566,-0.369],[0.583,-0.337],[0.6,-0.305],[0.617,-0.274],[0.635,-0.243],[0.656,-0.211],[0.677,-0.178],[0.702,-0.145],[0.729,-0.111],[0.761,-0.074],[0.798,-0.034]],"halfw":[0.0989999994635582,0.10499999672174454,0.13199999928474426,0.1340000033378601,0.1379999965429306,0.1379999965429306,0.16200000047683716,0.17800000309944153,0.19300000369548798,0.19499999284744263,0.19099999964237213,0.17599999904632568,0.14900000393390656,0.13600000739097595,0.1340000033378601,0.13600000739097595,0.12600000202655792,0.12200000137090683,0.1340000033378601,0.12999999523162842,0.13600000739097595,0.13600000739097595,0.13199999928474426,0.13600000739097595,0.1340000033378601,0.13600000739097595,0.13600000739097595,0.13600000739097595,0.13600000739097595,0.13600000739097595,0.13600000739097595,0.13600000739097595,0.1340000033378601,0.12999999523162842,0.1340000033378601,0.12999999523162842,0.12600000202655792,0.12600000202655792,0.12800000607967377,0.12399999797344208,0.12399999797344208,0.12200000137090683,0.12399999797344208,0.12200000137090683,0.14100000262260437,0.14499999582767487,0.14300000667572021,0.13600000739097595,0.15700000524520874,0.18000000715255737,0.1850000023841858,0.18299999833106995,0.17399999499320984,0.1679999977350235,0.1589999943971634,0.1679999977350235,0.164000004529953,0.11299999803304672,0.052000001072883606,0.04600000008940697,0.07800000160932541,0.08799999952316284,0.08799999952316284,0.10300000011920929,0.10300000011920929,0.10300000011920929,0.0989999994635582,0.0989999994635582,0.09200000017881393,0.09000000357627869,0.09200000017881393,0.09200000017881393,0.08799999952316284,0.08799999952316284,0.07999999821186066,0.07999999821186066,0.09200000017881393,0.09000000357627869,0.09000000357627869,0.09700000286102295,0.10300000011920929,0.11100000143051147,0.11500000208616257,0.13600000739097595,0.1379999965429306,0.1589999943971634,0.17000000178813934,0.17800000309944153,0.1889999955892563,0.17800000309944153,0.17800000309944153,0.17000000178813934,0.17000000178813934,0.14900000393390656,0.14900000393390656,0.14300000667572021,0.13199999928474426,0.13199999928474426,0.13199999928474426,0.1379999965429306,0.1379999965429306,0.12999999523162842,0.1340000033378601,0.12800000607967377,0.12999999523162842,0.12600000202655792,0.12999999523162842,0.12600000202655792,0.12600000202655792,0.12200000137090683,0.12600000202655792,0.12200000137090683,0.11999999731779099,0.11500000208616257,0.11299999803304672,0.10700000077486038,0.10499999672174454,0.10499999672174454,0.09700000286102295,0.09700000286102295],"zTop":[[0.703,-0.848],[0.682,-0.848],[0.525,-0.877],[-0.01,-1.315],[-0.052,-1.373],[-0.063,-1.417],[-0.052,-1.46],[0.0,-1.504],[0.073,-1.519],[0.084,-1.519],[0.231,-1.504],[0.283,-1.489],[0.315,-1.475],[0.367,-1.446],[0.472,-1.373],[0.535,-1.3],[0.588,-1.227],[0.63,-1.125],[0.651,-1.067],[0.682,-0.95],[0.703,-0.863]],"zBot":[[0.797,0.974],[0.766,1.046],[0.756,1.061],[0.735,1.076],[0.703,1.09],[-0.651,1.178],[-0.661,1.178],[-0.682,1.163],[-0.724,1.119],[-0.735,1.105],[-0.735,1.003],[-0.714,0.959],[-0.651,0.872],[-0.598,0.813],[-0.535,0.755],[-0.43,0.682],[-0.336,0.638],[-0.294,0.624],[-0.199,0.595],[-0.126,0.58],[-0.031,0.565],[0.073,0.565],[0.157,0.58],[0.22,0.595],[0.273,0.609],[0.399,0.653],[0.504,0.697],[0.567,0.726],[0.619,0.755],[0.703,0.813],[0.745,0.857],[0.766,0.886],[0.787,0.93]],"station":[-0.42,-1.227],"building":[0.037,0.034],"towerL":[-0.881,0.318],"towerR":[0.934,0.31]};
const RC_ACCENT='#d8603a';
function rcShade(h,a){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,f=v=>Math.max(0,Math.min(255,Math.round(a>=0?v+(255-v)*a:v*(1+a))));return'#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
function rcRng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function rcChaikin(p,it){for(let k=0;k<it;k++){const o=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];o.push([a[0]*0.75+b[0]*0.25,a[1]*0.75+b[1]*0.25],[a[0]*0.25+b[0]*0.75,a[1]*0.25+b[1]*0.75]);}p=o;}return p;}
function rcPip(p,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
function rcDist(p,poly){let m=1e9;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1e-9;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l;t=Math.max(0,Math.min(1,t));m=Math.min(m,Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy));}return m;}
function rcInHexes(p,hx,mg){return hx.some(h=>{const dx=Math.abs(p[0]-h[0]),dy=Math.abs(p[1]-h[1]);return dx<=0.866-mg&&dy<=1-mg-0.57735*dx;});}
function rcLayout(kind){rcLayout._c=rcLayout._c||{};if(rcLayout._c[kind])return rcLayout._c[kind];
  const s=kind==='down'?-1:1,T=p=>[p[0]*s,p[1]*s],sm=p=>rcChaikin(p.map(T),2);
  const hexes=(kind==='down'?[[0,1],[-0.866,-0.5],[0.866,-0.5]]:[[0,-1],[-0.866,0.5],[0.866,0.5]]);
  const L={kind,s,hexes,outer:sm(RC_DATA.outer),hole:sm(RC_DATA.hole),center:RC_DATA.center.map(T),zTop:RC_DATA.zTop.map(T),zBot:RC_DATA.zBot.map(T),
    station:T(RC_DATA.station),building:T(RC_DATA.building),
    towers:[T(RC_DATA.towerL),T(RC_DATA.towerR)].sort((a,b)=>a[0]-b[0])};
  /* boat path: closed centre line, resampled, running clockwise on screen */
  let c=L.center.slice();let area=0;for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length];area+=a[0]*b[1]-b[0]*a[1];}if(area<0)c.reverse();c=rcChaikin(c,2);
  L.path=c;L.cum=[0];for(let i=1;i<=c.length;i++){const a=c[i-1],b=c[i%c.length];L.cum.push(L.cum[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]));}L.len=L.cum[c.length];
  /* station dock point: nearest boundary of the ring to the station front */
  const st=L.station;let best=1e9,bp=null,bound=L.outer;for(let i=0;i<bound.length;i++){const d=Math.hypot(bound[i][0]-st[0],bound[i][1]-st[1]);if(d<best){best=d;bp=bound[i];}}L.dock=bp;
  /* trees */
  const rng=rcRng(kind==='down'?77:41),trees=[],keep=[[L.station[0],L.station[1],0.36,0.22],[L.building[0],L.building[1],0.40,0.30]];
  const inKeep=p=>keep.some(k=>Math.abs(p[0]-k[0])<k[2]&&Math.abs(p[1]-k[1])<k[3])||L.towers.some(t=>Math.hypot(p[0]-t[0],(p[1]-t[1])*1.6)<0.2)||Math.hypot(p[0]-L.dock[0],p[1]-L.dock[1])<0.14;
  const inRing=p=>rcPip(p,L.outer)&&!rcPip(p,L.hole);
  const zones=[{poly:L.zTop,out:true},{poly:L.zBot,out:true},{poly:L.hole,out:false}];
  zones.forEach(z=>{const xs=z.poly.map(p=>p[0]),ys=z.poly.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),got=[];
    for(let k=0;k<5000&&got.length<90;k++){const p=[x0+(x1-x0)*rng(),y0+(y1-y0)*rng()];if(!rcPip(p,z.poly)||inKeep(p)||!rcInHexes(p,hexes,0.05))continue;
      if(z.out){if(rcPip(p,L.outer)||rcDist(p,L.outer)<0.06)continue;}else{if(rcDist(p,L.hole)<0.07)continue;}
      if(got.some(q=>Math.hypot(q[0]-p[0],(q[1]-p[1])*1.2)<0.115))continue;got.push(p);}
    got.forEach(p=>trees.push({p,r:0.052+rng()*0.03,t:rng()<0.28?'pine':'oak',v:rng()}));});
  L.trees=trees;return rcLayout._c[kind]=L;}
/* ===== building kit: oblique-view primitives shared by every land skin ===== */
function rcKit(ctx,R,sc,poly,line,shadow){
  const K={R,ctx,sc,poly,line,shadow};
  const sh=rcShade;
  K.P=(bx,by)=>(x,y,z)=>{const q=sc(x,y,z);return[q[0]-(y-by)*0.4*R,q[1]];};
  /* a solid box: front wall + right wall (+ optional visible top) */
  K.blk=(bx,by,w,d,h,o)=>{o=o||{};const z0=o.z0||0,P=K.P(bx,by),x0=bx-w/2,x1=bx+w/2,y1=by+d/2,y0=by-d/2,zt=z0+h,wall=o.wall||'#eee',side=o.side||sh(wall,-0.17),st=o.stroke||sh(wall,-0.45);
    if(o.shadow!==false)shadow(bx+0.05,by+d*0.35,w*0.85,d*0.42,0.22);
    poly([P(x0,y1,z0),P(x1,y1,z0),P(x1,y1,zt),P(x0,y1,zt)],wall,st,R*0.004);
    poly([P(x1,y1,z0),P(x1,y0,z0),P(x1,y0,zt),P(x1,y1,zt)],side,st,R*0.004);
    if(o.top)poly([P(x0,y0,zt),P(x1,y0,zt),P(x1,y1,zt),P(x0,y1,zt)],o.top,st,R*0.004);
    if(o.plinth){poly([P(x0,y1,z0),P(x1,y1,z0),P(x1,y1,z0+0.02),P(x0,y1,z0+0.02)],o.plinth);poly([P(x1,y1,z0),P(x1,y0,z0),P(x1,y0,z0+0.02),P(x1,y1,z0+0.02)],sh(o.plinth,-0.15));}
    return{P,x0,x1,y0,y1,yc:by,bx,by,w,d,z0,zt,wall,side};};
  /* gabled roof (ridge along x) */
  K.gable=(b,rise,col,o)=>{o=o||{};const ov=o.ov==null?0.03:o.ov,P=b.P,ex0=b.x0-ov,ex1=b.x1+ov,ey=b.y1+ov,eb=b.y0-ov,ez=b.zt-0.012,rz=b.zt+rise,dk=sh(col,-0.45);
    poly([P(ex0,b.yc,rz),P(ex1,b.yc,rz),P(ex1,eb,ez),P(ex0,eb,ez)],sh(col,-0.22),dk,R*0.004);
    poly([P(ex0,ey,ez),P(ex1,ey,ez),P(ex1,b.yc,rz),P(ex0,b.yc,rz)],col,dk,R*0.005);
    const rows=o.rows||6;for(let k=1;k<rows;k++){const f=k/rows,yy=ey+(b.yc-ey)*f,zz=ez+(rz-ez)*f;line(P(ex0,yy,zz),P(ex1,yy,zz),sh(col,-0.2),R*0.003);}
    if(o.cols!==0){const n=o.cols||Math.round(b.w/0.05);for(let i=1;i<n;i++){const x=ex0+(ex1-ex0)*i/n;line(P(x,ey,ez),P(x,b.yc,rz),sh(col,-0.1),R*0.0018);}}
    poly([P(ex0,ey,ez),P(ex1,ey,ez),P(ex1,ey,ez-0.018),P(ex0,ey,ez-0.018)],sh(col,-0.35));
    if(!o.noEnd){poly([P(b.x1,b.y1,b.zt),P(b.x1,b.y0,b.zt),P(b.x1,b.yc,rz-0.004)],o.endCol||sh(b.wall,-0.1),sh(b.wall,-0.5),R*0.004);}
    line(P(ex0,b.yc,rz),P(ex1,b.yc,rz),sh(col,-0.4),R*0.0065);};
  /* hipped roof / pyramid (rx = half ridge length, 0 = pyramid) */
  K.hip=(b,rise,col,o)=>{o=o||{};const ov=o.ov==null?0.03:o.ov,P=b.P,ex0=b.x0-ov,ex1=b.x1+ov,ey=b.y1+ov,eb=b.y0-ov,ez=b.zt-0.01,rz=b.zt+rise,dk=sh(col,-0.45),rl=o.ridge==null?Math.max(0,(b.w-b.d)/2):o.ridge,r0=b.bx-rl,r1=b.bx+rl,up=o.up||0;
    const frontEdge=(a,c,m)=>{ctx.moveTo(a[0],a[1]);if(up){ctx.quadraticCurveTo(m[0],m[1],c[0],c[1]);}else ctx.lineTo(c[0],c[1]);};
    ctx.beginPath();let A=P(ex0,ey,ez+up),B=P(ex1,ey,ez+up),M=P(b.bx,ey,ez-up*0.7);frontEdge(A,B,M);ctx.lineTo(...P(r1,b.yc,rz));ctx.lineTo(...P(r0,b.yc,rz));ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=dk;ctx.lineWidth=R*0.005;ctx.stroke();
    ctx.beginPath();A=P(ex1,ey,ez+up);B=P(ex1,eb,ez+up);M=P(ex1,b.yc,ez-up*0.7);frontEdge(A,B,M);ctx.lineTo(...P(r1,b.yc,rz));ctx.closePath();ctx.fillStyle=sh(col,-0.2);ctx.fill();ctx.strokeStyle=dk;ctx.stroke();
    const rows=o.rows||5;for(let k=1;k<rows;k++){const f=k/rows;line(P(ex0+(r0-ex0)*f,ey+(b.yc-ey)*f,ez+(rz-ez)*f+up*(1-f)),P(ex1+(r1-ex1)*f,ey+(b.yc-ey)*f,ez+(rz-ez)*f+up*(1-f)),sh(col,-0.2),R*0.003);}
    if(o.finial){const t=P(b.bx,b.yc,rz);line(t,[t[0],t[1]-R*o.finial],o.finialCol||'#e8c84a',R*0.004);}};
  K.cyl=(cx,cy,z0,z1,r0,col,r1)=>{r1=r1==null?r0:r1;const a=sc(cx,cy,z0),c=sc(cx,cy,z1),w0=r0*R,w1=r1*R,g=ctx.createLinearGradient(a[0]-w0,0,a[0]+w0,0);g.addColorStop(0,sh(col,0.14));g.addColorStop(0.55,col);g.addColorStop(1,sh(col,-0.3));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(a[0]-w0,a[1]);ctx.lineTo(c[0]-w1,c[1]);ctx.lineTo(c[0]+w1,c[1]);ctx.lineTo(a[0]+w0,a[1]);ctx.closePath();ctx.fill();ctx.beginPath();ctx.ellipse(a[0],a[1],w0,w0*0.58,0,0,Math.PI);ctx.fill();return{top:c,base:a};};
  K.cyltop=(cx,cy,z,r,col)=>{const c=sc(cx,cy,z);ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(c[0],c[1],r*R,r*R*0.58,0,0,7);ctx.fill();};
  K.cone=(cx,cy,z,r,h,col)=>{const a=sc(cx,cy,z),w=r*R,t=[a[0],a[1]-h*R],g=ctx.createLinearGradient(a[0]-w,0,a[0]+w,0);g.addColorStop(0,sh(col,0.15));g.addColorStop(0.6,col);g.addColorStop(1,sh(col,-0.32));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(a[0]-w,a[1]);ctx.lineTo(t[0],t[1]);ctx.lineTo(a[0]+w,a[1]);ctx.ellipse(a[0],a[1],w,w*0.58,0,0,Math.PI);ctx.closePath();ctx.fill();return t;};
  K.dome=(cx,cy,z,r,col,o)=>{o=o||{};const a=sc(cx,cy,z),w=r*R,hh=(o.h||r)*R,g=ctx.createLinearGradient(a[0]-w,a[1]-hh,a[0]+w,a[1]);g.addColorStop(0,sh(col,0.35));g.addColorStop(0.5,col);g.addColorStop(1,sh(col,-0.3));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(a[0],a[1],w,hh,0,Math.PI,0);ctx.ellipse(a[0],a[1],w,w*0.58,0,0,Math.PI);ctx.closePath();ctx.fill();if(o.stroke){ctx.strokeStyle=o.stroke;ctx.lineWidth=R*0.004;ctx.stroke();}
    if(o.glint){ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(a[0]-w*0.3,a[1]-hh*0.55,w*0.18,hh*0.22,-0.5,0,7);ctx.fill();}return[a[0],a[1]-hh];};
  K.win=(b,xf,z,ww,hh,col,fr,o)=>{o=o||{};const x=b.x0+b.w*xf,P=b.P;poly([P(x-ww/2,b.y1,z),P(x+ww/2,b.y1,z),P(x+ww/2,b.y1,z+hh),P(x-ww/2,b.y1,z+hh)],col||'#8ec3dc',fr||'#4a3a2a',R*0.0035);if(!o.nobar){line(P(x,b.y1,z),P(x,b.y1,z+hh),fr||'#4a3a2a',R*0.0028);}};
  K.arch=(b,xf,z,ww,hh,col,fr)=>{const x=b.x0+b.w*xf,P=b.P;poly([P(x-ww/2,b.y1,z),P(x+ww/2,b.y1,z),P(x+ww/2,b.y1,z+hh*0.7),P(x+ww*0.3,b.y1,z+hh*0.93),P(x,b.y1,z+hh),P(x-ww*0.3,b.y1,z+hh*0.93),P(x-ww/2,b.y1,z+hh*0.7)],col||'#2c2418',fr||null,R*0.004);};
  K.pointed=(b,xf,z,ww,hh,col,fr)=>{const x=b.x0+b.w*xf,P=b.P;poly([P(x-ww/2,b.y1,z),P(x+ww/2,b.y1,z),P(x+ww/2,b.y1,z+hh*0.6),P(x,b.y1,z+hh),P(x-ww/2,b.y1,z+hh*0.6)],col||'#2c2418',fr||null,R*0.004);};
  K.stripes=(b,n,c1,c2,za,zb)=>{const P=b.P,st=b.w/n;for(let i=0;i<n;i++){const xa=b.x0+st*i;poly([P(xa,b.y1,za),P(xa+st,b.y1,za),P(xa+st,b.y1,zb),P(xa,b.y1,zb)],i%2?c2:c1);}};
  K.cols=(b,n,col,z0,z1,yo,cw)=>{const P=b.P;cw=cw||0.011;yo=yo==null?0.03:yo;for(let i=0;i<n;i++){const x=b.x0+0.02+(b.w-0.04)*(n===1?0.5:i/(n-1)),yy=b.y1+yo;const a=P(x,yy,z0),c=P(x,yy,z1),g=ctx.createLinearGradient(a[0]-cw*R,0,a[0]+cw*R,0);g.addColorStop(0,sh(col,0.15));g.addColorStop(0.55,col);g.addColorStop(1,sh(col,-0.3));ctx.fillStyle=g;ctx.fillRect(a[0]-cw*R,c[1],cw*2*R,a[1]-c[1]);ctx.fillStyle=sh(col,0.1);ctx.fillRect(a[0]-cw*1.35*R,c[1]-R*0.004,cw*2.7*R,R*0.007);ctx.fillRect(a[0]-cw*1.35*R,a[1]-R*0.004,cw*2.7*R,R*0.007);}};
  K.flag=(p,col,dir,h)=>{h=h||0.07;const t=[p[0],p[1]-R*h];line(p,t,'#e8e2d2',R*0.003);const d=dir||1;poly([t,[t[0]+d*R*0.05,t[1]+R*0.009],[t[0],t[1]+R*0.019]],col,'rgba(0,0,0,.25)',R*0.002);};
  K.lantern=(p,col)=>{ctx.fillStyle='rgba(255,220,120,.22)';ctx.beginPath();ctx.arc(p[0],p[1],R*0.022,0,7);ctx.fill();ctx.fillStyle=col||'#ffd36a';ctx.beginPath();ctx.arc(p[0],p[1],R*0.007,0,7);ctx.fill();};
  K.diamonds=(P,xa,xb,y,z,hz,n,c1,c2)=>{const st=(xb-xa)/n;for(let i=0;i<n;i++){const xc=xa+st*(i+0.5);poly([P(xc-st/2,y,z),P(xc,y,z+hz/2),P(xc+st/2,y,z),P(xc,y,z-hz/2)],i%2?c2:c1);}};
  K.bunting=(a,c,cols,sag)=>{const n=8;ctx.strokeStyle='rgba(60,40,30,.6)';ctx.lineWidth=R*0.0025;ctx.beginPath();for(let i=0;i<=n;i++){const t=i/n,x=a[0]+(c[0]-a[0])*t,y=a[1]+(c[1]-a[1])*t+Math.sin(t*Math.PI)*R*(sag||0.02);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();for(let i=0;i<n;i++){const t=(i+0.5)/n,x=a[0]+(c[0]-a[0])*t,y=a[1]+(c[1]-a[1])*t+Math.sin(t*Math.PI)*R*(sag||0.02);poly([[x-R*0.008,y],[x+R*0.008,y],[x,y+R*0.017]],cols[i%cols.length]);}};
  /* a general painted house (half-timbered or plain): windows with shutters, door/bay, frieze, dormers, balcony, pennants */
  K.house=(bx,by,w,d,h,rise,o)=>{const WALL=o.wall||'#f4ecd6',TIM=o.timber===undefined?'#5a3a22':o.timber,ROOF=o.roof||'#b5472f',fl=o.floors||1,nb=o.bays||5,ov=o.ov||0.03;
    const b0=K.blk(bx,by,w,d,h,{wall:WALL,shadow:o.shadow,plinth:o.plinth===undefined?'#9a9486':o.plinth,stroke:o.stroke||'#8a7552'});const P=b0.P,x0=b0.x0,x1=b0.x1,y1=b0.y1,y0=b0.y0;
    /* back slope first (gable() paints it), but walls must be under the front slope, so draw roof after details */
    const posts=[];for(let i=0;i<=nb;i++)posts.push(x0+w*i/nb);
    if(TIM){posts.forEach(x=>line(P(x,y1,0.02),P(x,y1,h),TIM,R*0.0065));for(let f=1;f<fl;f++)line(P(x0,y1,h*f/fl),P(x1,y1,h*f/fl),TIM,R*0.0075);
      if(o.braces!==false)for(let f=0;f<fl;f++){const za=Math.max(0.02,h*f/fl),zb=h*(f+1)/fl;for(let i=0;i<nb;i++){if((i+f)%2===0)continue;line(P(posts[i],y1,za+0.004),P(posts[i+1],y1,zb-0.004),TIM,R*0.0045);}}
      [0.25,0.55,0.8].forEach(f=>line(P(x1,y1+(y0-y1)*f,0.02),P(x1,y1+(y0-y1)*f,h),sh(TIM,0.1),R*0.004));}
    const SHU=o.shutter||'#2a78c8',GL=o.glass||'#8ec3dc';
    const win=(xc,z0,z1)=>{const ww=Math.min(0.042,w/nb*0.30);poly([P(xc-ww,y1,z0),P(xc+ww,y1,z0),P(xc+ww,y1,z1),P(xc-ww,y1,z1)],GL,TIM||'#4a3a2a',R*0.0035);line(P(xc,y1,z0),P(xc,y1,z1),TIM||'#4a3a2a',R*0.003);
      if(SHU){poly([P(xc-ww-0.016,y1,z0),P(xc-ww,y1,z0),P(xc-ww,y1,z1),P(xc-ww-0.016,y1,z1)],SHU);poly([P(xc+ww,y1,z0),P(xc+ww+0.016,y1,z0),P(xc+ww+0.016,y1,z1),P(xc+ww,y1,z1)],SHU);}
      if(o.flowers){poly([P(xc-ww-0.006,y1,z0-0.012),P(xc+ww+0.006,y1,z0-0.012),P(xc+ww+0.006,y1,z0+0.004),P(xc-ww-0.006,y1,z0+0.004)],'#6a4428');for(let k=0;k<4;k++){const g=P(xc-ww+ww*2*(k+0.5)/4,y1,z0+0.008);ctx.fillStyle=k%2?o.flowers:sh(o.flowers,0.25);ctx.beginPath();ctx.arc(g[0],g[1],R*0.0042,0,7);ctx.fill();}}};
    const mid=Math.floor(nb/2);
    for(let f=0;f<fl;f++){const zb=h*f/fl,zt=h*(f+1)/fl;for(let i=0;i<nb;i++){const xc=(posts[i]+posts[i+1])/2;if(f===0&&i===mid)continue;win(xc,zb+(zt-zb)*0.38,zb+(zt-zb)*0.78);}}
    const xm=(posts[mid]+posts[mid+1])/2,dw=Math.min(0.06,w/nb*0.42);poly([P(xm-dw,y1,0.02),P(xm+dw,y1,0.02),P(xm+dw,y1,h/fl*0.62),P(xm,y1,h/fl*0.76),P(xm-dw,y1,h/fl*0.62)],o.bay?'#2c2418':(o.door||'#5a3a22'),TIM||'#3a2a1a',R*0.004);
    if(o.frieze)K.diamonds(P,x0+0.01,x1-0.01,y1,h-0.026,0.036,Math.round(w/0.04),o.frieze[0],o.frieze[1]);
    K.gable(b0,rise,ROOF,{ov:ov,endCol:o.endCol||sh(WALL,-0.1)});
    if(TIM){line(P(x1,y1,h),P(x1,b0.yc,h+rise-0.004),TIM,R*0.005);line(P(x1,y0,h),P(x1,b0.yc,h+rise-0.004),TIM,R*0.005);}
    if(o.pennants){[x0-ov+0.02,x1+ov-0.02].forEach((x,k)=>{const a=P(x,b0.yc,h+rise),t=[a[0],a[1]-R*0.07];line(a,t,'#e8e2d2',R*0.003);poly([t,[t[0]+(k?-1:1)*R*0.05,t[1]+R*0.008],[t[0],t[1]+R*0.018]],o.pennants[k],'#6a8ab8',R*0.002);});}
    (o.dormers||[]).forEach(fx=>{const ey=y1+ov,ez=h-0.012,rz=h+rise,f=0.42,yy=ey+(b0.yc-ey)*f,zz=ez+(rz-ez)*f,xc=x0+w*fx,dw2=0.034;
      poly([P(xc-dw2,yy,zz),P(xc+dw2,yy,zz),P(xc+dw2,yy,zz+0.05),P(xc-dw2,yy,zz+0.05)],WALL,TIM||'#4a3a2a',R*0.004);poly([P(xc-0.02,yy,zz+0.012),P(xc+0.02,yy,zz+0.012),P(xc+0.02,yy,zz+0.045),P(xc-0.02,yy,zz+0.045)],GL,TIM||'#4a3a2a',R*0.003);
      poly([P(xc-dw2-0.01,yy+0.012,zz+0.045),P(xc+dw2+0.01,yy+0.012,zz+0.045),P(xc,yy,zz+0.085)],sh(ROOF,0.05),sh(ROOF,-0.45),R*0.004);});
    if(o.balcony){const xb=bx,zb=h/fl,bc=o.balconyCol||'#6a4428';line(P(xb-0.09,y1+0.02,zb),P(xb+0.09,y1+0.02,zb),bc,R*0.01);for(let i=0;i<=8;i++){const x=xb-0.09+0.18*i/8;line(P(x,y1+0.02,zb),P(x,y1+0.02,zb+0.032),bc,R*0.003);}line(P(xb-0.09,y1+0.02,zb+0.032),P(xb+0.09,y1+0.02,zb+0.032),bc,R*0.005);if(o.flowers)for(let k=0;k<7;k++){const g=P(xb-0.085+0.17*(k+0.5)/7,y1+0.02,zb+0.036);ctx.fillStyle=k%2?o.flowers:sh(o.flowers,0.25);ctx.beginPath();ctx.arc(g[0],g[1],R*0.0048,0,7);ctx.fill();}}
    if(o.sign){line(P(x0+0.015,y1+0.012,h*0.72),P(x0+0.07,y1+0.012,h*0.72),'#3a2a1a',R*0.004);poly([P(x0+0.045,y1+0.012,h*0.72),P(x0+0.085,y1+0.012,h*0.72),P(x0+0.085,y1+0.012,h*0.58),P(x0+0.045,y1+0.012,h*0.58)],o.signCol||'#e8c84a',TIM||'#3a2a1a',R*0.003);}
    return b0;};
  return K;}

/* ===== reusable building archetypes (draw immediately, K = rcKit) ===== */
const H={};
H.crenel=(K,b,col,n)=>{const P=b.P,z=b.zt,m=n||Math.round(b.w/0.045),st=b.w/(m*2-1),h=0.03,c=col||K.sh(b.wall,-0.05);
  for(let i=0;i<m;i++){const xa=b.x0+st*2*i;K.poly([P(xa,b.y1,z),P(xa+st,b.y1,z),P(xa+st,b.y1,z+h),P(xa,b.y1,z+h)],c,K.sh(c,-0.4),K.R*0.003);}
  const ms=Math.max(2,Math.round(b.d/0.06));for(let i=0;i<ms;i++){const ya=b.y1-(b.d/(ms*2-1))*2*i,yb=ya-(b.d/(ms*2-1));K.poly([P(b.x1,ya,z),P(b.x1,yb,z),P(b.x1,yb,z+h),P(b.x1,ya,z+h)],K.sh(c,-0.17),K.sh(c,-0.5),K.R*0.003);}};
H.door=(K,b,xf,col,hh,ww)=>K.arch(b,xf,0.01,ww||0.05,hh||0.07,col||'#4a3220','rgba(0,0,0,.35)');
H.hall=(K,x,y,o)=>{o=Object.assign({w:0.4,d:0.22,h:0.13,wall:'#eee',roof:'#a44',rise:0.08,rt:'gable',n:5,glass:'#8ec3dc',door:'#4a3220',wt:'win',ov:0.03},o);
  const b=K.blk(x,y,o.w,o.d,o.h,{wall:o.wall,plinth:o.plinth,stroke:o.stroke,top:o.rt==='flat'?(o.top||K.sh(o.wall,0.1)):null});
  if(o.base)K.stripes(b,o.stn||1,o.base,o.base,0,0.02);
  if(o.stripes)K.stripes(b,o.stripes[2]||10,o.stripes[0],o.stripes[1],0.0,o.h);
  if(o.frieze)K.diamonds(b.P,b.x0+0.01,b.x1-0.01,b.y1,o.h-0.025,0.034,Math.round(o.w/0.04),o.frieze[0],o.frieze[1]);
  const wz=o.h*(o.floors>1?0.2:0.4),wh=o.h*(o.floors>1?0.22:0.4);
  for(let f=0;f<(o.floors||1);f++)for(let i=0;i<o.n;i++){const xf=(i+0.5)/o.n;if(f===0&&Math.abs(xf-0.5)<0.01){H.door(K,b,xf,o.door,o.h/(o.floors||1)*0.62,Math.min(0.06,o.w/o.n*0.5));continue;}
    const z=f*o.h/(o.floors||1)+o.h/(o.floors||1)*0.38,hh=o.h/(o.floors||1)*0.4,ww=Math.min(0.036,o.w/o.n*0.45);
    if(o.wt==='arch')K.arch(b,xf,z-0.01,ww,hh+0.015,o.glass,K.sh(o.wall,-0.45));else if(o.wt==='pointed')K.pointed(b,xf,z-0.01,ww,hh+0.02,o.glass,K.sh(o.wall,-0.45));else K.win(b,xf,z,ww,hh,o.glass,K.sh(o.wall,-0.5));
    if(o.shut&&o.wt!=='arch'){const x=b.x0+b.w*xf;[-1,1].forEach(d=>K.poly([b.P(x+d*(ww/2+0.001),b.y1,z),b.P(x+d*(ww/2+0.015),b.y1,z),b.P(x+d*(ww/2+0.015),b.y1,z+hh),b.P(x+d*(ww/2+0.001),b.y1,z+hh)],o.shut));}}
  if(o.cols)K.cols(b,o.cols,o.colCol||'#f4efe2',0.01,o.h-0.01);
  if(o.rt==='gable')K.gable(b,o.rise,o.roof,{ov:o.ov,endCol:o.endCol||K.sh(o.wall,-0.1)});else if(o.rt==='hip')K.hip(b,o.rise,o.roof,{ov:o.ov,up:o.up||0,ridge:o.ridge,rows:o.rows,finial:o.finial});
  if(o.crenel)H.crenel(K,b,o.crenCol);
  if(o.flagCol){const t=b.P(b.bx+o.w*0.3,b.by,o.h+(o.rt==='flat'?0.03:o.rise));K.flag(t,o.flagCol,1,0.07);}
  return b;};
H.tower=(K,x,y,o)=>{o=Object.assign({r:0.05,h:0.3,wall:'#ddd',roof:'#a44',rh:0.12,rt:'cone',sq:false,win:'#2a3040',top:null},o);
  K.shadow(x+0.04,y+0.03,o.r*2.2,o.r*0.9,0.22);
  let top;
  if(o.sq){const b=K.blk(x,y,o.r*2,o.r*2,o.h,{wall:o.wall,shadow:false,plinth:o.plinth});[0.45,0.72].forEach(f=>K.win(b,0.5,o.h*f,0.016,0.035,o.win,K.sh(o.wall,-0.5)));
    if(o.band)K.stripes(b,1,o.band,o.band,o.h*0.8,o.h*0.86);
    if(o.rt==='hip')K.hip(b,o.rh,o.roof,{ov:0.02,ridge:0});else if(o.rt==='gable')K.gable(b,o.rh,o.roof,{ov:0.02});else if(o.rt==='flat'){K.poly([b.P(b.x0,b.y0,b.zt),b.P(b.x1,b.y0,b.zt),b.P(b.x1,b.y1,b.zt),b.P(b.x0,b.y1,b.zt)],K.sh(o.wall,0.1),K.sh(o.wall,-0.4),K.R*0.003);H.crenel(K,b);}
    top=b;}
  else{K.cyl(x,y,0,o.h,o.r,o.wall);[0.45,0.72].forEach(f=>{const q=K.sc(x,y,o.h*f);K.poly([[q[0]-K.R*0.008,q[1]+K.R*0.014],[q[0]+K.R*0.008,q[1]+K.R*0.014],[q[0]+K.R*0.008,q[1]-K.R*0.004],[q[0],q[1]-K.R*0.012],[q[0]-K.R*0.008,q[1]-K.R*0.004]],o.win);});
    if(o.rt==='cone')K.cone(x,y,o.h,o.r*1.25,o.rh,o.roof);else if(o.rt==='dome')K.dome(x,y,o.h,o.r*1.1,o.roof,{h:o.rh});else if(o.rt==='flat'){K.cyltop(x,y,o.h,o.r,K.sh(o.wall,0.15));}}
  if(o.flag)K.flag(K.sc(x,y,o.h+(o.rt==='flat'?0:o.rh)),o.flag,1,0.07);return top;};
H.pagoda=(K,x,y,o)=>{o=Object.assign({tiers:4,w:0.2,th:0.07,wall:'#e8dcc0',roof:'#3a3a48',post:'#b8341f',up:0.012},o);K.shadow(x+0.05,y+0.03,o.w*0.9,0.06,0.22);
  let z=0,w=o.w;for(let i=0;i<o.tiers;i++){const b=K.blk(x,y,w,w*0.75,o.th,{wall:i%2?o.wall:o.wall,z0:z,shadow:false,stroke:K.sh(o.post,-0.2)});
    K.stripes(b,5,o.post,o.post,z,z+0.004);for(let k=0;k<=4;k++){const xx=b.x0+b.w*k/4;K.line(b.P(xx,b.y1,z),b.P(xx,b.y1,z+o.th),o.post,K.R*0.005);}
    K.hip(b,o.th*0.75,o.roof,{ov:0.045,up:o.up,ridge:0,rows:3});z+=o.th+o.th*0.6;w*=0.82;}
  const top=K.sc(x,y,z-o.th*0.2);K.line(top,[top[0],top[1]-K.R*0.07],'#c9a63a',K.R*0.005);[0.02,0.04,0.055].forEach(d=>K.line([top[0]-K.R*0.012,top[1]-K.R*d],[top[0]+K.R*0.012,top[1]-K.R*d],'#c9a63a',K.R*0.004));};
H.steps=(K,x,y,o)=>{o=Object.assign({n:5,w:0.34,d:0.30,h:0.05,col:'#c9b27c',shrink:0.15,top:null},o);K.shadow(x+0.06,y+0.05,o.w*0.9,o.d*0.4,0.24);let z=0,w=o.w,d=o.d;
  for(let i=0;i<o.n;i++){const c=K.sh(o.col,(i%2?-0.04:0.04)),b=K.blk(x,y,w,d,o.h,{wall:c,z0:z,top:K.sh(c,0.12),shadow:false});z+=o.h;w*=(1-o.shrink);d*=(1-o.shrink);}return{z,w,d};};
H.stripedCone=(K,x,y,z,r,h,c1,c2,n)=>{const a=K.sc(x,y,z),t=[a[0],a[1]-h*K.R],w=r*K.R;for(let i=0;i<n;i++){const t0=-w+2*w*i/n,t1=-w+2*w*(i+1)/n;K.poly([[a[0]+t0,a[1]+Math.sqrt(Math.max(0,1-(t0/w)**2))*w*0.58*0],[a[0]+t1,a[1]],t],i%2?c2:c1);}K.line([a[0]-w,a[1]],[a[0]+w,a[1]],K.sh(c1,-0.3),K.R*0.003);};
H.torch=(K,p,s)=>{const R=K.R,c=K.ctx;s=s||1;K.line(p,[p[0],p[1]-R*0.04*s],'#4a3220',R*0.005);H.flame(K,[p[0],p[1]-R*0.044*s],R*0.014*s);};
H.flame=(K,p,s,col)=>{const c=K.ctx;c.save();c.globalAlpha=0.35;c.fillStyle=col||'#ff8a2a';c.beginPath();c.arc(p[0],p[1]-s*0.6,s*1.9,0,7);c.fill();c.restore();
  [[1,'#e8430f'],[0.72,'#ff8a1f'],[0.44,'#ffd24a'],[0.22,'#fff2b0']].forEach(f=>{const w=s*0.62*f[0],h=s*2.0*f[0];c.fillStyle=f[1];c.beginPath();c.moveTo(p[0]-w,p[1]);c.bezierCurveTo(p[0]-w*1.1,p[1]-h*0.4,p[0]-w*0.3,p[1]-h*0.6,p[0]+w*0.1,p[1]-h);c.bezierCurveTo(p[0]+w*0.2,p[1]-h*0.6,p[0]+w*1.1,p[1]-h*0.4,p[0]+w,p[1]);c.closePath();c.fill();});};
H.dish=(K,x,y,z,r,col)=>{const p=K.sc(x,y,z),R=K.R,c=K.ctx;c.save();c.translate(p[0],p[1]);c.rotate(-0.5);const g=c.createLinearGradient(-r*R,0,r*R,0);g.addColorStop(0,'#fff');g.addColorStop(1,K.sh(col||'#cfd6dc',-0.3));c.fillStyle=g;c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=R*0.003;c.beginPath();c.ellipse(0,0,r*R,r*R*0.5,0,0,7);c.fill();c.stroke();c.fillStyle='rgba(40,50,70,.45)';c.beginPath();c.ellipse(0,0,r*R*0.62,r*R*0.3,0,0,7);c.fill();c.restore();K.line(p,[p[0]+r*R*0.9,p[1]-r*R*0.9],'#9aa4ac',R*0.004);};
H.mast=(K,x,y,z0,z1,col,w)=>{const a=K.sc(x,y,z0),b=K.sc(x,y,z1),R=K.R,ww=(w||0.025)*R;K.line([a[0]-ww,a[1]],b,col,R*0.004);K.line([a[0]+ww,a[1]],b,col,R*0.004);for(let i=1;i<7;i++){const f=i/7,f0=(i-1)/7,y1=a[1]+(b[1]-a[1])*f,y0=a[1]+(b[1]-a[1])*f0,w1=ww*(1-f),w0=ww*(1-f0);K.line([a[0]+(i%2?-w0:w0),y0],[a[0]+(i%2?w1:-w1),y1],col,R*0.002);}};
H.obelisk=(K,x,y,h,col)=>{const a=K.sc(x,y,0),R=K.R,w=0.017*R,c=K.ctx;K.shadow(x+0.03,y+0.02,0.03,0.012,0.22);const t=[a[0],a[1]-h*R];K.poly([[a[0]-w,a[1]],[a[0]+w,a[1]],[a[0]+w*0.55,t[1]+R*0.03],[a[0]-w*0.55,t[1]+R*0.03]],col,K.sh(col,-0.4),R*0.003);K.poly([[a[0]+w,a[1]],[a[0]+w*1.7,a[1]-R*0.007],[a[0]+w*0.9,t[1]+R*0.02],[a[0]+w*0.55,t[1]+R*0.03]],K.sh(col,-0.22));K.poly([[a[0]-w*0.55,t[1]+R*0.03],[a[0]+w*0.55,t[1]+R*0.03],t],'#e8c84a','#a8842a',R*0.002);};
H.column=(K,x,y,h,r,col,cap)=>{K.cyl(x,y,0,h,r,col||'#f4efe2');const t=K.sc(x,y,h),R=K.R;K.poly([[t[0]-r*R*1.5,t[1]-R*0.004],[t[0]+r*R*1.5,t[1]-R*0.004],[t[0]+r*R*1.5,t[1]+R*0.003],[t[0]-r*R*1.5,t[1]+R*0.003]],K.sh(col||'#f4efe2',-0.1));};
H.temple=(K,x,y,o)=>{o=Object.assign({w:0.46,d:0.26,h:0.14,wall:'#f4efe2',roof:'#c9654a',rise:0.07,n:6,col:'#f6f1e4',steps:true,order:'g'},o);K.shadow(x+0.06,y+0.04,o.w*0.9,o.d*0.4,0.24);
  if(o.steps){K.blk(x,y+0.012,o.w+0.06,o.d+0.05,0.022,{wall:K.sh(o.wall,-0.03),top:K.sh(o.wall,0.1),shadow:false});K.blk(x,y+0.012,o.w+0.03,o.d+0.03,0.012,{wall:K.sh(o.wall,-0.07),z0:0.022,top:K.sh(o.wall,0.1),shadow:false});}
  const z0=o.steps?0.034:0,b=K.blk(x,y-0.02,o.w-0.04,o.d-0.06,o.h,{wall:o.cella||K.sh(o.wall,-0.12),z0,shadow:false});
  const P=b.P,yf=y+o.d/2-0.002,hh=o.h;const cb={P,x0:x-o.w/2+0.02,x1:x+o.w/2-0.02,y1:yf,w:o.w-0.04};
  for(let i=0;i<o.n;i++){const xx=cb.x0+cb.w*i/(o.n-1);K.cyl(xx,yf,z0,z0+hh,0.0085,o.col);}
  const ez=z0+hh+0.01;K.poly([P(x-o.w/2,yf+0.01,ez),P(x+o.w/2,yf+0.01,ez),P(x+o.w/2,yf+0.01,ez+0.026),P(x-o.w/2,yf+0.01,ez+0.026)],o.wall,K.sh(o.wall,-0.4),K.R*0.003);
  K.poly([P(x+o.w/2,yf+0.01,ez),P(x+o.w/2,y-o.d/2,ez),P(x+o.w/2,y-o.d/2,ez+0.026),P(x+o.w/2,yf+0.01,ez+0.026)],K.sh(o.wall,-0.2),K.sh(o.wall,-0.4),K.R*0.003);
  if(o.rt!=='flat'){const rz=ez+0.026,yb=y-o.d/2+0.02;K.poly([P(x,yf+0.01,rz+o.rise),P(x,yb,rz+o.rise),P(x+o.w/2,yb,rz),P(x+o.w/2,yf+0.01,rz)],K.sh(o.roof,-0.2),K.sh(o.roof,-0.45),K.R*0.003);
    K.poly([P(x-o.w/2,yf+0.01,rz),P(x+o.w/2,yf+0.01,rz),P(x,yf+0.01,rz+o.rise)],K.sh(o.wall,0.05),K.sh(o.wall,-0.4),K.R*0.003);
    K.poly([P(x-o.w*0.2,yf+0.012,rz+0.004),P(x+o.w*0.2,yf+0.012,rz+0.004),P(x,yf+0.012,rz+o.rise*0.7)],K.sh(o.wall,-0.08));}
  return b;};

/* ---- tree / scenery library: each fn(T,b,r,v,pal) draws at screen point b (ground), size r (px), v in [0,1) ---- */
const RC_TREEFN={
  spruce:(T,b,r,v,p)=>{const c=T.ctx,gs=p.g||['#2c5f3c','#33693f','#27553a'],g=gs[Math.floor(v*7)%gs.length];c.strokeStyle='#4a3220';c.lineWidth=T.R*0.012;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-r*0.6);c.stroke();
    for(let k=0;k<4;k++){const w=r*(1.05-k*0.2),y0=b[1]-r*(0.35+k*0.62),h=r*1.15;T.poly([[b[0]-w,y0],[b[0]+w,y0],[b[0],y0-h]],T.sh(g,k*0.05),null);T.poly([[b[0],y0-h],[b[0]+w,y0],[b[0],y0]],'rgba(0,0,0,.18)');if(p.snow)T.poly([[b[0]-w*0.55,y0-h*0.45],[b[0]+w*0.55,y0-h*0.45],[b[0],y0-h]],'rgba(250,252,255,.92)');}},
  round:(T,b,r,v,p)=>{const c=T.ctx;c.strokeStyle=p.trunk||'#5a3d22';c.lineWidth=T.R*0.014;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-r*1.1);c.stroke();const pal=p.pal,pp=pal[Math.floor(v*37)%pal.length];
    [[0,-1.65,1.0,pp[0]],[-0.55,-1.3,0.8,pp[1]],[0.55,-1.3,0.8,pp[1]],[0,-1.4,0.85,T.sh(pp[0],0.08)]].forEach(q=>{c.fillStyle=q[3];c.beginPath();c.arc(b[0]+q[0]*r,b[1]+q[1]*r,q[2]*r,0,7);c.fill();});c.fillStyle='rgba(255,255,220,.16)';c.beginPath();c.arc(b[0]-r*0.3,b[1]-r*1.95,r*0.45,0,7);c.fill();},
  palm:(T,b,r,v,p)=>{const c=T.ctx,lean=(v-0.5)*r*0.8,top=[b[0]+lean,b[1]-r*2.3];c.strokeStyle=p.trunk||'#8a6a40';c.lineWidth=T.R*0.014;c.beginPath();c.moveTo(b[0],b[1]);c.quadraticCurveTo(b[0]+lean*0.2,b[1]-r*1.3,top[0],top[1]);c.stroke();
    const g=p.g||['#2f8a3a','#3f9a42'];for(let k=0;k<7;k++){const a=k/7*Math.PI*2+v*2,dx=Math.cos(a)*r*1.35,dy=Math.sin(a)*r*0.55;c.strokeStyle=g[k%g.length];c.lineWidth=T.R*0.011;c.beginPath();c.moveTo(top[0],top[1]);c.quadraticCurveTo(top[0]+dx*0.6,top[1]-r*0.5+dy*0.3,top[0]+dx,top[1]+dy*0.8+r*0.35);c.stroke();}
    if(p.nuts){c.fillStyle='#6a4a28';c.beginPath();c.arc(top[0],top[1]+r*0.12,r*0.14,0,7);c.fill();c.beginPath();c.arc(top[0]+r*0.2,top[1]+r*0.16,r*0.12,0,7);c.fill();}},
  cactus:(T,b,r,v,p)=>{const c=T.ctx,g=p.g||'#4a8a4a';c.fillStyle=T.sh(g,-0.1);const body=(x,y0,y1,w)=>{c.beginPath();c.moveTo(x-w,y0);c.lineTo(x-w,y1+w);c.arc(x,y1+w,w,Math.PI,0);c.lineTo(x+w,y0);c.closePath();c.fill();};body(b[0],b[1],b[1]-r*1.7,r*0.2);c.fillStyle=g;body(b[0]-r*0.4,b[1]-r*0.7,b[1]-r*1.2,r*0.14);c.fillRect(b[0]-r*0.4,b[1]-r*0.72,r*0.4,r*0.14);body(b[0]+r*0.4,b[1]-r*0.5,b[1]-r*1.0,r*0.14);c.fillRect(b[0],b[1]-r*0.52,r*0.4,r*0.14);},
  agave:(T,b,r,v,p)=>{const c=T.ctx,g=p.g||'#5a9a8a';for(let k=0;k<9;k++){const a=-Math.PI*0.95+k/8*Math.PI*0.9;c.fillStyle=k%2?g:T.sh(g,-0.12);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0]+Math.cos(a-0.12)*r*1.1,b[1]+Math.sin(a-0.12)*r*1.1);c.lineTo(b[0]+Math.cos(a)*r*1.35,b[1]+Math.sin(a)*r*1.35);c.lineTo(b[0]+Math.cos(a+0.12)*r*1.1,b[1]+Math.sin(a+0.12)*r*1.1);c.closePath();c.fill();}},
  cypress:(T,b,r,v,p)=>{const c=T.ctx,g=(p.g||['#2a5a36','#33683f'])[Math.floor(v*5)%2];c.strokeStyle='#4a3220';c.lineWidth=T.R*0.01;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-r*0.4);c.stroke();const grd=c.createLinearGradient(b[0]-r*0.5,0,b[0]+r*0.5,0);grd.addColorStop(0,T.sh(g,0.15));grd.addColorStop(1,T.sh(g,-0.3));c.fillStyle=grd;c.beginPath();c.moveTo(b[0],b[1]-r*3.0);c.bezierCurveTo(b[0]+r*0.7,b[1]-r*1.9,b[0]+r*0.6,b[1]-r*0.6,b[0]+r*0.1,b[1]-r*0.3);c.lineTo(b[0]-r*0.1,b[1]-r*0.3);c.bezierCurveTo(b[0]-r*0.6,b[1]-r*0.6,b[0]-r*0.7,b[1]-r*1.9,b[0],b[1]-r*3.0);c.fill();},
  umbrella:(T,b,r,v,p)=>{const c=T.ctx;c.strokeStyle='#6a4a30';c.lineWidth=T.R*0.012;c.beginPath();c.moveTo(b[0],b[1]);c.quadraticCurveTo(b[0]+(v-0.5)*r*0.6,b[1]-r*1.3,b[0],b[1]-r*2.1);c.stroke();const g=(p.g||['#3f7a3a','#4a8a42'])[Math.floor(v*9)%2];[[-0.7,0.1,0.8],[0.7,0.1,0.8],[0,-0.1,1.0]].forEach(q=>{c.fillStyle=T.sh(g,q[0]===0?0.1:-0.1);c.beginPath();c.ellipse(b[0]+q[0]*r,b[1]-r*2.15+q[1]*r,q[2]*r,q[2]*r*0.42,0,0,7);c.fill();});},
  sakura:(T,b,r,v,p)=>{const c=T.ctx;c.strokeStyle='#4a3a30';c.lineWidth=T.R*0.014;c.beginPath();c.moveTo(b[0],b[1]);c.quadraticCurveTo(b[0]+(v-0.5)*r,b[1]-r*0.8,b[0]+(v-0.5)*r*0.6,b[1]-r*1.2);c.stroke();const pal=p.pal||[['#f6b8cc','#e8a0b8'],['#f9cdda','#eeb0c4']],pp=pal[Math.floor(v*31)%pal.length];[[0,-1.7,1.05,pp[0]],[-0.6,-1.35,0.8,pp[1]],[0.6,-1.35,0.8,pp[1]],[0.05,-1.45,0.85,T.sh(pp[0],0.1)]].forEach(q=>{c.fillStyle=q[3];c.beginPath();c.arc(b[0]+q[0]*r,b[1]+q[1]*r,q[2]*r,0,7);c.fill();});},
  bamboo:(T,b,r,v,p)=>{const c=T.ctx,g=p.g||['#7ab648','#5a9a3a'];for(let k=0;k<5;k++){const x=b[0]+(k-2)*r*0.28+(v-0.5)*r*0.2,h=r*(2.2+((k*7+Math.floor(v*20))%5)*0.25);c.strokeStyle=g[k%2];c.lineWidth=T.R*0.0075;c.beginPath();c.moveTo(x,b[1]);c.lineTo(x+(k-2)*r*0.06,b[1]-h);c.stroke();c.strokeStyle='rgba(60,90,30,.7)';c.lineWidth=T.R*0.0025;for(let j=1;j<4;j++){c.beginPath();c.moveTo(x-r*0.05,b[1]-h*j/4);c.lineTo(x+r*0.05,b[1]-h*j/4);c.stroke();}c.fillStyle=g[(k+1)%2];c.beginPath();c.ellipse(x+(k-2)*r*0.06,b[1]-h,r*0.38,r*0.18,0.3,0,7);c.fill();}},
  willow:(T,b,r,v,p)=>{const c=T.ctx;c.strokeStyle='#5a4a30';c.lineWidth=T.R*0.014;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-r*1.2);c.stroke();const g=p.g||'#7ab05a';c.fillStyle=g;c.beginPath();c.ellipse(b[0],b[1]-r*1.6,r*1.05,r*0.7,0,0,7);c.fill();c.strokeStyle=T.sh(g,-0.12);c.lineWidth=T.R*0.0045;for(let k=-4;k<=4;k++){c.beginPath();c.moveTo(b[0]+k*r*0.22,b[1]-r*1.5);c.quadraticCurveTo(b[0]+k*r*0.3,b[1]-r*0.8,b[0]+k*r*0.26,b[1]-r*0.25);c.stroke();}},
  cycad:(T,b,r,v,p)=>{const c=T.ctx,g=p.g||['#2f7a3a','#3f8f45'];c.strokeStyle='#6a5a3a';c.lineWidth=T.R*0.016;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-r*0.9);c.stroke();for(let k=0;k<9;k++){const a=-Math.PI+k/8*Math.PI,dx=Math.cos(a)*r*1.35,dy=Math.sin(a)*r*0.9;c.strokeStyle=g[k%2];c.lineWidth=T.R*0.009;c.beginPath();c.moveTo(b[0],b[1]-r*0.9);c.quadraticCurveTo(b[0]+dx*0.5,b[1]-r*0.9+dy*0.9-r*0.2,b[0]+dx,b[1]-r*0.9+dy*0.55+r*0.3);c.stroke();}},
  dead:(T,b,r,v,p)=>{const c=T.ctx;c.strokeStyle=p.trunk||'#3a3228';c.lineCap='round';c.lineWidth=T.R*0.014;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0]+(v-0.5)*r*0.4,b[1]-r*1.5);c.stroke();c.lineWidth=T.R*0.008;[[-1,0.9,1.0],[1,1.15,0.9],[-0.8,1.45,0.7],[0.9,1.6,0.6]].forEach(q=>{c.beginPath();c.moveTo(b[0]+(v-0.5)*r*0.2,b[1]-r*q[1]*0.8);c.lineTo(b[0]+q[0]*r*q[2],b[1]-r*(q[1]+0.55));c.stroke();c.beginPath();c.moveTo(b[0]+q[0]*r*q[2]*0.7,b[1]-r*(q[1]+0.35));c.lineTo(b[0]+q[0]*r*q[2]*1.3,b[1]-r*(q[1]+0.5));c.stroke();});},
  planter:(T,b,r,v,p)=>{const c=T.ctx,w=r*0.6;c.fillStyle='#f4f6f8';c.fillRect(b[0]-w,b[1]-r*0.55,w*2,r*0.55);c.fillStyle='#d6dbe2';c.fillRect(b[0]+w*0.35,b[1]-r*0.55,w*0.65,r*0.55);c.fillStyle=p.rim||'#2f9bd8';c.fillRect(b[0]-w,b[1]-r*0.55,w*2,r*0.1);c.strokeStyle='#5a4a3a';c.lineWidth=T.R*0.01;c.beginPath();c.moveTo(b[0],b[1]-r*0.55);c.lineTo(b[0],b[1]-r*1.4);c.stroke();const g=(p.g||['#6ab04a','#58a040'])[Math.floor(v*9)%2];c.fillStyle=g;c.beginPath();c.arc(b[0],b[1]-r*1.85,r*0.7,0,7);c.fill();c.fillStyle='rgba(255,255,230,.2)';c.beginPath();c.arc(b[0]-r*0.2,b[1]-r*2.05,r*0.28,0,7);c.fill();},
  rock:(T,b,r,v,p)=>{const c=T.ctx,col=(p.g||['#8a8a90','#9a9aa2','#767680'])[Math.floor(v*11)%3];const parts=[[0,0,1.0,0.75],[-0.9,0.1,0.6,0.5],[0.85,0.08,0.55,0.45]];parts.forEach((q,i)=>{if(i>0&&v<0.35)return;const w=r*q[2],h=r*q[3]*1.5,x=b[0]+q[0]*r,y=b[1]+q[1]*r*0.3;const g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,T.sh(col,0.22));g.addColorStop(0.55,col);g.addColorStop(1,T.sh(col,-0.4));c.fillStyle=g;c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w*0.8,y-h*0.6);c.lineTo(x-w*0.25,y-h);c.lineTo(x+w*0.4,y-h*0.88);c.lineTo(x+w,y-h*0.2);c.lineTo(x+w*1.02,y);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=T.R*0.0025;c.stroke();});
    if(p.crystal&&v>0.45){c.fillStyle=p.crystal;[[0.2,-0.8],[-0.1,-0.7]].forEach((q,i)=>{const x=b[0]+q[0]*r,y=b[1]+q[1]*r;c.beginPath();c.moveTo(x-r*0.1,y+r*0.3);c.lineTo(x,y-r*0.45*(1+i*0.3));c.lineTo(x+r*0.1,y+r*0.3);c.closePath();c.fill();});}},
  aspen:(T,b,r,v,p)=>{const c=T.ctx;c.strokeStyle='#e6e2d6';c.lineWidth=T.R*0.012;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-r*1.4);c.stroke();const pal=p.pal||[['#e8c84a','#d8b432']],pp=pal[Math.floor(v*13)%pal.length];[[0,-1.9,0.85,pp[0]],[-0.45,-1.55,0.62,pp[1]],[0.45,-1.55,0.62,pp[1]]].forEach(q=>{c.fillStyle=q[3];c.beginPath();c.ellipse(b[0]+q[0]*r,b[1]+q[1]*r,q[2]*r*0.85,q[2]*r*1.1,0,0,7);c.fill();});},
  jungle:(T,b,r,v,p)=>{const c=T.ctx;c.strokeStyle='#4a3a28';c.lineWidth=T.R*0.017;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0],b[1]-r*1.4);c.stroke();const g=p.g||['#2a7a3a','#1f6a30','#38903f'];[[0,-2.0,1.15,g[0]],[-0.8,-1.6,0.85,g[1]],[0.8,-1.6,0.85,g[1]],[0.1,-1.7,0.95,g[2]]].forEach(q=>{c.fillStyle=q[3];c.beginPath();c.arc(b[0]+q[0]*r,b[1]+q[1]*r,q[2]*r,0,7);c.fill();});c.strokeStyle='#3a8a3a';c.lineWidth=T.R*0.0035;for(let k=0;k<4;k++){const x=b[0]+(k-1.5)*r*0.5;c.beginPath();c.moveTo(x,b[1]-r*1.3);c.lineTo(x+(v-0.5)*r*0.1,b[1]-r*(0.55+k%2*0.3));c.stroke();}},
  olive:(T,b,r,v,p)=>{const c=T.ctx;c.strokeStyle='#6a5a48';c.lineWidth=T.R*0.016;c.beginPath();c.moveTo(b[0],b[1]);c.quadraticCurveTo(b[0]+r*0.3,b[1]-r*0.5,b[0]-r*0.1,b[1]-r*0.9);c.stroke();const g=p.g||['#8a9a62','#7a8a54'];[[0,-1.3,0.95,g[0]],[-0.6,-1.1,0.7,g[1]],[0.6,-1.1,0.7,g[1]]].forEach(q=>{c.fillStyle=q[3];c.beginPath();c.ellipse(b[0]+q[0]*r,b[1]+q[1]*r,q[2]*r,q[2]*r*0.7,0,0,7);c.fill();});},
  shrub:(T,b,r,v,p)=>{const c=T.ctx,pal=p.pal||[['#5a9a4a','#4a8a3c']],pp=pal[Math.floor(v*17)%pal.length];[[0,-0.45,0.65,pp[0]],[-0.5,-0.3,0.5,pp[1]],[0.5,-0.3,0.5,pp[1]]].forEach(q=>{c.fillStyle=q[3];c.beginPath();c.arc(b[0]+q[0]*r,b[1]+q[1]*r,q[2]*r,0,7);c.fill();});if(p.bloom){c.fillStyle=p.bloom;for(let k=0;k<5;k++){c.beginPath();c.arc(b[0]+(((k*37+Math.floor(v*50))%11)/11-0.5)*r*1.3,b[1]-r*(0.3+((k*13)%7)/14),r*0.1,0,7);c.fill();}}}
};

/* ---- themed boats. heading = plane angle (0 = +x, pi/2 = toward the viewer). style: {type,hull,rim,deck,roof,roof2,glow,...} ---- */
const RC_BOATDEF={type:'stripe',hull:'#5d4a38',band:'#6f7f86',rim:'#f1ead8',rimLine:'#8a7a63',deck:'#b88a5a',bench:'#6b4a2b',roof:null,roof2:'#f6efe0',post:'#e8e2d2',console:'#3a4654'};
function rcBoat(ctx,x,y,R,hd,accent,opt){opt=opt||{};const S=Object.assign({},RC_BOATDEF,opt.style||{});if(!S.roof)S.roof=accent;
  const ty=S.type,Lb=S.L||0.205,Wb=S.W||0.066,hh=0.02,c=Math.cos(hd),s=Math.sin(hd),sc=(u,v,z)=>{const X=u*c-v*s,Y=u*s+v*c;return[x+X*R,y+(0.58*Y-z)*R];};
  const poly=(pts,fill,st,lw)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw||R*0.005;ctx.stroke();}};
  const line=(a,b,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();};
  const dot=(p,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(p[0],p[1],r,0,7);ctx.fill();};
  const sh=rcShade;
  let hull;
  if(ty==='quffa'){hull=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;hull.push([Math.cos(a)*Lb*0.40,Math.sin(a)*Wb*0.78]);}}
  else if(ty==='raft')hull=[[-Lb*0.42,-Wb*0.55],[Lb*0.40,-Wb*0.55],[Lb*0.46,0],[Lb*0.40,Wb*0.55],[-Lb*0.42,Wb*0.55]];
  else if(ty==='dragon'||ty==='trireme'){const L2=Lb*(ty==='dragon'?1.18:1.08);hull=[[-L2/2,-Wb*0.4],[L2*0.30,-Wb*0.46],[L2/2,0],[L2*0.30,Wb*0.46],[-L2/2,Wb*0.4]];}
  else if(ty==='pod'||ty==='skiff')hull=[[-Lb/2,-Wb*0.42],[Lb*0.1,-Wb*0.52],[Lb/2,0],[Lb*0.1,Wb*0.52],[-Lb/2,Wb*0.42]];
  else hull=[[-Lb/2,-Wb/2],[Lb*0.28,-Wb/2],[Lb/2,0],[Lb*0.28,Wb/2],[-Lb/2,Wb/2]];
  if(opt.wake!==false){ctx.save();ctx.globalAlpha=0.5;[-1,1].forEach(sd=>{ctx.strokeStyle=S.wake||'#e9f6fb';ctx.lineWidth=R*0.006;ctx.beginPath();const a=sc(-Lb*0.42,sd*Wb*0.5,0.0),b=sc(-Lb*1.15,sd*Wb*1.5,0.0);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();});ctx.restore();}
  poly(hull.map(p=>sc(p[0],p[1],-0.004)),'rgba(5,35,55,.45)');
  poly(hull.map(p=>sc(p[0],p[1],0.0)),sh(S.hull,-0.2));
  poly(hull.map(p=>sc(p[0],p[1],hh*0.45)),S.band||sh(S.hull,0.1));
  poly(hull.map(p=>sc(p[0],p[1],hh)),S.rim,S.rimLine,R*0.004);
  if(S.glow){ctx.save();ctx.globalAlpha=0.55;poly(hull.map(p=>sc(p[0]*1.12,p[1]*1.3,-0.001)),S.glow);ctx.restore();}
  const inner=hull.map(p=>sc(p[0]*0.86,p[1]*0.8,hh+0.002));poly(inner,S.deck);
  /* bench rows */
  if(ty!=='raft'&&ty!=='quffa'&&ty!=='pod'&&ty!=='skiff')for(let i=0;i<5;i++){const u=-Lb*0.34+i*Lb*0.135;line(sc(u,-Wb*0.4,hh+0.012),sc(u,Wb*0.4,hh+0.012),S.bench,R*0.007);}
  if(ty==='raft'){for(let i=-3;i<=3;i++)line(sc(-Lb*0.4,i*Wb*0.16,hh+0.004),sc(Lb*0.42,i*Wb*0.16,hh+0.004),i%2?'#8a6238':'#7a5230',R*0.007);[-0.2,0.15].forEach(u=>line(sc(u*Lb,-Wb*0.55,hh+0.006),sc(u*Lb,Wb*0.55,hh+0.006),'#c8b48a',R*0.003));}
  if(opt.riders!==false&&ty!=='raft'){const cols=S.riderCols||['#3b82f6','#f59e0b','#22c55e','#ef4444','#a855f7'];for(let i=0;i<4;i++)[-0.2,0.2].forEach((d,j)=>{if(((i*3+j*5+(opt.seed||0))%7)===0)return;const hp=sc(-Lb*0.30+i*Lb*0.135,d*Wb,hh+0.03);ctx.fillStyle=cols[(i+j+(opt.seed||0))%cols.length];ctx.fillRect(hp[0]-R*0.0045,hp[1]-R*0.003,R*0.009,R*0.011);ctx.fillStyle=S.skin||'#f3d7b6';ctx.beginPath();ctx.arc(hp[0],hp[1]-R*0.007,R*0.0052,0,7);ctx.fill();});}
  if(ty==='raft'){[[-0.28,0.28],[-0.18,-0.2]].forEach(o=>{const p=sc(o[0]*Lb,o[1]*Wb*2,hh+0.012);ctx.fillStyle='#6b4a2b';ctx.fillRect(p[0]-R*0.009,p[1]-R*0.012,R*0.018,R*0.014);ctx.strokeStyle='#3a2a1a';ctx.lineWidth=R*0.0025;ctx.strokeRect(p[0]-R*0.009,p[1]-R*0.012,R*0.018,R*0.014);});}
  else if(ty==='stripe'||ty==='thatch'||ty==='ghost'||ty==='reed'||ty==='trajinera'||ty==='quffa'||ty==='dragon'||ty==='yakata'){poly([[-Lb*0.47,-Wb*0.28],[-Lb*0.38,-Wb*0.28],[-Lb*0.38,Wb*0.28],[-Lb*0.47,Wb*0.28]].map(p=>sc(p[0],p[1],hh+0.03)),S.console);}
  /* canopies and rigging */
  const cz=0.105,cu0=-Lb*0.40,cu1=Lb*0.30,cw=Wb*0.62,posts=(z,col)=>[[cu0,-cw*0.85],[cu0,cw*0.85],[cu1,-cw*0.85],[cu1,cw*0.85]].forEach(p=>line(sc(p[0],p[1],hh),sc(p[0],p[1],z),col||S.post,R*0.0045));
  const fringe=()=>{const edge=[[cu0-0.012,cw],[cu1+0.012,cw],[cu1+0.012,-cw],[cu0-0.012,-cw]],ctr=sc((cu0+cu1)/2,0,cz);for(let e=0;e<4;e++){const p=edge[e],q=edge[(e+1)%4],A=sc(p[0],p[1],cz),B=sc(q[0],q[1],cz),mid=[(A[0]+B[0])/2,(A[1]+B[1])/2];if(mid[1]<ctr[1]-R*0.004)continue;line([A[0],A[1]+R*0.004],[B[0],B[1]+R*0.004],sh(S.roof,-0.3),R*0.007);}};
  if(ty==='stripe'||ty==='ghost'||ty==='trajinera'||ty==='reed'||ty==='quffa'||ty==='dragon'){posts(cz);
    const roof=[[cu0-0.012,-cw],[cu1+0.012,-cw],[cu1+0.012,cw],[cu0-0.012,cw]];poly(roof.map(p=>sc(p[0],p[1],cz)),S.roof,sh(S.roof,-0.4),R*0.004);
    const ns=ty==='trajinera'?8:6;for(let i=0;i<ns;i+=2){const a=cu0-0.012+(cu1-cu0+0.024)*i/ns,b2=cu0-0.012+(cu1-cu0+0.024)*(i+1)/ns;poly([[a,-cw],[b2,-cw],[b2,cw],[a,cw]].map(p=>sc(p[0],p[1],cz+0.001)),S.roof2);}
    fringe();
    if(ty==='ghost'){dot(sc(cu1+0.01,cw*0.8,cz-0.012),R*0.007,'#8cffc0');ctx.fillStyle='rgba(140,255,190,.25)';ctx.beginPath();ctx.arc(...sc(cu1+0.01,cw*0.8,cz-0.012),R*0.02,0,7);ctx.fill();}
    if(ty==='trajinera'){const a0=sc(Lb*0.40,0,hh);for(let k=0;k<9;k++){const t=k/8*Math.PI,pp=sc(Lb*0.38,Math.cos(t)*Wb*0.56,hh+Math.sin(t)*0.09);dot(pp,R*0.0075,['#ff5fa2','#ffd23f','#2ec4b6','#ff8a3d','#9b5de5'][k%5]);}}
    if(ty==='dragon'){const hd0=sc(Lb*0.62,0,hh+0.03),nk=sc(Lb*0.56,0,hh+0.07),hp=sc(Lb*0.66,0,hh+0.085);ctx.strokeStyle='#e8b923';ctx.lineWidth=R*0.012;ctx.beginPath();ctx.moveTo(...sc(Lb*0.5,0,hh));ctx.quadraticCurveTo(nk[0],nk[1],hp[0],hp[1]);ctx.stroke();poly([hp,[hp[0]+R*0.022,hp[1]+R*0.004],[hp[0]+R*0.018,hp[1]+R*0.014],[hp[0]-R*0.004,hp[1]+R*0.01]],'#d9342b','#7a1010',R*0.003);dot([hp[0]+R*0.006,hp[1]+R*0.002],R*0.0025,'#fff');const tl=sc(-Lb*0.62,0,hh+0.05);ctx.strokeStyle='#e8b923';ctx.lineWidth=R*0.009;ctx.beginPath();ctx.moveTo(...sc(-Lb*0.5,0,hh));ctx.quadraticCurveTo(...sc(-Lb*0.6,0,hh+0.01),tl[0],tl[1]);ctx.stroke();}
    if(ty==='reed'){[1,-1].forEach(d=>{const a=sc(d*Lb*0.46,0,hh),b2=sc(d*Lb*0.56,0,hh+0.07);ctx.strokeStyle=sh(S.hull,0.2);ctx.lineWidth=R*0.012;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(...sc(d*Lb*0.56,0,hh+0.01),b2[0],b2[1]);ctx.stroke();dot(b2,R*0.007,'#3a9a5a');});}
  }
  if(ty==='thatch'){posts(cz-0.02,'#7a5a36');const r0=[[cu0-0.03,-cw*1.15],[cu1+0.03,-cw*1.15],[cu1+0.03,cw*1.15],[cu0-0.03,cw*1.15]];poly(r0.map(p=>sc(p[0],p[1],cz-0.02)),S.roof,sh(S.roof,-0.4),R*0.004);
    for(let i=1;i<9;i++){const u=cu0-0.03+(cu1-cu0+0.06)*i/9;line(sc(u,-cw*1.15,cz-0.02),sc(u,cw*1.15,cz-0.02),sh(S.roof,-0.18),R*0.0035);}
    poly([[cu0-0.03,-cw*0.1],[cu1+0.03,-cw*0.1],[cu1+0.03,cw*0.1],[cu0-0.03,cw*0.1]].map(p=>sc(p[0],p[1],cz+0.012)),sh(S.roof,0.15));
    const edge=[[cu0-0.03,cw*1.15],[cu1+0.03,cw*1.15]];for(let k=0;k<10;k++){const u=cu0-0.03+(cu1-cu0+0.06)*k/9;const A=sc(u,cw*1.15,cz-0.02),B=sc(u,cw*1.15+0.012,cz-0.036);line(A,B,sh(S.roof,-0.3),R*0.003);}}
  if(ty==='pod'||ty==='skiff'){const g=S.glass||'#9fe3ff';const el=(rx,ry,z)=>{const pts=[];for(let i=0;i<16;i++){const a=i/16*Math.PI*2;pts.push(sc(Lb*0.02+Math.cos(a)*rx,Math.sin(a)*ry,z));}return pts;};
    if(ty==='pod'){poly(el(Lb*0.30,Wb*0.36,hh+0.006),sh(S.hull,0.1),S.rimLine,R*0.003);poly(el(Lb*0.27,Wb*0.31,hh+0.05),'rgba(150,225,255,.55)','rgba(255,255,255,.7)',R*0.003);poly(el(Lb*0.17,Wb*0.18,hh+0.062),'rgba(255,255,255,.35)');}
    else{poly([[-Lb*0.2,-Wb*0.3],[Lb*0.05,-Wb*0.3],[Lb*0.12,0],[Lb*0.05,Wb*0.3],[-Lb*0.2,Wb*0.3]].map(p=>sc(p[0],p[1],hh+0.03)),'rgba(150,225,255,.5)',S.rimLine,R*0.003);line(sc(-Lb*0.45,-Wb*0.2,hh),sc(-Lb*0.45,-Wb*0.2,hh+0.07),S.hull,R*0.01);line(sc(-Lb*0.45,Wb*0.2,hh),sc(-Lb*0.45,Wb*0.2,hh+0.07),S.hull,R*0.01);}
    if(S.glow){const a=sc(-Lb*0.5,0,hh*0.5);ctx.fillStyle=S.glow;ctx.globalAlpha=0.7;ctx.beginPath();ctx.ellipse(a[0],a[1],R*0.018,R*0.008,0,0,7);ctx.fill();ctx.globalAlpha=1;}}
  if(ty==='raft'){const mu=-0.01;line(sc(mu,0,hh),sc(mu,0,0.16),'#4a3220',R*0.006);
    ctx.fillStyle=S.sail||'#1d1d22';ctx.beginPath();const a1=sc(mu,0,0.15),a2=sc(mu+0.08,0,0.15),a3=sc(mu+0.065,0,0.07),a4=sc(mu,0,0.05);ctx.moveTo(a1[0],a1[1]);ctx.lineTo(a2[0],a2[1]);ctx.lineTo(a3[0],a3[1]+R*0.004);ctx.lineTo(a4[0],a4[1]);ctx.closePath();ctx.fill();ctx.strokeStyle='#5a4a3a';ctx.lineWidth=R*0.002;ctx.stroke();
    const sk=sc(mu+0.04,0,0.105);dot(sk,R*0.0075,'#eee');dot([sk[0]-R*0.0028,sk[1]-R*0.001],R*0.0017,'#111');dot([sk[0]+R*0.0028,sk[1]-R*0.001],R*0.0017,'#111');line([sk[0]-R*0.008,sk[1]+R*0.01],[sk[0]+R*0.008,sk[1]+R*0.016],'#eee',R*0.002);line([sk[0]+R*0.008,sk[1]+R*0.01],[sk[0]-R*0.008,sk[1]+R*0.016],'#eee',R*0.002);
    const lp=sc(-Lb*0.4,0,0.06);line(sc(-Lb*0.4,0,hh),lp,'#4a3220',R*0.004);dot(lp,R*0.006,'#ffb340');ctx.fillStyle='rgba(255,190,80,.28)';ctx.beginPath();ctx.arc(lp[0],lp[1],R*0.018,0,7);ctx.fill();}
  if(ty==='trireme'){const mu=0;line(sc(mu,0,hh),sc(mu,0,0.15),'#5a3d22',R*0.006);const L2=[sc(mu,-Wb*0.95,0.145),sc(mu,Wb*0.95,0.145),sc(mu,Wb*0.95,0.07),sc(mu,-Wb*0.95,0.07)];poly(L2,S.sail||'#f3ead4','#8a7a63',R*0.003);const m2=[sc(mu,-Wb*0.95,0.1),sc(mu,Wb*0.95,0.1)];line(m2[0],m2[1],S.roof,R*0.01);
    for(let i=0;i<6;i++){const u=-Lb*0.38+i*Lb*0.12;[-1,1].forEach(d=>line(sc(u,d*Wb*0.38,hh+0.004),sc(u-0.02,d*Wb*1.05,0.0),'#6b4a2b',R*0.004));}
    const e=sc(Lb*0.52,Wb*0.2,0.012);dot(e,R*0.0055,'#fff');dot(e,R*0.0027,'#1a4a8a');const e2=sc(Lb*0.52,-Wb*0.2,0.012);dot(e2,R*0.0055,'#fff');dot(e2,R*0.0027,'#1a4a8a');}
  if(ty==='yakata'){const u0=-Lb*0.30,u1=Lb*0.30,w2=Wb*0.36,z0=hh,z1=0.075;poly([[u0,w2],[u1,w2],[u1,w2],[u0,w2]].map(p=>sc(p[0],p[1],z0)),null);
    poly([sc(u0,w2,z0),sc(u1,w2,z0),sc(u1,w2,z1),sc(u0,w2,z1)],S.cabin||'#f0e2c0',S.rimLine,R*0.003);poly([sc(u1,w2,z0),sc(u1,-w2,z0),sc(u1,-w2,z1),sc(u1,w2,z1)],sh(S.cabin||'#f0e2c0',-0.2),S.rimLine,R*0.003);
    [0.2,0.5,0.8].forEach(f=>line(sc(u0+(u1-u0)*f,w2,z0+0.006),sc(u0+(u1-u0)*f,w2,z1-0.006),'#6a4a2a',R*0.003));
    const rz=z1+0.03;poly([sc(u0-0.03,w2+0.03,z1),sc(u1+0.03,w2+0.03,z1),sc(u1+0.03,-w2-0.03,z1),sc(u0-0.03,-w2-0.03,z1)],S.roof,sh(S.roof,-0.4),R*0.003);poly([sc(u0-0.03,w2+0.03,z1),sc(u1+0.03,w2+0.03,z1),sc(u1,0,rz),sc(u0,0,rz)],sh(S.roof,0.08),sh(S.roof,-0.4),R*0.003);
    [u0,u1].forEach(u=>dot(sc(u,w2+0.035,z1-0.012),R*0.007,'#ff4a3a'));}
  if(S.flag){const p=sc(-Lb*0.46,0,hh+0.03);K0.flagAt&&0;line(p,[p[0],p[1]-R*0.07],'#e8e2d2',R*0.003);poly([[p[0],p[1]-R*0.07],[p[0]+R*0.04,p[1]-R*0.062],[p[0],p[1]-R*0.052]],S.flag,'rgba(0,0,0,.25)',R*0.002);}
}
const K0={};

/* ===== themed scene renderer ===== */
const RC_THEMES={};let RC_DEFAULT='Bavarian';
function rcFall(K,rx,ry,o){o=o||{};const R=K.R,ctx=K.ctx,sc=K.sc,sh=rcShade,b=sc(rx,ry);
  K.shadow(rx+0.07,ry+0.04,0.22,0.08,0.24);
  const rock=o.rock||['#9a948a','#aaa49a','#98928a','#aaa49a','#9d978d'],slabs=[[0.20,0.0,0.09],[0.165,0.09,0.09],[0.14,0.18,0.09],[0.115,0.27,0.09],[0.095,0.36,0.07]];
  slabs.forEach((s,i)=>{const w=s[0]*R,y0=sc(rx,ry,s[1]),y1=sc(rx,ry,s[1]+s[2]),jig=(i%2?1:-1)*R*0.008,col=rock[i%rock.length],g=ctx.createLinearGradient(b[0]-w,0,b[0]+w,0);g.addColorStop(0,sh(col,0.2));g.addColorStop(0.6,col);g.addColorStop(1,sh(col,-0.34));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(y0[0]-w*1.06+jig,y0[1]);ctx.lineTo(y1[0]-w+jig,y1[1]);ctx.lineTo(y1[0]+w+jig,y1[1]);ctx.lineTo(y0[0]+w*1.06+jig,y0[1]);ctx.closePath();ctx.fill();ctx.beginPath();ctx.ellipse(y0[0]+jig,y0[1],w*1.06,w*1.06*0.58,0,0,Math.PI);ctx.fill();ctx.strokeStyle='rgba(40,35,30,.35)';ctx.lineWidth=R*0.003;ctx.beginPath();ctx.ellipse(y0[0]+jig,y0[1],w*1.06,w*1.06*0.58,0,0,Math.PI);ctx.stroke();});
  const tp=sc(rx,ry,0.43),w0=0.098*R;ctx.fillStyle=o.top||'#a8a298';ctx.beginPath();ctx.ellipse(tp[0],tp[1],w0,w0*0.58,0,0,7);ctx.fill();ctx.fillStyle=o.cap||'#4d8a3c';ctx.beginPath();ctx.ellipse(tp[0]-R*0.01,tp[1]-R*0.004,w0*0.82,w0*0.46,0,0,7);ctx.fill();
  /* source pool at the top, a ribbon of water down the front with foam, mist and ripple rings at the base */
  const wf=o.wf||'#cfeaf4',wd=sh(wf,-0.22),x0=b[0]+R*0.012,top=[x0,tp[1]+w0*0.5],bot=[x0+R*0.012,b[1]+R*0.058];
  ctx.fillStyle=wd;ctx.beginPath();ctx.ellipse(top[0],top[1]-R*0.004,w0*0.34,w0*0.16,0,0,7);ctx.fill();
  const g=ctx.createLinearGradient(0,top[1],0,bot[1]);g.addColorStop(0,wf);g.addColorStop(0.5,'rgba(255,255,255,.96)');g.addColorStop(1,wf);
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(top[0]-R*0.05,top[1]);ctx.bezierCurveTo(top[0]-R*0.05,top[1]+(bot[1]-top[1])*0.35,bot[0]-R*0.075,top[1]+(bot[1]-top[1])*0.7,bot[0]-R*0.075,bot[1]);ctx.lineTo(bot[0]+R*0.075,bot[1]);ctx.bezierCurveTo(bot[0]+R*0.075,top[1]+(bot[1]-top[1])*0.7,top[0]+R*0.05,top[1]+(bot[1]-top[1])*0.35,top[0]+R*0.05,top[1]);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=R*0.004;for(let k=-1;k<=1;k++){ctx.beginPath();ctx.moveTo(top[0]+k*R*0.012,top[1]+R*0.01);ctx.bezierCurveTo(top[0]+k*R*0.012,top[1]+(bot[1]-top[1])*0.4,bot[0]+k*R*0.02,top[1]+(bot[1]-top[1])*0.65,bot[0]+k*R*0.02,bot[1]-R*0.01);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(bot[0],bot[1],R*0.075,R*0.022,0,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=R*0.003;[1.2,1.7].forEach(m=>{ctx.beginPath();ctx.ellipse(bot[0],bot[1],R*0.075*m,R*0.022*m,0,0,7);ctx.stroke();});
  if(o.pines!==false)[[-0.15,0.015,0.05],[0.14,0.012,0.045],[0.19,-0.004,0.04],[-0.19,-0.002,0.038]].forEach(q=>RC_TREEFN.spruce({ctx,R,poly:K.poly,sh},[b[0]+q[0]*R,b[1]+q[1]*R],q[2]*R,q[0]>0?0.3:0.6,o.pal||{g:['#2c5f3c','#33693f']}));}
function rcDraw(ctx,cx,cy,R,kind,accent,opts){opts=opts||{};const ovOnly=opts.layer==='overlay';const TH=RC_THEMES[opts.theme||RC_DEFAULT];accent=accent||TH.accent;const L=rcLayout(kind),sc=(x,y,z)=>[x*R,(0.58*y-(z||0))*R];
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';
  const poly=(pts,fill,st,lw)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw||R*0.005;ctx.stroke();}};
  const line=(a,b,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();};
  const sp=(poly,z)=>poly.map(p=>sc(p[0],p[1],z||0)),addPath=pts=>{ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();};
  const O=sp(L.outer),H=sp(L.hole),rng=rcRng(kind==='down'?5:9),dep=0.022*R;
  if(ovOnly){}else if(opts.groundImg){const g=opts.groundImg;ctx.drawImage(g.canvas,-g.ox,-g.oy,g.w,g.h);}else{
  ctx.beginPath();addPath(H);ctx.fillStyle=TH.island||'#a4cf86';ctx.fill();
  ctx.save();ctx.clip();const sk=TH.speck||['rgba(120,170,90,.45)','rgba(190,225,150,.5)'];for(let i=0;i<420;i++){const x=(rng()*2-1)*1.2,y=(rng()*2-1)*0.9,p=[x,y];if(!rcPip(p,L.hole))continue;const q=sc(x,y);ctx.fillStyle=rng()<0.5?sk[0]:sk[1];ctx.fillRect(q[0],q[1],R*0.012,R*0.006);}ctx.restore();
  ctx.beginPath();addPath(O);addPath(H);ctx.lineWidth=R*0.05;ctx.strokeStyle=TH.rim||'#d6c394';ctx.stroke();
  ctx.beginPath();addPath(O);addPath(H);ctx.lineWidth=R*0.012;ctx.strokeStyle=TH.rimLine||'#8e7a54';ctx.stroke();
  ctx.beginPath();addPath(O);addPath(H);ctx.fillStyle=TH.wall||'#4e4636';ctx.fill('evenodd');
  ctx.save();ctx.beginPath();addPath(O);addPath(H);ctx.clip('evenodd');ctx.translate(0,dep);
  const wat=TH.water||'#3f9cc0';ctx.beginPath();addPath(O);addPath(H);ctx.fillStyle=wat;ctx.fill('evenodd');
  const P=sp(L.path);ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.lineWidth=R*0.26;ctx.strokeStyle=TH.deep||'rgba(18,92,134,.55)';ctx.stroke();ctx.lineWidth=R*0.13;ctx.strokeStyle=TH.deep2||'rgba(10,66,104,.35)';ctx.stroke();
  for(let i=0;i<230;i++){const t=rng()*P.length,a=P[Math.floor(t)%P.length],b=P[(Math.floor(t)+1)%P.length],f=t%1,off=(rng()-0.5)*0.30,x=a[0]+(b[0]-a[0])*f+off*R*0.5,y=a[1]+(b[1]-a[1])*f+off*R*0.3;const w=R*(0.02+rng()*0.04);ctx.strokeStyle=rng()<0.7?(TH.glint1||'rgba(230,246,252,.32)'):(TH.glint2||'rgba(255,255,255,.5)');ctx.lineWidth=R*0.0045;ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,y-R*0.007,x+w,y);ctx.stroke();}
  ctx.restore();}
  if(opts.groundOnly){ctx.restore();return;}
  const items=[],add=(y,f,ov)=>items.push({k:y,f,ov});
  const shadow=(x,y,w,h,a)=>{const q=sc(x,y);ctx.fillStyle='rgba(20,40,25,'+(a||0.22)+')';ctx.beginPath();ctx.ellipse(q[0]+R*0.02,q[1]+R*0.004,w*R,h*R,0,0,7);ctx.fill();};
  let inB=false;const K=rcKit(ctx,R,sc,poly,line,(...a)=>{if(!(TH.preShadow&&inB))shadow(...a);});K.kind=kind;K.time=opts.time||0;K.roam=!!(opts.roamers||opts.boatList);K.f=kind==='down'?-1:1;K.accent=accent;K.L=L;K.add=add;K.sh=rcShade;K.dep=dep;
  /* scenery: trees (or rocks) drawn at the generic tree sites */
  const mix=TH.trees||[['round',1,{pal:[['#6aa84a','#58943f']]}]],tw=mix.reduce((a,m)=>a+m[1],0),dens=TH.density==null?1:TH.density,tsz=TH.treeScale||1,T={ctx,R,poly,sh:rcShade};
  L.trees.forEach((t,ti)=>{if(TH.keepTree&&!TH.keepTree(K,t))return;if(TH.clear&&TH.clear.some(q=>{const o=q[0]==='b'?L.building:L.towers[q[0]];return Math.hypot(t.p[0]-o[0],t.p[1]-o[1])<q[1];}))return;if(dens<1&&((t.v*113.7)%1)>dens)return;let q=((t.v*7.31)%1)*tw,m=mix[0];for(const mm of mix){if(q<mm[1]){m=mm;break;}q-=mm[1];}
    add(t.p[1],()=>{const b=sc(t.p[0],t.p[1]),r=t.r*R*1.05*tsz;if(!m[2]||m[2].shadow!==false)shadow(t.p[0],t.p[1],t.r*1.3,t.r*0.5,0.24);RC_TREEFN[m[0]](T,b,r,(t.v*3.7)%1,m[2]||{});});});
  /* station pier */
  {const [sx,sy]=L.station,dk=L.dock,ddx=dk[0]-sx,ddy=dk[1]-sy,dm=Math.hypot(ddx,ddy)||1;
    if(L.kind!=='down')add(Math.max(sy,dk[1])+0.03,()=>{const ux=ddx/dm,uy=ddy/dm,a=[dk[0]-ux*0.05,dk[1]-uy*0.05],nx=-uy*0.05,ny=ux*0.05,ext=[dk[0]+ux*0.17,dk[1]+uy*0.17],pc=TH.pier||['#a47c4e','#6b4a2b','#7a5636'];
      poly([sc(a[0]-nx,a[1]-ny,0.012),sc(ext[0]-nx,ext[1]-ny,0.012),sc(ext[0]+nx,ext[1]+ny,0.012),sc(a[0]+nx,a[1]+ny,0.012)],pc[0],pc[1],R*0.004);
      for(let k=1;k<7;k++){const f=k/7,p=[a[0]+(ext[0]-a[0])*f,a[1]+(ext[1]-a[1])*f];line(sc(p[0]-nx,p[1]-ny,0.012),sc(p[0]+nx,p[1]+ny,0.012),pc[2],R*0.0035);}
      [[-1,0.3],[1,0.3],[-1,1],[1,1]].forEach(o=>{const p=[a[0]+(ext[0]-a[0])*o[1],a[1]+(ext[1]-a[1])*o[1]],q0=sc(p[0]+nx*o[0],p[1]+ny*o[0],0.012),q1=sc(p[0]+nx*o[0],p[1]+ny*o[0],0.05);line(q0,q1,pc[1],R*0.006);ctx.fillStyle=TH.lamp||'#f4d58a';ctx.beginPath();ctx.arc(q1[0],q1[1],R*0.006,0,7);ctx.fill();});});
    add(sy+(TH.keyFront?0.085:0),()=>{inB=true;TH.station(K,sx,sy);inB=false;});if(TH.preShadow)add(-99,()=>shadow(sx+0.05,sy+0.04,0.3,0.12,0.22));}
  {const [bx,by]=L.building;add(by+(TH.keyFront?0.13:0.02),()=>{inB=true;TH.main(K,bx,by);inB=false;});if(TH.preShadow)add(-99,()=>shadow(bx+0.06,by+0.05,0.34,0.14,0.24));}
  {const [lx,ly]=L.towers[0],[rx,ry]=L.towers[1];add(ly+(TH.keyFront?0.04:0),()=>{inB=true;TH.left(K,lx,ly);inB=false;});if(TH.preShadow)add(-99,()=>shadow(lx+0.04,ly+0.03,0.14,0.06,0.22));
    if(TH.right)TH.right(K,rx,ry);else add(ry,()=>rcFall(K,rx,ry,TH.fall));}
  if(TH.extra)TH.extra(K);
  /* boats */
  const bs=TH.boat;
  if(opts.boatList)opts.boatList.forEach(bt=>{const key=(TH.boatKey?TH.boatKey(K,bt):bt.y+0.03);add(key,()=>{const q=sc(bt.x,bt.y,0);rcBoat(ctx,q[0],q[1]+dep+(bt.bob||0)*R,R,bt.hd,accent,{seed:bt.seed||0,style:bs});});});
  if(opts.boats){const P=L.path,n=P.length,cnt=opts.boats===true?4:opts.boats;for(let k=0;k<cnt;k++){const i=Math.floor((k+0.35)*n/cnt)%n,a=P[i],b=P[(i+2)%n],hd=Math.atan2(b[1]-a[1],b[0]-a[0]),bt={x:a[0],y:a[1]};add(TH.boatKey?TH.boatKey(K,bt):a[1]+0.03,()=>{const q=sc(a[0],a[1],-0.003);rcBoat(ctx,q[0],q[1]+dep,R,hd,accent,{seed:k,style:bs});});}}
  items.sort((a,b)=>a.k-b.k).forEach(it=>{if(opts.layer==='overlay'?it.ov:(opts.layer==='base'?!it.ov:true))it.f();});ctx.restore();}

const S_=rcShade;
const TR=(n,w,o)=>[n,w,o||{}];
/* ---- BAVARIAN ---- */
RC_THEMES['Bavarian']={accent:'#2a78c8',trees:[TR('spruce',0.55),TR('round',0.45,{pal:[['#6aa84a','#58943f'],['#8fae3c','#789a30'],['#d99a2b','#c0841f'],['#c8602f','#aa4d22']]})],
 station:(K,x,y)=>H.hall(K,x,y,{w:0.38,d:0.19,h:0.125,wall:'#f4ecd6',roof:'#b5472f',rise:0.095,n:5,frieze:['#f6f1e4','#2a78c8'],shut:'#2a78c8',plinth:'#9a9486',flagCol:'#2a78c8'}),
 main:(K,x,y)=>H.hall(K,x,y,{w:0.46,d:0.3,h:0.25,wall:'#f4ecd6',roof:'#b5472f',rise:0.2,n:7,floors:2,frieze:['#f6f1e4','#2a78c8'],shut:'#2a78c8',plinth:'#9a9486',ov:0.04,flagCol:'#2a78c8'}),
 left:(K,x,y)=>{H.hall(K,x-0.12,y,{w:0.2,d:0.09,h:0.085,wall:'#f4ecd6',roof:'#b5472f',rise:0.06,n:3,glass:'#5a7a98',wt:'pointed'});
   K.cyl(x,y,0,0.34,0.05,'#f4ecd6');const q=K.sc(x,y,0.34);K.dome(x,y,0.34,0.075,'#3c9a7e',{h:0.11});K.cone(x,y,0.44,0.02,0.07,'#3c9a7e');K.line(K.sc(x,y,0.51),K.sc(x,y,0.55),'#e8c84a',K.R*0.004);},
 boat:{type:'stripe',hull:'#4a6fa8',band:'#f6f1e4',roof:'#2a78c8',roof2:'#f6f1e4'},fall:{}};
/* ---- MEDIEVAL ---- */
RC_THEMES['Medieval']={accent:'#7a4aa8',island:'#8fb870',trees:[TR('round',0.5,{pal:[['#4f8a3a','#437a32'],['#5a9a42','#4a8a38']]}),TR('spruce',0.35),TR('shrub',0.15)],
 water:'#3f8fb0',
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.36,d:0.18,h:0.12,wall:'#a8a496',roof:null,rt:'flat',n:3,stroke:'#5a564a',crenel:true,crenCol:'#9a9688',door:'#2a1c10',glass:'#2a3040',flagCol:'#7a4aa8'});},
 main:(K,x,y)=>{K.shadow(x+0.05,y+0.04,0.3,0.12,0.24);const b=H.hall(K,x,y,{w:0.32,d:0.26,h:0.26,wall:'#b2ae9e',rt:'flat',n:3,floors:2,wt:'arch',stroke:'#5a564a',crenel:true,crenCol:'#a29e90',glass:'#2a3040',door:'#3a2414'});
   [[-0.18,0.1],[0.17,0.11]].forEach(o=>H.tower(K,x+o[0],y+o[1],{r:0.045,h:0.32,wall:'#bcb8a8',roof:'#7a4aa8',rh:0.12,flag:'#7a4aa8'}));},
 left:(K,x,y)=>H.tower(K,x,y,{r:0.055,h:0.4,wall:'#b8b4a4',roof:'#8a3a3a',rh:0.15,flag:'#c9a63a'}),
 boat:{type:'stripe',hull:'#6a4a2a',band:'#7a4aa8',rim:'#e8dcc0',roof:'#7a4aa8',roof2:'#e8dcc0'}};
/* ---- CLASSIC MIDWAY ---- */
RC_THEMES['Classic midway']={accent:'#e0a020',island:'#9fd07a',rim:'#f0e0b0',trees:[TR('round',0.5,{pal:[['#5aa844','#4a9838']]}),TR('shrub',0.5,{pal:[['#e0453a','#c8352a'],['#f2c33a','#e0b020'],['#e86aa8','#d0508f'],['#5aa844','#4a9838']]})],
 station:(K,x,y)=>H.hall(K,x,y,{w:0.38,d:0.2,h:0.1,wall:'#f6f1e4',stripes:['#d8342a','#f6f1e4',12],roof:'#d8342a',rt:'hip',rise:0.11,ridge:0,rows:0,n:3,glass:'#ffe9a8',up:0.01,finial:0.06,ov:0.04}),
 main:(K,x,y)=>{K.shadow(x+0.05,y+0.04,0.32,0.12,0.24);K.cyl(x,y,0,0.14,0.15,'#f6f1e4');const a=K.sc(x,y,0);for(let i=0;i<12;i++){const t0=Math.PI*i/12,t1=Math.PI*(i+1)/12,R=K.R,c=K.ctx;c.fillStyle=i%2?'#f6f1e4':'#d8342a';c.beginPath();const b0=K.sc(x+Math.cos(t0)*0.15,y+Math.sin(t0)*0.15,0),b1=K.sc(x+Math.cos(t1)*0.15,y+Math.sin(t1)*0.15,0),u0=[b0[0],b0[1]-0.14*R],u1=[b1[0],b1[1]-0.14*R];c.moveTo(b0[0],b0[1]);c.lineTo(b1[0],b1[1]);c.lineTo(u1[0],u1[1]);c.lineTo(u0[0],u0[1]);c.fill();}
   H.stripedCone(K,x,y,0.14,0.165,0.2,'#d8342a','#f6f1e4',12);K.flag(K.sc(x,y,0.34),'#e8c84a',1,0.05);for(let i=0;i<9;i++){const t=Math.PI*(0.1+i/9*0.8),p=K.sc(x+Math.cos(t)*0.15,y+Math.sin(t)*0.15,0.15);K.ctx.fillStyle=['#ffd23f','#ff5fa2','#4ad0e8'][i%3];K.ctx.beginPath();K.ctx.arc(p[0],p[1],K.R*0.006,0,7);K.ctx.fill();}K.arch({P:K.P(x,y),x0:x-0.05,w:0.1,y1:y+0.15},0.5,0.0,0.07,0.1,'#2a1c28','rgba(0,0,0,.3)');},
 left:(K,x,y)=>{K.shadow(x+0.04,y+0.03,0.12,0.05,0.22);const R=K.R,c=K.ctx,p=K.sc(x,y,0.2),r=0.17*R;[[-0.06,0],[0.06,0]].forEach(o=>K.line(K.sc(x+o[0]*0.3,y,0),[p[0]+o[0]*R*1.3,p[1]],'#c8c8d0',R*0.007));
   c.strokeStyle='#e8e0d0';c.lineWidth=R*0.006;c.beginPath();c.ellipse(p[0],p[1],r*0.6,r,0,0,7);c.stroke();c.beginPath();c.ellipse(p[0],p[1],r*0.35,r*0.58,0,0,7);c.stroke();for(let i=0;i<8;i++){const a=i/8*Math.PI*2;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]+Math.cos(a)*r*0.6,p[1]+Math.sin(a)*r);c.stroke();K.poly([[p[0]+Math.cos(a)*r*0.6-R*0.01,p[1]+Math.sin(a)*r],[p[0]+Math.cos(a)*r*0.6+R*0.01,p[1]+Math.sin(a)*r],[p[0]+Math.cos(a)*r*0.6+R*0.008,p[1]+Math.sin(a)*r+R*0.018],[p[0]+Math.cos(a)*r*0.6-R*0.008,p[1]+Math.sin(a)*r+R*0.018]],['#e0453a','#f2c33a','#3a8ae0','#5aa844'][i%4]);}
   c.fillStyle='#d8342a';c.beginPath();c.arc(p[0],p[1],R*0.012,0,7);c.fill();},
 boat:{type:'stripe',hull:'#d8342a',band:'#f6f1e4',roof:'#d8342a',roof2:'#f6f1e4',rim:'#f6f1e4'}};
/* ---- GOTHIC ---- */
RC_THEMES['Gothic']={accent:'#5a4a78',water:'#4c7a2e',deep:'rgba(30,70,20,.6)',deep2:'rgba(15,40,10,.45)',glint1:'rgba(190,255,150,.32)',glint2:'rgba(220,255,180,.5)',island:'#5c6a4a',speck:['rgba(40,60,35,.5)','rgba(120,140,100,.4)'],rim:'#6a665a',rimLine:'#3a362e',wall:'#2a2a22',lamp:'#9aff7a',
 trees:[TR('dead',0.7),TR('cypress',0.15,{g:['#1e3a2a','#244632']}),TR('shrub',0.15,{pal:[['#3a4a36','#2e3c2c']]})],
 station:(K,x,y)=>H.hall(K,x,y,{w:0.36,d:0.18,h:0.1,wall:'#4a4650',roof:'#2a2832',rise:0.12,n:3,wt:'pointed',glass:'#9aff7a',door:'#1c141c',ov:0.02,plinth:'#34323a'}),
 main:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.44,d:0.28,h:0.22,wall:'#524e5a',roof:'#2a2832',rise:0.2,n:5,floors:2,wt:'pointed',glass:'#c8ff9a',door:'#1c141c',ov:0.02,plinth:'#3a3842'});
   [-0.17,0.17].forEach(o=>H.tower(K,x+o,y+0.03,{r:0.03,h:0.34,wall:'#5a566a',roof:'#241f2c',rh:0.14,win:'#9aff7a'}));},
 left:(K,x,y)=>{H.hall(K,x-0.1,y,{w:0.18,d:0.1,h:0.09,wall:'#3e3c46',rt:'flat',n:1,wt:'pointed',glass:'#9aff7a',crenel:true,crenCol:'#3a3842'});H.tower(K,x,y,{r:0.05,h:0.42,wall:'#4e4a58',roof:'#241f2c',rh:0.16,sq:true,rt:'hip',win:'#9aff7a'});},
 fall:{rock:['#4a4852','#56545e','#46444e','#56545e','#4e4c56'],top:'#5a5864',cap:'#3a4a36',wf:'#b8ff9a',pal:{g:['#1e3a2a','#244632']}},
 boat:{type:'ghost',hull:'#3a3a48',band:'#2a2a34',rim:'#6a6a7a',rimLine:'#2a2a34',roof:'#3a2a50',roof2:'#5a4a78',glow:'#8cffc0',deck:'#3a3430',bench:'#2a2420',post:'#8a8a98',flag:null}};
/* ---- SPACE ---- */
RC_THEMES['Space']={accent:'#2fb8c4',water:'#1a6a96',deep:'rgba(8,60,110,.65)',deep2:'rgba(0,40,90,.45)',glint1:'rgba(140,240,255,.4)',glint2:'rgba(220,255,255,.7)',island:'#8a8892',speck:['rgba(60,60,70,.5)','rgba(190,190,200,.45)'],rim:'#b8bcc8',rimLine:'#6a6e7c',wall:'#1c2030',lamp:'#6af0ff',pier:['#b8bcc8','#5a5e6c','#7a7e8c'],
 trees:[TR('rock',1,{g:['#7a7a86','#8a8a96','#62626e']})],treeScale:1.15,
 station:(K,x,y)=>{K.shadow(x+0.04,y+0.04,0.3,0.1,0.24);const b=K.blk(x,y,0.38,0.18,0.07,{wall:'#e6eaf0',plinth:'#9aa4b0'});for(let i=0;i<5;i++)K.win(b,(i+0.5)/5,0.03,0.03,0.025,'#6af0ff',null);K.dome(x,y,0.07,0.1,'#dfe6ee',{h:0.07});K.poly([[K.sc(x,y,0.12)[0]-K.R*0.045,K.sc(x,y,0.12)[1]],[K.sc(x,y,0.12)[0]+K.R*0.045,K.sc(x,y,0.12)[1]],[K.sc(x,y,0.12)[0]+K.R*0.03,K.sc(x,y,0.14)[1]],[K.sc(x,y,0.12)[0]-K.R*0.03,K.sc(x,y,0.14)[1]]],'rgba(106,240,255,.6)');H.dish(K,x+0.14,y,0.12,0.04,'#e6eaf0');},
 main:(K,x,y)=>{K.shadow(x+0.05,y+0.05,0.34,0.12,0.24);[[-0.16,0.04,0.09],[0.17,0.06,0.075]].forEach(o=>{K.cyl(x+o[0],y+o[1],0,0.05,o[2],'#cfd6e0');K.dome(x+o[0],y+o[1],0.05,o[2]*0.95,'#e6eaf0',{h:o[2]*0.9});});
   K.cyl(x,y,0,0.1,0.14,'#d8dee8');K.cyl(x,y,0.1,0.12,0.15,'#9aa4b0');K.dome(x,y,0.12,0.13,'#f2f5fa',{h:0.15});const p=K.sc(x,y,0.19),R=K.R,c=K.ctx;c.fillStyle='rgba(106,240,255,.55)';c.beginPath();c.ellipse(p[0]+R*0.02,p[1]-R*0.01,R*0.06,R*0.035,-0.3,0,7);c.fill();for(let i=0;i<6;i++){const q=K.sc(x+Math.cos(i*1.05+0.4)*0.14,y+Math.abs(Math.sin(i*1.05+0.4))*0.14,0.065);c.fillStyle='#6af0ff';c.fillRect(q[0]-R*0.007,q[1]-R*0.004,R*0.014,R*0.008);}K.arch({P:K.P(x,y),x0:x-0.04,w:0.08,y1:y+0.14},0.5,0.0,0.06,0.07,'#1a2a40','#6af0ff');},
 left:(K,x,y)=>{H.mast(K,x,y,0,0.34,'#cfd6e0',0.03);const t=K.sc(x,y,0.34);K.ctx.fillStyle='#ff5a5a';K.ctx.beginPath();K.ctx.arc(t[0],t[1]-K.R*0.01,K.R*0.007,0,7);K.ctx.fill();H.dish(K,x,y,0.26,0.07,'#e6eaf0');H.dish(K,x,y,0.16,0.045,'#cfd6e0');K.cyl(x,y,0,0.03,0.045,'#9aa4b0');},
 fall:{rock:['#6a6a76','#76767f','#62626c','#76767f','#6c6c78'],top:'#82828c',cap:'#4a5a6a',wf:'#8af0ff',pines:false},
 boat:{type:'pod',hull:'#e6eaf0',band:'#9aa4b0',rim:'#f4f6fa',rimLine:'#6a7a8a',roof:'#2fb8c4',glow:'#6af0ff',glass:'#9fe3ff',deck:'#3a4a5c',wake:'#b8f6ff',riderCols:['#f2f5fa','#ffb340','#6af0ff','#ff6a6a']}};

/* ---- JUNGLE (Mayan) ---- */
RC_THEMES['Jungle']={accent:'#2f8a4a',water:'#3a8a78',deep:'rgba(10,80,70,.55)',island:'#5c9a46',speck:['rgba(40,100,40,.5)','rgba(150,210,110,.5)'],rim:'#b8a878',trees:[TR('jungle',0.6),TR('palm',0.25),TR('shrub',0.15,{pal:[['#3a8a3a','#2e7a2e'],['#d8442a','#c0341f']]})],treeScale:1.05,
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.36,d:0.19,h:0.1,wall:'#9a9484',rt:'hip',roof:'#c8a24a',rise:0.1,ridge:0.06,n:3,glass:'#1c2a1c',door:'#1c1c14',ov:0.04,up:0.01,plinth:'#7a7466',wt:'arch'});},
 main:(K,x,y)=>{const s=H.steps(K,x,y,{n:5,w:0.40,d:0.34,h:0.055,col:'#a8a08a',shrink:0.17});const top=K.sc(x,y,s.z);K.blk(x,y,s.w*0.9,s.d*0.9,0.07,{wall:'#8e8672',z0:s.z,top:'#a8a08a',shadow:false});K.arch({P:K.P(x,y),x0:x-0.03,w:0.06,y1:y+s.d*0.45},0.5,s.z,0.04,0.05,'#14140c','rgba(0,0,0,.4)');
   const st=K.sc(x,y+0.17,0);K.poly([[st[0]-K.R*0.03,st[1]],[st[0]+K.R*0.03,st[1]],[st[0]+K.R*0.022,K.sc(x,y,s.z)[1]+K.R*0.06],[st[0]-K.R*0.022,K.sc(x,y,s.z)[1]+K.R*0.06]],'rgba(60,56,46,.55)');},
 left:(K,x,y)=>{K.cyl(x,y,0,0.1,0.06,'#a8a08a');K.cyl(x,y,0.1,0.2,0.04,'#a8a08a');K.dome(x,y,0.2,0.05,'#8e8672',{h:0.045});H.crenel&&0;},
 fall:{rock:['#7a7a68','#8a8a76','#72725e','#8a8a76','#80806c'],cap:'#3a8a3a',wf:'#d6f0ec',pal:{g:['#2f7a3a','#3a8a42']}},
 boat:{type:'thatch',hull:'#6a5a3a',band:'#8a7a4a',rim:'#d8c488',roof:'#c8a24a',roof2:'#d8b85a'}};
/* ---- ALPS ---- */
RC_THEMES['Alps']={accent:'#c0392b',water:'#4aa8c8',island:'#cfe0d0',speck:['rgba(255,255,255,.7)','rgba(150,190,160,.5)'],rim:'#eef2f0',rimLine:'#8a9aa0',wall:'#586068',trees:[TR('spruce',0.8,{snow:true}),TR('spruce',0.2)],
 station:(K,x,y)=>H.hall(K,x,y,{w:0.38,d:0.19,h:0.1,wall:'#b88a5a',roof:'#e8eef0',rise:0.1,n:5,shut:'#c0392b',glass:'#e8f2f8',door:'#5a3a22',ov:0.04,flagCol:'#c0392b'}),
 main:(K,x,y)=>H.hall(K,x,y,{w:0.46,d:0.3,h:0.25,wall:'#f0e6d0',roof:'#7a5a3a',rise:0.17,n:7,floors:2,shut:'#c0392b',glass:'#e8f2f8',ov:0.05,flagCol:'#c0392b',dormers:[0.3,0.7],flowers:'#e8453a'}),
 left:(K,x,y)=>{H.hall(K,x-0.1,y,{w:0.2,d:0.1,h:0.08,wall:'#f0e6d0',roof:'#7a5a3a',rise:0.06,n:3,glass:'#8ec3dc',wt:'arch'});K.blk(x,y,0.07,0.07,0.2,{wall:'#f0e6d0'});K.cone(x,y,0.2,0.055,0.17,'#7a5a3a');K.line(K.sc(x,y,0.37),K.sc(x,y,0.42),'#e8c84a',K.R*0.004);K.line([K.sc(x,y,0.4)[0]-K.R*0.012,K.sc(x,y,0.4)[1]],[K.sc(x,y,0.4)[0]+K.R*0.012,K.sc(x,y,0.4)[1]],'#e8c84a',K.R*0.004);},
 fall:{rock:['#8a9098','#98a0a8','#868c94','#98a0a8','#8e949c'],top:'#e8eef0',cap:'#f4f8fa',wf:'#dff2fa',pal:{g:['#2c5f3c','#33693f']}},
 boat:{type:'stripe',hull:'#8a5a33',band:'#c0392b',rim:'#f0e6d0',roof:'#c0392b',roof2:'#f4f8fa'}};
/* ---- FRONTIER ---- */
RC_THEMES['Frontier']={accent:'#8a5a33',water:'#3f8aa0',island:'#9cc07a',trees:[TR('spruce',0.45),TR('aspen',0.35),TR('round',0.2,{pal:[['#5a9a42','#4a8a38']]})],
 station:(K,x,y)=>H.hall(K,x,y,{w:0.36,d:0.18,h:0.1,wall:'#8a5e38',roof:'#5a4a38',rise:0.08,n:3,glass:'#d8e8b8',door:'#3a2414',stroke:'#4a3220',ov:0.04,plinth:'#7a766a',flagCol:'#c8442a'}),
 main:(K,x,y)=>{H.hall(K,x,y,{w:0.44,d:0.28,h:0.2,wall:'#92643c',roof:'#5a4a38',rise:0.14,n:5,floors:2,glass:'#d8e8b8',door:'#3a2414',stroke:'#4a3220',ov:0.05,plinth:'#7a766a',flagCol:'#c8442a'});[-0.2,0.2].forEach(o=>H.hall(K,x+o,y+0.1,{w:0.03,d:0.03,h:0.12,wall:'#6a4a2e',rt:'flat',n:1}));},
 left:(K,x,y)=>{K.shadow(x+0.04,y+0.03,0.12,0.05,0.22);const b=K.blk(x,y,0.09,0.09,0.26,{wall:'#8a5e38'});K.blk(x,y,0.13,0.13,0.06,{wall:'#7a5230',z0:0.26,top:'#6a4a2e'});K.hip(K.blk(x,y,0.12,0.12,0.0,{wall:'#7a5230',z0:0.32,shadow:false}),0.07,'#5a4a38',{ov:0.02,ridge:0});K.win(b,0.5,0.1,0.02,0.04,'#2a2418','#3a2414');K.flag(K.sc(x,y,0.39),'#c8442a',1,0.06);},
 fall:{rock:['#8a7a6a','#9a8a78','#86766a','#9a8a78','#8e7e6e'],cap:'#4a7a3a'},
 boat:{type:'stripe',hull:'#6a4a2a',band:'#8a5a33',rim:'#d8c8a0',roof:'#e8dcc0',roof2:'#c8b890',deck:'#a8784a'}};
/* ---- WILD WEST ---- */
RC_THEMES['Wild West']={accent:'#c8742e',water:'#5a9aa0',deep:'rgba(30,100,110,.5)',island:'#d8b878',speck:['rgba(170,120,60,.5)','rgba(240,215,150,.5)'],rim:'#e8cc98',rimLine:'#a07a4a',wall:'#7a5a3a',trees:[TR('cactus',0.5),TR('agave',0.2),TR('rock',0.2,{g:['#b8805a','#c8906a','#a87050']}),TR('dead',0.1,{trunk:'#8a6a4a'})],
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.36,d:0.18,h:0.12,wall:'#b98a56',rt:'flat',n:3,glass:'#2a2418',door:'#3a2414',stroke:'#6a4a2a'});K.stripes(b,6,'#c8442a','#f0e6d0',0.12,0.15);K.poly([b.P(b.x0-0.02,b.y1+0.03,0.15),b.P(b.x1+0.02,b.y1+0.03,0.15),b.P(b.x1+0.02,b.y1,0.12),b.P(b.x0-0.02,b.y1,0.12)],'#c8442a');},
 main:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.42,d:0.26,h:0.2,wall:'#c0905a',rt:'flat',n:5,floors:2,glass:'#2a2418',door:'#3a2414',shut:'#8a3a22',stroke:'#6a4a2a'});const P=b.P,z=0.2;K.poly([P(b.x0,b.y1,z),P(b.x1,b.y1,z),P(b.x1,b.y1,z+0.06),P(b.x0+0.14,b.y1,z+0.09),P(b.x0+0.14,b.y1,z+0.06),P(b.x0,b.y1,z+0.06)],'#c0905a','#6a4a2a',K.R*0.004);K.poly([P(b.x0,b.y1,z),P(b.x1,b.y1,z),P(b.x1,b.y1,z+0.06),P(b.x0,b.y1,z+0.06)],'#d0a068','#6a4a2a',K.R*0.004);
   K.poly([P(b.x0,b.y1,0.1),P(b.x1,b.y1,0.1),P(b.x1+0.02,b.y1+0.045,0.085),P(b.x0-0.02,b.y1+0.045,0.085)],'#8a5a33','#5a3a22',K.R*0.003);[b.x0,b.x1].forEach(xx=>K.line(P(xx,b.y1+0.04,0),P(xx,b.y1+0.04,0.09),'#5a3a22',K.R*0.006));},
 left:(K,x,y)=>{K.shadow(x+0.04,y+0.03,0.12,0.05,0.22);[[-0.03,0.03],[0.03,0.03],[-0.03,-0.03],[0.03,-0.03]].forEach(o=>K.line(K.sc(x+o[0],y+o[1],0),K.sc(x+o[0]*0.8,y+o[1]*0.8,0.22),'#6a4a2e',K.R*0.007));K.cyl(x,y,0.22,0.34,0.05,'#8a5e38');K.cone(x,y,0.34,0.06,0.06,'#5a4a38');for(let k=0;k<3;k++)K.line([K.sc(x,y,0.24+k*0.04)[0]-K.R*0.05,K.sc(x,y,0.24+k*0.04)[1]],[K.sc(x,y,0.24+k*0.04)[0]+K.R*0.05,K.sc(x,y,0.24+k*0.04)[1]],'#3a2a1a',K.R*0.004);},
 fall:{rock:['#c07a52','#cc8a5e','#b87050','#cc8a5e','#c4825a'],top:'#d8985e',cap:'#7a9a4a',wf:'#e6f4f4',pal:{g:['#4a7a3a','#5a8a42']}},
 boat:{type:'stripe',hull:'#8a5a33',band:'#c8442a',rim:'#f0e6d0',roof:'#d8342a',roof2:'#f0e6d0',deck:'#b88a5a'}};
/* ---- FIESTA ---- */
RC_THEMES['Fiesta']={accent:'#e0308a',water:'#3aa8b8',island:'#c8b078',speck:['rgba(190,150,80,.5)','rgba(240,220,160,.5)'],rim:'#f0d8a0',trees:[TR('agave',0.35),TR('cactus',0.15),TR('palm',0.2),TR('shrub',0.3,{pal:[['#e8453a','#d0352a'],['#f2a33a','#e08a20'],['#e8508f','#d03a78'],['#3aa8b8','#2a98a8']]})],
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.38,d:0.19,h:0.11,wall:'#f2c33a',roof:'#c8442a',rise:0.06,n:3,glass:'#2a8aa8',door:'#6a2a5a',shut:'#e0308a',ov:0.04,wt:'arch'});K.bunting(b.P(b.x0,b.y1+0.02,0.14),b.P(b.x1,b.y1+0.02,0.14),['#ff5fa2','#ffd23f','#2ec4b6','#ff8a3d'],0.03);},
 main:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.46,d:0.3,h:0.2,wall:'#e8604a',rt:'flat',n:5,floors:2,wt:'arch',glass:'#2a8aa8',door:'#4a2a5a',shut:'#2ec4b6',stroke:'#8a3a2a'});H.hall(K,x-0.05,y+0.01,{w:0.46,d:0.3,h:0.0,wall:'#e8604a',rt:'flat',n:0}) &&0;
   const P=b.P;K.poly([P(b.x0-0.01,b.y1,0.2),P(b.x1+0.01,b.y1,0.2),P(b.x1+0.01,b.y1+0.02,0.17),P(b.x0-0.01,b.y1+0.02,0.17)],'#c8442a');for(let i=0;i<8;i++){const xx=b.x0+0.02+(b.w-0.04)*i/7;K.poly([P(xx-0.02,b.y1+0.01,0.2),P(xx+0.02,b.y1+0.01,0.2),P(xx+0.02,b.y1+0.01,0.225),P(xx,b.y1+0.01,0.24),P(xx-0.02,b.y1+0.01,0.225)],['#f2c33a','#e0308a','#2ec4b6'][i%3],'rgba(0,0,0,.2)',K.R*0.002);}
   K.bunting(P(b.x0,b.y1+0.02,0.3),P(b.x1,b.y1+0.02,0.3),['#ff5fa2','#ffd23f','#2ec4b6','#ff8a3d','#9b5de5'],0.04);},
 left:(K,x,y)=>{K.shadow(x+0.04,y+0.03,0.12,0.05,0.22);const b=K.blk(x,y,0.12,0.09,0.2,{wall:'#f6ecd6'});K.arch(b,0.5,0.0,0.05,0.07,'#5a3a22','rgba(0,0,0,.3)');K.poly([b.P(b.x0,b.y1,0.2),b.P(b.x1,b.y1,0.2),b.P(b.x1,b.y1,0.27),b.P(b.x0+0.08,b.y1,0.27),b.P(b.x0+0.06,b.y1,0.32),b.P(b.x0+0.04,b.y1,0.27),b.P(b.x0,b.y1,0.27)],'#f6ecd6','#8a7552',K.R*0.004);const bp=b.P(b.x0+0.06,b.y1,0.25);K.ctx.fillStyle='#e8c84a';K.ctx.beginPath();K.ctx.arc(bp[0],bp[1],K.R*0.01,0,7);K.ctx.fill();K.ctx.fillStyle='#2a1c10';K.ctx.beginPath();K.ctx.arc(b.P(b.x0+0.06,b.y1,0.27)[0],b.P(b.x0+0.06,b.y1,0.27)[1]-K.R*0.006,K.R*0.01,Math.PI,0);K.ctx.fill();K.line(K.sc(x+0.04,y,0.27),K.sc(x+0.04,y,0.33),'#e8c84a',K.R*0.004);},
 fall:{rock:['#c8a078','#d4aa80','#c09a72','#d4aa80','#ccA67c'],cap:'#7a9a4a',wf:'#e6f6f6',pines:false},
 boat:{type:'trajinera',hull:'#2ec4b6',band:'#e0308a',rim:'#fff2c8',roof:'#e0308a',roof2:'#ffd23f'}};
/* ---- CARIBBEAN ---- */
RC_THEMES['Caribbean']={accent:'#f06a8a',water:'#28b0c8',deep:'rgba(10,120,150,.5)',island:'#e8d49c',speck:['rgba(200,170,100,.5)','rgba(250,235,190,.6)'],rim:'#f4e6b8',trees:[TR('palm',0.7),TR('shrub',0.3,{pal:[['#3a9a4a','#2e8a3c'],['#e8508f','#d03a78']]})],
 station:(K,x,y)=>H.hall(K,x,y,{w:0.38,d:0.19,h:0.11,wall:'#f2a848',roof:'#7a4a2a',rise:0.07,n:3,glass:'#3aa8c8',door:'#3a2414',shut:'#2a98a8',ov:0.05,flagCol:'#1d1d22'}),
 main:(K,x,y)=>H.hall(K,x,y,{w:0.46,d:0.3,h:0.22,wall:'#6ac8c8',roof:'#c8442a',rise:0.14,n:5,floors:2,rt:'hip',glass:'#f4e6b8',door:'#3a2414',shut:'#f2a848',ov:0.05,ridge:0.1,flagCol:'#1d1d22'}),
 left:(K,x,y)=>{K.shadow(x+0.04,y+0.03,0.12,0.05,0.22);const b=K.blk(x,y,0.14,0.14,0.26,{wall:'#e8d8b8'});K.blk(x,y,0.16,0.16,0.03,{wall:'#d8c8a8',z0:0.26,top:'#c8b898',shadow:false});H.crenel(K,{...b,zt:0.29,w:0.16,x0:x-0.08,x1:x+0.08,y1:y+0.08,d:0.16,wall:'#d8c8a8',P:b.P});K.win(b,0.5,0.1,0.02,0.04,'#2a2418');K.flag(K.sc(x,y,0.33),'#1d1d22',1,0.07);},
 fall:{rock:['#8a8a7a','#9a9a88','#868676','#9a9a88','#8e8e7e'],cap:'#3a9a4a',wf:'#e6f6f6',pal:{g:['#2f8a3a','#3a9a42']}},
 boat:{type:'raft'}};
/* ---- RETRO FUTURE ---- */
RC_THEMES['Retro-Future']={accent:'#2f9bd8',water:'#38a8d8',deep:'rgba(20,110,170,.5)',island:'#e8f0f4',speck:['rgba(180,200,215,.6)','rgba(255,255,255,.7)'],rim:'#ffffff',rimLine:'#a8bcc8',wall:'#7a8a9a',lamp:'#ffd23f',trees:[TR('planter',0.5),TR('round',0.2,{pal:[['#5ac86a','#48b858']]}),TR('shrub',0.3,{pal:[['#5ac86a','#48b858'],['#f08a3a','#e07a2a']]})],
 station:(K,x,y)=>{K.shadow(x+0.04,y+0.04,0.3,0.1,0.24);const b=K.blk(x,y,0.36,0.17,0.07,{wall:'#f4f8fa',plinth:'#c8d4dc'});K.stripes(b,1,'#2f9bd8','#2f9bd8',0.04,0.055);for(let i=0;i<4;i++)K.win(b,(i+0.5)/4,0.015,0.04,0.02,'#8ad8f8',null);K.poly([b.P(b.x0-0.03,b.y1+0.03,0.1),b.P(b.x1+0.03,b.y1+0.03,0.1),b.P(b.x1,b.y1,0.07),b.P(b.x0,b.y1,0.07)],'#f08a3a');K.poly([b.P(b.x0-0.03,b.y1+0.03,0.1),b.P(b.x1+0.03,b.y1+0.03,0.1),b.P(b.x1+0.03,b.y0,0.1),b.P(b.x0-0.03,b.y0,0.1)],'#f4f8fa','#a8bcc8',K.R*0.003);},
 main:(K,x,y)=>{K.shadow(x+0.05,y+0.05,0.34,0.13,0.24);K.cyl(x,y,0,0.09,0.06,'#d8e2ea');K.cyl(x,y,0.09,0.12,0.15,'#f4f8fa');K.cyl(x,y,0.12,0.15,0.12,'#e0e8ee');K.cyltop(x,y,0.15,0.12,'#ffffff');K.dome(x,y,0.15,0.075,'#8ad8f8',{h:0.07});const p=K.sc(x,y,0.12),R=K.R,c=K.ctx;for(let i=0;i<10;i++){const a=Math.PI*(0.05+0.9*i/9),q=K.sc(x+Math.cos(a)*0.15,y+Math.sin(a)*0.15,0.105);c.fillStyle=i%2?'#ffd23f':'#2f9bd8';c.fillRect(q[0]-R*0.005,q[1]-R*0.004,R*0.01,R*0.008);}H.mast(K,x+0.2,y-0.02,0,0.16,'#c8d4dc',0.012);},
 left:(K,x,y)=>{K.shadow(x+0.04,y+0.03,0.1,0.05,0.22);K.cyl(x,y,0,0.3,0.02,'#e8eef2',0.012);K.cyl(x,y,0.3,0.31,0.075,'#2f9bd8');const t=K.sc(x,y,0.31);K.dome(x,y,0.31,0.075,'#f4f8fa',{h:0.04});K.line(K.sc(x,y,0.34),K.sc(x,y,0.44),'#c8d4dc',K.R*0.004);K.ctx.fillStyle='#ff4a4a';K.ctx.beginPath();K.ctx.arc(K.sc(x,y,0.44)[0],K.sc(x,y,0.44)[1],K.R*0.006,0,7);K.ctx.fill();K.ctx.fillStyle='#ffd23f';for(let i=0;i<6;i++){const a=i/6*Math.PI*2;K.ctx.beginPath();K.ctx.arc(t[0]+Math.cos(a)*K.R*0.06,t[1]+Math.sin(a)*K.R*0.035-K.R*0.003,K.R*0.004,0,7);K.ctx.fill();}},
 fall:{rock:['#c8d4dc','#d4dee4','#c0ccd4','#d4dee4','#ccd8e0'],top:'#e8f0f4',cap:'#5ac86a',wf:'#d6f4ff',pines:false},
 boat:{type:'pod',hull:'#f4f8fa',band:'#2f9bd8',rim:'#ffffff',rimLine:'#8aa8c0',roof:'#2f9bd8',glow:'#8ad8f8',glass:'#bfeaff',deck:'#c8d4dc',riderCols:['#f08a3a','#2f9bd8','#ffd23f','#5ac86a']}};
/* ---- AMERICANA ---- */
RC_THEMES['Americana']={accent:'#c43a30',water:'#3f98c0',island:'#a4d086',trees:[TR('round',0.65,{pal:[['#6aa84a','#58943f'],['#5a9a42','#4a8a38'],['#7ab050','#68a040'],['#d99a2b','#c0841f']]}),TR('shrub',0.35,{pal:[['#e0453a','#c8352a'],['#5aa844','#4a9838'],['#f4f4f4','#d8d8d8']]})],
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.38,d:0.19,h:0.11,wall:'#a8402e',roof:'#4a4a52',rise:0.07,n:5,glass:'#d8e8f0',door:'#f4f0e4',ov:0.045,plinth:'#8a8478',shut:'#f4f0e4'});K.stripes(b,1,'#f4f0e4','#f4f0e4',0.108,0.116);K.bunting(b.P(b.x0,b.y1+0.02,0.1),b.P(b.x1,b.y1+0.02,0.1),['#c43a30','#f4f0e4','#2a58a8'],0.025);},
 main:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.46,d:0.28,h:0.22,wall:'#f4f0e4',rt:'flat',n:7,floors:2,glass:'#8ec3dc',door:'#2a58a8',stroke:'#8a8478',shut:'#c43a30'});const P=b.P;K.poly([P(b.x0-0.01,b.y1+0.01,0.22),P(b.x1+0.01,b.y1+0.01,0.22),P(b.x1+0.01,b.y1+0.01,0.255),P(b.x0-0.01,b.y1+0.01,0.255)],'#c43a30','#8a2a22',K.R*0.003);K.poly([P(b.x1+0.01,b.y1+0.01,0.22),P(b.x1+0.01,b.y0,0.22),P(b.x1+0.01,b.y0,0.255),P(b.x1+0.01,b.y1+0.01,0.255)],'#8a2a22');K.stripes(b,1,'#f4f0e4','#f4f0e4',0.22,0.225);
   K.poly([P(b.x0+0.02,b.y1,0.0),P(b.x1-0.02,b.y1,0.0),P(b.x1-0.02,b.y1+0.05,0.0),P(b.x0+0.02,b.y1+0.05,0.0)],'rgba(0,0,0,0)');K.bunting(P(b.x0,b.y1+0.02,0.2),P(b.x1,b.y1+0.02,0.2),['#c43a30','#f4f0e4','#2a58a8'],0.03);K.flag(P(b.bx+0.1,b.by,0.255),'#c43a30',1,0.08);},
 left:(K,x,y)=>{const b=H.tower(K,x,y,{r:0.05,h:0.3,sq:true,wall:'#a8402e',roof:'#4a4a52',rh:0.12,rt:'hip',plinth:'#8a8478'});const ck=K.sc(x,y+0.05,0.24);K.ctx.fillStyle='#f8f4e6';K.ctx.beginPath();K.ctx.arc(ck[0]-K.R*0.04,ck[1],K.R*0.022,0,7);K.ctx.fill();K.ctx.strokeStyle='#4a3a2a';K.ctx.lineWidth=K.R*0.003;K.ctx.stroke();K.line([ck[0]-K.R*0.04,ck[1]],[ck[0]-K.R*0.04,ck[1]-K.R*0.014],'#3a2a1a',K.R*0.003);K.line([ck[0]-K.R*0.04,ck[1]],[ck[0]-K.R*0.03,ck[1]],'#3a2a1a',K.R*0.003);},
 fall:{rock:['#9a948a','#aaa49a','#98928a','#aaa49a','#9d978d'],cap:'#4d8a3c',wf:'#cfeaf4'},
 boat:{type:'stripe',hull:'#2a58a8',band:'#f4f0e4',rim:'#f4f0e4',roof:'#c43a30',roof2:'#f4f0e4'}};

/* ---- JURASSIC ISLAND ---- */
RC_THEMES['Jurassic Island']={accent:'#4a9a3a',water:'#3a8a8a',deep:'rgba(15,90,90,.55)',island:'#5a9a3e',speck:['rgba(30,90,30,.5)','rgba(140,200,90,.5)'],rim:'#b8a070',wall:'#5a4a30',trees:[TR('cycad',0.35),TR('jungle',0.3),TR('palm',0.15),TR('shrub',0.2,{pal:[['#2f8a3a','#237a2e'],['#6aa83a','#589a2e']]})],treeScale:1.1,
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.38,d:0.19,h:0.12,wall:'#7a5a38',rt:'flat',n:3,glass:'#1c2a1c',door:'#3a2414',stroke:'#4a3220',plinth:'#6a6458'});const P=b.P;K.poly([P(b.x0-0.02,b.y1+0.02,0.17),P(b.x1+0.02,b.y1+0.02,0.17),P(b.x1+0.02,b.y1+0.02,0.12),P(b.x0-0.02,b.y1+0.02,0.12)],'#c89a3a');for(let i=0;i<=3;i++){const xx=b.x0+b.w*i/3;K.line(P(xx,b.y1,0),P(xx,b.y1,0.18),'#d8c8a0',K.R*0.007);}K.line(P(b.x0,b.y1,0.18),P(b.x1,b.y1,0.18),'#d8c8a0',K.R*0.008);K.line(P(b.x0,b.y1,0.15),P(b.x1,b.y1,0.15),'#d8c8a0',K.R*0.004);},
 main:(K,x,y)=>{H.hall(K,x,y,{w:0.46,d:0.28,h:0.19,wall:'#d8d0b8',roof:'#3a7a4a',rise:0.12,n:5,floors:2,glass:'#8ec3dc',door:'#7a4a2a',ov:0.05,plinth:'#8a8474',flagCol:'#e8a02a',rt:'hip',ridge:0.08});},
 left:(K,x,y)=>{H.mast(K,x,y,0,0.38,'#9aa4a8',0.03);K.blk(x,y,0.09,0.09,0.06,{wall:'#7a8a7a',z0:0.3,top:'#9aa4a8'});H.dish(K,x,y,0.4,0.04,'#cfd6dc');K.cyl(x,y,0,0.03,0.05,'#6a746a');},
 fall:{rock:['#7a7060','#8a8070','#766c5c','#8a8070','#807666'],cap:'#3a8a3a',wf:'#d6f0ec',pal:{g:['#2f7a3a','#3a8a42']}},
 boat:{type:'stripe',hull:'#3a7a4a',band:'#e8a02a',rim:'#f0e8c8',roof:'#e8a02a',roof2:'#3a7a4a',deck:'#9a7a4a'}};
/* ---- GALACTIC OUTPOST ---- */
RC_THEMES['Galactic Outpost']={accent:'#d8803a',water:'#3a8aa8',deep:'rgba(20,90,130,.55)',island:'#c89a68',speck:['rgba(150,100,60,.5)','rgba(230,200,150,.5)'],rim:'#e0c08a',rimLine:'#8a6a40',wall:'#6a4a30',lamp:'#8affb0',
 trees:[TR('rock',0.55,{g:['#b0805a','#c0906a','#9a7050']}),TR('agave',0.25),TR('cactus',0.2)],
 station:(K,x,y)=>{K.shadow(x+0.04,y+0.04,0.3,0.1,0.24);const b=K.blk(x,y,0.34,0.17,0.07,{wall:'#d8b88a',plinth:'#a8885a'});K.dome(x,y,0.07,0.12,'#e8cfa4',{h:0.08});K.win(b,0.5,0.0,0.06,0.05,'#1c2a30','#6a4a30');K.cyl(x+0.15,y,0,0.1,0.02,'#8a6a40');K.ctx.fillStyle='#8affb0';const q=K.sc(x+0.15,y,0.1);K.ctx.beginPath();K.ctx.arc(q[0],q[1],K.R*0.008,0,7);K.ctx.fill();},
 main:(K,x,y)=>{K.shadow(x+0.05,y+0.05,0.34,0.12,0.24);[[-0.16,0.05,0.08,0.05],[0.17,0.07,0.065,0.04]].forEach(o=>{K.cyl(x+o[0],y+o[1],0,o[3],o[2],'#d0ae7e');K.dome(x+o[0],y+o[1],o[3],o[2],'#e8cfa4',{h:o[2]*0.9});});K.cyl(x,y,0,0.09,0.14,'#d8b88a');K.dome(x,y,0.09,0.14,'#ecd4aa',{h:0.14});K.arch({P:K.P(x,y),x0:x-0.04,w:0.08,y1:y+0.14},0.5,0,0.06,0.07,'#1c1c20','#6a4a30');const R=K.R,c=K.ctx;for(let i=0;i<5;i++){const a=Math.PI*(0.15+0.7*i/4),q=K.sc(x+Math.cos(a)*0.14,y+Math.sin(a)*0.14,0.06);c.fillStyle='#8affb0';c.fillRect(q[0]-R*0.006,q[1]-R*0.004,R*0.012,R*0.008);}},
 left:(K,x,y)=>{H.mast(K,x,y,0,0.3,'#a08060',0.03);H.dish(K,x,y,0.3,0.06,'#d8c8a8');K.cyl(x,y,0,0.03,0.045,'#8a6a40');const t=K.sc(x,y,0.3);K.ctx.fillStyle='#8affb0';K.ctx.beginPath();K.ctx.arc(t[0]+K.R*0.05,t[1]-K.R*0.05,K.R*0.006,0,7);K.ctx.fill();},
 fall:{rock:['#b0805a','#c0906a','#a87a54','#c0906a','#b4845e'],top:'#d4a074',cap:'#6aa88a',wf:'#c6f4ee',pines:false},
 boat:{type:'skiff',hull:'#b08a5a',band:'#6a4a30',rim:'#e0c08a',rimLine:'#7a5a3a',roof:'#d8803a',glow:'#8affb0',glass:'#a8f0d8',deck:'#5a4a38',riderCols:['#e8cfa4','#8affb0','#d8803a','#f2f5fa']}};
/* ---- JAPAN ---- */
RC_THEMES['Japan']={accent:'#c8302a',water:'#4a98b0',island:'#b8cf90',speck:['rgba(100,150,80,.5)','rgba(210,230,170,.5)'],rim:'#d8d0b8',trees:[TR('sakura',0.45),TR('round',0.2,{pal:[['#4a8a4a','#3e7a3e'],['#c8442a','#b03420']]}),TR('bamboo',0.2),TR('spruce',0.15)],
 station:(K,x,y)=>{H.hall(K,x,y,{w:0.34,d:0.17,h:0.09,wall:'#f0e6d0',rt:'hip',roof:'#3a3a48',rise:0.08,ridge:0.1,up:0.015,n:3,glass:'#c8b890',door:'#6a4a2a',ov:0.05,stroke:'#8a3a2a'});K.blk(x+0.22,y+0.06,0.012,0.012,0.0,{shadow:false});[-0.14,0.14].forEach(d=>K.line(K.sc(x+d,y+0.16,0),K.sc(x+d,y+0.16,0.17),'#c8302a',K.R*0.01));K.line(K.sc(x-0.17,y+0.16,0.17),K.sc(x+0.17,y+0.16,0.17),'#c8302a',K.R*0.011);K.line(K.sc(x-0.15,y+0.16,0.14),K.sc(x+0.15,y+0.16,0.14),'#3a3a48',K.R*0.006);},
 main:(K,x,y)=>{H.hall(K,x,y,{w:0.44,d:0.28,h:0.14,wall:'#f0e6d0',rt:'hip',roof:'#3a3a48',rise:0.12,ridge:0.1,up:0.02,n:5,glass:'#c8b890',door:'#6a4a2a',ov:0.06,stroke:'#8a3a2a',rows:4,finial:0.04});},
 left:(K,x,y)=>H.pagoda(K,x,y,{tiers:4,w:0.17,th:0.06,wall:'#f0e6d0',roof:'#3a3a48',post:'#c8302a'}),
 fall:{rock:['#8a8e90','#9a9ea0','#868a8c','#9a9ea0','#8e9294'],cap:'#4d8a4c',wf:'#dff2f8',pal:{g:['#2c5f3c','#33693f']}},
 boat:{type:'yakata',hull:'#6a4a2a',band:'#c8302a',rim:'#f0e6d0',roof:'#3a3a48',cabin:'#f0e2c0',deck:'#b88a5a'}};
/* ---- CHINA ---- */
RC_THEMES['China']={accent:'#d8302a',water:'#3f98a8',island:'#a8cc86',trees:[TR('willow',0.3),TR('bamboo',0.3),TR('round',0.2,{pal:[['#5a9a4a','#4a8a3a'],['#e8508f','#d03a78']]}),TR('shrub',0.2,{pal:[['#e8508f','#d03a78'],['#5a9a4a','#4a8a3a']]})],
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.34,d:0.17,h:0.09,wall:'#c8302a',rt:'hip',roof:'#2a7a5a',rise:0.09,ridge:0.1,up:0.02,n:3,glass:'#e8c84a',door:'#6a2a1a',ov:0.05,stroke:'#7a1a14'});K.stripes(b,1,'#e8c84a','#e8c84a',0.08,0.09);},
 main:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.44,d:0.26,h:0.12,wall:'#c8302a',rt:'hip',roof:'#2a7a5a',rise:0.07,ridge:0.12,up:0.02,n:5,glass:'#e8c84a',door:'#6a2a1a',ov:0.06,stroke:'#7a1a14',plinth:'#d8d0b8'});const b2=K.blk(x,y,0.34,0.2,0.1,{wall:'#c8302a',z0:0.19,shadow:false,stroke:'#7a1a14'});K.hip(b2,0.1,'#2a7a5a',{ov:0.06,up:0.022,ridge:0.1});[0.2,0.5,0.8].forEach(f=>K.win(b2,f,0.215,0.03,0.05,'#e8c84a','#7a1a14'));K.line(K.sc(x,y,0.39),K.sc(x,y,0.44),'#e8c84a',K.R*0.005);},
 left:(K,x,y)=>H.pagoda(K,x,y,{tiers:5,w:0.2,th:0.055,wall:'#e8d8b0',roof:'#2a7a5a',post:'#c8302a'}),
 fall:{rock:['#8a9088','#9aa098','#868c84','#9aa098','#8e948c'],cap:'#4d8a4c',wf:'#dff2f8',pal:{g:['#2c5f3c','#33693f']}},
 boat:{type:'dragon',hull:'#c8302a',band:'#e8c84a',rim:'#e8c84a',rimLine:'#7a1a14',roof:'#2a7a5a',roof2:'#e8c84a',deck:'#b88a5a'}};
/* ---- ANCIENT EGYPT ---- */
RC_THEMES['Ancient Egypt']={accent:'#d8a82a',water:'#3a8aa8',deep:'rgba(20,90,130,.5)',island:'#dcc088',speck:['rgba(180,140,80,.5)','rgba(245,225,170,.5)'],rim:'#ecd8a0',rimLine:'#a8844a',wall:'#7a6040',trees:[TR('palm',0.5,{trunk:'#8a6a40'}),TR('shrub',0.25,{pal:[['#5a9a4a','#4a8a3a']]}),TR('rock',0.25,{g:['#c8a870','#d4b47c','#bc9c68']})],
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.36,d:0.17,h:0.11,wall:'#e0c690',rt:'flat',n:3,glass:'#2a2418',door:'#1c1c14',stroke:'#8a6a3a',plinth:'#c8aa74'});[-0.14,0.14].forEach(d=>{const bb=K.blk(x+d,y+0.01,0.1,0.17,0.17,{wall:'#e8d09a',shadow:false,stroke:'#8a6a3a'});});K.blk(x,y,0.36,0.17,0.11,{wall:'#e0c690',shadow:false});K.poly([K.sc(x-0.04,y+0.09,0.0),K.sc(x+0.04,y+0.09,0.0)].concat([K.sc(x+0.04,y+0.09,0.1),K.sc(x-0.04,y+0.09,0.1)]),'#1c1c14');H.hall(K,x,y,{w:0.2,d:0.17,h:0.11,wall:'#e0c690',rt:'flat',n:1,glass:'#e0c690',door:'#1c1c14'});},
 main:(K,x,y)=>H.temple(K,x,y,{w:0.46,d:0.28,h:0.14,wall:'#ead6a4',cella:'#c8aa74',roof:'#d8b878',rise:0.03,n:6,col:'#e0c690',rt:'flat'}),
 left:(K,x,y)=>{H.obelisk(K,x-0.04,y+0.02,0.3,'#d8b878');H.obelisk(K,x+0.05,y-0.01,0.22,'#cfae6c');},
 fall:{rock:['#c8a870','#d4b47c','#bc9c68','#d4b47c','#c8a870'],top:'#e0c690',cap:'#5a9a4a',wf:'#e6f6f6',pal:{g:['#5a9a4a','#4a8a3a']},pines:false},
 boat:{type:'reed',hull:'#c8a85a',band:'#2a6a9a',rim:'#e8d49a',rimLine:'#8a6a3a',roof:'#2a6a9a',roof2:'#e8c84a',deck:'#b88a4a'}};
/* ---- ANCIENT BABYLON ---- */
RC_THEMES['Ancient Babylon']={accent:'#2a5aa8',water:'#3a8ab0',island:'#d0b684',speck:['rgba(170,130,80,.5)','rgba(240,220,170,.5)'],rim:'#e4cc98',rimLine:'#9a7a46',trees:[TR('palm',0.5,{trunk:'#8a6a40'}),TR('shrub',0.3,{pal:[['#5a9a4a','#4a8a3a'],['#e8c84a','#d8b82a']]}),TR('cypress',0.2)],
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.36,d:0.17,h:0.11,wall:'#c8a068',rt:'flat',n:3,wt:'arch',glass:'#1c1c14',door:'#1c1c14',stroke:'#8a6a3a'});H.crenel(K,b,'#b8905a');},
 main:(K,x,y)=>{const s=H.steps(K,x,y,{n:3,w:0.42,d:0.34,h:0.075,col:'#c8a068',shrink:0.2});K.blk(x,y,s.w*0.85,s.d*0.85,0.07,{wall:'#2a5aa8',z0:s.z,top:'#3a6ab8',shadow:false,stroke:'#1a3a78'});K.stripes({P:K.P(x,y),x0:x-s.w*0.425,w:s.w*0.85,y1:y+s.d*0.425},3,'#e8c84a','#e8c84a',s.z+0.03,s.z+0.036);},
 left:(K,x,y)=>{const b=K.blk(x,y,0.14,0.1,0.26,{wall:'#2a5aa8',stroke:'#1a3a78'});H.arch0=0;K.arch(b,0.5,0,0.06,0.12,'#14284a','#e8c84a');[0.1,0.17,0.22].forEach(z=>K.poly([b.P(b.x0,b.y1,z),b.P(b.x1,b.y1,z),b.P(b.x1,b.y1,z+0.008),b.P(b.x0,b.y1,z+0.008)],'#e8c84a'));[0.25,0.75].forEach(f=>{[0.0].forEach(z=>K.poly([b.P(b.x0+b.w*f-0.01,b.y1,z+0.06),b.P(b.x0+b.w*f+0.01,b.y1,z+0.06),b.P(b.x0+b.w*f+0.01,b.y1,z+0.085),b.P(b.x0+b.w*f-0.01,b.y1,z+0.085)],'#e8c84a'));});H.crenel(K,b,'#3a6ab8');},
 fall:{rock:['#c4a070','#d0ac7c','#bc986a','#d0ac7c','#c8a474'],top:'#dcba88',cap:'#5a9a4a',wf:'#e0f4f6',pal:{g:['#5a9a4a','#4a8a3a']},pines:false},
 boat:{type:'quffa',hull:'#7a5a30',band:'#2a5aa8',rim:'#c8a468',rimLine:'#6a4a22',roof:'#2a5aa8',roof2:'#e8c84a',deck:'#a88050',riderCols:['#2a5aa8','#e8c84a','#c8302a','#f0e6d0']}};
/* ---- ANCIENT GREECE ---- */
RC_THEMES['Ancient Greece']={accent:'#2a7ab8',water:'#2a9ac0',deep:'rgba(10,100,150,.5)',island:'#cdd6a0',speck:['rgba(140,150,90,.5)','rgba(235,240,200,.5)'],rim:'#f4eedc',rimLine:'#b0a88a',trees:[TR('olive',0.45),TR('cypress',0.35,{g:['#2a5a36','#33683f']}),TR('shrub',0.2,{pal:[['#8aa870','#789a5e'],['#e8508f','#d03a78']]})],
 station:(K,x,y)=>H.temple(K,x,y,{w:0.38,d:0.2,h:0.09,wall:'#f6f1e4',cella:'#e8e0cc',roof:'#c9654a',rise:0.05,n:5,steps:true}),
 main:(K,x,y)=>H.temple(K,x,y,{w:0.5,d:0.3,h:0.15,wall:'#f6f1e4',cella:'#e8e0cc',roof:'#c9654a',rise:0.07,n:8,steps:true}),
 left:(K,x,y)=>{K.shadow(x+0.05,y+0.04,0.16,0.07,0.22);K.cyl(x,y,0,0.024,0.095,'#eee6d2');K.cyl(x,y,0.024,0.04,0.085,'#f6f1e4');const n=8;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(Math.sin(a)<-0.2)continue;K.cyl(x+Math.cos(a)*0.07,y+Math.sin(a)*0.07,0.04,0.17,0.0085,'#f6f1e4');}K.cyl(x,y,0.17,0.185,0.085,'#eee6d2');K.cone(x,y,0.185,0.09,0.09,'#c9654a');K.line(K.sc(x,y,0.275),K.sc(x,y,0.3),'#c9a63a',K.R*0.004);},
 fall:{rock:['#d4cfc0','#e0dccc','#cdc8b8','#e0dccc','#d8d3c3'],top:'#ece6d4',cap:'#7a9a4a',wf:'#e6f6fa',pal:{g:['#2a5a36','#33683f']}},
 boat:{type:'trireme',hull:'#2a5aa8',band:'#f6f1e4',rim:'#f6f1e4',rimLine:'#8a8a9a',deck:'#b88a5a',sail:'#f6f1e4'}};
/* ---- ANCIENT ROME ---- */
RC_THEMES['Ancient Rome']={accent:'#a8302a',water:'#3590b4',island:'#c0cc90',speck:['rgba(130,140,80,.5)','rgba(225,230,185,.5)'],rim:'#eadcb8',rimLine:'#9a8a60',trees:[TR('umbrella',0.4),TR('cypress',0.35,{g:['#2a5a36','#33683f']}),TR('olive',0.15),TR('shrub',0.1,{pal:[['#8aa870','#789a5e']]})],
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.38,d:0.18,h:0.11,wall:'#d8b890',rt:'hip',roof:'#b8452a',rise:0.06,n:5,wt:'arch',glass:'#2a2418',door:'#3a2414',ov:0.04,ridge:0.12,plinth:'#b8a888'});K.cols(b,6,'#f4ecd8',0.01,0.1,0.03);},
 main:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.46,d:0.28,h:0.19,wall:'#e4cca0',rt:'hip',roof:'#b8452a',rise:0.09,n:7,floors:2,wt:'arch',glass:'#2a2418',door:'#3a2414',ov:0.04,ridge:0.1,plinth:'#b8a888'});K.stripes(b,1,'#a8302a','#a8302a',0.095,0.105);},
 left:(K,x,y)=>{K.shadow(x+0.04,y+0.03,0.1,0.05,0.22);K.blk(x,y,0.1,0.1,0.04,{wall:'#e8e0cc',top:'#f4eedd'});K.cyl(x,y,0.04,0.3,0.032,'#f0e8d4');for(let i=0;i<8;i++){const q=K.sc(x,y,0.06+i*0.03);K.ctx.strokeStyle='rgba(140,120,80,.5)';K.ctx.lineWidth=K.R*0.0025;K.ctx.beginPath();K.ctx.arc(q[0],q[1],K.R*0.03,0.1,Math.PI-0.1);K.ctx.stroke();}K.blk(x,y,0.08,0.08,0.025,{wall:'#e8e0cc',z0:0.3,top:'#f4eedd',shadow:false});K.cyl(x,y,0.325,0.34,0.016,'#c9a63a');K.ctx.fillStyle='#c9a63a';const t=K.sc(x,y,0.355);K.ctx.beginPath();K.ctx.arc(t[0],t[1],K.R*0.014,0,7);K.ctx.fill();K.line(t,[t[0],t[1]-K.R*0.04],'#c9a63a',K.R*0.004);},
 fall:{rock:['#c4b8a0','#d0c4aa','#bcb09a','#d0c4aa','#c8bca4'],top:'#dcd0b6',cap:'#7a9a4a',wf:'#e6f6fa',pal:{g:['#2a5a36','#33683f']}},
 boat:{type:'trireme',hull:'#a8302a',band:'#e8c84a',rim:'#e8d8b0',rimLine:'#6a2a22',deck:'#b88a5a',sail:'#a8302a'}};

/* ---- TIKI: Jungle-cruise style. rock spire reaches over the river, waterfall curtain, carved stone face with fire, Trader-Sam-style outpost ---- */
const TIKI_T=K=>{if(K._tt)return K._tt;const L=K.L,t=L.towers[1];let b=null,bd=1e9;L.path.forEach(p=>{const d=Math.hypot(p[0]-t[0],p[1]-t[1]);if(d<bd){bd=d;b=p;}});return K._tt=b;};
const thatchRoof=(K,b,rise,o)=>{o=o||{};K.hip(b,rise,o.col||'#b8924a',{ov:o.ov||0.06,up:o.up==null?0.02:o.up,ridge:o.ridge,rows:o.rows||7,finial:o.finial});};
RC_THEMES['Tiki']={accent:'#1f8a7a',water:'#3f8a74',deep:'rgba(18,90,70,.55)',deep2:'rgba(10,60,50,.4)',island:'#5a9a40',speck:['rgba(30,90,30,.5)','rgba(150,210,100,.5)'],rim:'#c8b078',rimLine:'#7a6234',wall:'#4a4030',lamp:'#ffb340',
 clear:[[0,0.24],[1,0.2]],trees:[TR('jungle',0.4),TR('palm',0.3),TR('bamboo',0.15),TR('shrub',0.15,{pal:[['#2f8a3a','#237a2e'],['#e8453a','#d0352a'],['#f2a33a','#e08a20']]})],treeScale:1.1,
 station:(K,x,y)=>{const b=H.hall(K,x,y,{w:0.36,d:0.19,h:0.1,wall:'#c8a860',roof:'#a8843e',rise:0.11,n:3,glass:'#1c1c14',door:'#3a2a18',ov:0.05,stroke:'#7a5a2e',plinth:'#6a5a3a'});
   for(let i=0;i<=6;i++){const xx=b.x0+b.w*i/6;K.line(b.P(xx,b.y1,0.0),b.P(xx,b.y1,0.1),'#8a6a30',K.R*0.006);}
   [[-0.18,0.1],[0.18,0.1]].forEach(o=>H.torch(K,K.sc(x+o[0],y+o[1],0.0),0.9));
   const cb=K.blk(x+0.2,y+0.09,0.06,0.05,0.04,{wall:'#8a6a3a',shadow:false});K.blk(x+0.2,y+0.09,0.045,0.04,0.04,{wall:'#9a7a44',z0:0.04,shadow:false});
   const cn=K.sc(x-0.2,y+0.1,0.05),R=K.R,c=K.ctx;c.fillStyle='#6a4a2a';c.beginPath();c.ellipse(cn[0],cn[1],R*0.02,R*0.028,0,0,7);c.fill();c.strokeStyle='#3a2a1a';c.lineWidth=R*0.003;c.stroke();},
 main:(K,x,y)=>{const R=K.R,c=K.ctx;const b=H.hall(K,x,y,{w:0.46,d:0.3,h:0.18,wall:'#5a3a22',roof:'#b8924a',rise:0.17,rt:'hip',ridge:0.12,up:0.03,rows:8,n:5,floors:1,glass:'#ffcf6a',door:'#2a1a10',ov:0.07,stroke:'#2a1a10',plinth:'#4a3a28',finial:0.05});
   const P=b.P;for(let i=0;i<=4;i++){const xx=b.x0+b.w*i/4;K.line(P(xx,b.y1+0.01,0),P(xx,b.y1+0.01,0.19),'#c8a860',K.R*0.009);}
   [0.16,0.84].forEach(f=>{const p=P(b.x0+b.w*f,b.y1+0.012,0.12);c.fillStyle='#3a2414';c.beginPath();c.ellipse(p[0],p[1],R*0.018,R*0.024,0,0,7);c.fill();c.fillStyle='#e8c070';c.fillRect(p[0]-R*0.009,p[1]-R*0.006,R*0.005,R*0.005);c.fillRect(p[0]+R*0.004,p[1]-R*0.006,R*0.005,R*0.005);c.fillStyle='#1a0c04';c.fillRect(p[0]-R*0.007,p[1]+R*0.007,R*0.014,R*0.005);});
   [0.3,0.7].forEach(f=>{const p=P(b.x0+b.w*f,b.y1+0.02,0.15);K.lantern(p,'#ffcf6a');});
   [[-0.03],[0.03]].forEach(o=>H.torch(K,P(b.bx+o[0]*5,b.y1+0.05,0.0),1));
   /* hanging canoe over the porch */
   const a=P(b.bx-0.07,b.y1+0.03,0.15),e=P(b.bx+0.07,b.y1+0.03,0.15);c.fillStyle='#8a5a2a';c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+e[0])/2,a[1]+R*0.03,e[0],e[1]);c.quadraticCurveTo((a[0]+e[0])/2,a[1]+R*0.012,a[0],a[1]);c.fill();c.strokeStyle='#3a2414';c.lineWidth=R*0.003;c.stroke();
   /* skull-and-trophy poles flanking the roof */
   [-1,1].forEach(d=>{const t=P(b.bx+d*0.27,b.y1+0.03,0.0),u=[t[0],t[1]-R*0.17];K.line(t,u,'#4a3220',R*0.008);c.fillStyle='#e8dcc0';c.beginPath();c.arc(u[0],u[1],R*0.014,0,7);c.fill();c.fillStyle='#1a0c04';c.fillRect(u[0]-R*0.008,u[1]-R*0.003,R*0.004,R*0.005);c.fillRect(u[0]+R*0.004,u[1]-R*0.003,R*0.004,R*0.005);});},
 left:(K,x,y)=>{const R=K.R,c=K.ctx,b=K.sc(x,y),sh=K.sh;K.shadow(x+0.07,y+0.04,0.24,0.09,0.26);
   /* dark volcanic rock mass */
   const rock=['#4a423a','#3e3730','#524a40'];[[0.27,0,0.11],[0.25,0.11,0.1],[0.23,0.21,0.1],[0.21,0.31,0.1]].forEach((s,i)=>{const w=s[0]*R,y0=K.sc(x,y,s[1]),y1=K.sc(x,y,s[1]+s[2]),col=rock[i%3],g=c.createLinearGradient(b[0]-w,0,b[0]+w,0);g.addColorStop(0,sh(col,0.15));g.addColorStop(0.55,col);g.addColorStop(1,sh(col,-0.5));c.fillStyle=g;c.beginPath();c.moveTo(y0[0]-w*1.05,y0[1]);c.lineTo(y1[0]-w,y1[1]);c.lineTo(y1[0]+w,y1[1]);c.lineTo(y0[0]+w*1.05,y0[1]);c.closePath();c.fill();c.beginPath();c.ellipse(y0[0],y0[1],w*1.05,w*1.05*0.58,0,0,Math.PI);c.fill();});
   /* carved face on the front of the rock */
   const fx=b[0],fy=b[1]-R*0.3,fw=R*0.2,fh=R*0.26;
   const fg=c.createLinearGradient(fx-fw,0,fx+fw,0);fg.addColorStop(0,'#5a5046');fg.addColorStop(0.5,'#3a332c');fg.addColorStop(1,'#1c1814');
   c.fillStyle=fg;c.strokeStyle='#14100c';c.lineWidth=R*0.004;c.beginPath();c.moveTo(fx-fw*1.1,fy-fh*0.95);c.lineTo(fx+fw*1.1,fy-fh*0.95);c.lineTo(fx+fw*1.0,fy+fh*0.35);c.quadraticCurveTo(fx+fw*0.7,fy+fh*1.05,fx,fy+fh*1.08);c.quadraticCurveTo(fx-fw*0.7,fy+fh*1.05,fx-fw*1.0,fy+fh*0.35);c.closePath();c.fill();c.stroke();
   /* stepped headdress with notches */
   c.fillStyle='#2a241e';for(let i=0;i<5;i++){const xx=fx-fw*1.05+i*fw*0.525;c.beginPath();c.moveTo(xx,fy-fh*0.95);c.lineTo(xx+fw*0.26,fy-fh*1.45-(i%2?0:fh*0.18));c.lineTo(xx+fw*0.52,fy-fh*0.95);c.closePath();c.fill();c.stroke();}
   c.strokeStyle='#7a6a58';c.lineWidth=R*0.003;for(let i=0;i<5;i++){const xx=fx-fw*0.8+i*fw*0.4;c.beginPath();c.arc(xx,fy-fh*0.8,R*0.008,0,Math.PI*1.6);c.stroke();}
   /* heavy brow ridge */
   c.fillStyle='#1c1814';c.beginPath();c.moveTo(fx-fw*1.0,fy-fh*0.42);c.lineTo(fx,fy-fh*0.25);c.lineTo(fx+fw*1.0,fy-fh*0.42);c.lineTo(fx+fw*1.0,fy-fh*0.68);c.lineTo(fx,fy-fh*0.5);c.lineTo(fx-fw*1.0,fy-fh*0.68);c.closePath();c.fill();
   /* eye sockets with fire */
   [-1,1].forEach(d=>{const ex=fx+d*fw*0.5,ey=fy-fh*0.12;c.fillStyle='#0a0604';c.beginPath();c.ellipse(ex,ey,fw*0.27,fh*0.17,d*0.2,0,7);c.fill();c.save();c.globalAlpha=0.5;c.fillStyle='#ff7a1a';c.beginPath();c.ellipse(ex,ey,fw*0.3,fh*0.2,0,0,7);c.fill();c.restore();H.flame(K,[ex,ey+fh*0.1],R*0.03);c.fillStyle='#fff2b0';c.beginPath();c.ellipse(ex,ey,fw*0.08,fh*0.06,0,0,7);c.fill();});
   /* nose */
   c.fillStyle='#4a4238';c.beginPath();c.moveTo(fx,fy-fh*0.1);c.lineTo(fx+fw*0.22,fy+fh*0.42);c.lineTo(fx-fw*0.22,fy+fh*0.42);c.closePath();c.fill();c.strokeStyle='#14100c';c.stroke();c.fillStyle='#0a0604';[-1,1].forEach(d=>{c.beginPath();c.ellipse(fx+d*fw*0.1,fy+fh*0.4,fw*0.06,fh*0.04,0,0,7);c.fill();});
   /* wide mouth with teeth and flames */
   const my=fy+fh*0.7;c.fillStyle='#0a0604';c.beginPath();c.moveTo(fx-fw*0.62,my-fh*0.1);c.quadraticCurveTo(fx,my-fh*0.2,fx+fw*0.62,my-fh*0.1);c.lineTo(fx+fw*0.55,my+fh*0.14);c.quadraticCurveTo(fx,my+fh*0.28,fx-fw*0.55,my+fh*0.14);c.closePath();c.fill();c.strokeStyle='#14100c';c.stroke();
   c.save();c.globalAlpha=0.55;c.fillStyle='#ff7a1a';c.beginPath();c.ellipse(fx,my,fw*0.6,fh*0.2,0,0,7);c.fill();c.restore();[-0.36,-0.12,0.12,0.36].forEach((o,i)=>H.flame(K,[fx+o*fw*1.4,my+fh*0.12],R*(i%3==1?0.034:0.026)));
   c.fillStyle='#d8cdb4';for(let i=0;i<5;i++){const tx=fx-fw*0.5+i*fw*0.25;c.fillRect(tx-fw*0.05,my-fh*0.11,fw*0.1,fh*0.075);c.fillRect(tx-fw*0.05,my+fh*0.07,fw*0.1,fh*0.06);}
   /* cheek spirals, ear discs */
   c.strokeStyle='#6a5a48';c.lineWidth=R*0.003;[-1,1].forEach(d=>{c.beginPath();c.arc(fx+d*fw*0.82,fy+fh*0.5,R*0.011,0,Math.PI*1.7);c.stroke();c.beginPath();c.arc(fx+d*fw*0.82,fy+fh*0.5,R*0.005,0,Math.PI*1.7);c.stroke();c.fillStyle='#2a241e';c.beginPath();c.ellipse(fx+d*fw*1.18,fy+fh*0.05,fw*0.14,fh*0.3,0,0,7);c.fill();});
   /* fire bowls at the base */
   [-0.2,0.22].forEach(o=>{const p=[b[0]+o*R,b[1]+R*0.03];c.fillStyle='#2a241e';c.beginPath();c.ellipse(p[0],p[1],R*0.022,R*0.011,0,0,7);c.fill();H.flame(K,[p[0],p[1]-R*0.003],R*0.014);});},
 right:(K,rx,ry)=>{const R=K.R,c=K.ctx,sc=K.sc,sh=K.sh,T=TIKI_T(K),dx=T[0]-rx,dy=T[1]-ry,dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,
    tx=rx+ux*(dl+0.05),ty=ry+uy*(dl+0.05),ZA=0.5;
   K.add(ry,()=>{const b=sc(rx,ry);K.shadow(rx+0.07,ry+0.04,0.24,0.09,0.26);
     const rock=['#7a7466','#8a8476','#726c5e','#8a8476','#7e786a'],slabs=[[0.21,0,0.09],[0.18,0.09,0.09],[0.16,0.18,0.09],[0.14,0.27,0.09],[0.125,0.36,0.09],[0.11,0.45,0.06]];
     slabs.forEach((s,i)=>{const w=s[0]*R,y0=sc(rx,ry,s[1]),y1=sc(rx,ry,s[1]+s[2]),jig=(i%2?1:-1)*R*0.009,col=rock[i%5],g=c.createLinearGradient(b[0]-w,0,b[0]+w,0);g.addColorStop(0,sh(col,0.2));g.addColorStop(0.6,col);g.addColorStop(1,sh(col,-0.4));c.fillStyle=g;c.beginPath();c.moveTo(y0[0]-w*1.06+jig,y0[1]);c.lineTo(y1[0]-w+jig,y1[1]);c.lineTo(y1[0]+w+jig,y1[1]);c.lineTo(y0[0]+w*1.06+jig,y0[1]);c.closePath();c.fill();c.beginPath();c.ellipse(y0[0]+jig,y0[1],w*1.06,w*1.06*0.58,0,0,Math.PI);c.fill();c.strokeStyle='rgba(40,35,30,.4)';c.lineWidth=R*0.003;c.beginPath();c.ellipse(y0[0]+jig,y0[1],w*1.06,w*1.06*0.58,0,0,Math.PI);c.stroke();});
     /* overhanging arm out across the river */
     const A=sc(rx,ry,ZA-0.02),B=sc(tx,ty,ZA-0.03),n=[-(B[1]-A[1]),B[0]-A[0]],nl=Math.hypot(n[0],n[1])||1;
     const dd=[B[0]-A[0],B[1]-A[1]],rk=(pts,col,st)=>{c.beginPath();pts.forEach((p,q)=>q?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=col;c.fill();if(st){c.strokeStyle=st;c.lineWidth=R*0.004;c.stroke();}};
     const g2=c.createLinearGradient(0,A[1]-R*0.08,0,A[1]+R*0.12);g2.addColorStop(0,'#9a9486');g2.addColorStop(0.5,'#7a7466');g2.addColorStop(1,'#4a4438');
     rk([[A[0]-R*0.1,A[1]-R*0.02],[A[0]+dd[0]*0.5,A[1]+dd[1]*0.5-R*0.07],[B[0]+R*0.04,B[1]-R*0.06],[B[0]+R*0.07,B[1]+R*0.0],[B[0]+R*0.05,B[1]+R*0.07],[B[0]+R*0.0,B[1]+R*0.1],[B[0]-R*0.04,B[1]+R*0.075],[A[0]+dd[0]*0.6,A[1]+dd[1]*0.6+R*0.11],[A[0]+dd[0]*0.4,A[1]+dd[1]*0.4+R*0.07],[A[0]+dd[0]*0.2,A[1]+dd[1]*0.2+R*0.1],[A[0]-R*0.06,A[1]+R*0.13]],g2,'rgba(30,26,20,.55)');
     c.fillStyle='#3e382e';for(let i=1;i<7;i++){const f=0.12+i*0.13,p=[A[0]+dd[0]*f,A[1]+dd[1]*f+R*0.1];c.beginPath();c.moveTo(p[0]-R*0.014,p[1]-R*0.02);c.lineTo(p[0],p[1]+R*(0.02+(i%2)*0.018));c.lineTo(p[0]+R*0.014,p[1]-R*0.02);c.fill();}
     /* moss on the top and a stream running out along the arm */
     c.strokeStyle='#4d8a3c';c.lineWidth=R*0.03;c.beginPath();c.moveTo(A[0]+(B[0]-A[0])*0.1,A[1]+(B[1]-A[1])*0.1-R*0.03);c.lineTo(A[0]+(B[0]-A[0])*0.35,A[1]+(B[1]-A[1])*0.35-R*0.035);c.stroke();
     c.strokeStyle='#bfe6f0';c.lineWidth=R*0.045;c.beginPath();c.moveTo(A[0]+(B[0]-A[0])*0.1,A[1]+(B[1]-A[1])*0.1-R*0.06);c.lineTo(B[0]+R*0.01,B[1]-R*0.05);c.stroke();c.strokeStyle='#fff';c.lineWidth=R*0.016;c.beginPath();c.moveTo(A[0]+(B[0]-A[0])*0.15,A[1]+(B[1]-A[1])*0.15-R*0.062);c.lineTo(B[0]+R*0.01,B[1]-R*0.052);c.stroke();
     /* vines and a few ferns on the spire */
     [[-0.09,0.1],[0.08,0.2],[-0.05,0.33]].forEach(o=>{const p=sc(rx+o[0],ry+0.04,o[1]);c.strokeStyle='#3a7a3a';c.lineWidth=R*0.006;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[0]+R*0.01,p[1]+R*0.05,p[0]-R*0.005,p[1]+R*0.09);c.stroke();});
     const pt=sc(rx,ry,0.5);RC_TREEFN.palm({ctx:c,R,poly:K.poly,sh},[pt[0]-R*0.03,pt[1]+R*0.01],R*0.034,0.4,{});RC_TREEFN.shrub({ctx:c,R,poly:K.poly,sh},[pt[0]+R*0.03,pt[1]+R*0.015],R*0.03,0.2,{});
   });
   /* the water curtain falls in front of the boats */
   K.add(ry+0.0008,()=>{const B=sc(tx,ty,ZA-0.03),W=sc(tx,ty,0),w=R*0.17,top=B[1]+R*0.05,bot=W[1]+K.dep+R*0.01;
     const g=c.createLinearGradient(0,top,0,bot);g.addColorStop(0,'rgba(236,250,255,.92)');g.addColorStop(0.5,'rgba(196,232,246,.62)');g.addColorStop(1,'rgba(220,244,252,.72)');c.fillStyle=g;c.beginPath();c.moveTo(B[0]-w*0.4,top);c.lineTo(B[0]+w*0.5+R*0.04,top);c.lineTo(B[0]+w*0.56,bot);c.lineTo(B[0]-w*0.56,bot);c.closePath();c.fill();
     c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=R*0.0035;for(let k=-3;k<=3;k++){const xx=B[0]+k*w*0.14;c.beginPath();c.moveTo(xx,top+R*0.01);c.lineTo(xx+k*R*0.001,bot-R*0.02);c.stroke();}
     c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(B[0],bot,w*0.78,R*0.028,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=R*0.003;[1.1,1.5].forEach(m=>{c.beginPath();c.ellipse(B[0],bot,w*0.78*m,R*0.028*m,0,0,7);c.stroke();});
     c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(B[0],bot-R*0.05,w*0.9,R*0.07,0,0,7);c.fill();});},
 boatKey:(K,bt)=>{const T=TIKI_T(K);return Math.hypot(bt.x-T[0],bt.y-T[1])<0.34?K.L.towers[1][1]-0.0004:bt.y+0.03;},
 boat:{type:'thatch',hull:'#2f6a5a',band:'#d8c488',rim:'#e8dcb0',rimLine:'#6a5a30',roof:'#b8924a',deck:'#a8784a',bench:'#6a4a2a',post:'#8a6a3a'}};

/* ===== revision 2: Gothic, Space, Galactic Outpost, Fiesta ===== */
const SHX=(x,y,by)=>x-(y-by)*0.4;  /* cylinders are drawn unsheared; shift them to sit on the oblique building faces */
RC_TREEFN.crater=(T,b,r,v,p)=>{const c=T.ctx,col=(p.g||['#8a8a94','#7a7a86'])[0],w=r*1.25,h=w*0.46;
  c.fillStyle='rgba(20,20,30,.18)';c.beginPath();c.ellipse(b[0]+w*0.08,b[1]+h*0.12,w*1.02,h*1.0,0,0,7);c.fill();
  c.fillStyle=T.sh(col,0.12);c.strokeStyle=T.sh(col,-0.35);c.lineWidth=T.R*0.004;c.beginPath();c.ellipse(b[0],b[1],w,h,0,0,7);c.fill();c.stroke();
  c.fillStyle=T.sh(col,-0.38);c.beginPath();c.ellipse(b[0]+w*0.04,b[1]+h*0.1,w*0.74,h*0.66,0,0,7);c.fill();
  c.fillStyle=T.sh(col,-0.12);c.beginPath();c.ellipse(b[0]+w*0.1,b[1]+h*0.22,w*0.62,h*0.48,0,0,7);c.fill();
  c.strokeStyle=T.sh(col,0.4);c.lineWidth=T.R*0.0035;c.beginPath();c.ellipse(b[0],b[1],w,h,0,Math.PI*1.05,Math.PI*1.75);c.stroke();
  if(v>0.55){c.fillStyle=T.sh(col,0.05);c.beginPath();c.ellipse(b[0]-w*0.55,b[1]-h*0.4,w*0.18,h*0.3,0,0,7);c.fill();}};
H.rocket=(K,x,y,o)=>{o=Object.assign({h:0.5,r:0.045,body:'#f4f6fa',band:'#d8342a',nose:'#d8342a',fin:'#d8342a',pad:'#8a8e9a',gantry:true,windows:true},o);const R=K.R,c=K.ctx;
  K.shadow(x+0.06,y+0.04,0.2,0.08,0.28);
  const pad=K.blk(x,y,0.3,0.24,0.03,{wall:o.pad,top:K.sh(o.pad,0.15),shadow:false,plinth:null});
  const bx=SHX(x,y,y),z0=0.03,z1=z0+o.h,r=o.r;
  /* tail fins behind the body, then the body */
  const fb=K.sc(bx,y,z0+0.01);[-1,1].forEach(d=>K.poly([[fb[0]+d*r*R*0.9,fb[1]-R*0.02],[fb[0]+d*r*R*2.2,fb[1]+R*0.012],[fb[0]+d*r*R*2.0,fb[1]+R*0.02],[fb[0]+d*r*R*0.9,fb[1]-R*0.12]],o.fin,K.sh(o.fin,-0.45),R*0.003));
  K.cyl(bx,y,z0,z1-0.12,r,o.body);
  [0.06,0.26,0.3].forEach((z,i)=>{const a=K.sc(bx,y,z0+z),w=r*R,hh=(i===1?0.045:0.02)*R;const g=c.createLinearGradient(a[0]-w,0,a[0]+w,0);g.addColorStop(0,K.sh(o.band,0.2));g.addColorStop(1,K.sh(o.band,-0.4));c.fillStyle=g;c.fillRect(a[0]-w,a[1]-hh,w*2,hh);});
  K.cone(bx,y,z1-0.12,r,0.13,o.nose);
  /* a front fin and portholes */
  const fm=K.sc(bx,y+0.01,z0+0.01);K.poly([[fm[0]-R*0.006,fm[1]-R*0.02],[fm[0]+R*0.006,fm[1]-R*0.02],[fm[0]+R*0.006,fm[1]+R*0.03],[fm[0]-R*0.006,fm[1]+R*0.03]],K.sh(o.fin,0.1),K.sh(o.fin,-0.45),R*0.003);
  if(o.windows)[0.34,0.22].forEach((z,i)=>{const a=K.sc(bx,y,z0+z);c.fillStyle='#6ad8ff';c.strokeStyle=K.sh(o.body,-0.4);c.lineWidth=R*0.003;c.beginPath();c.arc(a[0],a[1],R*(i?0.008:0.011),0,7);c.fill();c.stroke();});
  if(o.gantry){const gx=bx+0.13,gb=K.sc(gx,y-0.02,z0),gt=K.sc(gx,y-0.02,z0+o.h*0.82);H.mast(K,gx,y-0.02,z0,z0+o.h*0.82,'#aeb4c0',0.016);[0.35,0.62].forEach(f=>{const a=K.sc(gx,y-0.02,z0+o.h*f*0.82/0.82);K.line(a,[K.sc(bx,y,z0+o.h*f)[0]+r*R,K.sc(bx,y,z0+o.h*f)[1]],'#aeb4c0',R*0.004);});}
  /* venting vapour at the pad */
  c.fillStyle='rgba(255,255,255,.45)';[[-0.07,0.012],[0.05,0.016],[-0.02,0.008]].forEach(q=>{c.beginPath();c.ellipse(fb[0]+q[0]*R*2,fb[1]+R*0.02+q[1]*R,R*0.02,R*0.01,0,0,7);c.fill();});};
/* sloped canopy roof for the stations */
const canopy=(K,b,col,h0)=>{const P=b.P;K.poly([P(b.x0-0.03,b.y1+0.04,h0),P(b.x1+0.03,b.y1+0.04,h0),P(b.x1+0.03,b.y0,h0+0.04),P(b.x0-0.03,b.y0,h0+0.04)],col,K.sh(col,-0.45),K.R*0.004);
  K.poly([P(b.x1+0.03,b.y1+0.04,h0),P(b.x1+0.03,b.y0,h0+0.04),P(b.x1+0.03,b.y0,h0+0.025),P(b.x1+0.03,b.y1+0.04,h0-0.015)],K.sh(col,-0.3));[b.x0,b.x1].forEach(xx=>K.line(P(xx,b.y1+0.035,0.0),P(xx,b.y1+0.035,h0),'#9aa4b0',K.R*0.005));};
/* corner turret that sits correctly on a block's front corner */
const cornerTower=(K,bx,by,w,d,sx,o)=>H.tower(K,SHX(bx+sx*w/2,by+d/2,by),by+d/2,o);

/* ---- GOTHIC: manor with proper corner turrets ---- */
Object.assign(RC_THEMES['Gothic'],{
 main:(K,x,y)=>{const w=0.38,d=0.26,h=0.2;
   H.hall(K,x,y,{w,d,h,wall:'#524e5a',roof:'#2a2832',rise:0.19,n:3,floors:2,wt:'pointed',glass:'#c8ff9a',door:'#1c141c',ov:0.02,plinth:'#3a3842'});
   [-1,1].forEach(s=>cornerTower(K,x,y,w,d,s,{r:0.042,h:0.3,wall:'#5c586a',roof:'#241f2c',rh:0.14,win:'#9aff7a'}));
   const q=K.sc(SHX(x,y+d/2+0.02,y),y+d/2+0.02,0.0);}});

/* ---- SPACE ---- */
const spaceHab=(K,x,y)=>{const R=K.R,c=K.ctx;K.shadow(x+0.05,y+0.04,0.38,0.1,0.26);
  K.blk(x-0.13,y,0.1,0.05,0.035,{wall:'#aeb8c4',shadow:false});K.blk(x+0.13,y,0.1,0.05,0.035,{wall:'#aeb8c4',shadow:false});
  [[-0.27,0.075,0.05],[0.27,0.065,0.045]].forEach(o=>{K.cyl(x+o[0],y,0,o[2],o[1],'#cfd6e0');K.dome(x+o[0],y,o[2],o[1]*0.97,'#eef2f8',{h:o[1]*0.85});});
  K.cyl(x,y,0,0.1,0.13,'#d8dee8');K.cyl(x,y,0.1,0.115,0.14,'#9aa4b0');K.dome(x,y,0.115,0.125,'#f2f5fa',{h:0.14});
  const p=K.sc(x,y,0.19);c.fillStyle='rgba(106,240,255,.55)';c.beginPath();c.ellipse(p[0]+R*0.02,p[1]-R*0.01,R*0.055,R*0.032,-0.3,0,7);c.fill();
  for(let i=0;i<7;i++){const a=Math.PI*(0.08+0.84*i/6),q=K.sc(x+Math.cos(a)*0.131,y+Math.sin(a)*0.05,0.06);c.fillStyle='#6af0ff';c.fillRect(q[0]-R*0.007,q[1]-R*0.004,R*0.014,R*0.008);}
  const d0=K.sc(x,y+0.05,0);c.fillStyle='#1a2a40';c.beginPath();c.moveTo(d0[0]-R*0.03,d0[1]+R*0.01);c.lineTo(d0[0]+R*0.03,d0[1]+R*0.01);c.lineTo(d0[0]+R*0.03,d0[1]-R*0.045);c.quadraticCurveTo(d0[0],d0[1]-R*0.07,d0[0]-R*0.03,d0[1]-R*0.045);c.fill();};
Object.assign(RC_THEMES['Space'],{
 trees:[TR('crater',0.9,{g:['#8c8c98']}),TR('rock',0.1,{g:['#7a7a86','#8a8a96','#62626e']})],density:0.25,treeScale:1.2,
 station:(K,x,y)=>{K.shadow(x+0.04,y+0.04,0.3,0.1,0.24);const b=K.blk(x,y,0.38,0.18,0.07,{wall:'#e6eaf0',plinth:'#9aa4b0',top:'#cfd6e0'});for(let i=0;i<5;i++)K.win(b,(i+0.5)/5,0.03,0.03,0.025,'#6af0ff',null);canopy(K,b,'#e6eaf0',0.12);K.cyl(x-0.1,y-0.02,0.07,0.1,0.03,'#9aa4b0');H.dish(K,x+0.13,y-0.02,0.12,0.035,'#e6eaf0');},
 main:spaceHab,
 right:(K,rx,ry)=>K.add(ry,()=>H.rocket(K,rx,ry,{h:0.52,r:0.05}))});

/* ---- GALACTIC OUTPOST ---- */
const outpostHab=(K,x,y)=>{const R=K.R,c=K.ctx;K.shadow(x+0.05,y+0.04,0.38,0.1,0.26);
  K.blk(x-0.13,y,0.1,0.05,0.035,{wall:'#c8a876',shadow:false});K.blk(x+0.13,y,0.1,0.05,0.035,{wall:'#c8a876',shadow:false});
  [[-0.27,0.075,0.045],[0.27,0.065,0.04]].forEach(o=>{K.cyl(x+o[0],y,0,o[2],o[1],'#d0ae7e');K.dome(x+o[0],y,o[2],o[1]*0.97,'#ecd4aa',{h:o[1]*0.9});K.arch({P:K.P(x+o[0],y),x0:x+o[0]-0.02,w:0.04,y1:y+o[1]},0.5,0,0.03,0.035,'#1c1c20','#6a4a30');});
  K.cyl(x,y,0,0.09,0.13,'#d8b88a');K.dome(x,y,0.09,0.13,'#ecd4aa',{h:0.14});K.arch({P:K.P(x,y),x0:x-0.04,w:0.08,y1:y+0.13},0.5,0,0.06,0.07,'#1c1c20','#6a4a30');
  for(let i=0;i<6;i++){const a=Math.PI*(0.12+0.76*i/5),q=K.sc(x+Math.cos(a)*0.131,y+Math.sin(a)*0.05,0.06);c.fillStyle='#8affb0';c.fillRect(q[0]-R*0.006,q[1]-R*0.004,R*0.012,R*0.008);}
  K.line(K.sc(x,y,0.23),K.sc(x,y,0.3),'#a08060',R*0.004);const t=K.sc(x,y,0.3);c.fillStyle='#8affb0';c.beginPath();c.arc(t[0],t[1],R*0.006,0,7);c.fill();};
Object.assign(RC_THEMES['Galactic Outpost'],{
 trees:[TR('crater',0.7,{g:['#b08a62']}),TR('rock',0.15,{g:['#b0805a','#c0906a','#9a7050']}),TR('agave',0.15)],density:0.28,treeScale:1.2,
 station:(K,x,y)=>{K.shadow(x+0.04,y+0.04,0.3,0.1,0.24);const b=K.blk(x,y,0.36,0.18,0.07,{wall:'#d8b88a',plinth:'#a8885a',top:'#c8a676'});K.win(b,0.3,0.015,0.05,0.04,'#1c2a30','#6a4a30');K.win(b,0.7,0.015,0.05,0.04,'#1c2a30','#6a4a30');canopy(K,b,'#e0c090',0.12);K.dome(x,y-0.02,0.07,0.07,'#e8cfa4',{h:0.05});H.dish(K,x+0.14,y-0.02,0.12,0.035,'#d8c8a8');},
 main:outpostHab,
 right:(K,rx,ry)=>K.add(ry,()=>H.rocket(K,rx,ry,{h:0.46,r:0.052,body:'#e8d4aa',band:'#c8582a',nose:'#c8582a',fin:'#a8482a',pad:'#a8885a'}))});

/* ---- FIESTA: bell tower + Spanish mission ---- */
Object.assign(RC_THEMES['Fiesta'],{
 left:(K,x,y)=>{const R=K.R,c=K.ctx;K.shadow(x+0.04,y+0.03,0.12,0.05,0.22);
   const b=K.blk(x,y,0.1,0.1,0.24,{wall:'#f6ecd6',plinth:'#d8c8a0'});K.stripes(b,1,'#e0308a','#e0308a',0.12,0.135);K.arch(b,0.5,0.0,0.04,0.06,'#5a3a22','rgba(0,0,0,.3)');K.win(b,0.5,0.15,0.018,0.04,'#2a1c10','#8a7552');
   const b2=K.blk(x,y,0.082,0.082,0.1,{wall:'#f8f0dc',z0:0.24,shadow:false});[0.5].forEach(f=>K.arch(b2,f,0.255,0.05,0.075,'#2a1c28','#8a7552'));
   const bp=b2.P(x,b2.y1,0.285);c.fillStyle='#e8c84a';c.beginPath();c.moveTo(bp[0]-R*0.009,bp[1]-R*0.012);c.lineTo(bp[0]+R*0.009,bp[1]-R*0.012);c.lineTo(bp[0]+R*0.012,bp[1]+R*0.008);c.lineTo(bp[0]-R*0.012,bp[1]+R*0.008);c.fill();
   K.blk(x,y,0.096,0.096,0.012,{wall:'#e0308a',z0:0.34,top:'#f06aa8',shadow:false});
   K.hip(K.blk(x,y,0.082,0.082,0.0,{wall:'#f8f0dc',z0:0.352,shadow:false}),0.08,'#d8342a',{ov:0.012,ridge:0,rows:4});
   const t=K.sc(x,y,0.432);K.line(t,[t[0],t[1]-R*0.05],'#e8c84a',R*0.004);K.line([t[0]-R*0.012,t[1]-R*0.034],[t[0]+R*0.012,t[1]-R*0.034],'#e8c84a',R*0.004);
   [[-1],[1]].forEach(s=>{const p=b.P(x+s[0]*0.05,b.y1,0.14);K.bunting&&0;});},
 main:(K,x,y)=>{const R=K.R,c=K.ctx,WALL='#f4ead2',w=0.42,d=0.26,h=0.13;
   const b=K.blk(x,y,w,d,h,{wall:WALL,plinth:'#d8c8a0',stroke:'#a8946a'});
   [0.12,0.88].forEach(f=>K.arch(b,f,0.03,0.04,0.07,'#6a4a32','rgba(90,60,30,.5)'));
   /* red tile gabled roof */
   K.gable(b,0.07,'#c8442a',{ov:0.025,endCol:WALL});
   /* arcade (corredor) along the front: low box, arches, shed roof */
   [-1,1].forEach(s=>{const ax=x+s*0.135,ab=K.blk(ax,y+d/2+0.025,0.15,0.05,0.085,{wall:WALL,stroke:'#a8946a',shadow:false});for(let i=0;i<3;i++)K.arch(ab,(i+0.5)/3,0.0,0.034,0.06,'#6a4a32','rgba(90,60,30,.5)');
     const P=ab.P;K.poly([P(ab.x0-0.01,ab.y1+0.012,0.085),P(ab.x1+0.01,ab.y1+0.012,0.085),P(ab.x1+0.01,ab.y0,0.11),P(ab.x0-0.01,ab.y0,0.11)],'#c8442a','#8a2a16',R*0.003);});
   /* facade with a curved mission parapet, bell openings and a big arched door */
   const k=1.25,fw=0.17*k,fy=y+d/2+0.012,fx=x,fb=K.blk(fx,fy,fw,0.03,0.25,{wall:'#f8f0dc',stroke:'#a8946a',shadow:false}),P=fb.P,z=0.25;
   c.beginPath();const pts=[[fb.x0,z],[fb.x0,z+0.025]];const st=[[fb.x0+0.018,z+0.04],[fb.x0+0.03,z+0.07],[fb.x0+0.05,z+0.06],[fb.x0+0.062,z+0.085],[fb.x0+0.085,z+0.105],[fb.x0+0.108,z+0.085],[fb.x0+0.12,z+0.06],[fb.x0+0.14,z+0.07],[fb.x0+0.152,z+0.04],[fb.x1,z+0.025],[fb.x1,z]];
   const sp=pts.concat(st.map(q=>q[0]===fb.x1?q:[fb.x0+(q[0]-fb.x0)*k,z+(q[1]-z)*k])).map(q=>P(q[0],fb.y1,q[1]));c.moveTo(sp[0][0],sp[0][1]);for(let i=1;i<sp.length;i++)c.lineTo(sp[i][0],sp[i][1]);c.closePath();c.fillStyle='#f8f0dc';c.fill();c.strokeStyle='#a8946a';c.lineWidth=R*0.004;c.stroke();
   /* parapet side thickness */
   c.beginPath();const s0=P(fb.x1,fb.y1,z),s1=P(fb.x1,fb.y1,z+0.025),s2=P(fb.x1,fb.y0,z+0.025),s3=P(fb.x1,fb.y0,z);c.moveTo(s0[0],s0[1]);c.lineTo(s1[0],s1[1]);c.lineTo(s2[0],s2[1]);c.lineTo(s3[0],s3[1]);c.closePath();c.fillStyle='#d8caa8';c.fill();
   K.arch(fb,0.5,0.0,0.09,0.15,'#5a3a22','#a8946a');
   const rw=P(fx,fb.y1,0.2);c.fillStyle='#2a1c28';c.beginPath();c.arc(rw[0],rw[1],R*0.014,0,7);c.fill();c.strokeStyle='#a8946a';c.lineWidth=R*0.003;c.stroke();
   [0.2,0.8].forEach(f=>K.arch(fb,f,0.13,0.03,0.07,'#6a4a32','#a8946a'));
   [[0.5,z+0.08],].forEach(o=>{const q=P(fx,fb.y1,o[1]);c.fillStyle='#2a1c28';c.beginPath();c.moveTo(q[0]-R*0.012,q[1]+R*0.012);c.lineTo(q[0]+R*0.012,q[1]+R*0.012);c.lineTo(q[0]+R*0.012,q[1]-R*0.004);c.quadraticCurveTo(q[0],q[1]-R*0.026,q[0]-R*0.012,q[1]-R*0.004);c.fill();c.fillStyle='#e8c84a';c.beginPath();c.arc(q[0],q[1]+R*0.002,R*0.005,0,7);c.fill();});
   const cr=P(fx,fb.y1,z+0.125);K.line(cr,[cr[0],cr[1]-R*0.036],'#e8c84a',R*0.004);K.line([cr[0]-R*0.011,cr[1]-R*0.024],[cr[0]+R*0.011,cr[1]-R*0.024],'#e8c84a',R*0.004);
   /* buttresses on the side wall */
   [0.3,0.65].forEach(f=>{const yy=b.y1+(b.y0-b.y1)*f;K.line(b.P(b.x1,yy,0.0),b.P(b.x1+0.025,yy,0.0),'#c8b88a',R*0.008);});}});

/* ===== revision 3: Frontier, Wild West, Caribbean, Retro-Future ===== */
const sandRock=(ctx,R,b,w,h,cols)=>{};
/* ---- FRONTIER: proper log lodge ---- */
const frontierLodge=(K,x,y)=>{const R=K.R,c=K.ctx,w=0.46,d=0.27,h=0.13,sh=K.sh;
  const b=K.blk(x,y,w,d,h,{wall:'#a06e40',stroke:'#4a3220',plinth:'#8a867a'}),P=b.P;
  for(let z=0.04;z<h;z+=0.018){K.line(P(b.x0,b.y1,z),P(b.x1,b.y1,z),'#6a4528',R*0.0028);K.line(P(b.x1,b.y1,z),P(b.x1,b.y0,z),'#5a3a22',R*0.0028);}
  for(let z=0.045;z<h;z+=0.018){[b.x0,b.x1].forEach(xx=>{const p=P(xx,b.y1,z);c.fillStyle='#d8aa70';c.beginPath();c.arc(p[0],p[1],R*0.0045,0,7);c.fill();});}
  [0.17,0.83].forEach(f=>K.win(b,f,0.05,0.055,0.06,'#f4d27a','#3a2414'));[0.33,0.67].forEach(f=>K.win(b,f,0.055,0.035,0.05,'#f4d27a','#3a2414'));
  K.win({...b,P:b.P},0.5,0.0,0.001,0.001,null,null);
  /* side window on the right wall */
  const sw=(yy)=>K.poly([P(b.x1,yy-0.02,0.05),P(b.x1,yy+0.02,0.05),P(b.x1,yy+0.02,0.1),P(b.x1,yy-0.02,0.1)],'#f4d27a','#3a2414',R*0.003);sw(y);
  K.gable(b,0.1,'#5a4636',{ov:0.055,endCol:'#b07a48'});
  /* shingle courses */
  for(let k=1;k<5;k++){const ey=b.y1+0.055,rz=h+0.1,f=k/5,yy=ey+(y-ey)*f,zz=h-0.012+(rz-h+0.012)*f;K.line(P(b.x0-0.055,yy,zz),P(b.x1+0.055,yy,zz),sh('#5a4636',-0.25),R*0.003);}
  /* dormers on the front slope */
  [0.27,0.73].forEach(fx=>{const ov=0.055,ey=b.y1+ov,ez=h-0.012,rz=h+0.1,f=0.42,yy=ey+(y-ey)*f,zz=ez+(rz-ez)*f,xc=b.x0+w*fx,dw=0.036;
    K.poly([P(xc-dw,yy,zz),P(xc+dw,yy,zz),P(xc+dw,yy,zz+0.05),P(xc-dw,yy,zz+0.05)],'#a06e40','#4a3220',R*0.003);K.poly([P(xc-0.02,yy,zz+0.01),P(xc+0.02,yy,zz+0.01),P(xc+0.02,yy,zz+0.043),P(xc-0.02,yy,zz+0.043)],'#f4d27a','#3a2414',R*0.003);
    K.poly([P(xc-dw-0.01,yy+0.014,zz+0.047),P(xc+dw+0.01,yy+0.014,zz+0.047),P(xc,yy,zz+0.09)],'#6a5440','#3a2c20',R*0.003);});
  /* covered porch across the front */
  const py=b.y1+0.075,pz=0.1;
  K.poly([P(x-0.16,py,0.012),P(x+0.16,py,0.012),P(x+0.16,b.y1,0.012),P(x-0.16,b.y1,0.012)],'#7a5a38','#4a3220',R*0.003);
  [-0.15,-0.05,0.05,0.15].forEach(o=>K.line(P(x+o,py-0.008,0.012),P(x+o,py-0.008,pz),'#7a4a28',R*0.0075));
  K.poly([P(x-0.17,py+0.005,pz),P(x+0.17,py+0.005,pz),P(x+0.17,b.y1,pz+0.026),P(x-0.17,b.y1,pz+0.026)],'#4e3e30','#2a2018',R*0.003);
  K.poly([P(x+0.17,py+0.005,pz),P(x+0.17,b.y1,pz+0.026),P(x+0.17,b.y1,pz+0.012),P(x+0.17,py+0.005,pz-0.014)],'#3a2e24');
  K.line(P(x-0.15,py,0.045),P(x+0.15,py,0.045),'#7a4a28',R*0.004);[-0.1,0,0.1].forEach(o=>K.line(P(x+o,py,0.014),P(x+o,py,0.045),'#7a4a28',R*0.003));
  K.lantern(P(x-0.1,py-0.01,0.085),'#ffd36a');K.lantern(P(x+0.1,py-0.01,0.085),'#ffd36a');
  K.arch(b,0.5,0.012,0.05,0.085,'#3a2414','#2a1c10');
  /* stacked-stone chimney */
  K.blk(x+0.16,y-0.03,0.055,0.055,0.12,{wall:'#8e8a7e',z0:h+0.05,top:'#6a665a',shadow:false,stroke:'#4a463c'});
  const ct=P(x+0.16,y-0.03,h+0.17);c.fillStyle='rgba(235,235,235,.35)';[0,1,2].forEach(i=>{c.beginPath();c.arc(ct[0]+i*R*0.01,ct[1]-R*(0.012+i*0.02),R*(0.008+i*0.004),0,7);c.fill();});
  K.flag(P(x-0.2,y,h+0.04),'#c8442a',1,0.07);
  [[x-0.22,y+0.1],[x+0.2,y+0.11]].forEach(o=>{const q=K.sc(o[0]-0.0,o[1],0);c.fillStyle='#7a4a28';c.fillRect(q[0]-R*0.012,q[1]-R*0.02,R*0.024,R*0.02);c.strokeStyle='#3a2414';c.lineWidth=R*0.002;c.strokeRect(q[0]-R*0.012,q[1]-R*0.02,R*0.024,R*0.02);});};
Object.assign(RC_THEMES['Frontier'],{main:frontierLodge});

/* ---- WILD WEST: general store + mine hideout ---- */
const generalStore=(K,x,y)=>{const R=K.R,c=K.ctx,w=0.38,d=0.18,h=0.1,sh=K.sh;
  const b=K.blk(x,y,w,d,h,{wall:'#c89a62',stroke:'#6a4a2a',plinth:'#8a7a5a'}),P=b.P;
  for(let i=1;i<20;i++){const xx=b.x0+w*i/20;K.line(P(xx,b.y1,0.02),P(xx,b.y1,h),'#a67a48',R*0.0018);}
  /* false front: stepped, taller than the roofline */
  const ff=[[b.x0-0.006,h],[b.x0-0.006,h+0.045],[b.x0+0.07,h+0.045],[b.x0+0.07,h+0.075],[b.x0+0.13,h+0.075],[b.x0+0.13,h+0.09],[b.x1-0.13,h+0.09],[b.x1-0.13,h+0.075],[b.x1-0.07,h+0.075],[b.x1-0.07,h+0.045],[b.x1+0.006,h+0.045],[b.x1+0.006,h]];
  K.poly(ff.map(q=>P(q[0],b.y1+0.004,q[1])),'#d6a86e','#6a4a2a',R*0.004);
  K.poly([P(b.x1+0.006,b.y1+0.004,h),P(b.x1+0.006,b.y1+0.004,h+0.045),P(b.x1+0.006,b.y0,h+0.045),P(b.x1+0.006,b.y0,h)],sh('#c89a62',-0.25));
  /* blank painted sign board (no lettering) and trim */
  K.poly([P(b.x0+0.1,b.y1+0.006,h+0.02),P(b.x1-0.1,b.y1+0.006,h+0.02),P(b.x1-0.1,b.y1+0.006,h+0.075),P(b.x0+0.1,b.y1+0.006,h+0.075)],'#f0e2bc','#6a4a2a',R*0.0035);
  [0.34,0.5,0.66].forEach(f=>{const q=P(b.x0+w*f,b.y1+0.007,h+0.047);c.fillStyle='#c8442a';c.beginPath();c.arc(q[0],q[1],R*0.0075,0,7);c.fill();});
  K.line(P(b.x0,b.y1+0.004,h-0.01),P(b.x1,b.y1+0.004,h-0.01),'#6a4a2a',R*0.004);
  /* shop windows with goods, central door */
  [0.2,0.8].forEach(f=>{K.win(b,f,0.028,0.085,0.055,'#f4e6b8','#5a3a22');const xc=b.x0+w*f;[-0.025,0,0.025].forEach((o,i)=>{const q=P(xc+o,b.y1,0.036);c.fillStyle=['#c8442a','#3a8aa8','#e8c84a'][i];c.fillRect(q[0]-R*0.004,q[1]-R*0.012,R*0.008,R*0.012);});});
  K.poly([P(x-0.035,b.y1,0.0),P(x+0.035,b.y1,0.0),P(x+0.035,b.y1,0.07),P(x-0.035,b.y1,0.07)],'#5a3a22','#3a2414',R*0.0035);K.poly([P(x-0.02,b.y1,0.035),P(x+0.02,b.y1,0.035),P(x+0.02,b.y1,0.062),P(x-0.02,b.y1,0.062)],'#f4e6b8');
  /* porch with striped awning on posts */
  const py=b.y1+0.06;K.poly([P(b.x0-0.01,py,0.008),P(b.x1+0.01,py,0.008),P(b.x1+0.01,b.y1,0.008),P(b.x0-0.01,b.y1,0.008)],'#8a6238','#4a3220',R*0.003);
  [b.x0,b.x0+w*0.33,b.x0+w*0.67,b.x1].forEach(xx=>K.line(P(xx,py-0.005,0.008),P(xx,py-0.005,0.082),'#5a3a22',R*0.006));
  const n=10,sw=(w+0.03)/n;for(let i=0;i<n;i++){const xa=b.x0-0.015+sw*i;K.poly([P(xa,py+0.006,0.078),P(xa+sw,py+0.006,0.078),P(xa+sw,b.y1,0.102),P(xa,b.y1,0.102)],i%2?'#f4efe2':'#2a78a8','rgba(0,0,0,.25)',R*0.002);}
  K.poly([P(b.x1+0.015,py+0.006,0.078),P(b.x1+0.015,b.y1,0.102),P(b.x1+0.015,b.y1,0.092),P(b.x1+0.015,py+0.006,0.07)],'#1e5a80');
  /* barrels, crates and sacks on the porch */
  [[b.x0+0.03,0],[b.x0+0.065,0.012]].forEach(o=>{const q=P(o[0],py-0.015,o[1]);c.fillStyle='#8a5a30';c.beginPath();c.ellipse(q[0],q[1]-R*0.01,R*0.011,R*0.016,0,0,7);c.fill();c.strokeStyle='#3a2414';c.lineWidth=R*0.002;c.stroke();K.line([q[0]-R*0.011,q[1]-R*0.012],[q[0]+R*0.011,q[1]-R*0.012],'#3a2414',R*0.002);});
  K.blk(x+0.14,py-0.02,0.04,0.03,0.025,{wall:'#a8784a',shadow:false,z0:0.008,top:'#c8985a'});K.blk(x+0.15,py-0.02,0.032,0.03,0.02,{wall:'#b88858',shadow:false,z0:0.033,top:'#d8a868'});
  [[b.x1-0.04,py-0.012]].forEach(o=>{const q=P(o[0],o[1],0.01);c.fillStyle='#d8c898';c.beginPath();c.ellipse(q[0],q[1]-R*0.008,R*0.012,R*0.011,0,0,7);c.fill();c.strokeStyle='#8a7a50';c.lineWidth=R*0.002;c.stroke();});
  /* hanging lantern and a hitching rail */
  K.lantern(P(x+0.06,py-0.005,0.07),'#ffd36a');};
const mineHideout=(K,x,y)=>{const R=K.R,c=K.ctx,sh=K.sh,b=K.sc(x,y);K.shadow(x+0.06,y+0.05,0.36,0.12,0.26);
  const poly=(pts,fill,st,lw)=>K.poly(pts.map(p=>[b[0]+p[0]*R,b[1]+p[1]*R]),fill,st,lw?R*lw:R*0.003);
  /* rocky hillside */
  const g=c.createLinearGradient(b[0]-0.3*R,0,b[0]+0.3*R,0);g.addColorStop(0,'#a58660');g.addColorStop(0.55,'#86694a');g.addColorStop(1,'#4e3d2c');
  c.fillStyle=g;c.strokeStyle='#33271c';c.lineWidth=R*0.004;c.beginPath();const hp=[[-0.31,0.01],[-0.27,-0.07],[-0.2,-0.12],[-0.17,-0.2],[-0.08,-0.25],[0.01,-0.31],[0.09,-0.27],[0.15,-0.28],[0.2,-0.19],[0.26,-0.12],[0.3,-0.04],[0.31,0.01]];hp.forEach((p,i)=>i?c.lineTo(b[0]+p[0]*R,b[1]+p[1]*R):c.moveTo(b[0]+p[0]*R,b[1]+p[1]*R));c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(40,28,18,.4)';c.lineWidth=R*0.003;[[-0.24,-0.06,-0.1,-0.1],[-0.12,-0.17,0.05,-0.2],[0.05,-0.25,0.2,-0.16],[-0.2,0.0,-0.05,-0.05],[0.1,-0.05,0.27,-0.07]].forEach(s=>{c.beginPath();c.moveTo(b[0]+s[0]*R,b[1]+s[1]*R);c.lineTo(b[0]+s[2]*R,b[1]+s[3]*R);c.stroke();});
  c.fillStyle='rgba(255,230,190,.22)';c.beginPath();c.moveTo(b[0]-0.18*R,b[1]-0.2*R);c.lineTo(b[0]-0.08*R,b[1]-0.25*R);c.lineTo(b[0]+0.0*R,b[1]-0.3*R);c.lineTo(b[0]-0.05*R,b[1]-0.2*R);c.fill();
  /* timbered adit */
  const ex=b[0]+0.015*R,ey=b[1]-0.01*R;c.fillStyle='#0a0705';c.beginPath();c.moveTo(ex-0.07*R,ey);c.lineTo(ex-0.07*R,ey-0.11*R);c.lineTo(ex+0.07*R,ey-0.11*R);c.lineTo(ex+0.07*R,ey);c.closePath();c.fill();
  c.save();c.globalAlpha=0.5;c.fillStyle='#ff9a30';c.beginPath();c.ellipse(ex,ey-0.03*R,0.04*R,0.025*R,0,0,7);c.fill();c.restore();
  [-0.075,0.075].forEach(o=>{K.line([ex+o*R,ey+R*0.005],[ex+o*R,ey-0.125*R],'#6a4a2a',R*0.014);K.line([ex+o*R,ey+R*0.005],[ex+o*R,ey-0.125*R],'#8a6238',R*0.006);});
  K.line([ex-0.09*R,ey-0.125*R],[ex+0.09*R,ey-0.125*R],'#6a4a2a',R*0.016);K.line([ex-0.09*R,ey-0.125*R],[ex+0.09*R,ey-0.125*R],'#8a6238',R*0.007);K.line([ex-0.07*R,ey-0.095*R],[ex-0.04*R,ey-0.125*R],'#6a4a2a',R*0.007);K.line([ex+0.07*R,ey-0.095*R],[ex+0.04*R,ey-0.125*R],'#6a4a2a',R*0.007);
  /* boarded-up warning planks across the opening */
  K.line([ex-0.07*R,ey-0.03*R],[ex+0.07*R,ey-0.07*R],'#7a5430',R*0.01);K.line([ex-0.07*R,ey-0.07*R],[ex+0.07*R,ey-0.035*R],'#6a4828',R*0.01);
  K.lantern([ex+0.085*R,ey-0.1*R],'#ffb340');
  /* rails and an ore cart */
  const r0=[ex,ey+R*0.01],r1=[ex+0.06*R,ey+0.11*R];[-0.02,0.02].forEach(o=>K.line([r0[0]+o*R,r0[1]],[r1[0]+o*R*1.5,r1[1]],'#4a4038',R*0.0035));for(let i=1;i<7;i++){const f=i/7,p=[r0[0]+(r1[0]-r0[0])*f,r0[1]+(r1[1]-r0[1])*f];K.line([p[0]-R*(0.03+0.01*f),p[1]],[p[0]+R*(0.03+0.01*f),p[1]],'#6a4a2a',R*0.004);}
  const cp=[ex+0.04*R,ey+0.075*R];poly([[(cp[0]-b[0])/R-0.03,(cp[1]-b[1])/R-0.03],[(cp[0]-b[0])/R+0.03,(cp[1]-b[1])/R-0.03],[(cp[0]-b[0])/R+0.024,(cp[1]-b[1])/R+0.005],[(cp[0]-b[0])/R-0.024,(cp[1]-b[1])/R+0.005]],'#6a5a50','#2a2420');c.fillStyle='#caa86a';c.beginPath();c.ellipse(cp[0],cp[1]-R*0.03,R*0.028,R*0.011,0,0,7);c.fill();c.fillStyle='#e8c050';[[-0.01,-0.034],[0.01,-0.03]].forEach(o=>{c.beginPath();c.arc(cp[0]+o[0]*R,cp[1]+o[1]*R,R*0.005,0,7);c.fill();});[-0.017,0.017].forEach(o=>{c.fillStyle='#2a2420';c.beginPath();c.arc(cp[0]+o*R,cp[1]+R*0.007,R*0.007,0,7);c.fill();});
  /* weathered shack on the left */
  const sx=x-0.26,sy=y+0.04,sb=K.blk(sx,sy,0.13,0.09,0.08,{wall:'#8a6a44',stroke:'#3a2a1a',shadow:false});for(let i=1;i<7;i++){const xx=sb.x0+sb.w*i/7;K.line(sb.P(xx,sb.y1,0.0),sb.P(xx,sb.y1,0.08),'#6a4a2a',R*0.002);}
  K.poly([sb.P(sb.x0-0.015,sb.y1+0.02,0.075),sb.P(sb.x1+0.015,sb.y1+0.02,0.075),sb.P(sb.x1+0.015,sb.y0,0.11),sb.P(sb.x0-0.015,sb.y0,0.11)],'#8a7060','#3a2a1a',R*0.003);for(let i=1;i<6;i++){const xx=sb.x0-0.015+(sb.w+0.03)*i/6;K.line(sb.P(xx,sb.y1+0.02,0.075),sb.P(xx,sb.y0,0.11),'#6a5444',R*0.002);}
  K.poly([sb.P(sb.x1+0.015,sb.y1+0.02,0.075),sb.P(sb.x1+0.015,sb.y0,0.11),sb.P(sb.x1+0.015,sb.y0,0.098),sb.P(sb.x1+0.015,sb.y1+0.02,0.065)],'#5a4636');
  K.poly([sb.P(sb.x0+0.02,sb.y1,0.0),sb.P(sb.x0+0.05,sb.y1,0.0),sb.P(sb.x0+0.05,sb.y1,0.055),sb.P(sb.x0+0.02,sb.y1,0.055)],'#2a1c10');K.poly([sb.P(sb.x1-0.055,sb.y1,0.03),sb.P(sb.x1-0.015,sb.y1,0.03),sb.P(sb.x1-0.015,sb.y1,0.065),sb.P(sb.x1-0.055,sb.y1,0.065)],'#1c1410','#6a4a2a',R*0.003);K.line(sb.P(sb.x1-0.055,sb.y1,0.035),sb.P(sb.x1-0.015,sb.y1,0.06),'#7a5430',R*0.004);K.line(sb.P(sb.x1-0.055,sb.y1,0.06),sb.P(sb.x1-0.015,sb.y1,0.04),'#7a5430',R*0.004);
  /* wooden head frame and winding wheel on the right */
  const hx=b[0]+0.25*R,hy=b[1]+0.03*R;K.shadow(x+0.27,y+0.06,0.06,0.025,0.2);[[-1],[1]].forEach(s=>K.line([hx+s[0]*0.055*R,hy],[hx+s[0]*0.012*R,hy-0.3*R],'#5a3a22',R*0.012));K.line([hx-0.04*R,hy-0.1*R],[hx+0.04*R,hy-0.1*R],'#6a4a2a',R*0.006);K.line([hx-0.03*R,hy-0.2*R],[hx+0.03*R,hy-0.2*R],'#6a4a2a',R*0.006);K.line([hx-0.05*R,hy-0.02*R],[hx+0.03*R,hy-0.2*R],'#6a4a2a',R*0.004);K.line([hx+0.05*R,hy-0.02*R],[hx-0.03*R,hy-0.2*R],'#6a4a2a',R*0.004);
  c.strokeStyle='#4a4038';c.lineWidth=R*0.006;c.beginPath();c.arc(hx,hy-0.31*R,R*0.028,0,7);c.stroke();for(let i=0;i<6;i++){const a=i/6*Math.PI;K.line([hx+Math.cos(a)*R*0.028,hy-0.31*R+Math.sin(a)*R*0.028],[hx-Math.cos(a)*R*0.028,hy-0.31*R-Math.sin(a)*R*0.028],'#4a4038',R*0.002);}K.line([hx,hy-0.31*R],[hx+0.005*R,hy-0.03*R],'#2a2420',R*0.002);
  /* dynamite crates and rubble */
  K.blk(x+0.12,y+0.1,0.04,0.03,0.03,{wall:'#a8403a',shadow:false,top:'#c8605a'});K.blk(x-0.1,y+0.11,0.04,0.03,0.025,{wall:'#8a6a44',shadow:false,top:'#a8885a'});
  [[-0.14,0.1],[0.2,0.09],[0.22,0.11],[-0.19,0.1]].forEach(o=>{c.fillStyle='#7a6a58';c.beginPath();c.ellipse(b[0]+o[0]*R,b[1]+o[1]*R*0.6,R*0.014,R*0.009,0,0,7);c.fill();});};
Object.assign(RC_THEMES['Wild West'],{station:generalStore,main:mineHideout});

/* ---- CARIBBEAN: pirate shipwreck hideout ---- */
const pirateWreck=(K,x,y)=>{const R=K.R,c=K.ctx,sh=K.sh,b=K.sc(x,y);K.shadow(x+0.05,y+0.05,0.34,0.1,0.26);
  /* sand bank and rocks the wreck rests on */
  c.fillStyle='#e8d49c';c.strokeStyle='#b8a068';c.lineWidth=R*0.003;c.beginPath();c.ellipse(b[0],b[1]+R*0.01,R*0.37,R*0.1,0,0,7);c.fill();c.stroke();
  [[-0.3,0.01],[0.31,0.0],[0.22,0.05]].forEach(o=>{c.fillStyle='#8a8478';c.beginPath();c.ellipse(b[0]+o[0]*R,b[1]+o[1]*R,R*0.035,R*0.022,0,0,7);c.fill();c.fillStyle='#a8a296';c.beginPath();c.ellipse(b[0]+o[0]*R-R*0.006,b[1]+o[1]*R-R*0.006,R*0.022,R*0.012,0,0,7);c.fill();});
  c.save();c.translate(b[0],b[1]-R*0.005);c.rotate(-0.09);
  const X=v=>v*R,Yv=v=>v*R;
  /* broken aft mast, drawn behind the hull */
  c.strokeStyle='#3a2414';c.lineWidth=R*0.012;c.beginPath();c.moveTo(X(0.0),Yv(-0.1));c.lineTo(X(0.012),Yv(-0.4));c.stroke();c.strokeStyle='#5a3a22';c.lineWidth=R*0.005;c.beginPath();c.moveTo(X(0.0),Yv(-0.1));c.lineTo(X(0.012),Yv(-0.4));c.stroke();
  c.fillStyle='#3a2414';c.beginPath();c.moveTo(X(0.006),Yv(-0.4));c.lineTo(X(0.02),Yv(-0.43));c.lineTo(X(0.016),Yv(-0.39));c.lineTo(X(0.03),Yv(-0.4));c.lineTo(X(0.02),Yv(-0.38));c.fill();
  /* torn sail and a yard */
  c.strokeStyle='#4a2f1a';c.lineWidth=R*0.008;c.beginPath();c.moveTo(X(-0.07),Yv(-0.34));c.lineTo(X(0.1),Yv(-0.36));c.stroke();
  c.fillStyle='#d8cfb4';c.strokeStyle='#8a8068';c.lineWidth=R*0.002;c.beginPath();c.moveTo(X(-0.065),Yv(-0.335));c.lineTo(X(0.095),Yv(-0.355));c.lineTo(X(0.09),Yv(-0.29));c.lineTo(X(0.075),Yv(-0.255));c.lineTo(X(0.06),Yv(-0.285));c.lineTo(X(0.04),Yv(-0.22));c.lineTo(X(0.015),Yv(-0.27));c.lineTo(X(-0.01),Yv(-0.2));c.lineTo(X(-0.03),Yv(-0.26));c.lineTo(X(-0.062),Yv(-0.24));c.closePath();c.fill();c.stroke();
  c.fillStyle='#1d1d22';c.beginPath();c.moveTo(X(0.012),Yv(-0.4));c.lineTo(X(0.09),Yv(-0.42));c.lineTo(X(0.075),Yv(-0.395));c.lineTo(X(0.09),Yv(-0.375));c.lineTo(X(0.012),Yv(-0.385));c.closePath();c.fill();c.fillStyle='#eee';c.beginPath();c.arc(X(0.05),Yv(-0.398),R*0.0065,0,7);c.fill();c.fillStyle='#111';c.fillRect(X(0.047)-R*0.002,Yv(-0.4),R*0.002,R*0.002);c.fillRect(X(0.053),Yv(-0.4),R*0.002,R*0.002);
  /* hull */
  const hull=c.createLinearGradient(0,Yv(-0.2),0,Yv(0.04));hull.addColorStop(0,'#7a4e2c');hull.addColorStop(1,'#3e2814');
  c.fillStyle=hull;c.strokeStyle='#241408';c.lineWidth=R*0.005;c.beginPath();c.moveTo(X(-0.27),Yv(-0.2));c.lineTo(X(-0.27),Yv(-0.05));c.quadraticCurveTo(X(-0.2),Yv(0.04),X(-0.04),Yv(0.045));c.quadraticCurveTo(X(0.18),Yv(0.04),X(0.27),Yv(-0.06));c.lineTo(X(0.34),Yv(-0.2));c.lineTo(X(0.22),Yv(-0.115));c.quadraticCurveTo(X(0.0),Yv(-0.09),X(-0.1),Yv(-0.115));c.lineTo(X(-0.1),Yv(-0.2));c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(20,10,4,.55)';c.lineWidth=R*0.0022;for(let i=1;i<5;i++){const yy=-0.1+i*0.032;c.beginPath();c.moveTo(X(-0.26+i*0.01),Yv(yy));c.quadraticCurveTo(X(0.05),Yv(yy+0.015),X(0.28-i*0.02),Yv(yy-0.02+i*0.002));c.stroke();}
  c.fillStyle='#2a1a0c';c.beginPath();c.moveTo(X(-0.27),Yv(-0.115));c.quadraticCurveTo(X(0.05),Yv(-0.085),X(0.3),Yv(-0.15));c.lineTo(X(0.3),Yv(-0.135));c.quadraticCurveTo(X(0.05),Yv(-0.07),X(-0.27),Yv(-0.098));c.fill();
  /* gaping breach with exposed ribs and a glow inside */
  c.fillStyle='#120a05';c.beginPath();c.moveTo(X(0.0),Yv(-0.08));c.lineTo(X(0.05),Yv(-0.095));c.lineTo(X(0.09),Yv(-0.06));c.lineTo(X(0.12),Yv(-0.07));c.lineTo(X(0.14),Yv(-0.01));c.lineTo(X(0.08),Yv(0.02));c.lineTo(X(0.04),Yv(0.0));c.lineTo(X(-0.01),Yv(0.02));c.lineTo(X(-0.03),Yv(-0.03));c.closePath();c.fill();
  c.save();c.globalAlpha=0.65;c.fillStyle='#ff9a30';c.beginPath();c.ellipse(X(0.06),Yv(-0.03),R*0.035,R*0.02,0,0,7);c.fill();c.restore();c.strokeStyle='#6a4428';c.lineWidth=R*0.007;[0.0,0.035,0.07,0.105].forEach(o=>{c.beginPath();c.moveTo(X(o),Yv(-0.09));c.quadraticCurveTo(X(o+0.015),Yv(-0.03),X(o+0.005),Yv(0.025));c.stroke();});
  /* gun ports with cannon barrels */
  [-0.2,-0.14,0.18,0.24].forEach(o=>{c.fillStyle='#120a05';c.fillRect(X(o)-R*0.012,Yv(-0.07),R*0.024,R*0.018);c.fillStyle='#3a3a40';c.fillRect(X(o)-R*0.003,Yv(-0.065),R*0.02,R*0.009);});
  /* stern castle with lit windows */
  const st=c.createLinearGradient(0,Yv(-0.32),0,Yv(-0.1));st.addColorStop(0,'#6a4426');st.addColorStop(1,'#3e2814');c.fillStyle=st;c.strokeStyle='#241408';c.lineWidth=R*0.005;c.beginPath();c.moveTo(X(-0.285),Yv(-0.2));c.lineTo(X(-0.26),Yv(-0.31));c.lineTo(X(-0.06),Yv(-0.29));c.lineTo(X(-0.1),Yv(-0.115));c.lineTo(X(-0.27),Yv(-0.12));c.closePath();c.fill();c.stroke();
  [-0.225,-0.175,-0.125].forEach((o,i)=>{c.fillStyle='#ffcf6a';c.fillRect(X(o)-R*0.012,Yv(-0.255-i*0.003),R*0.024,R*0.03);c.strokeStyle='#241408';c.lineWidth=R*0.002;c.strokeRect(X(o)-R*0.012,Yv(-0.255-i*0.003),R*0.024,R*0.03);c.save();c.globalAlpha=0.3;c.fillStyle='#ffcf6a';c.beginPath();c.arc(X(o),Yv(-0.24),R*0.025,0,7);c.fill();c.restore();});
  c.strokeStyle='#2a1a0c';c.lineWidth=R*0.006;c.beginPath();c.moveTo(X(-0.285),Yv(-0.3));c.lineTo(X(-0.05),Yv(-0.28));c.stroke();
  /* bowsprit, tangled ropes, a gangway down to the sand */
  c.strokeStyle='#3a2414';c.lineWidth=R*0.009;c.beginPath();c.moveTo(X(0.3),Yv(-0.17));c.lineTo(X(0.42),Yv(-0.24));c.stroke();c.strokeStyle='rgba(200,180,130,.8)';c.lineWidth=R*0.002;c.beginPath();c.moveTo(X(0.42),Yv(-0.24));c.quadraticCurveTo(X(0.2),Yv(-0.15),X(0.03),Yv(-0.38));c.stroke();c.beginPath();c.moveTo(X(-0.28),Yv(-0.3));c.quadraticCurveTo(X(-0.15),Yv(-0.2),X(0.01),Yv(-0.38));c.stroke();
  c.restore();
  /* gangway, barrels, a treasure chest and a lantern on the sand */
  K.line([b[0]-R*0.1,b[1]-R*0.07],[b[0]-R*0.2,b[1]+R*0.035],'#7a5a38',R*0.01);
  [[-0.32,0.03],[-0.29,0.045]].forEach(o=>{c.fillStyle='#8a5a30';c.beginPath();c.ellipse(b[0]+o[0]*R,b[1]+o[1]*R-R*0.012,R*0.013,R*0.018,0,0,7);c.fill();c.strokeStyle='#3a2414';c.lineWidth=R*0.0022;c.stroke();K.line([b[0]+o[0]*R-R*0.013,b[1]+o[1]*R-R*0.014],[b[0]+o[0]*R+R*0.013,b[1]+o[1]*R-R*0.014],'#3a2414',R*0.002);});
  const tc=[b[0]+0.2*R,b[1]+0.055*R];c.fillStyle='#6a4428';c.strokeStyle='#2a1a0c';c.lineWidth=R*0.003;c.fillRect(tc[0]-R*0.02,tc[1]-R*0.022,R*0.04,R*0.022);c.strokeRect(tc[0]-R*0.02,tc[1]-R*0.022,R*0.04,R*0.022);c.fillStyle='#8a5a30';c.beginPath();c.ellipse(tc[0],tc[1]-R*0.022,R*0.02,R*0.01,0,Math.PI,0);c.fill();c.stroke();c.fillStyle='#e8c84a';c.fillRect(tc[0]-R*0.003,tc[1]-R*0.026,R*0.006,R*0.008);c.fillStyle='#f2d24a';[[-0.012,-0.026],[0.012,-0.03],[0.0,-0.034]].forEach(o=>{c.beginPath();c.arc(tc[0]+o[0]*R,tc[1]+o[1]*R,R*0.004,0,7);c.fill();});
  K.lantern([b[0]+0.3*R,b[1]+0.02*R-R*0.01],'#ffb340');K.line([b[0]+0.3*R,b[1]+0.025*R],[b[0]+0.3*R,b[1]-R*0.01],'#4a3220',R*0.004);
  /* skull-and-bones pole */
  K.line([b[0]+0.25*R,b[1]+0.03*R],[b[0]+0.25*R,b[1]-0.09*R],'#4a3220',R*0.005);c.fillStyle='#eee';c.beginPath();c.arc(b[0]+0.25*R,b[1]-0.1*R,R*0.01,0,7);c.fill();c.fillStyle='#111';c.fillRect(b[0]+0.247*R,b[1]-0.102*R,R*0.003,R*0.003);c.fillRect(b[0]+0.253*R,b[1]-0.102*R,R*0.003,R*0.003);};
Object.assign(RC_THEMES['Caribbean'],{main:pirateWreck});

/* ---- RETRO-FUTURE: no planting; the island fills with space-age houses ---- */
const rfHouse=(K,x,y,t,acc)=>{const R=K.R,c=K.ctx,sh=K.sh;K.shadow(x+0.04,y+0.03,0.1,0.04,0.22);
  if(t===0){/* saucer house on a pylon */
    K.cyl(x,y,0,0.07,0.012,'#e8eef2');const a=K.sc(x,y,0.07);c.fillStyle=sh('#d8e2ea',-0.12);c.beginPath();c.ellipse(a[0],a[1]+R*0.01,R*0.1,R*0.04,0,0,7);c.fill();const g=c.createLinearGradient(a[0]-R*0.1,0,a[0]+R*0.1,0);g.addColorStop(0,'#fff');g.addColorStop(1,'#b8c8d4');c.fillStyle=g;c.strokeStyle='#8aa0b0';c.lineWidth=R*0.003;c.beginPath();c.ellipse(a[0],a[1],R*0.1,R*0.04,0,0,7);c.fill();c.stroke();c.fillStyle=acc;c.beginPath();c.ellipse(a[0],a[1]+R*0.004,R*0.092,R*0.034,0,0,Math.PI);c.fill();K.dome(x,y,0.07,0.055,'#bfeaff',{h:0.04});for(let i=0;i<6;i++){const q=Math.PI*(0.1+0.8*i/5);c.fillStyle='#ffd23f';c.fillRect(a[0]+Math.cos(q)*R*0.085-R*0.004,a[1]+Math.sin(q)*R*0.03,R*0.008,R*0.005);}}
  else if(t===1){/* dome pod */
    K.cyl(x,y,0,0.03,0.085,'#f4f8fa');K.stripes&&0;const a=K.sc(x,y,0.03);c.fillStyle=acc;c.beginPath();c.ellipse(a[0],a[1],R*0.088,R*0.04,0,0,Math.PI);c.fill();c.fillStyle='#f4f8fa';c.beginPath();c.ellipse(a[0],a[1]+R*0.0,R*0.086,R*0.0,0,0,7);c.fill();K.dome(x,y,0.03,0.085,'#f4f8fa',{h:0.09});const p=K.sc(x,y,0.07);c.fillStyle='#8ad8f8';c.beginPath();c.ellipse(p[0]+R*0.02,p[1],R*0.03,R*0.018,-0.2,0,7);c.fill();const d=K.sc(x,y+0.085,0.0);c.fillStyle='#2f7aa8';c.beginPath();c.moveTo(d[0]-R*0.014,d[1]);c.lineTo(d[0]+R*0.014,d[1]);c.lineTo(d[0]+R*0.014,d[1]-R*0.026);c.quadraticCurveTo(d[0],d[1]-R*0.04,d[0]-R*0.014,d[1]-R*0.026);c.fill();}
  else{/* mid-century butterfly-roof house with glass front */
    const b=K.blk(x,y,0.2,0.1,0.055,{wall:'#f4f8fa',stroke:'#8aa0b0',plinth:'#c8d4dc'}),P=b.P;K.poly([P(x-0.08,b.y1,0.01),P(x+0.08,b.y1,0.01),P(x+0.08,b.y1,0.05),P(x-0.08,b.y1,0.05)],'#9adcf8','#6a8aa0',R*0.003);for(let i=1;i<4;i++)K.line(P(x-0.08+0.04*i,b.y1,0.01),P(x-0.08+0.04*i,b.y1,0.05),'#6a8aa0',R*0.002);
    K.poly([P(b.x0-0.03,b.y1+0.03,0.075),P(x,b.y1+0.01,0.055),P(x,b.y0,0.055),P(b.x0-0.03,b.y0,0.075)],acc,sh(acc,-0.4),R*0.003);K.poly([P(x,b.y1+0.01,0.055),P(b.x1+0.03,b.y1+0.03,0.075),P(b.x1+0.03,b.y0,0.075),P(x,b.y0,0.055)],sh(acc,0.12),sh(acc,-0.4),R*0.003);K.poly([P(b.x1+0.03,b.y1+0.03,0.075),P(b.x1+0.03,b.y0,0.075),P(b.x1+0.03,b.y0,0.065),P(b.x1+0.03,b.y1+0.03,0.065)],sh(acc,-0.3));K.line(P(x+0.1,y,0.08),P(x+0.1,y,0.16),'#c8d4dc',R*0.003);c.fillStyle='#ff4a4a';const q=P(x+0.1,y,0.16);c.beginPath();c.arc(q[0],q[1],R*0.004,0,7);c.fill();}};
Object.assign(RC_THEMES['Retro-Future'],{
 keepTree:()=>false,
 extra:(K)=>{const L=K.L;if(!L._rfh){const cand=L.trees.filter(t=>rcPip(t.p,L.hole)).map(t=>t.p).concat([[0.5,-0.3],[-0.55,-0.1],[0.25,0.28],[-0.2,0.35]]);const pick=[];const far=(p)=>[L.station,L.building,...L.towers].every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>0.34)&&pick.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>0.3)&&rcPip(p,L.hole)&&rcDist(p,L.hole)>0.12;cand.sort((a,b)=>a[1]-b[1]);cand.forEach(p=>{if(pick.length<6&&far(p))pick.push(p);});L._rfh=pick;}
  const cols=['#f08a3a','#2f9bd8','#ffd23f','#e8508f','#5ac86a','#f08a3a'];L._rfh.forEach((p,i)=>K.add(p[1]+0.02,()=>rfHouse(K,p[0],p[1],i%3,cols[i%6])));}});

RC_THEMES['Caribbean'].clear=[['b',0.2]];

/* ===== revision 4: Americana camp, Jurassic T-rex habitat, Egypt, Greece ===== */
/* correct classical temple: stylobate, cella, peristyle columns, entablature, gabled roof (ridge along x, pediment on the right) */
H.temple=(K,x,y,o)=>{o=Object.assign({w:0.46,d:0.26,h:0.14,wall:'#f4efe2',roof:'#c9654a',rise:0.07,n:6,nd:4,col:'#f6f1e4',cella:null,rt:'gable',cap:'#e8e0cc'},o);const R=K.R,c=K.ctx,sh=K.sh;
  K.shadow(x+0.06,y+0.04,o.w*0.9,o.d*0.4,0.24);
  K.blk(x,y,o.w+0.07,o.d+0.06,0.022,{wall:sh(o.wall,-0.05),top:sh(o.wall,0.1),shadow:false});K.blk(x,y,o.w+0.04,o.d+0.035,0.012,{wall:sh(o.wall,-0.09),z0:0.022,top:sh(o.wall,0.1),shadow:false});
  const z0=0.034,ex0=x-o.w/2+0.012,ex1=x+o.w/2-0.012,yf=y+o.d/2-0.012,yb=y-o.d/2+0.012;
  const cb=K.blk(x,y,o.w-0.06,o.d-0.06,o.h,{wall:o.cella||sh(o.wall,-0.14),z0,shadow:false,stroke:sh(o.wall,-0.5)});
  /* cella door */
  K.arch(cb,0.5,z0,0.04,o.h*0.6,'#2a2018','rgba(0,0,0,.3)');
  const col=(xx,yy,r)=>{const bx=xx-(yy-y)*0.4;K.cyl(bx,yy,z0,z0+o.h,r||0.0085,o.col);const t=K.sc(bx,yy,z0+o.h);c.fillStyle=o.cap;c.fillRect(t[0]-R*0.0125,t[1]-R*0.006,R*0.025,R*0.007);const b0=K.sc(bx,yy,z0);c.fillRect(b0[0]-R*0.0115,b0[1]-R*0.003,R*0.023,R*0.004);};
  /* right-hand side colonnade (back to front), then the front colonnade */
  for(let i=o.nd-2;i>=0;i--)col(ex1,yb+(yf-yb)*i/(o.nd-1));
  for(let i=0;i<o.n;i++)col(ex0+(ex1-ex0)*i/(o.n-1),yf);
  /* entablature */
  const eb=K.blk(x,y,o.w,o.d,0.028,{wall:o.wall,z0:z0+o.h,top:sh(o.wall,0.08),shadow:false,stroke:sh(o.wall,-0.5)});
  for(let i=0;i<Math.round(o.w/0.03);i++){const xx=eb.x0+0.01+i*0.03;K.line(eb.P(xx,eb.y1,z0+o.h+0.004),eb.P(xx,eb.y1,z0+o.h+0.02),sh(o.wall,-0.3),R*0.0022);}
  if(o.rt==='gable')K.gable(eb,o.rise,o.roof,{ov:0.022,endCol:sh(o.wall,-0.02)});
  else if(o.rt==='flare'){const P=eb.P,zt=z0+o.h+0.028;K.poly([P(eb.x0-0.014,eb.y1+0.014,zt+0.026),P(eb.x1+0.014,eb.y1+0.014,zt+0.026),P(eb.x1+0.014,eb.y1+0.014,zt),P(eb.x0,eb.y1,zt)],o.wall,sh(o.wall,-0.5),R*0.003);K.poly([P(eb.x1+0.014,eb.y1+0.014,zt+0.026),P(eb.x1+0.014,eb.y0,zt+0.026),P(eb.x1+0.014,eb.y0,zt),P(eb.x1+0.014,eb.y1+0.014,zt)],sh(o.wall,-0.2),sh(o.wall,-0.5),R*0.003);K.poly([P(eb.x0-0.014,eb.y0,zt+0.026),P(eb.x1+0.014,eb.y0,zt+0.026),P(eb.x1+0.014,eb.y1+0.014,zt+0.026),P(eb.x0-0.014,eb.y1+0.014,zt+0.026)],sh(o.wall,0.1),sh(o.wall,-0.5),R*0.003);}
  return cb;};
/* tapered pylon tower (Egypt) */
const pylon=(K,x,y,w,d,h,wall)=>{const P=K.P(x,y),x0=x-w/2,x1=x+w/2,y1=y+d/2,y0=y-d/2,i=0.014,sh=K.sh,R=K.R,c=K.ctx;K.shadow(x+0.03,y+0.03,w,d*0.5,0.2);
  K.poly([P(x0,y1,0),P(x1,y1,0),P(x1-i,y1-0.008,h),P(x0+i,y1-0.008,h)],wall,sh(wall,-0.5),R*0.004);K.poly([P(x1,y1,0),P(x1,y0,0),P(x1-i,y0+0.008,h),P(x1-i,y1-0.008,h)],sh(wall,-0.2),sh(wall,-0.5),R*0.004);
  K.poly([P(x0+i-0.008,y1,h),P(x1-i+0.008,y1,h),P(x1-i+0.008,y1,h+0.014),P(x0+i-0.008,y1,h+0.014)],sh(wall,0.08),sh(wall,-0.5),R*0.003);K.poly([P(x1-i+0.008,y1,h),P(x1-i+0.008,y0,h),P(x1-i+0.008,y0,h+0.014),P(x1-i+0.008,y1,h+0.014)],sh(wall,-0.12),sh(wall,-0.5),R*0.003);
  K.poly([P(x0+i-0.008,y0,h+0.014),P(x1-i+0.008,y0,h+0.014),P(x1-i+0.008,y1,h+0.014),P(x0+i-0.008,y1,h+0.014)],sh(wall,0.12),sh(wall,-0.5),R*0.003);
  /* relief panels and a flagpole niche (no lettering) */
  [0.3,0.62].forEach(z=>{const zz=z*h;K.poly([P(x0+0.025,y1,zz),P(x1-0.025,y1,zz),P(x1-0.025,y1,zz+h*0.18),P(x0+0.025,y1,zz+h*0.18)],sh(wall,-0.08),sh(wall,-0.3),R*0.002);});
  K.line(P(x0+0.012,y1,0.01),P(x0+0.012,y1,h-0.01),sh(wall,-0.35),R*0.003);};
Object.assign(RC_THEMES['Ancient Egypt'],{keyFront:true,preShadow:true,
 station:(K,x,y)=>{const R=K.R,c=K.ctx,wall='#e0c690';K.blk(x,y,0.14,0.14,0.085,{wall:sh2(wall,-0.04),shadow:false,top:S_(wall,0.1)});
   const g=K.blk(x,y,0.15,0.12,0.0,{wall,shadow:false});
   K.blk(x,y,0.15,0.13,0.085,{wall:S_(wall,-0.04),shadow:false,top:S_(wall,0.1)});K.arch({P:K.P(x,y),x0:x-0.035,w:0.07,y1:y+0.065},0.5,0,0.07,0.07,'#1c1610','#8a6a3a');
   pylon(K,x-0.15,y,0.11,0.12,0.15,wall);pylon(K,x+0.15,y,0.11,0.12,0.15,wall);
   [x-0.15,x+0.15].forEach(xx=>{const p=K.sc(xx-(0.06)*0.4,y+0.06,0.0),q=K.sc(xx-(0.06)*0.4,y+0.06,0.2);K.line(K.sc(xx-0.024,y+0.065,0.0),K.sc(xx-0.024,y+0.065,0.2),'#6a4a2a',R*0.004);K.poly([K.sc(xx-0.024,y+0.065,0.2),K.sc(xx+0.02,y+0.065,0.19),K.sc(xx-0.024,y+0.065,0.175)],'#2a6a9a');});},
 main:(K,x,y)=>H.temple(K,x,y,{w:0.46,d:0.28,h:0.15,wall:'#ead6a4',cella:'#c8aa74',n:6,nd:4,col:'#e8d09a',cap:'#d8bc84',rt:'flare'})});
function sh2(a,b){return rcShade(a,b);}
/* ---- GREECE ---- */
Object.assign(RC_THEMES['Ancient Greece'],{keyFront:true,preShadow:true,
 station:(K,x,y)=>H.temple(K,x,y,{w:0.38,d:0.2,h:0.09,wall:'#f6f1e4',cella:'#e8e0cc',roof:'#c9654a',rise:0.05,n:5,nd:3}),
 main:(K,x,y)=>H.temple(K,x,y,{w:0.5,d:0.3,h:0.15,wall:'#f6f1e4',cella:'#e8e0cc',roof:'#c9654a',rise:0.075,n:8,nd:4}),
 left:(K,x,y)=>RC_THEMES['Ancient Greece']._tholos(K,x,y)});
RC_THEMES['Ancient Greece']._tholos=(K,x,y)=>{K.shadow(x+0.05,y+0.04,0.16,0.07,0.22);K.cyl(x,y,0,0.024,0.095,'#eee6d2');K.cyl(x,y,0.024,0.04,0.085,'#f6f1e4');const n=8;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(Math.sin(a)<-0.2)continue;K.cyl(x+Math.cos(a)*0.07,y+Math.sin(a)*0.07,0.04,0.17,0.0085,'#f6f1e4');}K.cyl(x,y,0.17,0.185,0.085,'#eee6d2');K.cone(x,y,0.185,0.09,0.09,'#c9654a');K.line(K.sc(x,y,0.275),K.sc(x,y,0.3),'#c9a63a',K.R*0.004);};

/* ---- AMERICANA: native American camp ---- */
const tipi=(K,x,y,r,h,hide,band,band2)=>{const R=K.R,c=K.ctx,sh=K.sh,b=K.sc(x,y);K.shadow(x+0.03,y+0.02,r*1.6,r*0.55,0.2);
  /* crossed pole tips */
  [[-0.35,-1],[-0.12,-1.08],[0.12,-1.05],[0.36,-0.98]].forEach(o=>K.line([b[0]+o[0]*r*0.15*R/R*R*0+b[0]*0+ (o[0]*r*R*0.1),b[1]-h*R*0.96],[b[0]+o[0]*r*R*0.5,b[1]-h*R-r*R*0.45+0],'#5a3a22',R*0.005));
  const g=c.createLinearGradient(b[0]-r*R,0,b[0]+r*R,0);g.addColorStop(0,sh(hide,0.18));g.addColorStop(0.55,hide);g.addColorStop(1,sh(hide,-0.38));
  c.fillStyle=g;c.strokeStyle=sh(hide,-0.5);c.lineWidth=R*0.004;c.beginPath();c.moveTo(b[0]-r*R,b[1]);c.lineTo(b[0]-r*R*0.07,b[1]-h*R);c.lineTo(b[0]+r*R*0.07,b[1]-h*R);c.lineTo(b[0]+r*R,b[1]);c.ellipse(b[0],b[1],r*R,r*R*0.46,0,0,Math.PI);c.closePath();c.fill();c.stroke();
  /* smoke flaps */
  c.fillStyle=sh(hide,-0.15);c.beginPath();c.moveTo(b[0]-r*R*0.07,b[1]-h*R);c.lineTo(b[0]-r*R*0.3,b[1]-h*R-r*R*0.35);c.lineTo(b[0]-r*R*0.02,b[1]-h*R-r*R*0.04);c.fill();c.beginPath();c.moveTo(b[0]+r*R*0.07,b[1]-h*R);c.lineTo(b[0]+r*R*0.3,b[1]-h*R-r*R*0.35);c.lineTo(b[0]+r*R*0.02,b[1]-h*R-r*R*0.04);c.fill();
  /* painted band of triangles and a stripe near the hem */
  const arc=(t,hh)=>[b[0]+Math.cos(t)*r*R*(1-hh),b[1]+Math.sin(t)*r*R*0.46*(1-hh)-h*R*hh];
  c.fillStyle=band;for(let i=0;i<9;i++){const t0=Math.PI*(i/9),t1=Math.PI*((i+1)/9),tm=(t0+t1)/2,A=arc(t0,0.04),B=arc(t1,0.04),C=arc(tm,0.3);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(C[0],C[1]);c.closePath();c.fill();}
  c.strokeStyle=band2;c.lineWidth=R*0.006;c.beginPath();for(let i=0;i<=24;i++){const A=arc(Math.PI*i/24,0.36+(i%2?0.02:0));i?c.lineTo(A[0],A[1]):c.moveTo(A[0],A[1]);}c.stroke();
  /* door flap */
  const dw=r*R*0.3,dh=h*R*0.42;c.fillStyle='#2a1a10';c.beginPath();c.moveTo(b[0]-dw*0.6+ r*R*0.05,b[1]+r*R*0.44);c.lineTo(b[0]+dw*0.6+r*R*0.05,b[1]+r*R*0.44);c.lineTo(b[0]+r*R*0.05,b[1]+r*R*0.44-dh);c.closePath();c.fill();c.strokeStyle='#5a3a22';c.lineWidth=R*0.003;c.stroke();};
Object.assign(RC_THEMES['Americana'],{keyFront:true,preShadow:false,
 main:(K,x,y)=>{const R=K.R,c=K.ctx,sh=K.sh;K.shadow(x+0.05,y+0.04,0.42,0.14,0.2);
  /* packed-earth circle of the camp */
  const b=K.sc(x,y+0.02);c.fillStyle='rgba(190,150,100,.55)';c.beginPath();c.ellipse(b[0],b[1],R*0.38,R*0.14,0,0,7);c.fill();
  /* drying rack (behind) */
  const rk=[[x+0.27,y-0.03],[x+0.17,y-0.02]];rk.forEach(p=>{const q=K.sc(p[0],p[1]);K.line([q[0]-R*0.012,q[1]],[q[0],q[1]-R*0.1],'#6a4a2a',R*0.005);K.line([q[0]+R*0.012,q[1]],[q[0],q[1]-R*0.1],'#6a4a2a',R*0.005);});const r0=K.sc(rk[0][0],rk[0][1]),r1=K.sc(rk[1][0],rk[1][1]);K.line([r0[0],r0[1]-R*0.09],[r1[0],r1[1]-R*0.09],'#6a4a2a',R*0.005);[0.25,0.5,0.75].forEach(f=>{const px=r0[0]+(r1[0]-r0[0])*f,py=r0[1]+(r1[1]-r0[1])*f-R*0.09;K.poly([[px-R*0.01,py],[px+R*0.01,py],[px+R*0.012,py+R*0.05],[px-R*0.012,py+R*0.05]],['#c89a62','#a8723e','#d8b484'][Math.round(f*4)%3],'#6a4a2a',R*0.002);});
  /* tipis, back to front */
  [[-0.04,-0.05,0.1,0.29,'#eadcb8','#c8442a','#2a7a8a'],[-0.22,0.0,0.082,0.22,'#dcc89a','#2a7a8a','#c8442a'],[0.14,0.0,0.085,0.23,'#f0e4c4','#d8902a','#8a2a22']].forEach(t=>K.add&&0);
  const T=[[-0.04,-0.05,0.1,0.29,'#eadcb8','#c8442a','#2a7a8a'],[-0.22,0.0,0.082,0.22,'#dcc89a','#2a7a8a','#c8442a'],[0.14,0.0,0.085,0.23,'#f0e4c4','#d8902a','#8a2a22'],[-0.12,0.12,0.06,0.16,'#e4d2a6','#8a2a22','#d8902a'],[0.2,0.12,0.058,0.15,'#d8c090','#2a7a8a','#d8902a']];
  T.sort((a,b)=>a[1]-b[1]);const fireDone=false;
  T.forEach((t,i)=>{if(!fireDone&&t[1]>0.06&&!K._fd){K._fd=1;} tipi(K,x+t[0],y+t[1],t[2],t[3],t[4],t[5],t[6]);if(t[1]>0.06&&t===T[3]){}});K._fd=0;
  /* fire ring with logs and flames in the middle foreground */
  const f=K.sc(x+0.04,y+0.13);c.fillStyle='#4a3a30';for(let i=0;i<9;i++){const a=i/9*Math.PI*2;c.beginPath();c.ellipse(f[0]+Math.cos(a)*R*0.034,f[1]+Math.sin(a)*R*0.016,R*0.007,R*0.005,0,0,7);c.fill();}c.fillStyle='#2a1c14';c.beginPath();c.ellipse(f[0],f[1],R*0.024,R*0.011,0,0,7);c.fill();K.line([f[0]-R*0.02,f[1]+R*0.004],[f[0]+R*0.02,f[1]-R*0.004],'#5a3a22',R*0.006);K.line([f[0]-R*0.015,f[1]-R*0.006],[f[0]+R*0.015,f[1]+R*0.006],'#6a4428',R*0.006);H.flame(K,[f[0],f[1]],R*0.02);
  /* birchbark canoe and baskets */
  const cn=K.sc(x-0.28,y+0.14);c.fillStyle='#d8b484';c.strokeStyle='#6a4a2a';c.lineWidth=R*0.003;c.beginPath();c.moveTo(cn[0]-R*0.06,cn[1]-R*0.012);c.quadraticCurveTo(cn[0],cn[1]+R*0.03,cn[0]+R*0.06,cn[1]-R*0.012);c.quadraticCurveTo(cn[0],cn[1]-R*0.004,cn[0]-R*0.06,cn[1]-R*0.012);c.fill();c.stroke();
  [[0.0,0.17],[0.32,0.1]].forEach(o=>{const q=K.sc(x+o[0],y+o[1]);c.fillStyle='#b8844a';c.beginPath();c.ellipse(q[0],q[1],R*0.014,R*0.008,0,0,7);c.fill();c.fillRect(q[0]-R*0.014,q[1]-R*0.018,R*0.028,R*0.018);c.fillStyle='#8a5a2a';c.beginPath();c.ellipse(q[0],q[1]-R*0.018,R*0.014,R*0.006,0,0,7);c.fill();c.strokeStyle='#6a4428';c.lineWidth=R*0.002;c.strokeRect(q[0]-R*0.014,q[1]-R*0.018,R*0.028,R*0.018);});}});

/* ---- JURASSIC: T-rex habitat ---- */
const trex=(K,bx,by,s)=>{const R=K.R,c=K.ctx,sh=K.sh,X=v=>bx+v*s*R,Y=v=>by+v*s*R;
  const body='#8a7a3e',belly='#e0d0a0',dark='#4a3e1c',stripe='#3a2c14';
  /* far leg, then tail, torso, near leg, arm, neck and head */
  c.fillStyle=sh(body,-0.35);c.beginPath();c.moveTo(X(0.0),Y(-0.15));c.lineTo(X(0.07),Y(-0.15));c.lineTo(X(0.06),Y(-0.07));c.lineTo(X(0.075),Y(-0.012));c.lineTo(X(0.15),Y(-0.005));c.lineTo(X(0.145),Y(0.01));c.lineTo(X(0.04),Y(0.012));c.lineTo(X(0.03),Y(-0.07));c.closePath();c.fill();
  const tg=c.createLinearGradient(X(-0.3),0,X(0.1),0);tg.addColorStop(0,sh(body,-0.15));tg.addColorStop(1,body);
  c.fillStyle=tg;c.strokeStyle=dark;c.lineWidth=R*0.003;c.beginPath();c.moveTo(X(-0.36),Y(-0.12));c.quadraticCurveTo(X(-0.2),Y(-0.2),X(-0.04),Y(-0.255));c.lineTo(X(0.04),Y(-0.12));c.quadraticCurveTo(X(-0.15),Y(-0.1),X(-0.36),Y(-0.12));c.closePath();c.fill();c.stroke();
  const bg=c.createLinearGradient(0,Y(-0.32),0,Y(-0.1));bg.addColorStop(0,body);bg.addColorStop(0.6,sh(body,0.1));bg.addColorStop(1,belly);
  c.fillStyle=bg;c.beginPath();c.moveTo(X(-0.07),Y(-0.24));c.quadraticCurveTo(X(0.04),Y(-0.3),X(0.14),Y(-0.27));c.quadraticCurveTo(X(0.19),Y(-0.2),X(0.13),Y(-0.13));c.quadraticCurveTo(X(0.04),Y(-0.08),X(-0.06),Y(-0.12));c.quadraticCurveTo(X(-0.1),Y(-0.18),X(-0.07),Y(-0.24));c.closePath();c.fill();c.stroke();
  c.strokeStyle=stripe;c.lineWidth=R*0.005;[[-0.04,-0.26,-0.02,-0.2],[0.01,-0.285,0.03,-0.22],[0.06,-0.285,0.08,-0.22],[0.11,-0.265,0.12,-0.21],[-0.22,-0.17,-0.2,-0.13],[-0.14,-0.2,-0.12,-0.145]].forEach(q=>{c.beginPath();c.moveTo(X(q[0]),Y(q[1]));c.lineTo(X(q[2]),Y(q[3]));c.stroke();});
  /* near leg: thigh, shin, foot */
  c.fillStyle=body;c.strokeStyle=dark;c.lineWidth=R*0.003;c.beginPath();c.moveTo(X(-0.07),Y(-0.17));c.quadraticCurveTo(X(-0.05),Y(-0.08),X(-0.03),Y(-0.065));c.lineTo(X(-0.045),Y(-0.012));c.lineTo(X(-0.1),Y(-0.005));c.lineTo(X(-0.095),Y(0.012));c.lineTo(X(0.015),Y(0.014));c.lineTo(X(0.02),Y(-0.012));c.lineTo(X(0.01),Y(-0.07));c.quadraticCurveTo(X(0.09),Y(-0.09),X(0.08),Y(-0.17));c.closePath();c.fill();c.stroke();
  c.fillStyle='#e8e0c0';[[0.0,0.012],[-0.03,0.012],[-0.06,0.012]].forEach(q=>{c.beginPath();c.moveTo(X(q[0]),Y(q[1]));c.lineTo(X(q[0]+0.015),Y(q[1]+0.005));c.lineTo(X(q[0]-0.003),Y(q[1]-0.01));c.fill();});
  /* tiny arm */
  c.strokeStyle=sh(body,-0.2);c.lineWidth=R*0.006;c.beginPath();c.moveTo(X(0.14),Y(-0.2));c.lineTo(X(0.18),Y(-0.17));c.lineTo(X(0.2),Y(-0.18));c.stroke();
  /* neck and head with open jaws */
  c.fillStyle=body;c.strokeStyle=dark;c.lineWidth=R*0.003;c.beginPath();c.moveTo(X(0.11),Y(-0.27));c.quadraticCurveTo(X(0.16),Y(-0.32),X(0.16),Y(-0.36));c.lineTo(X(0.25),Y(-0.37));c.quadraticCurveTo(X(0.33),Y(-0.365),X(0.37),Y(-0.33));c.lineTo(X(0.37),Y(-0.315));c.lineTo(X(0.22),Y(-0.3));c.lineTo(X(0.17),Y(-0.24));c.closePath();c.fill();c.stroke();
  c.fillStyle='#4a1a18';c.beginPath();c.moveTo(X(0.22),Y(-0.3));c.lineTo(X(0.37),Y(-0.315));c.lineTo(X(0.34),Y(-0.28));c.lineTo(X(0.2),Y(-0.27));c.closePath();c.fill();
  c.fillStyle=sh(body,-0.1);c.beginPath();c.moveTo(X(0.19),Y(-0.27));c.lineTo(X(0.34),Y(-0.28));c.lineTo(X(0.33),Y(-0.255));c.lineTo(X(0.19),Y(-0.235));c.closePath();c.fill();c.stroke();
  c.fillStyle='#fff8e0';for(let i=0;i<7;i++){const t=0.24+i*0.021;c.beginPath();c.moveTo(X(t),Y(-0.302+i*0.0018));c.lineTo(X(t+0.008),Y(-0.302+i*0.0018));c.lineTo(X(t+0.004),Y(-0.285));c.fill();}for(let i=0;i<5;i++){const t=0.22+i*0.024;c.beginPath();c.moveTo(X(t),Y(-0.272));c.lineTo(X(t+0.008),Y(-0.272));c.lineTo(X(t+0.004),Y(-0.285));c.fill();}
  c.fillStyle='#f2c33a';c.beginPath();c.arc(X(0.25),Y(-0.345),R*0.0085*s,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.ellipse(X(0.252),Y(-0.345),R*0.0025*s,R*0.0065*s,0,0,7);c.fill();c.fillStyle=dark;c.beginPath();c.arc(X(0.35),Y(-0.325),R*0.0035*s,0,7);c.fill();
  c.strokeStyle=dark;c.lineWidth=R*0.004;c.beginPath();c.moveTo(X(0.23),Y(-0.36));c.lineTo(X(0.27),Y(-0.355));c.stroke();};
const trexGround=(K,x,y)=>{const R=K.R,c=K.ctx,sh=K.sh,b=K.sc(x,y);K.shadow(x+0.06,y+0.05,0.4,0.15,0.26);
  /* paddock ground, back rock wall and ferns */
  c.fillStyle='#a8a066';c.strokeStyle='#5a5030';c.lineWidth=R*0.004;c.beginPath();c.ellipse(b[0],b[1],R*0.36,R*0.16,0,0,7);c.fill();c.stroke();c.fillStyle='#6a5a3c';c.beginPath();c.ellipse(b[0]+R*0.02,b[1]+R*0.01,R*0.3,R*0.12,0,0,7);c.fill();
  c.fillStyle='#7a6a48';c.beginPath();c.ellipse(b[0],b[1]+R*0.005,R*0.31,R*0.125,0,0,7);c.fill();
  /* mud wallows and a ring of low boulders along the back of the paddock */
  c.fillStyle='rgba(70,56,34,.55)';[[-0.12,0.05,0.07],[0.17,0.02,0.05]].forEach(o=>{c.beginPath();c.ellipse(b[0]+o[0]*R,b[1]+o[1]*R,o[2]*R,o[2]*R*0.35,0,0,7);c.fill();});
  for(let i=0;i<9;i++){const a=Math.PI*(1.08+0.84*i/8),p=[b[0]+Math.cos(a)*R*0.33,b[1]+Math.sin(a)*R*0.135],r=R*(0.03+0.012*((i*5)%3));c.fillStyle=['#8a7a62','#7a6c58','#9a8a70'][i%3];c.strokeStyle='#3a3224';c.lineWidth=R*0.003;c.beginPath();c.ellipse(p[0],p[1],r,r*0.7,0,Math.PI,0);c.lineTo(p[0]+r,p[1]+r*0.15);c.lineTo(p[0]-r,p[1]+r*0.15);c.closePath();c.fill();c.stroke();}
  [[-0.3,-0.02],[0.3,-0.01],[-0.12,-0.06],[0.22,-0.05]].forEach(o=>RC_TREEFN.cycad({ctx:c,R,poly:K.poly,sh},[b[0]+o[0]*R,b[1]+o[1]*R],R*0.035,0.4,{}));
};
const trexFront=(K,x,y)=>{const R=K.R,c=K.ctx,sh=K.sh,b=K.sc(x,y);
  /* tall perimeter fence in front: concrete posts, cables, insulators */
  const fp=[];for(let i=0;i<=12;i++){const t=Math.PI*(0.0+i/12);fp.push([x+Math.cos(t)*0.32,y+Math.sin(t)*0.1+0.03]);}
  c.lineCap='round';const pts=fp.map(p=>K.sc(p[0],p[1]));
  [0.03,0.075,0.12].forEach(z=>{c.strokeStyle='rgba(60,60,66,.9)';c.lineWidth=R*0.0025;c.beginPath();fp.forEach((p,i)=>{const q=K.sc(p[0],p[1],z);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);});c.stroke();});
  pts.forEach((q,i)=>{const top=[q[0],q[1]-R*0.14];K.line(q,top,'#b8b8b0',R*0.009);K.line(q,top,'#d8d8d0',R*0.004);c.fillStyle='#f2c33a';c.beginPath();c.arc(top[0],top[1],R*0.006,0,7);c.fill();});
  /* gate with warning stripes, a red beacon, an observation hut and a pylon */
  const gq=K.sc(x,y+0.135);c.fillStyle='#e8c84a';c.fillRect(gq[0]-R*0.05,gq[1]-R*0.12,R*0.1,R*0.12);c.strokeStyle='#2a2a2a';c.lineWidth=R*0.003;c.strokeRect(gq[0]-R*0.05,gq[1]-R*0.12,R*0.1,R*0.12);c.fillStyle='#2a2a2a';for(let i=0;i<5;i++){c.beginPath();c.moveTo(gq[0]-R*0.05+i*R*0.02,gq[1]);c.lineTo(gq[0]-R*0.05+i*R*0.02+R*0.01,gq[1]);c.lineTo(gq[0]-R*0.05+i*R*0.02+R*0.02,gq[1]-R*0.12);c.lineTo(gq[0]-R*0.05+i*R*0.02+R*0.01,gq[1]-R*0.12);c.fill();}c.fillStyle='#ff3a2a';c.beginPath();c.arc(gq[0],gq[1]-R*0.14,R*0.008,0,7);c.fill();c.save();c.globalAlpha=0.3;c.beginPath();c.arc(gq[0],gq[1]-R*0.14,R*0.025,0,7);c.fill();c.restore();
  const hb=K.blk(x-0.31,y+0.1,0.1,0.07,0.07,{wall:'#d8d0b8',shadow:false,stroke:'#6a644a'});K.win(hb,0.5,0.03,0.05,0.025,'#ffe9a8','#4a4a40');K.poly([hb.P(hb.x0-0.01,hb.y1+0.015,0.07),hb.P(hb.x1+0.01,hb.y1+0.015,0.07),hb.P(hb.x1+0.01,hb.y0,0.09),hb.P(hb.x0-0.01,hb.y0,0.09)],'#3a7a4a','#1e4a2a',R*0.003);
  H.mast(K,x+0.34,y+0.04,0,0.3,'#9aa4a8',0.022);[0.22,0.28].forEach(z=>{const a=K.sc(x+0.34,y+0.04,z);K.line([a[0]-R*0.03,a[1]],[a[0]+R*0.03,a[1]],'#9aa4a8',R*0.004);c.fillStyle='#f4f4f4';[-0.03,0.03].forEach(o=>{c.beginPath();c.arc(a[0]+o*R,a[1]+R*0.006,R*0.004,0,7);c.fill();});});};
Object.assign(RC_THEMES['Jurassic Island'],{keyFront:true,preShadow:false,main:(K,x,y)=>trexFront(K,x,y)});

RC_THEMES['Jurassic Island'].clear=[['b',0.36]];RC_THEMES['Americana'].clear=[['b',0.2]];

/* ===== revision 5: TIKI — strata waterfall (right), carved volcanic head with spears (middle), Jungle-Navigation trading post (left) ===== */
const TIKI_T0=K=>{if(K._t0)return K._t0;const L=K.L,t=L.towers[0];let b=null,bd=1e9;L.path.forEach(p=>{const d=Math.hypot(p[0]-t[0],p[1]-t[1]);if(d<bd){bd=d;b=p;}});return K._t0=b;};
const tikiFace=(K,fx,fy,fw,fh,fs)=>{const R=K.R,c=K.ctx;
  const fg=c.createLinearGradient(fx-fw,0,fx+fw,0);fg.addColorStop(0,'#5a5046');fg.addColorStop(0.5,'#3a332c');fg.addColorStop(1,'#1c1814');
  c.fillStyle=fg;c.strokeStyle='#100c08';c.lineWidth=R*0.003;c.beginPath();c.moveTo(fx-fw*1.1,fy-fh*0.95);c.lineTo(fx+fw*1.1,fy-fh*0.95);c.lineTo(fx+fw*1.0,fy+fh*0.35);c.quadraticCurveTo(fx+fw*0.7,fy+fh*1.05,fx,fy+fh*1.08);c.quadraticCurveTo(fx-fw*0.7,fy+fh*1.05,fx-fw*1.0,fy+fh*0.35);c.closePath();c.fill();c.stroke();
  c.fillStyle='#1c1814';c.beginPath();c.moveTo(fx-fw*1.0,fy-fh*0.42);c.lineTo(fx,fy-fh*0.25);c.lineTo(fx+fw*1.0,fy-fh*0.42);c.lineTo(fx+fw*1.0,fy-fh*0.68);c.lineTo(fx,fy-fh*0.5);c.lineTo(fx-fw*1.0,fy-fh*0.68);c.closePath();c.fill();
  [-1,1].forEach(d=>{const ex=fx+d*fw*0.5,ey=fy-fh*0.12;c.fillStyle='#0a0604';c.beginPath();c.ellipse(ex,ey,fw*0.27,fh*0.17,d*0.2,0,7);c.fill();c.save();c.globalAlpha=0.55;c.fillStyle='#ff7a1a';c.beginPath();c.ellipse(ex,ey,fw*0.32,fh*0.21,0,0,7);c.fill();c.restore();H.flame(K,[ex,ey+fh*0.1],R*fs*1.6);c.fillStyle='#fff2b0';c.beginPath();c.ellipse(ex,ey,fw*0.08,fh*0.06,0,0,7);c.fill();});
  c.fillStyle='#4a4238';c.beginPath();c.moveTo(fx,fy-fh*0.1);c.lineTo(fx+fw*0.22,fy+fh*0.42);c.lineTo(fx-fw*0.22,fy+fh*0.42);c.closePath();c.fill();c.strokeStyle='#100c08';c.stroke();
  const my=fy+fh*0.7;c.fillStyle='#0a0604';c.beginPath();c.moveTo(fx-fw*0.62,my-fh*0.1);c.quadraticCurveTo(fx,my-fh*0.2,fx+fw*0.62,my-fh*0.1);c.lineTo(fx+fw*0.55,my+fh*0.14);c.quadraticCurveTo(fx,my+fh*0.28,fx-fw*0.55,my+fh*0.14);c.closePath();c.fill();c.stroke();
  c.save();c.globalAlpha=0.6;c.fillStyle='#ff7a1a';c.beginPath();c.ellipse(fx,my,fw*0.6,fh*0.2,0,0,7);c.fill();c.restore();[-0.36,-0.12,0.12,0.36].forEach((o,i)=>H.flame(K,[fx+o*fw*1.4,my+fh*0.12],R*fs*(i%3==1?1.7:1.3)));
  c.fillStyle='#d8cdb4';for(let i=0;i<5;i++){const tx=fx-fw*0.5+i*fw*0.25;c.fillRect(tx-fw*0.05,my-fh*0.11,fw*0.1,fh*0.075);c.fillRect(tx-fw*0.05,my+fh*0.07,fw*0.1,fh*0.06);}
  c.strokeStyle='#6a5a48';c.lineWidth=R*0.0022;[-1,1].forEach(d=>{c.beginPath();c.arc(fx+d*fw*0.82,fy+fh*0.5,R*0.008,0,Math.PI*1.7);c.stroke();c.fillStyle='#2a241e';c.beginPath();c.ellipse(fx+d*fw*1.18,fy+fh*0.05,fw*0.14,fh*0.3,0,0,7);c.fill();});};
const spear=(K,x,y,h,lean)=>{const R=K.R,c=K.ctx,b=K.sc(x,y),t=[b[0]+lean*R,b[1]-h*R];
  c.fillStyle='rgba(20,30,15,.3)';c.beginPath();c.ellipse(b[0]+R*0.01,b[1]+R*0.003,R*0.012,R*0.005,0,0,7);c.fill();
  K.line(b,t,'#3a2414',R*0.0075);K.line(b,t,'#6a4428',R*0.0035);
  const ang=Math.atan2(t[1]-b[1],t[0]-b[0]),ux=Math.cos(ang),uy=Math.sin(ang),nx=-uy,ny=ux,tip=[t[0]+ux*R*0.055,t[1]+uy*R*0.055];
  c.fillStyle='#d8d8d0';c.strokeStyle='#4a4a48';c.lineWidth=R*0.0018;c.beginPath();c.moveTo(t[0]+nx*R*0.012,t[1]+ny*R*0.012);c.lineTo(t[0]+ux*R*0.02+nx*R*0.015,t[1]+uy*R*0.02+ny*R*0.015);c.lineTo(tip[0],tip[1]);c.lineTo(t[0]+ux*R*0.02-nx*R*0.015,t[1]+uy*R*0.02-ny*R*0.015);c.lineTo(t[0]-nx*R*0.012,t[1]-ny*R*0.012);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=R*0.0015;c.beginPath();c.moveTo(t[0],t[1]);c.lineTo(tip[0],tip[1]);c.stroke();
  K.line([t[0]-nx*R*0.009,t[1]-ny*R*0.009],[t[0]+nx*R*0.009,t[1]+ny*R*0.009],'#a8302a',R*0.006);
  [['#c8302a',-1],['#f0e6d0',1]].forEach(f=>{const q=[t[0]-ux*R*0.012,t[1]-uy*R*0.012];c.strokeStyle=f[0];c.lineWidth=R*0.004;c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[0]+f[1]*R*0.014,q[1]+R*0.02,q[0]+f[1]*R*0.008,q[1]+R*0.036);c.stroke();});};
const stake=(K,x,y,h)=>{const R=K.R,c=K.ctx,b=K.sc(x,y);c.fillStyle='#4a3220';c.strokeStyle='#241408';c.lineWidth=R*0.002;c.beginPath();c.moveTo(b[0]-R*0.006,b[1]);c.lineTo(b[0]-R*0.006,b[1]-h*R);c.lineTo(b[0],b[1]-h*R-R*0.022);c.lineTo(b[0]+R*0.006,b[1]-h*R);c.lineTo(b[0]+R*0.006,b[1]);c.closePath();c.fill();c.stroke();};
const tikiHead=(K,x,y)=>{const R=K.R,c=K.ctx,sh=K.sh,b=K.sc(x,y);K.shadow(x+0.06,y+0.04,0.3,0.1,0.26);
  /* scorched ground */
  c.fillStyle='rgba(40,28,20,.55)';c.beginPath();c.ellipse(b[0],b[1]+R*0.01,R*0.27,R*0.085,0,0,7);c.fill();
  /* black volcanic crag, jagged like charred bark */
  const g=c.createLinearGradient(b[0]-R*0.2,0,b[0]+R*0.2,0);g.addColorStop(0,'#5a4e42');g.addColorStop(0.45,'#2e2620');g.addColorStop(1,'#120e0a');
  const pts=[[-0.2,0.01],[-0.19,-0.06],[-0.15,-0.11],[-0.18,-0.2],[-0.11,-0.2],[-0.13,-0.3],[-0.07,-0.26],[-0.04,-0.38],[0.01,-0.3],[0.05,-0.4],[0.09,-0.29],[0.14,-0.32],[0.13,-0.2],[0.19,-0.18],[0.17,-0.08],[0.2,0.01]];
  c.fillStyle=g;c.strokeStyle='#0a0705';c.lineWidth=R*0.004;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(b[0]+p[0]*R,b[1]+p[1]*R):c.moveTo(b[0]+p[0]*R,b[1]+p[1]*R));c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(120,100,80,.35)';c.lineWidth=R*0.002;[[-0.16,-0.04,-0.13,-0.18],[0.15,-0.05,0.12,-0.17],[-0.1,-0.22,-0.06,-0.3],[0.08,-0.2,0.07,-0.32]].forEach(s=>{c.beginPath();c.moveTo(b[0]+s[0]*R,b[1]+s[1]*R);c.lineTo(b[0]+s[2]*R,b[1]+s[3]*R);c.stroke();});
  /* glowing fissures */
  c.strokeStyle='#ff8a2a';c.lineWidth=R*0.003;[[-0.17,-0.07,-0.14,-0.13,-0.16,-0.18],[0.16,-0.06,0.13,-0.11,0.15,-0.16]].forEach(s=>{c.beginPath();c.moveTo(b[0]+s[0]*R,b[1]+s[1]*R);c.lineTo(b[0]+s[2]*R,b[1]+s[3]*R);c.lineTo(b[0]+s[4]*R,b[1]+s[5]*R);c.stroke();});
  [[-0.165,-0.12],[0.145,-0.1]].forEach(o=>H.flame(K,[b[0]+o[0]*R,b[1]+o[1]*R],R*0.015));
  tikiFace(K,b[0],b[1]-R*0.17,R*0.085,R*0.115,0.0085);
  /* fire bowls and flames licking the base rocks */
  [-0.15,0.15].forEach(o=>{const p=[b[0]+o*R,b[1]+R*0.01];c.fillStyle='#2a241e';c.beginPath();c.ellipse(p[0],p[1],R*0.02,R*0.009,0,0,7);c.fill();H.flame(K,[p[0],p[1]-R*0.002],R*0.013);});
  /* spiked spears planted around the shrine, and a row of sharpened stakes in front */
  [[-0.27,0.0,0.26,-0.02],[-0.22,0.1,0.21,0.012],[0.25,0.01,0.28,0.02],[0.21,0.1,0.22,-0.012],[-0.3,0.08,0.19,-0.03],[0.31,0.09,0.18,0.03]].forEach(s=>spear(K,x+s[0],y+s[1],s[2],s[3]));
  [-0.09,-0.045,0,0.045,0.09].forEach((o,i)=>stake(K,x+o,y+0.16,0.05+(i%2)*0.012));};
Object.assign(RC_THEMES['Tiki'],{keyFront:true,preShadow:true,clear:[[0,0.26],['b',0.3],[1,0.24]],main:tikiHead});

/* ---- Jungle-Navigation style trading post (left) ---- */
const tradingPost=(K,x,y)=>{const R=K.R,c=K.ctx,sh=K.sh,T0=TIKI_T0(K),dx=T0[0]-x,dy=T0[1]-y,dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,px=-uy,py=ux;
  const net=(a,b,col)=>{c.strokeStyle=col||'rgba(120,120,100,.8)';c.lineWidth=R*0.0018;const n=6;for(let i=0;i<=n;i++){const t=i/n;c.beginPath();c.moveTo(a[0]+(b[0]-a[0])*t,a[1]);c.lineTo(a[0]+(b[0]-a[0])*t-R*0.01,b[1]);c.stroke();}for(let j=1;j<4;j++){const t=j/4;c.beginPath();c.moveTo(a[0]+(b[0]-a[0])*0-R*0.002*j,a[1]+(b[1]-a[1])*t);c.lineTo(b[0],a[1]+(b[1]-a[1])*t);c.stroke();}};
  const floatBall=(p,r,col)=>{c.fillStyle=sh(col,-0.2);c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();const g=c.createRadialGradient(p[0]-r*0.3,p[1]-r*0.3,r*0.1,p[0],p[1],r);g.addColorStop(0,sh(col,0.45));g.addColorStop(1,sh(col,-0.25));c.fillStyle=g;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();c.strokeStyle='rgba(60,50,40,.7)';c.lineWidth=R*0.0015;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(p[0]+i*r*0.6,p[1]-r*0.9);c.lineTo(p[0]+i*r*0.6,p[1]+r*0.9);c.stroke();c.beginPath();c.moveTo(p[0]-r*0.9,p[1]+i*r*0.6);c.lineTo(p[0]+r*0.9,p[1]+i*r*0.6);c.stroke();}c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(p[0]-r*0.35,p[1]-r*0.35,r*0.18,0,7);c.fill();};
  K.shadow(x+0.05,y+0.04,0.3,0.1,0.24);
  /* plank dock reaching toward the river with mossy pilings */
  const dk=[[x+px*0.07,y+py*0.07],[x+ux*0.24+px*0.07,y+uy*0.24+py*0.07],[x+ux*0.24-px*0.07,y+uy*0.24-py*0.07],[x-px*0.07,y-py*0.07]].map(p=>K.sc(p[0],p[1],0.016));
  K.poly(dk,'#8a6a42','#4a3220',R*0.003);for(let i=1;i<8;i++){const f=i/8,a=K.sc(x+ux*0.24*f+px*0.07,y+uy*0.24*f+py*0.07,0.016),b2=K.sc(x+ux*0.24*f-px*0.07,y+uy*0.24*f-py*0.07,0.016);K.line(a,b2,'#5a3a22',R*0.0025);}
  [[0.2,1],[0.2,-1],[0.08,1],[0.08,-1]].forEach(o=>{const p=K.sc(x+ux*o[0]+px*0.075*o[1],y+uy*o[0]+py*0.075*o[1],0.0),t=K.sc(x+ux*o[0]+px*0.075*o[1],y+uy*o[0]+py*0.075*o[1],0.075);c.fillStyle='#5a6a48';c.strokeStyle='#2a3a28';c.lineWidth=R*0.002;c.beginPath();c.moveTo(p[0]-R*0.011,p[1]);c.lineTo(p[0]-R*0.011,t[1]+R*0.01);c.lineTo(p[0]+R*0.011,t[1]-R*0.004);c.lineTo(p[0]+R*0.011,p[1]);c.closePath();c.fill();c.stroke();});
  const endp=K.sc(x+ux*0.2+px*0.075,y+uy*0.2+py*0.075,0.075);K.line(endp,[endp[0],endp[1]-R*0.04],'#3a3a40',R*0.004);K.lantern([endp[0],endp[1]-R*0.05],'#ffd36a');
  floatBall([K.sc(x+ux*0.2-px*0.075,y+uy*0.2-py*0.075,0.045)[0]-R*0.012,K.sc(x+ux*0.2-px*0.075,y+uy*0.2-py*0.075,0.045)[1]],R*0.016,'#b8302a');
  /* open-fronted bamboo stall: dark interior, counter, posts, shaggy thatch */
  const b=K.blk(x,y,0.26,0.15,0.15,{wall:'#2a2018',stroke:'#14100a',shadow:false}),P=b.P;
  c.fillStyle='rgba(255,200,110,.18)';const lq=P(x+0.02,b.y1,0.1);c.beginPath();c.arc(lq[0],lq[1],R*0.06,0,7);c.fill();
  [[-0.08,0.11,'#8a7a5a'],[-0.02,0.105,'#6a5a3a'],[0.05,0.11,'#7a6a4a']].forEach(o=>{const q=P(x+o[0],b.y1,o[1]);c.fillStyle=o[2];c.beginPath();c.ellipse(q[0],q[1],R*0.014,R*0.008,0,0,7);c.fill();c.fillStyle=sh(o[2],-0.3);c.beginPath();c.ellipse(q[0],q[1]+R*0.004,R*0.019,R*0.005,0,0,7);c.fill();});
  K.lantern(P(x+0.02,b.y1,0.1),'#ffd36a');K.lantern(P(x-0.1,b.y1,0.09),'#ffb340');
  [[-0.1,0.08,0.03,0.04,'#8a6a3a'],[0.08,0.08,0.035,0.045,'#6a5a3a'],[0.0,0.075,0.04,0.035,'#7a5a30']].forEach(o=>{K.poly([P(x+o[0],b.y1,o[1]),P(x+o[0]+o[2],b.y1,o[1]),P(x+o[0]+o[2],b.y1,o[1]+o[3]),P(x+o[0],b.y1,o[1]+o[3])],o[4],'#2a1c10',R*0.002);});
  /* counter with woven bamboo front */
  const cy=b.y1+0.05;K.poly([P(b.x0-0.01,cy,0.07),P(b.x1+0.01,cy,0.07),P(b.x1+0.01,b.y1,0.07),P(b.x0-0.01,b.y1,0.07)],'#b89a58','#5a4426',R*0.003);
  K.poly([P(b.x0-0.01,cy,0.0),P(b.x1+0.01,cy,0.0),P(b.x1+0.01,cy,0.07),P(b.x0-0.01,cy,0.07)],'#9a7c44','#5a4426',R*0.003);for(let i=0;i<=14;i++){const xx=b.x0-0.01+(b.w+0.02)*i/14;K.line(P(xx,cy,0.0),P(xx+0.02,cy,0.07),'#7a5c2c',R*0.0018);K.line(P(xx+0.02,cy,0.0),P(xx,cy,0.07),'#7a5c2c',R*0.0018);}
  K.poly([P(b.x1+0.01,cy,0.0),P(b.x1+0.01,b.y1,0.0),P(b.x1+0.01,b.y1,0.07),P(b.x1+0.01,cy,0.07)],'#7a5c2c');
  /* bamboo posts, bamboo rails, hats and a jerrycan on the counter */
  [b.x0,b.x0+b.w/2,b.x1].forEach(xx=>{K.line(P(xx,cy,0.0),P(xx,cy,0.15),'#a8884a',R*0.009);K.line(P(xx,cy,0.0),P(xx,cy,0.15),'#d0b070',R*0.0035);});
  [[-0.07,'#c8b078'],[0.1,'#d8c898']].forEach(o=>{const q=P(x+o[0],cy-0.015,0.085);c.fillStyle=o[1];c.strokeStyle='#6a5a3a';c.lineWidth=R*0.002;c.beginPath();c.ellipse(q[0],q[1],R*0.016,R*0.007,0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(q[0],q[1]-R*0.007,R*0.009,R*0.008,0,Math.PI,0);c.fill();c.stroke();});
  const jc=P(x+0.02,cy-0.02,0.07);c.fillStyle='#4a7a9a';c.fillRect(jc[0]-R*0.009,jc[1]-R*0.02,R*0.018,R*0.02);c.strokeStyle='#1a3a4a';c.lineWidth=R*0.002;c.strokeRect(jc[0]-R*0.009,jc[1]-R*0.02,R*0.018,R*0.02);
  /* thatch roof with a shaggy fringe and crossed bamboo poles */
  K.hip(b,0.1,'#6e5c42',{ov:0.07,up:0.025,rows:9,ridge:0.04});
  const ey=b.y1+0.07,ez=0.15-0.01;for(let i=0;i<36;i++){const xx=b.x0-0.07+(b.w+0.14)*i/35,p=P(xx,ey,ez+0.02),q=[p[0]+(i%3-1)*R*0.004,p[1]+R*(0.018+((i*7)%5)*0.004)];c.strokeStyle=['#4a3c28','#8a7658','#5a4a34'][i%3];c.lineWidth=R*0.0028;c.beginPath();c.moveTo(p[0],p[1]-R*0.004);c.lineTo(q[0],q[1]);c.stroke();}
  [[b.x0-0.05,-1],[b.x1+0.05,1]].forEach(o=>{const t=P(o[0],b.yc,0.26);K.line([t[0]-o[1]*R*0.03,t[1]+R*0.02],[t[0]+o[1]*R*0.025,t[1]-R*0.03],'#b89a58',R*0.007);K.line([t[0]+o[1]*R*0.03,t[1]+R*0.015],[t[0]-o[1]*R*0.02,t[1]-R*0.03],'#a8884a',R*0.007);});
  /* blank weathered sign board with rope (no lettering) */
  const sg=[P(x+0.0,ey-0.02,0.2),P(x+0.1,ey-0.02,0.2),P(x+0.1,ey-0.02,0.255),P(x+0.0,ey-0.02,0.255)];K.poly(sg,'#6a5440','#2a1c10',R*0.003);K.line([sg[0][0]+R*0.01,sg[0][1]-R*0.02],[sg[3][0]+R*0.01,sg[3][1]],'#3a2a1a',R*0.002);
  /* glass fishing floats hanging from the eave, barrels and a trunk in front */
  [[-0.11,'#1a7a7a'],[0.06,'#a82a2a'],[0.12,'#2a4a9a']].forEach((o,i)=>{const a=P(x+o[0],ey-0.015,0.14),p=[a[0],a[1]+R*(0.03+i%2*0.015)];K.line(a,p,'#6a5a3a',R*0.0018);floatBall(p,R*0.014,o[1]);});
  [[-0.06,0.12],[0.03,0.125]].forEach((o,i)=>{const q=K.sc(x+o[0],y+o[1],0.0);c.fillStyle='#9a6a38';c.strokeStyle='#3a2410';c.lineWidth=R*0.0025;c.beginPath();c.moveTo(q[0]-R*0.017,q[1]-R*0.001);c.lineTo(q[0]-R*0.02,q[1]-R*0.03);c.quadraticCurveTo(q[0],q[1]-R*0.038,q[0]+R*0.02,q[1]-R*0.03);c.lineTo(q[0]+R*0.017,q[1]-R*0.001);c.quadraticCurveTo(q[0],q[1]+R*0.01,q[0]-R*0.017,q[1]-R*0.001);c.fill();c.stroke();c.fillStyle='#b88a52';c.beginPath();c.ellipse(q[0],q[1]-R*0.03,R*0.02,R*0.008,0,0,7);c.fill();c.stroke();[ -0.012,0.008].forEach(yy=>{c.strokeStyle='#3a2410';c.beginPath();c.moveTo(q[0]-R*0.019,q[1]+yy*R);c.lineTo(q[0]+R*0.019,q[1]+yy*R);c.stroke();});});
  const df=K.sc(x-0.0,y+0.125,0.03);c.fillStyle='#b89868';c.beginPath();c.ellipse(df[0]+R*0.012,df[1]-R*0.012,R*0.03,R*0.012,-0.15,0,7);c.fill();c.strokeStyle='#5a4426';c.lineWidth=R*0.002;c.stroke();
  floatBall(K.sc(x-0.01,y+0.13,0.02),R*0.016,'#b8302a');
  /* ship's wheel on the counter side */
  const wh=K.sc(x+0.1,y+0.12,0.022);c.strokeStyle='#8a5a2a';c.lineWidth=R*0.004;c.beginPath();c.arc(wh[0],wh[1]-R*0.014,R*0.018,0,7);c.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;K.line([wh[0],wh[1]-R*0.014],[wh[0]+Math.cos(a)*R*0.024,wh[1]-R*0.014+Math.sin(a)*R*0.024],'#8a5a2a',R*0.0025);}
  /* trunk with a duffel bag, and a net over a piling */
  const tr=K.blk(x-0.17,y+0.07,0.06,0.05,0.075,{wall:'#4a3624',stroke:'#1a1008',shadow:false});[0.2,0.8].forEach(f=>K.line(tr.P(tr.x0+tr.w*f,tr.y1,0.0),tr.P(tr.x0+tr.w*f,tr.y1,0.075),'#8a8a8a',R*0.003));K.line(tr.P(tr.x0,tr.y1,0.04),tr.P(tr.x1,tr.y1,0.04),'#2a1c10',R*0.0018);
  const bg=tr.P(x-0.17,tr.yc,0.09);c.fillStyle='#8a7a52';c.strokeStyle='#3a3020';c.lineWidth=R*0.0025;c.beginPath();c.ellipse(bg[0],bg[1]-R*0.004,R*0.026,R*0.016,0.12,0,7);c.fill();c.stroke();c.fillStyle='#7a6a44';c.beginPath();c.ellipse(bg[0]+R*0.012,bg[1]-R*0.018,R*0.018,R*0.012,-0.2,0,7);c.fill();c.stroke();
  const n0=K.sc(x+ux*0.12+px*0.075,y+uy*0.12+py*0.075,0.07);net([n0[0]-R*0.02,n0[1]],[n0[0]+R*0.02,n0[1]+R*0.05]);};
Object.assign(RC_THEMES['Tiki'],{left:tradingPost});

/* ---- right feature: the original Jungle Cruise falls — a layered sandstone shelf, a stream running to the lip, a narrow ribbon of water ---- */
const strataLayer=(K,pts,z,t,col,topCol)=>{const R=K.R,c=K.ctx,sh=K.sh,top=pts.map(p=>K.sc(p[0],p[1],z+t)),cx=top.reduce((a,p)=>a+p[0],0)/top.length,cy=top.reduce((a,p)=>a+p[1],0)/top.length;
  for(let i=0;i<top.length;i++){const a=top[i],b=top[(i+1)%top.length];if((a[1]+b[1])/2<cy)continue;const g=c.createLinearGradient(a[0],0,b[0],0);g.addColorStop(0,sh(col,0.08));g.addColorStop(1,sh(col,-0.3));c.fillStyle=g;c.strokeStyle='rgba(60,48,36,.45)';c.lineWidth=R*0.0028;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(b[0],b[1]+t*R);c.lineTo(a[0],a[1]+t*R);c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(255,240,210,.22)';c.lineWidth=R*0.0018;c.beginPath();c.moveTo(a[0],a[1]+t*R*0.35);c.lineTo(b[0],b[1]+t*R*0.35);c.stroke();c.strokeStyle='rgba(60,45,30,.25)';c.beginPath();c.moveTo(a[0],a[1]+t*R*0.7);c.lineTo(b[0],b[1]+t*R*0.7);c.stroke();}
  c.fillStyle=topCol||sh(col,0.14);c.strokeStyle='rgba(60,48,36,.5)';c.lineWidth=R*0.003;c.beginPath();top.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();c.stroke();};
Object.assign(RC_THEMES['Tiki'],{
 right:(K,rx,ry)=>{const R=K.R,c=K.ctx,sc=K.sc,sh=K.sh,T=TIKI_T(K),dx=T[0]-rx,dy=T[1]-ry,dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,px=-uy,py=ux,Ls=dl+0.05,tx=rx+ux*Ls,ty=ry+uy*Ls,ZT=0.36;
   const cols=['#b49c76','#97907e','#c2aa7e','#a49474','#baa67c','#908878'];
   K.add(ry,()=>{K.shadow(rx+0.07,ry+0.04,0.26,0.1,0.26);
     for(let k=0;k<6;k++){const rad=0.2-0.011*k,pts=[];for(let i=0;i<11;i++){const a=i/11*Math.PI*2,j=1+0.1*Math.sin(i*2.3+k*1.7);pts.push([rx+Math.cos(a)*rad*j,ry+Math.sin(a)*rad*0.8*j]);}strataLayer(K,pts,k*0.06,0.06,cols[k]);}
     /* two shelves jutting over the river */
     [[4,0.1,Ls-0.05],[5,0.092,Ls]].forEach(s=>{const h=s[1],l=s[2],pts=[[rx-px*h,ry-py*h],[rx+ux*l-px*h*0.9,ry+uy*l-py*h*0.9],[rx+ux*(l+0.012)+0,ry+uy*(l+0.012)],[rx+ux*l+px*h*0.9,ry+uy*l+py*h*0.9],[rx+px*h,ry+py*h]];strataLayer(K,pts,s[0]*0.06,0.06,cols[s[0]]);});
     /* undercut shadow and drips beneath the lip */
     const lp=sc(tx,ty,ZT);c.fillStyle='rgba(20,18,14,.35)';c.beginPath();c.ellipse(lp[0],lp[1]+R*0.07,R*0.09,R*0.02,0,0,7);c.fill();
     /* stream: a little pool at the back, running to the lip */
     const s0=sc(rx-ux*0.1+px*0.03,ry-uy*0.1+py*0.03,ZT+0.002),s1=sc(rx+ux*0.06-px*0.03,ry+uy*0.06-py*0.03,ZT+0.002),s2=sc(tx-ux*0.012,ty-uy*0.012,ZT+0.002);
     c.fillStyle='#8ccbd8';c.beginPath();c.ellipse(s0[0],s0[1],R*0.045,R*0.02,0,0,7);c.fill();c.strokeStyle='#a4dce8';c.lineWidth=R*0.035;c.lineCap='round';c.beginPath();c.moveTo(s0[0],s0[1]);c.quadraticCurveTo(s1[0],s1[1],s2[0],s2[1]);c.stroke();c.strokeStyle='#e6f8fc';c.lineWidth=R*0.012;c.beginPath();c.moveTo(s0[0]+R*0.01,s0[1]);c.quadraticCurveTo(s1[0],s1[1],s2[0],s2[1]);c.stroke();
     /* jungle growth on the plateau */
     const T0={ctx:c,R,poly:K.poly,sh};[[-0.1,0.07,'palm',0.036],[-0.12,-0.04,'shrub',0.03],[0.0,-0.1,'palm',0.032],[0.07,-0.08,'shrub',0.03],[0.12,0.05,'shrub',0.026],[-0.05,0.1,'shrub',0.024]].forEach(o=>{const p=sc(rx+ux*o[0]+px*o[1],ry+uy*o[0]+py*o[1],ZT);RC_TREEFN[o[2]](T0,p,R*o[3],0.35+o[0],{pal:[['#3a8a3a','#2e7a2e']]});});
     /* vines down the cliff face */
     [[-0.1,0.2],[0.05,0.16],[-0.02,0.28]].forEach(o=>{const p=sc(rx+o[0],ry+0.12,o[1]);c.strokeStyle='#3a7a3a';c.lineWidth=R*0.005;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[0]+R*0.01,p[1]+R*0.04,p[0]-R*0.004,p[1]+R*0.08);c.stroke();});
   });
   /* the ribbon of water, drawn over the boats */
   K.add(ry+0.0008,()=>{const lp=sc(tx,ty,ZT),W=sc(tx,ty,0),top=lp[1]+R*0.008,bot=W[1]+K.dep+R*0.012,x0=lp[0]-R*0.003,wt=R*0.05,wb=R*0.075;
     const g=c.createLinearGradient(0,top,0,bot);g.addColorStop(0,'rgba(244,252,255,.96)');g.addColorStop(0.55,'rgba(220,242,250,.82)');g.addColorStop(1,'rgba(240,250,255,.9)');
     c.fillStyle=g;c.beginPath();c.moveTo(x0-wt/2,top);c.bezierCurveTo(x0-wt*0.55,top+(bot-top)*0.4,x0-wb*0.5,top+(bot-top)*0.7,x0-wb/2,bot);c.lineTo(x0+wb/2,bot);c.bezierCurveTo(x0+wb*0.5,top+(bot-top)*0.7,x0+wt*0.55,top+(bot-top)*0.4,x0+wt/2,top);c.closePath();c.fill();
     c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=R*0.0028;for(let k=-2;k<=2;k++){c.beginPath();c.moveTo(x0+k*wt*0.18,top+R*0.01);c.bezierCurveTo(x0+k*wt*0.2,top+(bot-top)*0.4,x0+k*wb*0.2,top+(bot-top)*0.7,x0+k*wb*0.22,bot-R*0.02);c.stroke();}
     c.strokeStyle='rgba(120,180,200,.45)';c.lineWidth=R*0.002;[-0.25,0.2].forEach(f=>{c.beginPath();c.moveTo(x0+f*wt,top+R*0.02);c.lineTo(x0+f*wb,bot-R*0.03);c.stroke();});
     c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(x0,bot,R*0.085,R*0.026,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=R*0.003;[1.15,1.6,2.1].forEach(m=>{c.beginPath();c.ellipse(x0,bot,R*0.085*m,R*0.026*m,0,0,7);c.stroke();});
     c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(x0,bot-R*0.04,R*0.07,R*0.06,0,0,7);c.fill();});}});

/* ===== revision 6: Egypt gate station, Jurassic roaming mini T-rex, Tiki tunnel waterfall ===== */
/* ---- EGYPT: pylon-gate station (coplanar fronts, no stacked blocks) ---- */
const pylon2=(K,x,y,w,d,h,wall,z0)=>{const P0=K.P(x,y),P=(a,b,c)=>P0(a,b,c+z0),x0=x-w/2,x1=x+w/2,y1=y+d/2,y0=y-d/2,i=0.016,sh=K.sh,R=K.R,st=sh(wall,-0.5);
  K.poly([P(x0,y1,0),P(x1,y1,0),P(x1-i,y1-0.01,h),P(x0+i,y1-0.01,h)],wall,st,R*0.004);
  K.poly([P(x1,y1,0),P(x1,y0,0),P(x1-i,y0+0.01,h),P(x1-i,y1-0.01,h)],sh(wall,-0.2),st,R*0.004);
  /* recessed relief panels on the front */
  [0.2,0.55].forEach(f=>{const a=f*h,b=a+h*0.26,ins=0.02+i*f;K.poly([P(x0+ins,y1,a),P(x1-ins,y1,a),P(x1-ins,y1,b),P(x0+ins,y1,b)],sh(wall,-0.1),sh(wall,-0.32),R*0.002);});
  K.line(P(x0+0.008,y1,0.004),P(x0+i+0.008,y1-0.01,h),sh(wall,-0.4),R*0.003);K.line(P(x1-0.008,y1,0.004),P(x1-i-0.008,y1-0.01,h),sh(wall,-0.4),R*0.003);
  /* cavetto cornice: flared slab on top */
  const e=0.012,zt=h;K.poly([P(x0+i-e,y1,zt),P(x1-i+e,y1,zt),P(x1-i+e*2.2,y1+0.004,zt+0.016),P(x0+i-e*2.2,y1+0.004,zt+0.016)],sh(wall,0.04),st,R*0.003);
  K.poly([P(x0+i-e*2.2,y1+0.004,zt+0.016),P(x1-i+e*2.2,y1+0.004,zt+0.016),P(x1-i+e*2.2,y0-0.004,zt+0.016),P(x0+i-e*2.2,y0-0.004,zt+0.016)],sh(wall,0.14),st,R*0.003);
  K.poly([P(x1-i+e,y1,zt),P(x1-i+e,y0,zt),P(x1-i+e*2.2,y0-0.004,zt+0.016),P(x1-i+e*2.2,y1+0.004,zt+0.016)],sh(wall,-0.16),st,R*0.003);
  /* flag pole on the front-left corner */
  const a=P(x0+0.02,y1+0.002,zt+0.012),b=P(x0+0.02,y1+0.002,zt+0.14);K.line(a,b,'#6a4a2a',R*0.004);K.poly([b,[b[0]+R*0.05,b[1]+R*0.012],[b[0],b[1]+R*0.028]],'#2a6a9a',null);};
Object.assign(RC_THEMES['Ancient Egypt'],{station:(K,x,y)=>{const R=K.R,wall='#e0c690',S=K.sh,z=0.016;
  K.blk(x,y+0.01,0.5,0.16,0.016,{wall:S(wall,-0.14),shadow:false,top:S(wall,-0.03)});
  pylon2(K,x-0.16,y,0.11,0.12,0.19,wall,z);
  const g=K.blk(x,y,0.21,0.12,0.1,{z0:z,wall,shadow:false,top:S(wall,0.1)});
  K.arch(g,0.5,z,0.085,0.078,'#1a140e','#8a6a3a');
  /* gold sun-disc band above the doorway and a cornice (no lettering) */
  const P=g.P;K.poly([P(x-0.05,g.y1,z+0.082),P(x+0.05,g.y1,z+0.082),P(x+0.05,g.y1,z+0.092),P(x-0.05,g.y1,z+0.092)],'#d8a82a','#7a5a1a',R*0.002);
  K.blk(x,y,0.21,0.12,0.012,{z0:z+0.1,wall:S(wall,0.05),shadow:false,top:S(wall,0.16)});
  pylon2(K,x+0.16,y,0.11,0.12,0.19,wall,z);}});

/* ---- JURASSIC: small roaming T-rex ---- */
const miniRex=(c,x,y,u,dir,ph,pal,idle)=>{const body=pal[0],belly=pal[1],dk=pal[2],S=rcShade,TAU=Math.PI*2,bob=idle?Math.sin(ph*TAU)*0.012:Math.abs(Math.sin(ph*TAU))*0.05,sw=Math.sin(ph*TAU)*(idle?0.04:0.09);
  c.save();c.translate(x,y);c.scale(dir*u,u);c.lineJoin='round';c.lineCap='round';const lw=u*0.0;
  c.fillStyle='rgba(20,40,25,.28)';c.beginPath();c.ellipse(-0.1,0.02,0.75,0.12,0,0,7);c.fill();
  const leg=(hx,p,col,wid)=>{const hy=-0.46+bob,fx=hx+(idle?0:0.3*Math.sin(p*TAU)),fy=idle?0:-0.15*Math.max(0,Math.cos(p*TAU)),kx=(hx+fx)/2+0.17,ky=(hy+fy)/2-0.04;c.strokeStyle=col;c.lineWidth=wid;c.beginPath();c.moveTo(hx,hy);c.lineTo(kx,ky);c.stroke();c.lineWidth=wid*0.58;c.beginPath();c.moveTo(kx,ky);c.lineTo(fx,fy-0.03);c.lineTo(fx+0.15,fy);c.stroke();};
  leg(-0.02,ph+0.5,S(body,-0.38),0.2);
  /* tail, torso, neck and head as one silhouette */
  const g=c.createLinearGradient(0,-1.1,0,-0.4);g.addColorStop(0,body);g.addColorStop(0.55,S(body,0.06));g.addColorStop(1,belly);
  c.fillStyle=g;c.strokeStyle=dk;c.lineWidth=0.035;c.beginPath();
  c.moveTo(-1.08,-0.6+sw*0.7+bob);c.quadraticCurveTo(-0.55,-0.88+bob,-0.05,-0.86+bob);c.quadraticCurveTo(0.3,-0.86+bob,0.42,-0.82+bob);c.quadraticCurveTo(0.5,-0.98+bob,0.58,-1.04+bob);
  c.quadraticCurveTo(0.82,-1.14+bob,1.04,-1.06+bob);c.lineTo(1.08,-0.96+bob);c.lineTo(0.86,-0.9+bob);c.lineTo(0.9,-0.86+bob);c.lineTo(0.68,-0.84+bob);c.quadraticCurveTo(0.55,-0.7+bob,0.42,-0.52+bob);c.quadraticCurveTo(0.15,-0.36+bob,-0.14,-0.4+bob);c.quadraticCurveTo(-0.6,-0.5+bob,-1.08,-0.6+sw*0.7+bob);c.closePath();c.fill();c.stroke();
  /* mouth line, teeth, eye, nostril */
  c.strokeStyle=dk;c.lineWidth=0.03;c.beginPath();c.moveTo(0.64,-0.93+bob);c.lineTo(1.05,-0.99+bob);c.stroke();
  c.fillStyle='#fff6dc';for(let i=0;i<4;i++){const tx=0.74+i*0.07;c.beginPath();c.moveTo(tx,-0.945+bob);c.lineTo(tx+0.035,-0.955+bob);c.lineTo(tx+0.012,-0.9+bob);c.fill();}
  c.fillStyle='#f4c430';c.beginPath();c.arc(0.76,-1.04+bob,0.032,0,7);c.fill();c.fillStyle='#111';c.fillRect(0.765,-1.065+bob,0.014,0.05);
  /* back stripes and a tiny arm */
  c.strokeStyle=dk;c.globalAlpha=0.55;c.lineWidth=0.045;[[-0.55,-0.8],[-0.3,-0.85],[-0.05,-0.86],[0.2,-0.86]].forEach(q=>{c.beginPath();c.moveTo(q[0],q[1]+bob);c.lineTo(q[0]+0.02,q[1]+0.2+bob);c.stroke();});c.globalAlpha=1;
  c.strokeStyle=S(body,-0.15);c.lineWidth=0.06;c.beginPath();c.moveTo(0.42,-0.66+bob);c.lineTo(0.54,-0.55+bob);c.lineTo(0.6,-0.58+bob);c.stroke();
  leg(0.08,ph,body,0.22);
  c.restore();};
const REX_PAL=[['#c9a24a','#f0dca0','#5a4418'],['#c4673a','#f0c898','#5a2a14'],['#9aa04a','#e4e0a8','#3e4414']];
const REX_LANES=[{dy:-0.02,x0:-0.16,x1:0.17,sp:0.05,off:0,pal:0},{dy:0.035,x0:-0.14,x1:0.22,sp:0.04,off:7,pal:1},{dy:0.08,x0:-0.14,x1:0.1,sp:0.058,off:13,pal:2}];
const rexAt=(ln,t)=>{const L=ln.x1-ln.x0,mv=L/ln.sp,pz=2.2,cy=2*(mv+pz),s=(((t+ln.off)%cy)+cy)%cy;let x,dir,ph,idle=false;
  if(s<mv){dir=1;x=ln.x0+s*ln.sp;ph=s*ln.sp/0.09;}else if(s<mv+pz){dir=1;x=ln.x1;ph=(s-mv)/pz*0.6;idle=true;}else if(s<2*mv+pz){dir=-1;x=ln.x1-(s-mv-pz)*ln.sp;ph=(s-mv-pz)*ln.sp/0.09;}else{dir=-1;x=ln.x0;ph=(s-2*mv-pz)/pz*0.6;idle=true;}
  return{x,dir,ph,idle};};
Object.assign(RC_THEMES['Jurassic Island'],{keyFront:true,preShadow:false,main:(K,x,y)=>trexFront(K,x,y),
 extra:K=>{const [bx,by]=K.L.building;K.add(by-0.05,()=>trexGround(K,bx,by));
  /* nest and a few eggs in the back of the paddock */
  K.add(by-0.04,()=>{const R=K.R,c=K.ctx,n=K.sc(bx+0.02,by-0.07);c.fillStyle='#5a4a30';c.beginPath();c.ellipse(n[0],n[1],R*0.06,R*0.022,0,0,7);c.fill();c.fillStyle='#8a7448';c.beginPath();c.ellipse(n[0],n[1]-R*0.003,R*0.05,R*0.016,0,0,7);c.fill();[[-0.02,0],[0.012,-0.004],[0.03,0.004]].forEach((o,i)=>{c.fillStyle=['#e8e0c4','#d8d0a8','#e4dcc0'][i];c.strokeStyle='#8a7a50';c.lineWidth=R*0.0015;c.beginPath();c.ellipse(n[0]+o[0]*R,n[1]-R*0.012+o[1]*R,R*0.009,R*0.012,0,0,7);c.fill();c.stroke();});});
  if(K.roam)REX_LANES.forEach((ln,i)=>{const r=rexAt(ln,K.time);K.add(by+ln.dy+0.0005,()=>{const p=K.sc(bx+r.x,by+ln.dy);miniRex(K.ctx,p[0],p[1],K.R*0.1,r.dir,r.ph,REX_PAL[ln.pal],r.idle);});});}});

/* ---- TIKI: river tunnel through a layered sandstone cliff, water spilling over its face ---- */
const tkGeo=K=>{if(K._tg)return K._tg;const L=K.L,P=L.path,n=P.length,T=TIKI_T(K);let bi=0;P.forEach((p,i)=>{if(p===T)bi=i;});
  const yf=T[1]+0.09,yb=T[1]-0.12;let xf=T[0],xb=T[0];
  for(let i=bi,c=0;c<n/2;c++,i=(i+1)%n){const a=P[i],b=P[(i+1)%n];if(a[1]<=yf&&b[1]>yf){xf=a[0]+(b[0]-a[0])*(yf-a[1])/((b[1]-a[1])||1);break;}}
  for(let i=bi,c=0;c<n/2;c++,i=(i-1+n)%n){const a=P[i],b=P[(i-1+n)%n];if(a[1]>=yb&&b[1]<yb){xb=a[0]+(b[0]-a[0])*(yb-a[1])/((b[1]-a[1])||1);break;}}
  return K._tg={yf,yb,xf,xb,T,xl:Math.min(xf-0.27,xb-0.2),xr:xf+0.25,key:yf-0.2};};
const TK_Z0=-0.022,TK_T=0.06,TK_N=6,TK_COLS=['#b49c76','#97907e','#c2aa7e','#a49474','#baa67c','#908878'];
const tkLayers=(K,g)=>{for(let k=0;k<TK_N;k++){const xl=g.xl+0.02*k,xr=g.xr-0.012*k+0.01*Math.sin(k*2),yb=g.yb+0.01*k,yf=g.yf-0.004*(k%2),pts=[],nz=(i,s)=>Math.sin(i*2.7+k*1.9+s)*0.5+Math.sin(i*5.1+k*0.7+s*2)*0.5;
  for(let i=0;i<=5;i++){const f=i/5;pts.push([xl+0.03+(xr-xl-0.06)*f,yb-0.012+0.012*nz(i,1)]);}
  for(let i=1;i<=2;i++)pts.push([xr+0.014*nz(i,2),yb+(yf-yb)*i/3]);
  for(let i=0;i<=8;i++){const f=1-i/8;pts.push([xl+0.012+(xr-xl-0.024)*f,yf-0.002+0.009*nz(i,3)*(i>0&&i<8?1:0)]);}
  for(let i=2;i>=1;i--)pts.push([xl-0.012+0.014*nz(i,4),yb+(yf-yb)*i/3]);
  strataLayer(K,pts,TK_Z0+TK_T*k,TK_T,TK_COLS[k],k>=4?(k==5?'#5c9a44':'#6aa84e'):null);}};
const tkHole=(K,g,c)=>{const R=K.R,hw=0.108,z1=0.1,rz=0.072,pts=[];pts.push(K.sc(g.xf-hw,g.yf,TK_Z0));pts.push(K.sc(g.xf-hw,g.yf,z1));for(let i=1;i<12;i++){const a=Math.PI-i/12*Math.PI;pts.push(K.sc(g.xf+Math.cos(a)*hw,g.yf,z1+Math.sin(a)*rz));}pts.push(K.sc(g.xf+hw,g.yf,z1));pts.push(K.sc(g.xf+hw,g.yf,TK_Z0));c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();return pts;};
const tkRibbon=(K,g,xm,wt,wb)=>{const R=K.R,c=K.ctx,ZT=TK_Z0+TK_T*TK_N,top=K.sc(xm,g.yf,ZT),bot=K.sc(xm,g.yf,TK_Z0),t0=top[1]+R*0.004,b0=bot[1]+R*0.004,x0=top[0];
  const gr=c.createLinearGradient(0,t0,0,b0);gr.addColorStop(0,'rgba(236,250,255,.95)');gr.addColorStop(0.5,'rgba(214,240,250,.8)');gr.addColorStop(1,'rgba(240,252,255,.92)');
  c.fillStyle=gr;c.beginPath();c.moveTo(x0-wt*R/2,t0);c.lineTo(x0-wb*R/2,b0);c.lineTo(x0+wb*R/2,b0);c.lineTo(x0+wt*R/2,t0);c.closePath();c.fill();
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=R*0.0028;for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(x0+k*wt*R*0.28,t0+R*0.01);c.lineTo(x0+k*wb*R*0.3,b0-R*0.02);c.stroke();}
  c.strokeStyle='rgba(110,170,190,.4)';c.lineWidth=R*0.002;[-0.45,0.4].forEach(f=>{c.beginPath();c.moveTo(x0+f*wt*R,t0);c.lineTo(x0+f*wb*R,b0);c.stroke();});
  c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(x0,b0+R*0.004,wb*R*0.9,R*0.022,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=R*0.003;[1.2,1.6].forEach(m=>{c.beginPath();c.ellipse(x0,b0+R*0.004,wb*R*0.9*m,R*0.022*m,0,0,7);c.stroke();});
  c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(x0,b0-R*0.03,wb*R*0.8,R*0.05,0,0,7);c.fill();
  /* spill-over lip: water bulging across the top edge of the cliff */
  c.fillStyle='rgba(205,236,248,.95)';c.beginPath();c.ellipse(x0,t0,wt*R*0.62,R*0.012,0,0,7);c.fill();};
Object.assign(RC_THEMES['Tiki'],{
 keepTree:(K,t)=>{const g=tkGeo(K),p=t.p;return !(p[0]>g.xl-0.12&&p[0]<g.xr+0.1&&p[1]>g.yb-0.14&&p[1]<g.yf+0.16);},
 clear:[[0,0.26],['b',0.3]],
 boatKey:(K,bt)=>{const g=tkGeo(K);if(Math.abs(bt.x-(g.xf+g.xb)/2)<0.5){if(bt.y<g.yb+0.02&&bt.y>g.yb-0.22)return g.key-0.002;if(bt.y>=g.yb+0.02&&bt.y<g.yf+0.1)return g.key+0.001;}return bt.y+0.03;},
 right:(K)=>{const g=tkGeo(K),R=K.R,c=K.ctx,sc=K.sc,ZT=TK_Z0+TK_T*TK_N;
  K.add(g.key,()=>{
    K.shadow((g.xl+g.xr)/2+0.05,(g.yb+g.yf)/2+0.05,(g.xr-g.xl)*0.55,0.12,0.26);
    tkLayers(K,g);
    /* tunnel mouth: dark interior with a strip of black water */
    c.save();c.beginPath();const hp=tkHole(K,g,c);const gr=c.createLinearGradient(0,hp[hp.length>>1][1],0,sc(0,g.yf,TK_Z0)[1]);gr.addColorStop(0,'#05100e');gr.addColorStop(0.7,'#0c2420');gr.addColorStop(1,'#1c4a44');c.fillStyle=gr;c.fill();c.clip();
    c.strokeStyle='rgba(120,190,190,.35)';c.lineWidth=R*0.002;const wy=sc(0,g.yf,TK_Z0)[1];for(let i=0;i<5;i++){c.beginPath();c.moveTo(sc(g.xf-0.09+i*0.01,0)[0],wy-R*(0.004+i*0.004));c.lineTo(sc(g.xf+0.09-i*0.01,0)[0],wy-R*(0.004+i*0.004));c.stroke();}c.restore();
  });
  /* everything that must draw over the boats: the cliff face with the mouth cut out, arch stones, the falls */
  K.add(g.yf+0.002,()=>{
    c.save();c.beginPath();c.rect(-R*4,-R*4,R*8,R*8);tkHole(K,g,c);c.clip('evenodd');tkLayers(K,g);c.restore();
    /* arch ring: dressed stones round the mouth, a keystone, moss and drips */
    c.beginPath();const hp=tkHole(K,g,c);c.strokeStyle='#6a5a44';c.lineWidth=R*0.012;c.stroke();c.strokeStyle='#a8946c';c.lineWidth=R*0.005;c.stroke();
    for(let i=2;i<hp.length-2;i++){const a=hp[i],b=hp[i+1];c.strokeStyle='rgba(70,56,40,.7)';c.lineWidth=R*0.0025;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,nx=a[1]-b[1],ny=b[0]-a[0],nl=Math.hypot(nx,ny)||1;c.beginPath();c.moveTo(mx,my);c.lineTo(mx-nx/nl*R*0.014,my-ny/nl*R*0.014);c.stroke();}
    const kt=hp[hp.length>>1];c.fillStyle='#c8b484';c.strokeStyle='#5a4a34';c.lineWidth=R*0.003;c.fillRect(kt[0]-R*0.012,kt[1]-R*0.026,R*0.024,R*0.02);c.strokeRect(kt[0]-R*0.012,kt[1]-R*0.026,R*0.024,R*0.02);
    c.strokeStyle='#3a7a3a';c.lineWidth=R*0.005;[-0.07,0.02,0.07].forEach((o,i)=>{const p=sc(g.xf+o,g.yf,0.1+0.01*i);c.beginPath();c.moveTo(p[0],p[1]-R*0.02);c.quadraticCurveTo(p[0]+R*0.006,p[1]+R*0.01,p[0]-R*0.002,p[1]+R*0.03+i*R*0.01);c.stroke();});
    c.fillStyle='rgba(200,235,245,.8)';[-0.05,0.04].forEach(o=>{const p=sc(g.xf+o,g.yf,0.086);c.beginPath();c.ellipse(p[0],p[1]+R*0.03,R*0.0022,R*0.006,0,0,7);c.fill();});
    {const ZT=TK_Z0+TK_T*TK_N,sc=K.sc;
    /* stream running across the top to the lips */
    const xc=(g.xl+g.xr)/2,pA=sc(xc-0.2,g.yb+0.07,ZT),pB=sc(g.xf-0.02,(g.yb+g.yf)/2+0.01,ZT),pM=sc(g.xf+0.15,g.yf-0.012,ZT),pL=sc(g.xf-0.16,g.yf-0.012,ZT);
    c.lineCap='round';c.strokeStyle='#7ec4d4';c.lineWidth=R*0.034;c.beginPath();c.moveTo(pA[0],pA[1]);c.quadraticCurveTo(pB[0]-R*0.05,pB[1]-R*0.02,pB[0],pB[1]);c.quadraticCurveTo(pB[0]+R*0.08,pB[1]+R*0.01,pM[0],pM[1]);c.stroke();
    c.lineWidth=R*0.022;c.beginPath();c.moveTo(pB[0],pB[1]);c.quadraticCurveTo(pB[0]-R*0.04,pB[1]+R*0.02,pL[0],pL[1]);c.stroke();
    c.strokeStyle='#e4f6fa';c.lineWidth=R*0.01;c.beginPath();c.moveTo(pA[0],pA[1]);c.quadraticCurveTo(pB[0]-R*0.05,pB[1]-R*0.02,pB[0],pB[1]);c.quadraticCurveTo(pB[0]+R*0.08,pB[1]+R*0.01,pM[0],pM[1]);c.stroke();
    /* jungle growth on the cliff top */
    const T0={ctx:c,R,poly:K.poly,sh:K.sh};[[-0.22,-0.01,'palm',0.04],[-0.15,0.04,'shrub',0.03],[0.0,-0.045,'palm',0.036],[0.06,0.06,'shrub',0.028],[0.2,-0.035,'shrub',0.03],[0.23,0.03,'palm',0.032],[-0.28,0.06,'shrub',0.026]].forEach((o,i)=>{const p=sc(xc+o[0],(g.yb+g.yf)/2+o[1],ZT);RC_TREEFN[o[2]](T0,p,R*o[3],0.3+i*0.11,{pal:[['#3a8a3a','#2e7a2e']]});});
    }
    tkRibbon(K,g,g.xf+0.155,0.05,0.07);tkRibbon(K,g,g.xf-0.17,0.026,0.04);
  },true);}});


/* ===== PACK API ===== */
/* Three clustered hexes (not side by side). kind = 'up' (apex hex on top) or 'down' (apex hex at the bottom, the same layout turned 180 deg).
   Anchor (cx,cy) = centroid of the three hex centres; R = hex radius in px. Hex centres from the anchor (px): up: (0,-R*0.58),( -0.866R,+0.29R),(+0.866R,+0.29R) (screen y is squashed by 0.58); down: mirrored.
   The sprite holds the water, bank, island, station, middle building, two side features and the trees. The surrounding land is left transparent for tile theming. */
function drawRiverCruise(ctx,cx,cy,R,kind,o){o=o||{};rcDraw(ctx,cx,cy,R,kind==='down'?'down':'up',o.accent||RC_THEMES[o.theme||RC_DEFAULT].accent,{boats:o.boats,theme:o.theme||RC_DEFAULT,layer:o.layer,roamers:o.roamers||!!o.boats});}
const RC_LANDS={};Object.keys(RC_THEMES).forEach(k=>RC_LANDS[k]=RC_THEMES[k].accent);
const RC_BAKE={};
/* bakeRiverCruise(kind, R, {accent, pixelRatio, boats}) -> {canvas, ox, oy, w, h, bbox}; (ox,oy) = the cluster centroid inside the sprite. boats:false (default) keeps the sprite static; animate boats with drawRiverBoat along riverCruisePath. */
function bakeRiverCruise(kind,R,opts){opts=opts||{};const pr=opts.pixelRatio||1,acc=opts.accent||RC_ACCENT,th=opts.theme||RC_DEFAULT,key=[th,kind,R,acc,pr,opts.boats||0,opts.layer||''].join('|');if(RC_BAKE[key])return RC_BAKE[key];
  const W=Math.ceil(R*5*pr),H=Math.ceil(R*4*pr),ax=W/2,ay=H*0.62,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);drawRiverCruise(c,ax/pr,ay/pr,R,kind,{accent:acc,boats:opts.boats,theme:th,layer:opts.layer});
  const d=c.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}
  const pad=2,full=opts.layer==='overlay',bx=full?0:Math.max(0,x0-pad),by=full?0:Math.max(0,y0-pad),bw=full?W:Math.min(W,x1+pad+1)-bx,bh=full?H:Math.min(H,y1+pad+1)-by,out=document.createElement('canvas');out.width=bw;out.height=bh;out.getContext('2d').drawImage(cv,bx,by,bw,bh,0,0,bw,bh);
  return RC_BAKE[key]={canvas:out,ox:(ax-bx)/pr,oy:(ay-by)/pr,w:bw/pr,h:bh/pr,pixelRatio:pr,bbox:{left:-(ax-bx)/pr,top:-(ay-by)/pr,right:(bx+bw-ax)/pr,bottom:(by+bh-ay)/pr}};}
function drawRiverCruiseBaked(ctx,cx,cy,sprite){ctx.drawImage(sprite.canvas,cx-sprite.ox,cy-sprite.oy,sprite.w,sprite.h);}
/* hex centres (px, relative to the anchor) for placing the three tiles */
function riverCruiseTiles(kind,R){return rcLayout(kind).hexes.map(h=>[h[0]*R,h[1]*R*0.58]);}
/* boat route: closed polyline (px, relative to the anchor), clockwise on screen; dockIndex = the point beside the station pier */
function riverCruisePath(kind,R){const L=rcLayout(kind);let di=0,bd=1e9;L.path.forEach((p,i)=>{const d=Math.hypot(p[0]-L.dock[0],p[1]-L.dock[1]);if(d<bd){bd=d;di=i;}});return{points:L.path.map(p=>[p[0]*R,p[1]*R*0.58]),dockIndex:di};}
/* ground circles for scenery avoidance would be unnecessary: the sprite owns the whole cluster interior. */
/* drawRiverBoat(ctx, x, y, R, heading, {accent}): x,y = screen px of the boat centre; heading = plane angle in radians (0 = east, pi/2 = toward the viewer) */
function drawRiverBoat(ctx,x,y,R,heading,o){o=o||{};const th=o.theme||RC_DEFAULT;rcBoat(ctx,x,y,R,heading,o.accent||RC_THEMES[th].accent,{wake:o.wake,riders:o.riders,seed:o.seed,style:RC_THEMES[th].boat});}
function bakeRiverBoat(R,heading,opts){opts=opts||{};const th=opts.theme||RC_DEFAULT;const pr=opts.pixelRatio||1,S=Math.ceil(R*0.7*pr),cv=document.createElement('canvas');cv.width=S;cv.height=S;const c=cv.getContext('2d');c.scale(pr,pr);rcBoat(c,S/pr/2,S/pr*0.62,R,heading,opts.accent||RC_THEMES[th].accent,{wake:false,seed:opts.seed||0,style:RC_THEMES[th].boat});return{canvas:cv,ox:S/pr/2,oy:S/pr*0.62,w:S/pr,h:S/pr};}

/* ---- moving boats ---- */
/* riverCruiseBoats(kind, t, {count, speed}) -> [{x, y, hd, bob, seed}] in plane units (multiply by R); t in seconds, speed in R per second (default 0.16 = a lap in about 40 s). Boats are evenly spaced along the loop. */
function riverCruiseBoats(kind,t,o){o=o||{};const L=rcLayout(kind),n=o.count||4,sp=o.speed==null?0.16:o.speed,P=L.path,m=P.length,out=[];
  const at=s=>{s=((s%L.len)+L.len)%L.len;let lo=0,hi=m;while(hi-lo>1){const mid=(lo+hi)>>1;if(L.cum[mid]<=s)lo=mid;else hi=mid;}const a=P[lo],b=P[(lo+1)%m],f=(s-L.cum[lo])/((L.cum[lo+1]-L.cum[lo])||1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];};
  for(let i=0;i<n;i++){const s=t*sp+i*L.len/n,p=at(s),q=at(s+0.09),r=at(s-0.09);out.push({x:p[0],y:p[1],hd:Math.atan2(q[1]-r[1],q[0]-r[0]),bob:Math.sin(t*2.2+i*1.7)*0.0016,seed:i});}return out;}
const RC_GROUND={};
function rcGroundImg(kind,R,acc,pr,th){th=th||RC_DEFAULT;const key=[th,kind,R,acc,pr].join('|');if(RC_GROUND[key])return RC_GROUND[key];const W=Math.ceil(R*5*pr),H=Math.ceil(R*4*pr),cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.scale(pr,pr);rcDraw(c,W/2/pr,H*0.62/pr,R,kind,acc,{groundOnly:true,theme:th});return RC_GROUND[key]={canvas:cv,ox:W/2/pr,oy:H*0.62/pr,w:W/pr,h:H/pr};}
/* drawRiverCruiseLive(ctx, cx, cy, R, kind, {accent, time, count, speed, pixelRatio}): the full scene with boats moving on the water, depth-sorted against the trees and buildings (water/ground is cached; call once per frame). */
function drawRiverCruiseLive(ctx,cx,cy,R,kind,o){o=o||{};kind=kind==='down'?'down':'up';const acc=o.accent||RC_ACCENT,pr=o.pixelRatio||(typeof devicePixelRatio==='number'?devicePixelRatio:1);const th=o.theme||RC_DEFAULT;rcDraw(ctx,cx,cy,R,kind,acc,{groundImg:rcGroundImg(kind,R,acc,pr,th),boatList:riverCruiseBoats(kind,o.time||0,o),theme:th,time:o.time||0});}
      return { draw: drawRiverCruiseLive, tiles: riverCruiseTiles };
    })(),
  };
  const legendary = {
    legendary_mine_train: (() => {


/* ===== LEGENDARY MINE TRAIN (v2): a faceted red-rock mountain on one hex, a geyser field ringed by track and the station on the other =====
   Local frame (units of R): u runs from the mountain hex centre (-0.866,0) to the station hex centre (+0.866,0); v is across (+v toward the viewer); z is up.
   World = the local frame rotated 0 deg (side by side) or 60 deg (diagonal), mirrored for the other direction. Screen = (X, 0.58*Y - Z). */
const BT_L=(()=>{const v=[-0.52,0.5,0.7],m=Math.hypot(...v);return v.map(x=>x/m);})();
const BT_VIEW=[0,1,0.58];
function btRng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
const btMix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const btRGB=(c,k)=>{k=k===undefined?1:k;return'rgb('+Math.max(0,Math.min(255,c[0]*k))+','+Math.max(0,Math.min(255,c[1]*k))+','+Math.max(0,Math.min(255,c[2]*k))+')';};
const btHex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function btFrame(mode,mirror){const a=mode==='side'?0:Math.PI/3,ca=Math.cos(a),sa=Math.sin(a);return{a,mirror,toW:(u,v)=>{let X=u*ca-v*sa;const Y=u*sa+v*ca;if(mirror)X=-X;return[X,Y];}};}
function btNorm(n){const m=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/m,n[1]/m,n[2]/m];}
const btShade=n=>{const d=Math.max(0,n[0]*BT_L[0]+n[1]*BT_L[1]+n[2]*BT_L[2]);return 0.46+0.66*d;};

/* ---------- rock colours ---------- */
const BT_RED=[[198,94,56],[214,116,64],[180,80,50],[206,106,60],[222,134,76]];
const BT_PALE=[[226,200,158],[210,180,138],[218,190,148]];
const BT_GEY=[[238,228,204],[226,210,174],[214,196,156]];
function btTierCol(spec,f,k,rr){const pal=spec.pal;if(pal==='geyser')return BT_GEY[k%3];
  if(spec.pale&&f<spec.pale)return BT_PALE[(k+((rr()*3)|0))%3];
  const base=BT_RED[(k*2+((rr()*5)|0))%5];return pal==='mesa'?btMix(base,[222,150,86],0.18):base;}

/* ---------- a rock: stacked rings -> wall quads, ledges and a cap ---------- */
function btBuildRock(F,s){const rr=btRng(s.seed||1),N=s.n||9,rings=[];let z=0;const h=s.h,nt=s.nt||8,ex=s.ex||1,ey=s.ey||1,rot0=rr()*6.28;
  const jit=[];for(let i=0;i<N;i++)jit.push(rr()-0.5);
  const prof=f=>s.profile?s.profile(f):(1-(1-(s.top===undefined?0.25:s.top))*Math.pow(f,s.p||1));
  rings.push({z:0,r:s.r*(0.98+0.12*rr()),wall:true,k:0});
  for(let k=1;k<=nt;k++){const f=k/nt,dz=h/nt*(0.7+0.6*rr());z=Math.min(h,z+dz);if(k===nt)z=h;const rw=s.r*prof(z/h)*(0.9+0.2*rr());rings.push({z,r:rw,wall:true,k});
    if(k<nt&&rr()<(s.ledge===undefined?0.35:s.ledge)){rings.push({z,r:rw*(0.8+0.08*rr()),wall:false,k});}}
  const poly=(ring)=>{const f=ring.z/h,cu=s.u+(s.lean?s.lean[0]*f:0),cv=s.v+(s.lean?s.lean[1]*f:0),tw=(s.twist||0)*f,pts=[];
    for(let i=0;i<N;i++){const a=rot0+tw+i/N*6.2832,rj=1+(jit[i]*0.5+(btRng(s.seed*7+ring.k*13+i)()-0.5)*0.22)*(s.rough===undefined?0.55:s.rough);
      const lu=cu+Math.cos(a)*ring.r*rj*ex,lv=cv+Math.sin(a)*ring.r*rj*ey,w=F.toW(lu,lv);pts.push([w[0],w[1],ring.z+(s.z0||0)]);}return pts;};
  const P=rings.map(poly),faces=[],cw=F.toW(s.u,s.v),ob=cw;
  for(let q=0;q<rings.length-1;q++){const A=P[q],B=P[q+1],ra=rings[q],rb=rings[q+1];
    if(rb.z>ra.z+1e-6){const w=[];for(let i=0;i<N;i++){const j=(i+1)%N,x=(A[i][0]+A[j][0])/2-ob[0],y=(A[i][1]+A[j][1])/2-ob[1];let ex_=A[j][0]-A[i][0],ey_=A[j][1]-A[i][1],nx=ey_,ny=-ex_;if(nx*x+ny*y<0){nx=-nx;ny=-ny;}
        const m=Math.hypot(nx,ny)||1,slope=(ra.r-rb.r)/Math.max(1e-3,rb.z-ra.z);const n=btNorm([nx/m,ny/m,slope*0.9]);if(n[0]*BT_VIEW[0]+n[1]*BT_VIEW[1]+n[2]*BT_VIEW[2]<=0.02)continue;
        w.push({pts:[A[i],A[j],B[j],B[i]],n,col:btTierCol(s,(ra.z+rb.z)/2/h,ra.k,rr),ky:(A[i][1]+A[j][1])/2,wall:true,fl:ra.z/h});}
      w.sort((a,b)=>a.ky-b.ky);faces.push(...w);}
    else{faces.push({pts:A.concat(B.slice().reverse()),n:[0,0,1],col:btMix(btTierCol(s,ra.z/h,ra.k,rr),[255,226,176],0.22),ledge:true,ring:[A,B]});}}
  const top=P[P.length-1];
  if(s.spike){const ap=(()=>{let su=0,sv=0;top.forEach(p=>{su+=p[0];sv+=p[1];});return[su/top.length,sv/top.length,top[0][2]+s.spike];})();const cc=btMix(btTierCol(s,0.99,rings.length,rr),[255,226,176],0.12);
    for(let i=0;i<N;i++){const j=(i+1)%N,a=top[i],b=top[j];let ux=b[0]-a[0],uy=b[1]-a[1],uz=0,vx=ap[0]-a[0],vy=ap[1]-a[1],vz=ap[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(nz<0){nx=-nx;ny=-ny;nz=-nz;}const n=btNorm([nx,ny,nz]);if(n[0]*BT_VIEW[0]+n[1]*BT_VIEW[1]+n[2]*BT_VIEW[2]<=0.02)continue;faces.push({pts:[a,b,ap],n,col:cc,ky:0,spike:true});}}
  else faces.push({pts:top,n:[0,0,1],col:btMix(btTierCol(s,0.99,rings.length,rr),[255,226,176],0.3),cap:true});
  return{kind:'rock',key:cw[1],faces,spec:s,seed:s.seed};}

function btPathFace(ctx,pts,P){ctx.beginPath();pts.forEach((p,i)=>{const q=P(p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.closePath();}
function btDrawRock(ctx,rock,P,R){const rr=btRng(rock.seed*31+5);
  rock.faces.forEach(f=>{const k=btShade(f.n),c=f.col,fill=btRGB(c,k);
    if(f.ledge){ctx.beginPath();[f.ring[0],f.ring[1]].forEach(rg=>{rg.forEach((p,i)=>{const q=P(p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.closePath();});ctx.fillStyle=fill;ctx.fill('evenodd');return;}
    btPathFace(ctx,f.pts,P);if(f.wall){const a=P(f.pts[3]),b=P(f.pts[0]),g=ctx.createLinearGradient(0,Math.min(a[1],b[1])-R*0.02,0,Math.max(a[1],b[1])+R*0.02);g.addColorStop(0,btRGB(c,k*1.1));g.addColorStop(1,btRGB(c,k*0.86));ctx.fillStyle=g;}else ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=0.7;ctx.stroke();
    if(f.wall){ctx.save();btPathFace(ctx,f.pts,P);ctx.clip();const a0=P(f.pts[0]),a1=P(f.pts[1]),b0=P(f.pts[3]),b1=P(f.pts[2]);
      const nl=1+((rr()*2)|0);for(let q=0;q<nl;q++){const t=0.15+rr()*0.7;ctx.strokeStyle='rgba(70,26,12,'+(0.18+rr()*0.16)+')';ctx.lineWidth=Math.max(0.6,R*0.006);ctx.beginPath();ctx.moveTo(a0[0]+(a1[0]-a0[0])*t,a0[1]+(a1[1]-a0[1])*t);ctx.lineTo(b0[0]+(b1[0]-b0[0])*t+(rr()-0.5)*R*0.02,b0[1]+(b1[1]-b0[1])*t);ctx.stroke();}
      if(rr()<0.55){const tt=0.3+rr()*0.5;ctx.strokeStyle='rgba(255,226,180,.2)';ctx.lineWidth=Math.max(0.6,R*0.005);ctx.beginPath();ctx.moveTo(a0[0]+(a1[0]-a0[0])*0.05,a0[1]+(a1[1]-a0[1])*0.05+(b0[1]-a0[1])*tt);ctx.lineTo(a0[0]+(a1[0]-a0[0])*0.95,a1[1]+(b1[1]-a1[1])*tt);ctx.stroke();}
      ctx.restore();}});}

/* ---------- boxes and roofs (local-frame prisms -> world faces) ---------- */
function btPoly(F,faces,key){return{kind:'poly',key,faces};}
function btBoxFaces(F,u0,u1,v0,v1,z0,z1,col,o){o=o||{};const W=(u,v,z)=>{const w=F.toW(u,v);return[w[0],w[1],z];},nW=(nu,nv)=>{const c=Math.cos(F.a),s=Math.sin(F.a);let x=nu*c-nv*s;const y=nu*s+nv*c;return F.mirror?[-x,y]:[x,y];},out=[];
  const side=(a,b,c2,d,nu,nv,k)=>{const n2=nW(nu,nv),n=[n2[0],n2[1],0];if(n[1]*BT_VIEW[1]<=0.02)return;out.push({pts:[a,b,c2,d],n,col:o.col2?(k?o.col2:col):col,ky:(a[1]+b[1])/2,wall:true});};
  side(W(u0,v1,z0),W(u1,v1,z0),W(u1,v1,z1),W(u0,v1,z1),0,1);side(W(u0,v0,z0),W(u1,v0,z0),W(u1,v0,z1),W(u0,v0,z1),0,-1);side(W(u1,v0,z0),W(u1,v1,z0),W(u1,v1,z1),W(u1,v0,z1),1,0);side(W(u0,v0,z0),W(u0,v1,z0),W(u0,v1,z1),W(u0,v0,z1),-1,0);
  out.sort((a,b)=>a.ky-b.ky);if(!o.notop)out.push({pts:[W(u0,v0,z1),W(u1,v0,z1),W(u1,v1,z1),W(u0,v1,z1)],n:[0,0,1],col:o.top||btMix(col,[255,235,200],0.25),top:true});return out;}
function btBox(F,u0,u1,v0,v1,z0,z1,col,o){const c=F.toW((u0+u1)/2,(v0+v1)/2);return btPoly(F,btBoxFaces(F,u0,u1,v0,v1,z0,z1,col,o),c[1]+(o&&o.dk||0));}
/* gable roof, ridge along u: two slopes + two gable triangles */
function btGable(F,u0,u1,v0,v1,z,zr,col,o){o=o||{};const W=(u,v,zz)=>{const w=F.toW(u,v);return[w[0],w[1],zz];},nW=(nu,nv)=>{const c=Math.cos(F.a),s=Math.sin(F.a);const x=nu*c-nv*s,y=nu*s+nv*c;return F.mirror?[-x,y]:[x,y];},vm=(v0+v1)/2,faces=[],half=(v1-v0)/2,sl=(zr-z)/half;
  const mk=(pts,nu,nv,nz,c,ky)=>{const n2=nW(nu,nv),n=btNorm([n2[0],n2[1],nz]);if(n[0]*BT_VIEW[0]+n[1]*BT_VIEW[1]+n[2]*BT_VIEW[2]<=0.02)return;faces.push({pts,n,col:c,ky});};
  const back=[W(u0,v0,z),W(u1,v0,z),W(u1,vm,zr),W(u0,vm,zr)],front=[W(u0,vm,zr),W(u1,vm,zr),W(u1,v1,z),W(u0,v1,z)];
  mk(back,0,-sl,1,col,W(0,v0,0)[1]);mk(front,0,sl,1,btMix(col,[255,220,180],0.12),W(0,v1,0)[1]);
  const g=o.gable||btMix(col,[60,34,20],0.35);mk([W(u0,v0,z),W(u0,v1,z),W(u0,vm,zr)],-1,0,0,g,0);mk([W(u1,v0,z),W(u1,v1,z),W(u1,vm,zr)],1,0,0,g,0);
  faces.sort((a,b)=>a.ky-b.ky);const c=F.toW((u0+u1)/2,vm);return btPoly(F,faces,c[1]+0.001);}
function btPyramid(F,u0,u1,v0,v1,z,zr,col){const W=(u,v,zz)=>{const w=F.toW(u,v);return[w[0],w[1],zz];},nW=(nu,nv)=>{const c=Math.cos(F.a),s=Math.sin(F.a);const x=nu*c-nv*s,y=nu*s+nv*c;return F.mirror?[-x,y]:[x,y];},um=(u0+u1)/2,vm=(v0+v1)/2,faces=[],ap=W(um,vm,zr),
  tri=(a,b,nu,nv,c)=>{const n2=nW(nu,nv),n=btNorm([n2[0],n2[1],0.8]);if(n[0]*BT_VIEW[0]+n[1]*BT_VIEW[1]+n[2]*BT_VIEW[2]<=0.02)return;faces.push({pts:[a,b,ap],n,col:c,ky:(a[1]+b[1])/2});};
  tri(W(u0,v1,z),W(u1,v1,z),0,1,col);tri(W(u1,v1,z),W(u1,v0,z),1,0,btMix(col,[40,20,12],0.25));tri(W(u0,v0,z),W(u0,v1,z),-1,0,btMix(col,[255,220,180],0.1));tri(W(u1,v0,z),W(u0,v0,z),0,-1,col);
  faces.sort((a,b)=>a.ky-b.ky);const c=F.toW(um,vm);return btPoly(F,faces,c[1]+0.001);}
function btDrawPoly(ctx,o,P,R){o.faces.forEach(f=>{const k=btShade(f.n),fill=btRGB(f.col,k);btPathFace(ctx,f.pts,P);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=0.7;ctx.stroke();
  if(f.wall&&f.plank){ctx.save();btPathFace(ctx,f.pts,P);ctx.clip();const a=P(f.pts[0]),b=P(f.pts[1]),c=P(f.pts[3]);ctx.strokeStyle='rgba(30,16,8,.22)';ctx.lineWidth=Math.max(0.5,R*0.004);for(let q=1;q<5;q++){const t=q/5;ctx.beginPath();ctx.moveTo(a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t);ctx.lineTo(b[0]+(c[0]-a[0])*t,b[1]+(c[1]-a[1])*t);ctx.stroke();}ctx.restore();}});}

/* ---------- the track: closed Catmull-Rom through control points (u,v,z) ---------- */
const BT_HC=[-0.86,0.05],BT_HR=0.36;
const BT_CP=(()=>{const a=[[1.18,-0.30,0.08],[0.80,-0.30,0.10],[0.42,-0.30,0.18],[0.05,-0.31,0.22],[-0.30,-0.34,0.24],[-0.50,-0.28,0.25]];
  for(let k=0;k<=9;k++){const th=(-45+k*30)*Math.PI/180;a.push([BT_HC[0]+BT_HR*Math.cos(th),BT_HC[1]+BT_HR*Math.sin(th),0.26+0.16*k/9]);}
  return a.concat([[-1.24,-0.34,0.42],[-1.50,-0.18,0.38],[-1.62,0.10,0.31],[-1.56,0.38,0.25],[-1.36,0.56,0.19],[-1.04,0.64,0.12],[-0.68,0.62,0.07],[-0.34,0.64,0.13],[0.02,0.62,0.06],[0.42,0.66,0.09],[0.82,0.70,0.06],[1.24,0.55,0.05],[1.50,0.22,0.05],[1.50,-0.14,0.05]]);})();
const BT_HID=[[5.3,6.08],[14.92,16.6]];   /* inside the rock: track undrawn, trains hidden */
const BT_WIN=[];
const BT_PORT=[6.0,15.0];   /* the two holes at the ends of the visible 3/4 helix */
const BT_STN=[[0,1.0]];   /* control-index range of the station platform */
function btCR(p0,p1,p2,p3,t){const t2=t*t,t3=t2*t;return p0.map((_,i)=>0.5*((2*p1[i])+(-p0[i]+p2[i])*t+(2*p0[i]-5*p1[i]+4*p2[i]-p3[i])*t2+(-p0[i]+3*p1[i]-3*p2[i]+p3[i])*t3));}
function btCurve(step){const n=BT_CP.length,P=i=>BT_CP[((i%n)+n)%n],raw=[];for(let i=0;i<n;i++){for(let k=0;k<24;k++){const t=k/24,p=btCR(P(i-1),P(i),P(i+1),P(i+2),t);raw.push({u:p[0],v:p[1],z:p[2],ci:i+t});}}
  /* resample by arc length */const L=[0];for(let i=1;i<=raw.length;i++){const a=raw[i-1],b=raw[i%raw.length];L.push(L[i-1]+Math.hypot(b.u-a.u,b.v-a.v,(b.z-a.z)*0.6));}
  const tot=L[raw.length],M=Math.round(tot/step),S=[];let j=0;for(let m=0;m<M;m++){const s=m/M*tot;while(L[j+1]<s)j++;const f=(s-L[j])/(L[j+1]-L[j]||1),a=raw[j],b=raw[(j+1)%raw.length];let cb=b.ci;if(cb<a.ci)cb+=n;S.push({u:a.u+(b.u-a.u)*f,v:a.v+(b.v-a.v)*f,z:a.z+(b.z-a.z)*f,ci:a.ci+(cb-a.ci)*f});}
  return{S,ds:tot/M,total:tot};}

/* ---------- scene ---------- */
const BT_ROCKS=[
 /* the mountain: a pale banded limestone skirt carrying a bundle of tall fluted red pillars */
 {g:'mtn',first:1,u:-0.88,v:0.02,r:0.46,ex:1.12,h:0.30,n:11,nt:5,pale:2,top:0.8,p:1,ledge:0.45,rough:0.5,seed:101},
 {g:'mtn',u:-0.86,v:-0.04,r:0.17,h:1.20,z0:0.26,n:8,nt:15,top:0.42,p:1.4,ledge:0.22,rough:0.9,lean:[0.03,-0.02],twist:0.7,seed:11,spike:0.16},
 {g:'mtn',u:-0.68,v:-0.12,r:0.15,h:0.86,z0:0.26,n:7,nt:10,top:0.5,p:1.3,ledge:0.25,rough:0.9,seed:23,spike:0.09},
 {g:'mtn',u:-1.03,v:-0.17,r:0.13,h:0.62,z0:0.26,n:7,nt:8,top:0.5,p:1.2,ledge:0.25,rough:0.9,seed:29,spike:0.07},
 /* rim rockwork the track bends around */
 {u:-1.40,v:0.30,r:0.11,h:0.44,n:7,nt:6,top:0.35,ledge:0.3,rough:0.8,seed:51,spike:0.06},
 {u:-1.20,v:-0.60,r:0.22,ex:1.4,h:0.30,n:9,nt:4,top:0.8,ledge:0.5,pal:'mesa',seed:61},
 {u:-0.24,v:-0.66,r:0.20,ex:1.3,h:0.26,n:9,nt:4,top:0.8,ledge:0.5,pal:'mesa',seed:63},
 {u:-0.30,v:0.32,r:0.13,h:0.26,n:7,nt:4,top:0.6,ledge:0.4,pal:'mesa',seed:67},
 {u:-1.52,v:-0.52,r:0.14,h:0.66,n:7,nt:8,top:0.4,p:1.2,ledge:0.3,rough:0.9,spike:0.08,seed:91},
 {u:-1.34,v:-0.66,r:0.11,h:0.40,n:7,nt:5,top:0.4,ledge:0.3,rough:0.9,spike:0.05,seed:93},
 {u:-0.66,v:-0.72,r:0.15,h:0.52,n:7,nt:6,top:0.45,ledge:0.3,rough:0.9,spike:0.06,seed:95},
 {u:-0.44,v:-0.62,r:0.10,h:0.30,n:7,nt:4,top:0.5,ledge:0.3,pal:'mesa',seed:97},
 {u:-1.26,v:0.46,r:0.10,h:0.2,n:7,nt:3,top:0.6,ledge:0.4,pal:'mesa',seed:69},
 /* geyser hex: a pale mineral pad with terraced geyser mounds */
 {g:'gey',first:1,u:0.88,v:0.04,r:0.46,ex:1.2,ey:0.95,h:0.03,n:15,nt:1,top:0.96,rough:0.5,pal:'geyser',ledge:0,seed:71},
 {g:'gey',u:0.80,v:0.05,r:0.17,h:0.15,n:10,nt:4,top:0.45,ledge:0.6,pal:'geyser',seed:73},
 {g:'gey',u:1.06,v:0.17,r:0.10,h:0.07,n:9,nt:2,top:0.5,ledge:0.6,pal:'geyser',seed:75},
 {g:'gey',u:0.56,v:0.12,r:0.09,h:0.06,n:8,nt:2,top:0.5,ledge:0.6,pal:'geyser',seed:77},
 {g:'gey',u:1.04,v:-0.12,r:0.09,h:0.07,n:8,nt:2,top:0.5,ledge:0.6,pal:'geyser',seed:79},
 {g:'gey',u:0.80,v:-0.17,r:0.07,h:0.05,n:8,nt:2,top:0.5,ledge:0.6,pal:'geyser',seed:81}];
(()=>{const rr=btRng(7);for(let i=0;i<16;i++){const a=i/16*6.2832+0.2,u=0.88+Math.cos(a)*0.55*(0.96+rr()*0.1),v=0.04+Math.sin(a)*0.43*(0.96+rr()*0.1);if(v<-0.2)continue;BT_ROCKS.push({g:'gey',u,v,r:0.035+rr()*0.03,h:0.04+rr()*0.06,n:6,nt:2,top:0.6,ledge:0.4,pal:'geyser',rough:0.8,seed:200+i});}})();
const BT_VENTS=[[0.80,0.05,0.12],[1.06,0.17,0.08],[0.56,0.12,0.07],[1.04,-0.12,0.08],[0.80,-0.17,0.06]];
const BT_POOLS=[[0.80,0.05,0.10,0.07,0.11],[1.06,0.17,0.07,0.05,0.075],[0.56,0.12,0.06,0.04,0.065],[1.04,-0.12,0.06,0.04,0.075],[0.80,-0.17,0.05,0.035,0.055]];

function btScene(F){const objs=[],groups={};BT_ROCKS.forEach(s=>{const r=btBuildRock(F,s);if(s.g){(groups[s.g]=groups[s.g]||{kind:'group',kids:[],faces:[],key:0}).kids.push({r,first:s.first});}else objs.push(r);});
  Object.keys(groups).forEach(k=>{const g=groups[k];g.kids.sort((a,b)=>(b.first?1:0)-(a.first?1:0)||a.r.key-b.r.key);g.key=g.kids.find(q=>q.first).r.key;g.list=g.kids.map(q=>q.r);objs.push(g);});
  /* station: platform, long loading shed with a red roof, a ticket office with a pyramid roof */
  const plank=btHex('#9a7650'),wallc=btHex('#8c6a46'),roofc=btHex('#a8452c'),dark=btHex('#5a3e26');
  objs.push(btBox(F,0.76,1.30,-0.40,-0.33,0,0.08,plank,{top:btHex('#b08a5c')}));
  const shed=btBox(F,0.80,1.16,-0.58,-0.42,0,0.24,wallc);shed.faces.forEach(f=>{f.plank=true;});objs.push(shed);
  [0.84,0.98,1.12].forEach(u=>objs.push(btBox(F,u-0.012,u+0.012,-0.405,-0.39,0.0,0.22,dark,{notop:0})));
  objs.push(btBox(F,0.86,0.94,-0.4,-0.395,0.0,0.15,btHex('#2a1a10'),{notop:1}));
  objs.push(btGable(F,0.76,1.20,-0.62,-0.38,0.24,0.38,roofc));
  const off=btBox(F,1.22,1.38,-0.58,-0.42,0,0.30,btHex('#7e5c3c'));off.faces.forEach(f=>{f.plank=true;});objs.push(off);objs.push(btPyramid(F,1.18,1.42,-0.62,-0.38,0.30,0.48,btHex('#7a3a28')));
  /* a little mine shack with a bell tower on the limestone skirt */
  const sh=btBox(F,-0.96,-0.76,0.08,0.20,0.27,0.40,btHex('#8c6a46'));sh.faces.forEach(f=>{f.plank=true;});const sr=btGable(F,-0.99,-0.73,0.06,0.22,0.40,0.50,btHex('#7a4a30'));
  const tw=btBox(F,-0.89,-0.83,0.11,0.17,0.40,0.56,btHex('#6a4a2e'));const tr=btPyramid(F,-0.91,-0.81,0.09,0.19,0.56,0.66,btHex('#5a3a28'));
  if(groups.mtn){[sh,sr,tw,tr].forEach(o=>groups.mtn.list.push(o));}else objs.push(sh,sr,tw,tr);
  Object.keys(groups).forEach(k=>{const g=groups[k];const f=g.list[0];const rest=g.list.slice(1).sort((a,b)=>a.key-b.key);g.list=[f].concat(rest);g.faces=[];g.list.forEach(o=>g.faces.push(...o.faces));});
  return objs;}

/* ---------- baking ---------- */
function btBake(mode,dir,R,scale){btBake._c=btBake._c||{};const key=[mode,dir,R,scale].join('|');if(btBake._c[key])return btBake._c[key];
  const mirror=dir==='NE-SW'||dir==='E-W',F=btFrame(mode,mirror),sc=scale,objs=btScene(F),C=btCurve(0.02),S=C.S,n=S.length;
  const W=(u,v,z)=>{const w=F.toW(u,v);return[w[0],w[1],z||0];};
  const path=S.map(s=>W(s.u,s.v,s.z));
  /* heading and lateral direction in world xy */
  const hd=path.map((p,i)=>{const a=path[(i-1+n)%n],b=path[(i+1)%n];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;return[dx/l,dy/l];});
  const inRange=(ci,rs)=>rs.some(r=>ci>=r[0]&&ci<r[1]);
  const vis2=S.map(s=>!inRange(s.ci,BT_HID)),vis=vis2,stn=S.map(s=>inRange(s.ci,BT_STN)),lift=S.map(s=>inRange(s.ci,[[1.0,16.0]]));
  /* extents */
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const ext=(X,Y,Z)=>{const sx=X,sy=0.58*Y-Z;x0=Math.min(x0,sx);x1=Math.max(x1,sx);y0=Math.min(y0,sy);y1=Math.max(y1,sy);};
  objs.forEach(o=>o.faces.forEach(f=>f.pts.forEach(p=>ext(p[0],p[1],p[2]))));path.forEach(p=>{ext(p[0],p[1],p[2]+0.04);ext(p[0],p[1],0);});BT_VENTS.forEach(v=>{const p=W(v[0],v[1],v[2]);ext(p[0],p[1],p[2]+0.55);});
  const pad=0.16,PW=Math.ceil((x1-x0+pad*2)*R*sc),PH=Math.ceil((y1-y0+pad*2)*R*sc),ox=Math.round((-x0+pad)*R*sc),oy=Math.round((-y0+pad)*R*sc);
  const cv=document.createElement('canvas');cv.width=PW;cv.height=PH;const ctx=cv.getContext('2d');ctx.lineJoin='round';ctx.lineCap='round';
  const P=p=>[ox+p[0]*R*sc,oy+(0.58*p[1]-p[2])*R*sc];const Q=(X,Y,Z)=>P([X,Y,Z]);
  const Rp=R*sc;
  /* track items, keyed by world Y so rocks and rails interleave */
  const items=objs.map(o=>({key:o.key,o}));
  const deck='#7a5434',deckD='#3f2a1a',rail='#2c2724',post='#6a4a2c',postD='#4a321e';
  let acc=0,nextSup=0.03;
  for(let i=0;i<n;i++){const j=(i+1)%n;if(!vis[i]&&!vis[j])continue;const a=path[i],b=path[j],ha=hd[i],hb=hd[j],hw=0.03;
    let key=(a[1]+b[1])/2+0.002;if(S[i].ci>6.05&&S[i].ci<14.95)key=Math.max(0.03,key);
    items.push({key,draw:()=>{const la=[a[0]-ha[1]*hw,a[1]+ha[0]*hw,a[2]],ra=[a[0]+ha[1]*hw,a[1]-ha[0]*hw,a[2]],lb=[b[0]-hb[1]*hw,b[1]+hb[0]*hw,b[2]],rb=[b[0]+hb[1]*hw,b[1]-hb[0]*hw,b[2]];
      const th=0.03;const dn=p=>[p[0],p[1],p[2]-th];
      ctx.fillStyle=deckD;ctx.beginPath();[la,lb,rb,ra].forEach((p,q)=>{const s=P(dn(p));q?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1]);});ctx.closePath();ctx.fill();
      ctx.fillStyle=deck;ctx.beginPath();[la,lb,rb,ra].forEach((p,q)=>{const s=P(p);q?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1]);});ctx.closePath();ctx.fill();ctx.strokeStyle=deck;ctx.lineWidth=0.8;ctx.stroke();
      ctx.strokeStyle=rail;ctx.lineWidth=Math.max(0.8,Rp*0.0045);[0.55,-0.55].forEach(k=>{const p=P([a[0]-ha[1]*hw*k,a[1]+ha[0]*hw*k,a[2]]),q=P([b[0]-hb[1]*hw*k,b[1]+hb[0]*hw*k,b[2]]);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();});
      if(i%3===0){ctx.strokeStyle='rgba(30,18,10,.55)';ctx.lineWidth=Math.max(0.7,Rp*0.004);const p=P(la),q=P(ra);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}}});
    acc+=C.ds;
    if(acc>=nextSup&&a[2]>0.075&&!(S[i].ci>4.5&&S[i].ci<17.2)){nextSup=acc+0.15;items.push({key:a[1]+0.001,draw:()=>{const h=a[2],lat=0.032,pl=[a[0]-ha[1]*lat,a[1]+ha[0]*lat],pr=[a[0]+ha[1]*lat,a[1]-ha[0]*lat];
      ctx.lineCap='butt';ctx.strokeStyle=postD;ctx.lineWidth=Math.max(1.2,Rp*0.012);[pl,pr].forEach(p=>{const t=P([p[0],p[1],0]),u=P([p[0],p[1],h-0.02]);ctx.beginPath();ctx.moveTo(t[0],t[1]);ctx.lineTo(u[0],u[1]);ctx.stroke();});
      ctx.strokeStyle=post;ctx.lineWidth=Math.max(1,Rp*0.0085);[pl,pr].forEach(p=>{const t=P([p[0],p[1],0]),u=P([p[0],p[1],h-0.02]);ctx.beginPath();ctx.moveTo(t[0],t[1]);ctx.lineTo(u[0],u[1]);ctx.stroke();});
      const bands=Math.max(1,Math.round(h/0.14));for(let k=0;k<bands;k++){const z0=k*h/bands,z1=(k+1)*h/bands-0.01;ctx.lineWidth=Math.max(0.8,Rp*0.0055);ctx.strokeStyle=post;[[pl,pr],[pr,pl]].forEach(([s,e],q)=>{const A=P([s[0],s[1],q?z1:z0]),B=P([e[0],e[1],q?z0:z1]);ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.stroke();});const A=P([pl[0],pl[1],z1]),B=P([pr[0],pr[1],z1]);ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.stroke();}
      ctx.lineCap='round';}});}}

  /* helix: dark slots cut into the rock behind each visible arc, and timbered tunnel mouths */
  const near=ci=>{let bi=0,bd=1e9;for(let i=0;i<n;i++){const d=Math.abs(S[i].ci-ci);if(d<bd){bd=d;bi=i;}}return bi;};
  BT_WIN.forEach(w=>{const i0=near(w[0])-4,i1=near(w[1])+4,top=[],bot=[];let ky=0;for(let i=i0;i<=i1;i++){const p=path[(i+n)%n];top.push([p[0],p[1],p[2]+0.115]);bot.push([p[0],p[1],p[2]-0.035]);ky+=p[1];}ky/=(i1-i0+1);
    items.push({key:ky-0.03,draw:()=>{const tp=top.map(P),bt=bot.map(P);ctx.beginPath();tp.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));for(let k=bt.length-1;k>=0;k--)ctx.lineTo(bt[k][0],bt[k][1]);ctx.closePath();
      const g=ctx.createLinearGradient(0,tp[Math.floor(tp.length/2)][1],0,bt[Math.floor(bt.length/2)][1]);g.addColorStop(0,'#3a1e12');g.addColorStop(1,'#120a06');ctx.fillStyle=g;ctx.fill();
      ctx.strokeStyle='#e0a070';ctx.lineWidth=Math.max(1,Rp*0.007);ctx.beginPath();tp.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();}});});
  BT_PORT.forEach(ci=>{const i=near(ci),p=path[i],h=hd[i];items.push({key:0.0305,draw:()=>{const c=P(p),w=Rp*0.052,ht=Rp*0.085,sk=h[1]*Rp*0.02;
      const arch=(ww,hh)=>{ctx.beginPath();ctx.moveTo(c[0]-ww,c[1]);ctx.lineTo(c[0]-ww,c[1]-hh*0.7+sk);ctx.quadraticCurveTo(c[0]-ww,c[1]-hh+sk,c[0],c[1]-hh+sk);ctx.quadraticCurveTo(c[0]+ww,c[1]-hh+sk,c[0]+ww,c[1]-hh*0.7+sk);ctx.lineTo(c[0]+ww,c[1]);ctx.closePath();};arch(w*1.45,ht*1.22);ctx.fillStyle='#d58a54';ctx.fill();ctx.strokeStyle='#7a3a22';ctx.lineWidth=Math.max(1,Rp*0.006);ctx.stroke();ctx.fillStyle='#120a06';ctx.beginPath();ctx.moveTo(c[0]-w,c[1]);ctx.lineTo(c[0]-w,c[1]-ht*0.7+sk);ctx.quadraticCurveTo(c[0]-w,c[1]-ht+sk,c[0],c[1]-ht+sk);ctx.quadraticCurveTo(c[0]+w,c[1]-ht+sk,c[0]+w,c[1]-ht*0.7+sk);ctx.lineTo(c[0]+w,c[1]);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#8a6038';ctx.lineWidth=Math.max(1.4,Rp*0.011);ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(c[0]-w,c[1]);ctx.lineTo(c[0]-w,c[1]-ht*0.7+sk);ctx.moveTo(c[0]+w,c[1]);ctx.lineTo(c[0]+w,c[1]-ht*0.7+sk);ctx.stroke();
      ctx.strokeStyle='#a97a48';ctx.beginPath();ctx.moveTo(c[0]-w*1.25,c[1]-ht*0.74+sk);ctx.lineTo(c[0]+w*1.25,c[1]-ht*0.74+sk);ctx.stroke();ctx.lineCap='round';}});});
  /* geyser pools drawn on top of their mounds */
  BT_POOLS.forEach(pl=>{const w=W(pl[0],pl[1],pl[4]);items.push({key:w[1]+0.0005,draw:()=>{const c=P(w);ctx.fillStyle='#d7cba8';ctx.beginPath();ctx.ellipse(c[0],c[1],pl[2]*Rp*1.08,pl[3]*Rp*1.08*0.58/0.58*0.58*1.7*0.58,0,0,7);ctx.fill();
      const g=ctx.createRadialGradient(c[0],c[1],0,c[0],c[1],pl[2]*Rp);g.addColorStop(0,'#8fe6dc');g.addColorStop(1,'#3fb6b0');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(c[0],c[1],pl[2]*Rp*0.86,pl[3]*Rp*0.86*0.58/0.58*0.58*1.7*0.58,0,0,7);ctx.fill();}});});
  items.sort((a,b)=>a.key-b.key);
  items.forEach(it=>{if(it.o){const o=it.o;if(o.kind==='group')o.list.forEach(r=>r.kind==='rock'?btDrawRock(ctx,r,P,Rp):btDrawPoly(ctx,r,P,Rp));else if(o.kind==='rock')btDrawRock(ctx,o,P,Rp);else btDrawPoly(ctx,o,P,Rp);}else it.draw();});
  const vents=BT_VENTS.map(v=>W(v[0],v[1],v[2]));
  const S2={body:cv,ox:ox/sc,oy:oy/sc,w:PW/sc,h:PH/sc,path,vis:vis2,stn,lift,hd,N:n,ds:C.ds,vents,mirror,F,objs};btBake._c[key]=S2;return S2;}

/* ---------- animation: trains on the baked track, geyser steam ---------- */
function btTiming(S){if(S._T)return S._T;const N=S.N,Tm=[0];for(let i=0;i<N;i++){const p=S.path[i],z=p[2];let sp=Math.max(0.2,0.95*Math.sqrt(Math.max(0,0.5-z)+0.02));if(S.lift[i])sp=0.17;if(S.stn[i])sp=Math.min(sp,0.2);Tm.push(Tm[i]+S.ds/sp);}return S._T={Tm,total:Tm[N]};}
function btIdx(T,t){const tt=((t%T.total)+T.total)%T.total;let lo=0,hi=T.Tm.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(T.Tm[m]<=tt)lo=m;else hi=m;}return lo+(tt-T.Tm[lo])/((T.Tm[lo+1]-T.Tm[lo])||1);}
function btPlumeSprite(){if(btPlumeSprite._c)return btPlumeSprite._c;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'rgba(255,255,255,0.95)');gr.addColorStop(0.45,'rgba(240,244,248,0.55)');gr.addColorStop(1,'rgba(235,240,246,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return btPlumeSprite._c=c;}
function btAnimDraw(ctx,cx,cy,R,mode,dir,o){o=o||{};const sc=o.scale||2,S=btBake(mode,dir,R,sc),t=(o.t===undefined||o.t===null)?2.5:o.t*(o.speed||1),T=btTiming(S),P=S.path,N=S.N;
  const pr=i=>{const p=P[((i%N)+N)%N];return[cx+p[0]*R,cy+(0.58*p[1]-p[2])*R];};
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(o.trains!==false){const nt=o.count||2,ncar=4,gap=Math.max(1,Math.round(0.085/S.ds));
    for(let k=0;k<nt;k++){const fi=btIdx(T,t+k*T.total/nt);for(let c=ncar-1;c>=0;c--){const idx=Math.floor(fi)-c*gap,ii=((idx%N)+N)%N,j=(ii+3)%N,jm=(ii-3+N)%N;if(!S.vis[ii]||!S.vis[j]||!S.vis[jm])continue;
      const a=pr(ii),b=pr(j),a0=pr(jm),dx=b[0]-a0[0],dy=b[1]-a0[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,nx=-uy,ny=ux,Lc=R*0.045,Wc=R*0.034,lift=R*0.024,bx=a[0],by=a[1]-lift;
      ctx.fillStyle='rgba(20,14,10,.3)';ctx.beginPath();ctx.ellipse(a[0],a[1]+R*0.004,Lc*0.9,Wc*0.42,Math.atan2(uy,ux),0,7);ctx.fill();
      const poly=(pts,f,st)=>{ctx.beginPath();pts.forEach((p,q)=>q?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=f;ctx.fill();if(st){ctx.strokeStyle=st;ctx.lineWidth=Math.max(0.6,R*0.004);ctx.stroke();}};
      const body=[[bx-ux*Lc+nx*Wc*0.5,by-uy*Lc+ny*Wc*0.5],[bx+ux*Lc+nx*Wc*0.5,by+uy*Lc+ny*Wc*0.5],[bx+ux*Lc-nx*Wc*0.5,by+uy*Lc-ny*Wc*0.5],[bx-ux*Lc-nx*Wc*0.5,by-uy*Lc-ny*Wc*0.5]];
      poly(body.map(p=>[p[0],p[1]+R*0.016]),c===0?'#3a2a22':'#5a3a22');poly(body,c===0?'#5a463c':'#8a5a36','#2b1a10');
      if(c===0){ctx.fillStyle='#2a2420';ctx.beginPath();ctx.arc(bx+ux*Lc*0.55,by+uy*Lc*0.55-R*0.012,R*0.011,0,7);ctx.fill();ctx.fillRect(bx+ux*Lc*0.55-R*0.004,by+uy*Lc*0.55-R*0.03,R*0.008,R*0.02);ctx.fillStyle='#a8452c';ctx.fillRect(bx-ux*Lc*0.5-R*0.01,by-uy*Lc*0.5-R*0.02,R*0.02,R*0.014);}
      else{ctx.fillStyle='#3a2616';ctx.beginPath();ctx.ellipse(bx,by-R*0.003,Lc*0.62,Wc*0.26,Math.atan2(uy,ux),0,7);ctx.fill();ctx.fillStyle=['#e8a030','#4aa0d8','#d9433b','#6fbf5a'][(c+k)%4];ctx.beginPath();ctx.ellipse(bx,by-R*0.01,Lc*0.34,Wc*0.2,Math.atan2(uy,ux),0,7);ctx.fill();}}}}
  if(o.steam!==false){const sp=btPlumeSprite();S.vents.forEach((v,gi)=>{const per=6+((gi*37)%5),ph=((gi*0.173)%1)*per,tt=((t+ph)%per)/per,erupt=tt<0.36?Math.sin(tt/0.36*Math.PI):0,H=R*(0.16+0.5*erupt*(gi===0?1.15:0.8)),n=16;
      for(let q=0;q<n;q++){const age=((t*0.5+q/n+gi*0.31)%1),h=age*H*(0.4+0.6*Math.min(1,0.3+erupt)),spread=R*0.02+age*R*(0.03+0.06*erupt),sx=cx+v[0]*R+Math.sin(q*2.4+gi+t*0.8)*spread,sy=cy+(0.58*v[1]-v[2])*R-h,size=R*(0.03+age*0.07+0.04*erupt),al=(1-age)*(0.3+0.55*erupt);ctx.globalAlpha=Math.min(0.85,al);ctx.drawImage(sp,sx-size,sy-size,size*2,size*2);}});ctx.globalAlpha=1;}
  ctx.restore();}

/* ===== API ===== */
function btDrawSprite(ctx,cx,cy,R,mode,dir,o){o=o||{};const sc=o.scale||Math.max(1,Math.min(2,(typeof devicePixelRatio==='number'?devicePixelRatio:1))),s=btBake(mode,dir,R,sc);ctx.drawImage(s.body,cx-s.ox,cy-s.oy,s.w,s.h);btAnimDraw(ctx,cx,cy,R,mode,dir,Object.assign({},o,{scale:sc}));}
function drawBigThunderSide(ctx,cx,cy,R,o){o=o||{};btDrawSprite(ctx,cx,cy,R,'side',o.flip?'E-W':'W-E',o);}
function drawBigThunderDiag(ctx,cx,cy,R,o){o=o||{};btDrawSprite(ctx,cx,cy,R,'diag',o.dir==='NE-SW'?'NE-SW':'NW-SE',o);}
function bigThunderCycle(R){const s=btBake('side','W-E',R||100,Math.max(1,Math.min(2,(typeof devicePixelRatio==='number'?devicePixelRatio:1))));return btTiming(s).total;}
function prebakeBigThunder(R,scale){const sc=scale||Math.max(1,Math.min(2,(typeof devicePixelRatio==='number'?devicePixelRatio:1)));btBake('side','W-E',R,sc);btBake('diag','NW-SE',R,sc);btBake('diag','NE-SW',R,sc);}
/* footprint: the two tiles plus ground circles over the mountain, rockwork, station and geyser field, for keeping land scenery clear */
function bigThunderFootprint(R,mode,dir){bigThunderFootprint._c=bigThunderFootprint._c||{};const ck=mode+dir+R;if(bigThunderFootprint._c[ck])return bigThunderFootprint._c[ck];
  const m=(dir==='NE-SW'||dir==='E-W'),F=btFrame(mode,m),c=[];
  BT_ROCKS.forEach(s=>{if(s.z0)return;const w=F.toW(s.u,s.v);c.push({x:w[0]*R,y:0.58*w[1]*R,r:R*(s.r*(s.ex||1)+0.04)*(s.h<0.1?0.9:1)});});
  [[1.0,-0.46,0.2],[1.3,-0.5,0.14]].forEach(q=>{const w=F.toW(q[0],q[1]);c.push({x:w[0]*R,y:0.58*w[1]*R,r:R*q[2]});});
  const hexes=mode==='side'?[[-0.866*R,0],[0.866*R,0]]:[[-0.433*R*(m?-1:1),-0.435*R],[0.433*R*(m?-1:1),0.435*R]];
  return bigThunderFootprint._c[ck]={tiles:hexes,circles:c};}
      return { side: drawBigThunderSide, diag: drawBigThunderDiag };
    })(),
  };
  return Object.freeze({ coasters: Object.freeze(coasters), tracked: Object.freeze(tracked), legendary: Object.freeze(legendary) });
})();
