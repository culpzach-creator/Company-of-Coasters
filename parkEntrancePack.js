const PARK_ENTRANCE_PACK = (() => {

const FT_SKIN={};
/* ===== FLYING THEATER SKINS: shared toolkit. Projection: I(X,Y,Z)=[cx+(X-Y)*0.7S, cy+(X+Y)*0.35S - Z*S]; +Y face = left-front, +X face = right-front ===== */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const FK={
  sh(hex,a){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const f=c=>Math.max(0,Math.min(255,Math.round(a<0?c*(1+a):c+(255-c)*a)));return '#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);},
  mix(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=(s)=>Math.round(((A>>s)&255)*(1-t)+((B>>s)&255)*t);return '#'+((1<<24)+(f(16)<<16)+(f(8)<<8)+f(0)).toString(16).slice(1);},
  poly(g,pts,fill,stroke,lw){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill();g.strokeStyle=fill;g.lineWidth=0.6;g.lineJoin='round';g.stroke();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.lineJoin='round';g.stroke();}},
  ln(g,a,b,col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();},
  ell(g,p,rx,ry,fill,stroke,lw){g.beginPath();g.ellipse(p[0],p[1],Math.max(0.4,rx),Math.max(0.4,ry),0,0,7);if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();}},
  curve(g,pts,col,w,close,fill){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(close)g.closePath();if(fill){g.fillStyle=fill;g.fill();}if(col){g.strokeStyle=col;g.lineWidth=w||1;g.lineJoin='round';g.lineCap='round';g.stroke();}},
  /* three-face box: top, +Y face (left), +X face (right) */
  box(g,I,x0,x1,y0,y1,z0,z1,cT,cL,cR,stroke,lw){FK.poly(g,[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)],cT,stroke,lw);FK.poly(g,[I(x0,y1,z0),I(x1,y1,z0),I(x1,y1,z1),I(x0,y1,z1)],cL,stroke,lw);FK.poly(g,[I(x1,y0,z0),I(x1,y1,z0),I(x1,y1,z1),I(x1,y0,z1)],cR,stroke,lw);},
  /* art on a vertical plane, local units = tenths of a world unit, x toward screen-right, y up */
  art(g,I,S,O,dx,dy,W,H,fn,clipPts,dark){const p0=I(O[0],O[1],O[2]),p1=I(O[0]+dx/10,O[1]+dy/10,O[2]);g.save();if(clipPts){g.beginPath();clipPts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();}g.transform(p1[0]-p0[0],p1[1]-p0[1],0,-S/10,p0[0],p0[1]);fn(g,W,H);if(dark){g.fillStyle='rgba(8,12,28,'+dark+')';g.fillRect(-5,-5,W+10,H+10);}g.restore();},
  /* +Y face (left-front): from x0..x1 at y, z0..z1; optional clip polygon in [X,Z] pairs */
  faceY(g,I,S,x0,x1,y,z0,z1,fn,o){o=o||{};const clip=o.clip?o.clip.map(([X,Z])=>I(X,y,Z)):[I(x0,y,z0),I(x1,y,z0),I(x1,y,z1),I(x0,y,z1)];FK.art(g,I,S,[x0,y,z0],1,0,(x1-x0)*10,(z1-z0)*10,fn,clip,o.dark||0);},
  /* +X face (right-front): from y0..y1 at x; local x runs from the front corner (y1) back to y0 */
  faceX(g,I,S,x,y0,y1,z0,z1,fn,o){o=o||{};const clip=o.clip?o.clip.map(([Y,Z])=>I(x,Y,Z)):[I(x,y1,z0),I(x,y0,z0),I(x,y0,z1),I(x,y1,z1)];FK.art(g,I,S,[x,y1,z0],0,-1,(y1-y0)*10,(z1-z0)*10,fn,clip,o.dark===undefined?0.22:o.dark);},
  /* ground-plane art, local (u,v) tenths along +X / +Y */
  ground(g,I,S,x0,x1,y0,y1,fn,clip){const p0=I(x0,y0,0),px=I(x0+0.1,y0,0),py=I(x0,y0+0.1,0);g.save();g.beginPath();(clip||[I(x0,y0,0),I(x1,y0,0),I(x1,y1,0),I(x0,y1,0)]).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();g.transform(px[0]-p0[0],px[1]-p0[1],py[0]-p0[0],py[1]-p0[1],p0[0],p0[1]);fn(g,(x1-x0)*10,(y1-y0)*10);g.restore();},
  /* bilinear grid of cells between four screen points (u along P00->P10, v along P00->P01) */
  grid(g,P00,P10,P11,P01,rows,cols,fn){const L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],Q=(u,v)=>L(L(P00,P10,u),L(P01,P11,u),v);for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const r=fn(i,j,rows,cols);if(!r)continue;const pts=[Q(j/cols,i/rows),Q((j+1)/cols,i/rows),Q((j+1)/cols,(i+1)/rows),Q(j/cols,(i+1)/rows)];FK.poly(g,pts,r.fill,r.stroke,r.lw);}return Q;},
  txt(g,str,x,y,size,col,maxW){g.save();g.scale(1,-1);g.font='bold '+size+'px Arial Black, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(str,x,-y,maxW);g.restore();}
};
/* ---- flat texture painters for art(): (g,W,H,...) y up ---- */
const FT_TEX={
  stone(g,W,H,base,seed,ch,joint){const r=mulberry(seed||1);ch=ch||7;g.fillStyle=base;g.fillRect(0,0,W,H);let row=0;for(let y=0;y<H;y+=ch,row++){let x=-(row%2)*ch*0.9;while(x<W){const w=ch*(1.3+r()*1.6);g.fillStyle=FK.sh(base,(r()-0.5)*0.22);g.fillRect(x+0.4,y+0.4,w-0.8,ch-0.8);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+0.4,y+ch-1.4,w-0.8,0.9);x+=w;}}g.strokeStyle=joint||'rgba(20,20,30,.35)';g.lineWidth=0.7;for(let y=0;y<=H;y+=ch){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}},
  planks(g,W,H,base,seed,pw,gap){const r=mulberry(seed||1);pw=pw||4;g.fillStyle=base;g.fillRect(0,0,W,H);for(let x=0;x<W;x+=pw){g.fillStyle=FK.sh(base,(r()-0.5)*0.2);g.fillRect(x+0.3,0,pw-0.6,H);if(r()<0.5){g.strokeStyle='rgba(30,16,6,.18)';g.lineWidth=0.5;g.beginPath();g.moveTo(x+pw*0.4,r()*H);g.lineTo(x+pw*0.5,r()*H);g.stroke();}}g.strokeStyle=gap||'rgba(20,10,4,.45)';g.lineWidth=0.8;for(let x=0;x<=W;x+=pw){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}},
  logs(g,W,H,base,seed,ld){const r=mulberry(seed||1);ld=ld||6;g.fillStyle=FK.sh(base,-0.4);g.fillRect(0,0,W,H);for(let y=0;y<H;y+=ld){const c=FK.sh(base,(r()-0.5)*0.14);const gr=g.createLinearGradient(0,y,0,y+ld);gr.addColorStop(0,FK.sh(c,0.2));gr.addColorStop(0.5,c);gr.addColorStop(1,FK.sh(c,-0.35));g.fillStyle=gr;g.fillRect(0,y,W,ld-0.4);g.strokeStyle='rgba(255,230,190,.12)';g.lineWidth=0.5;for(let k=0;k<3;k++){const yy=y+ld*(0.25+k*0.25);g.beginPath();g.moveTo(r()*W*0.3,yy);g.lineTo(W*(0.5+r()*0.5),yy);g.stroke();}}},
  stucco(g,W,H,base,seed){const r=mulberry(seed||1);g.fillStyle=base;g.fillRect(0,0,W,H);for(let k=0;k<Math.floor(W*H/18);k++){g.fillStyle=r()<0.5?'rgba(255,255,255,.08)':'rgba(60,30,10,.07)';g.fillRect(r()*W,r()*H,1+r()*3,1+r()*2);}for(let k=0;k<3;k++){const x=r()*W,y=r()*H*0.8;const gr=g.createRadialGradient(x,y,0,x,y,W*0.25);gr.addColorStop(0,'rgba(90,50,20,.1)');gr.addColorStop(1,'rgba(90,50,20,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);}},
  panels(g,W,H,base,seed,pw,ph,gap){const r=mulberry(seed||1);g.fillStyle=base;g.fillRect(0,0,W,H);for(let y=0;y<H;y+=ph)for(let x=0;x<W;x+=pw){g.fillStyle=FK.sh(base,(r()-0.5)*0.07);g.fillRect(x+0.4,y+0.4,pw-0.8,ph-0.8);}g.strokeStyle=gap||'rgba(20,30,50,.32)';g.lineWidth=0.7;for(let x=0;x<=W;x+=pw){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}for(let y=0;y<=H;y+=ph){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}},
  /* pointed / round arch cut-outs for windows and doors: draws a filled arch shape at x..x+w, y..y+h (spring at y+h-rise) */
  arch(g,x,y,w,h,fill,kind,rise){rise=rise===undefined?w*0.5:rise;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-rise);if(kind==='point'){g.quadraticCurveTo(x,y+h-rise*0.2,x+w/2,y+h);g.quadraticCurveTo(x+w,y+h-rise*0.2,x+w,y+h-rise);}else if(kind==='flat'){g.lineTo(x,y+h);g.lineTo(x+w,y+h);}else{g.arc(x+w/2,y+h-rise,w/2,Math.PI,0);}g.lineTo(x+w,y);g.closePath();g.fillStyle=fill;g.fill();}
};
/* ---- shared building blocks ---- */
const FB={
  /* gable roof, ridge along Y: right slope (+X side) is textured with a grid; gable end drawn by the caller; returns slope corner points */
  slopeRight(g,I,xm,x1,y0,y1,zr,ze,rows,cols,fn){return FK.grid(g,I(xm,y0,zr),I(xm,y1,zr),I(x1,y1,ze),I(x1,y0,ze),rows,cols,fn);},
  disc(g,p,rx,ry,col,rim,lw){FK.ell(g,p,rx,ry,col,rim,lw);},
  /* a vertical cylinder (screen gradient) */
  cyl(g,I,S,X,Y,r,z0,z1,col,topCol){const b=I(X,Y,z0),t=I(X,Y,z1),rx=0.99*r*S,ry=0.495*r*S;const gr=g.createLinearGradient(b[0]-rx,0,b[0]+rx,0);gr.addColorStop(0,FK.sh(col,0.22));gr.addColorStop(0.45,col);gr.addColorStop(1,FK.sh(col,-0.38));g.beginPath();g.moveTo(b[0]-rx,b[1]);g.lineTo(t[0]-rx,t[1]);g.lineTo(t[0]+rx,t[1]);g.lineTo(b[0]+rx,b[1]);g.ellipse(b[0],b[1],rx,ry,0,0,Math.PI);g.closePath();g.fillStyle=gr;g.fill();if(topCol)FK.ell(g,t,rx,ry,topCol);return t;},
  /* a cone roof over a cylinder-ish base: apex at z1 */
  cone(g,I,S,X,Y,r,z0,z1,col,courses){const b=I(X,Y,z0),t=I(X,Y,z1),rx=0.99*r*S,ry=0.495*r*S;const gr=g.createLinearGradient(b[0]-rx,0,b[0]+rx,0);gr.addColorStop(0,FK.sh(col,0.2));gr.addColorStop(0.45,col);gr.addColorStop(1,FK.sh(col,-0.4));g.beginPath();g.moveTo(b[0]-rx,b[1]);g.lineTo(t[0],t[1]);g.lineTo(b[0]+rx,b[1]);g.ellipse(b[0],b[1],rx,ry,0,0,Math.PI);g.closePath();g.fillStyle=gr;g.fill();if(courses){g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=S*0.05;for(let k=1;k<courses;k++){const f=k/courses,cy=b[1]+(t[1]-b[1])*f,rr=rx*(1-f);g.beginPath();g.ellipse(b[0],cy,rr,rr*0.5,0,0,Math.PI);g.stroke();}}return t;},
  /* hemisphere dome from a base ellipse; gores optional; returns apex */
  dome(g,I,S,X,Y,r,z0,h,colFn,n,rib){const c=I(X,Y,z0),rx=0.99*r*S,ryb=0.495*r*S,hh=h*S;const sil=()=>{g.beginPath();g.moveTo(c[0]-rx,c[1]);g.quadraticCurveTo(c[0]-rx*1.12,c[1]-hh*0.42,c[0],c[1]-hh);g.quadraticCurveTo(c[0]+rx*1.12,c[1]-hh*0.42,c[0]+rx,c[1]);g.ellipse(c[0],c[1],rx,ryb,0,0,Math.PI,false);g.closePath();};g.save();sil();g.clip();n=n||12;for(let k=0;k<n;k++){const t0=-1+2*k/n,t1=-1+2*(k+1)/n,b0=[c[0]+rx*t0,c[1]+ryb*Math.sqrt(Math.max(0,1-t0*t0))],b1=[c[0]+rx*t1,c[1]+ryb*Math.sqrt(Math.max(0,1-t1*t1))];g.beginPath();g.moveTo(c[0],c[1]-hh);g.quadraticCurveTo(c[0]+rx*t0*1.12,c[1]-hh*0.42,b0[0],b0[1]);g.lineTo(b1[0],b1[1]);g.quadraticCurveTo(c[0]+rx*t1*1.12,c[1]-hh*0.42,c[0],c[1]-hh);g.fillStyle=colFn(k);g.fill();if(rib){g.strokeStyle=rib;g.lineWidth=S*0.06;g.stroke();}}const gr=g.createLinearGradient(c[0]-rx,0,c[0]+rx,0);gr.addColorStop(0,'rgba(255,255,255,.24)');gr.addColorStop(0.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(10,15,30,.44)');g.fillStyle=gr;g.fillRect(c[0]-rx,c[1]-hh,rx*2,hh+ryb);g.restore();return [c[0],c[1]-hh];},
  glow(g,p,r,col){const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill();},
  /* a ground apron (paving) under the building and in front: hex-safe diamond */
  apron(g,I,S,x0,x1,y0,y1,col,edge,texFn){const d=[I(x0,y0,0),I(x1,y0,0),I(x1,y1,0),I(x0,y1,0)];FK.poly(g,d,col,edge,S*0.12);if(texFn)FK.ground(g,I,S,x0,x1,y0,y1,texFn);},
  shadow(g,I,S,x0,x1,y0,y1){g.save();g.translate(S*0.8,S*0.5);g.globalAlpha=0.24;FK.poly(g,[I(x0,y0,0),I(x1,y0,0),I(x1,y1,0),I(x0,y1,0)],'#0c1218');g.restore();}
};


/* ===== PARK ENTRANCE PACK: shared helpers on top of the skin toolkit (FK / FT_TEX / FB) ===== */
const PE_SKIN={},PE_ANIM={};
const PH={
  tri(b){return[FK.sh(b,0.16),b,FK.sh(b,-0.32)];},
  paving(g,W,H,base,seed,cs,joint){const r=mulberry(seed||1);cs=cs||5;g.fillStyle=base;g.fillRect(0,0,W,H);for(let y=0;y<H;y+=cs){const off=(((y/cs)|0)%2)?cs*0.5:0;for(let x=-off;x<W;x+=cs){const w=cs*(0.8+r()*0.4);g.fillStyle=FK.sh(base,(r()-0.5)*0.2);g.fillRect(x+0.4,y+0.4,w-0.8,cs-0.8);}}g.strokeStyle=joint||'rgba(30,30,30,.25)';g.lineWidth=0.5;for(let y=0;y<=H;y+=cs){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}},
  speckle(g,W,H,base,seed,n,spread){const r=mulberry(seed||1);g.fillStyle=base;g.fillRect(0,0,W,H);for(let k=0;k<(n||W*H/10);k++){g.fillStyle=FK.sh(base,(r()-0.5)*(spread||0.3));g.fillRect(r()*W,r()*H,1+r()*2.2,1+r()*1.5);}},
  guests(g,I,S,list){list.slice().sort((a,b)=>(a[0]+a[1])-(b[0]+b[1])).forEach(([X,Y,col,skin,hat])=>{const b=I(X,Y,0);g.fillStyle='rgba(10,16,24,.22)';g.beginPath();g.ellipse(b[0]+S*0.12,b[1]+S*0.04,S*0.28,S*0.11,0,0,7);g.fill();g.fillStyle='#2a2e3a';g.fillRect(b[0]-S*0.1,b[1]-S*0.4,S*0.2,S*0.4);g.fillStyle=col;g.fillRect(b[0]-S*0.16,b[1]-S*0.8,S*0.32,S*0.46);g.fillStyle=skin||'#efc79e';g.beginPath();g.arc(b[0],b[1]-S*0.93,S*0.17,0,7);g.fill();if(hat){g.fillStyle=hat;g.beginPath();g.arc(b[0],b[1]-S*0.97,S*0.18,Math.PI,0);g.fill();}});},
  pole(g,I,S,X,Y,Z0,h,col,w){FK.ln(g,I(X,Y,Z0),I(X,Y,Z0+h),col||'#8e98a8',S*(w||0.09));},
  /* a pennant on a pole: pole top at Z0+h, streaming to the right of the screen */
  pennant(g,I,S,X,Y,Z0,h,col,len,hgt,wave){const t=I(X,Y,Z0+h),L=S*(len||1.5),H=S*(hgt||0.7),w=(wave||0)*S*0.1;PH.pole(g,I,S,X,Y,Z0,h,'#6b7380',0.09);FK.poly(g,[[t[0],t[1]],[t[0]+L*0.5,t[1]+H*0.1+w],[t[0]+L,t[1]+H*0.5+w*1.4],[t[0]+L*0.5,t[1]+H*0.9+w],[t[0],t[1]+H]],col);FK.ln(g,[t[0],t[1]+H*0.5],[t[0]+L*0.9,t[1]+H*0.5+w*1.3],FK.sh(col,-0.25),S*0.04);},
  /* bunting between two 3D points with a sag */
  bunting(g,I,S,A,B,sag,cols,n,size){n=n||8;size=size||0.45;let prev=null;for(let k=0;k<=n;k++){const f=k/n,X=A[0]+(B[0]-A[0])*f,Y=A[1]+(B[1]-A[1])*f,Z=A[2]+(B[2]-A[2])*f-sag*4*f*(1-f),p=I(X,Y,Z);if(prev)FK.ln(g,prev,p,'rgba(40,30,20,.55)',S*0.035);prev=p;}for(let k=0;k<n;k++){const f=(k+0.5)/n,X=A[0]+(B[0]-A[0])*f,Y=A[1]+(B[1]-A[1])*f,Z=A[2]+(B[2]-A[2])*f-sag*4*f*(1-f),p=I(X,Y,Z);FK.poly(g,[[p[0]-S*size*0.5,p[1]],[p[0]+S*size*0.5,p[1]],[p[0],p[1]+S*size*1.1]],cols[k%cols.length]);}},
  /* stone course lines over a cylinder already drawn */
  courses(g,I,S,X,Y,r,z0,z1,step,col){for(let z=z0+step;z<z1-0.01;z+=step){const c=I(X,Y,z);g.strokeStyle=col||'rgba(0,0,0,.2)';g.lineWidth=S*0.035;g.beginPath();g.ellipse(c[0],c[1],0.99*r*S,0.495*r*S,0,0,Math.PI);g.stroke();}},
  /* an extruded arch band in the XZ plane at Y (front face at Y+d/2): outer radius rx,rz, thickness th */
  archBand(g,I,S,cx,y,d,rx,rz,z0,th,cTop,cFront,t0,t1,n){n=n||24;t0=t0===undefined?0:t0;t1=t1===undefined?Math.PI:t1;const pt=(a,k,yy)=>[cx+Math.cos(a)*(rx-k),yy,z0+Math.sin(a)*(rz-k*rz/rx)];for(let i=0;i<n;i++){const a0=t0+(t1-t0)*i/n,a1=t0+(t1-t0)*(i+1)/n;
      FK.poly(g,[I(...pt(a0,0,y-d/2)),I(...pt(a1,0,y-d/2)),I(...pt(a1,0,y+d/2)),I(...pt(a0,0,y+d/2))],cTop);}
    for(let i=0;i<n;i++){const a0=t0+(t1-t0)*i/n,a1=t0+(t1-t0)*(i+1)/n;FK.poly(g,[I(...pt(a0,0,y+d/2)),I(...pt(a1,0,y+d/2)),I(...pt(a1,th,y+d/2)),I(...pt(a0,th,y+d/2))],typeof cFront==='function'?cFront(i,n):cFront);}},
  glowDot(g,p,r,col){FB.glow(g,p,r,col);},
  hexStar(g,p,r,col){g.fillStyle=col;g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*0.45:r;g.lineTo(p[0]+Math.cos(a)*rr,p[1]+Math.sin(a)*rr);}g.closePath();g.fill();},
  leafFan(g,p,len,n,col,spread){for(let k=0;k<n;k++){const a=-Math.PI/2+(k-(n-1)/2)*(spread||0.5)/Math.max(1,(n-1))*2;g.strokeStyle=FK.sh(col,(k%2?0.12:-0.12));g.lineWidth=len*0.14;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[0]+Math.cos(a)*len*0.55,p[1]+Math.sin(a)*len*0.7,p[0]+Math.cos(a+0.5)*len,p[1]+Math.sin(a)*len*0.55+len*0.25);g.stroke();}}
};
/* shared plaza: apron + a central path (guests walk along +Y toward the gate) */
PH.plaza=function(g,I,S,o){o=o||{};const x0=o.x0===undefined?-7:o.x0,x1=o.x1===undefined?7:o.x1,y0=o.y0===undefined?-6.8:o.y0,y1=o.y1===undefined?7:o.y1;
  FB.apron(g,I,S,x0,x1,y0,y1,o.col||'#b9b4a4',o.edge||'#8d887a',o.tex||((g,W,H)=>PH.paving(g,W,H,o.col||'#b9b4a4',o.seed||3,o.cs||6)));
  if(o.pathCol||o.pathTex)FK.ground(g,I,S,-1.5,1.5,y0+0.2,y1-0.2,o.pathTex||((g,W,H)=>PH.paving(g,W,H,o.pathCol,o.seed?o.seed+4:7,o.cs?o.cs*0.8:4.5)));};

/* carved interlace band (vertical), a pair of braided sine strands */
PH.knot=function(g,W,H,c1,c2,amp,per){amp=amp||W*0.28;per=per||14;[[c1,0],[c2,Math.PI]].forEach(([col,ph])=>{g.strokeStyle=col;g.lineWidth=Math.max(1,W*0.1);g.lineCap='round';g.beginPath();for(let y=0;y<=H;y+=1){const x=W/2+Math.sin(y/per*Math.PI*2+ph)*amp;y?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();});};
/* a pointed arch / round arch path for clipping and cut-outs */
PH.archPath=function(g,x,y,w,h,rise,kind){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-rise);if(kind==='point'){g.quadraticCurveTo(x,y+h-rise*0.25,x+w/2,y+h);g.quadraticCurveTo(x+w,y+h-rise*0.25,x+w,y+h-rise);}else g.arc(x+w/2,y+h-rise,w/2,Math.PI,0,true);g.lineTo(x+w,y);g.closePath();};
PH.flame=function(g,p,s,t,k){const fl=Math.sin((t||0)*9+(k||0))*0.08+Math.sin((t||0)*14+(k||0)*2.3)*0.05;FB.glow(g,[p[0],p[1]-s*0.4],s*2.6,'rgba(255,190,80,.5)');g.fillStyle='#e8601c';g.beginPath();g.moveTo(p[0]-s*0.42,p[1]);g.quadraticCurveTo(p[0]-s*0.5,p[1]-s*0.9,p[0]+fl*s,p[1]-s*(1.7+fl));g.quadraticCurveTo(p[0]+s*0.5,p[1]-s*0.9,p[0]+s*0.42,p[1]);g.closePath();g.fill();g.fillStyle='#ffb52e';g.beginPath();g.moveTo(p[0]-s*0.26,p[1]);g.quadraticCurveTo(p[0]-s*0.3,p[1]-s*0.7,p[0]+fl*s*0.6,p[1]-s*1.25);g.quadraticCurveTo(p[0]+s*0.3,p[1]-s*0.7,p[0]+s*0.26,p[1]);g.closePath();g.fill();g.fillStyle='#fff3b0';g.beginPath();g.ellipse(p[0],p[1]-s*0.3,s*0.12,s*0.26,0,0,7);g.fill();};
/* a carved glyph cartouche: seed picks a mask, spiral or step-fret; col is the inlay */
PH.glyph=function(g,x,y,sz,seed,col){const k=seed%3,s=sz/2;g.save();g.translate(x,y);g.fillStyle='rgba(40,38,26,.28)';g.beginPath();g.moveTo(-s,-s*0.8);g.lineTo(s,-s*0.8);g.lineTo(s,s*0.8);g.lineTo(-s,s*0.8);g.closePath();g.fill();g.strokeStyle='rgba(255,255,240,.18)';g.lineWidth=0.6;g.strokeRect(-s,-s*0.8,sz,sz*0.8);
  g.strokeStyle='rgba(30,28,18,.6)';g.fillStyle=col;g.lineWidth=Math.max(0.8,sz*0.07);
  if(k===0){g.beginPath();g.arc(-s*0.4,-s*0.15,s*0.22,0,7);g.arc(s*0.4,-s*0.15,s*0.22,0,7);g.fill();g.beginPath();g.moveTo(-s*0.5,s*0.35);g.lineTo(-s*0.2,s*0.5);g.lineTo(s*0.2,s*0.5);g.lineTo(s*0.5,s*0.35);g.stroke();}
  else if(k===1){g.beginPath();for(let a=0;a<9;a+=0.3){const rr=s*0.08*a*0.9;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*0.8);}g.stroke();}
  else{g.beginPath();g.moveTo(-s*0.6,s*0.5);g.lineTo(-s*0.6,-s*0.5);g.lineTo(-s*0.1,-s*0.5);g.lineTo(-s*0.1,0);g.lineTo(s*0.3,0);g.lineTo(s*0.3,-s*0.5);g.lineTo(s*0.65,-s*0.5);g.stroke();g.beginPath();g.arc(s*0.3,s*0.35,s*0.15,0,7);g.fill();}
  g.restore();};
/* sandstone strata: wavy horizontal bands with erosion streaks and cracks */
PH.strata=function(g,W,H,seed,pal){const r=mulberry(seed||1);pal=pal||['#c4673a','#b5552f','#d98a4e','#e6b27a','#9a4a2a','#cc7442'];let y=0,k=0;g.fillStyle=pal[0];g.fillRect(0,0,W,H);while(y<H){const h=2.5+r()*6.5,c=pal[(k++)%pal.length],ph=r()*6,amp=0.5+r()*1.4;g.fillStyle=FK.sh(c,(r()-0.5)*0.1);g.beginPath();g.moveTo(0,y);for(let x=0;x<=W;x+=3)g.lineTo(x,y+Math.sin(x*0.22+ph)*amp);g.lineTo(W,y+h+2);g.lineTo(0,y+h+2);g.closePath();g.fill();g.strokeStyle='rgba(60,24,10,.22)';g.lineWidth=0.6;g.beginPath();for(let x=0;x<=W;x+=3){const yy=y+Math.sin(x*0.22+ph)*amp;x?g.lineTo(x,yy):g.moveTo(x,yy);}g.stroke();y+=h;}
  for(let q=0;q<Math.max(3,W/7);q++){const x=r()*W,len=H*(0.25+r()*0.5),y0=r()*H;g.strokeStyle='rgba(70,28,12,.16)';g.lineWidth=0.8+r();g.beginPath();g.moveTo(x,y0);g.lineTo(x+(r()-0.5)*3,y0-len);g.stroke();}
  for(let q=0;q<4;q++){const x=r()*W,y0=r()*H;g.strokeStyle='rgba(50,18,6,.35)';g.lineWidth=0.7;g.beginPath();g.moveTo(x,y0);g.lineTo(x+(r()-0.5)*8,y0+(r()-0.5)*6);g.lineTo(x+(r()-0.5)*14,y0+(r()-0.5)*5);g.stroke();}
  g.fillStyle='rgba(30,10,4,.08)';g.fillRect(0,H*0.82,W,H*0.18);};
/* a rounded boulder blob in screen space */
PH.boulder=function(g,p,w,h,base,seed){const r=mulberry(seed||1);const pts=[];const n=9;for(let k=0;k<n;k++){const a=Math.PI*2*k/n,rr=0.82+r()*0.3;pts.push([p[0]+Math.cos(a)*w*rr,p[1]+Math.sin(a)*h*rr]);}
  const gr=g.createLinearGradient(p[0]-w,p[1]-h,p[0]+w,p[1]+h);gr.addColorStop(0,FK.sh(base,0.2));gr.addColorStop(0.55,base);gr.addColorStop(1,FK.sh(base,-0.38));g.fillStyle=gr;g.beginPath();pts.forEach((q,i)=>{const nx=pts[(i+1)%n],mx=(q[0]+nx[0])/2,my=(q[1]+nx[1])/2;i?g.quadraticCurveTo(q[0],q[1],mx,my):g.moveTo(mx,my);});g.closePath();g.fill();g.strokeStyle='rgba(40,16,6,.18)';g.lineWidth=0.7;g.stroke();};
PH.cactus=function(g,I,S,X,Y,h,arms){const b=I(X,Y,0);FK.ell(g,[b[0]+S*0.15,b[1]+S*0.05],S*0.5,S*0.2,'rgba(10,16,10,.25)');const col='#4f8a4a';FB.cyl(g,I,S,X,Y,0.34,0,h,col,'#5a9a54');(arms||[]).forEach(([dx,dy,z,len])=>{const a=I(X,Y,z),c=I(X+dx*0.5,Y+dy*0.5,z+0.1),d=I(X+dx*0.65,Y+dy*0.65,z+len);g.strokeStyle='#3f7a3d';g.lineWidth=S*0.3;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.stroke();g.strokeStyle='#5a9a54';g.lineWidth=S*0.16;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.stroke();});};

/* soft ground shadow that follows the footprint (replaces the hard rectangle) */
FB.shadow=function(g,I,S,x0,x1,y0,y1){const cx=(x0+x1)/2,cy=(y0+y1)/2,p0=I(cx,cy,0),px=I(cx+1,cy,0),py=I(cx,cy+1,0);g.save();g.translate(S*0.7,S*0.45);g.transform(px[0]-p0[0],px[1]-p0[1],py[0]-p0[0],py[1]-p0[1],p0[0],p0[1]);g.scale((x1-x0)/2,(y1-y0)/2);const gr=g.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,'rgba(12,18,26,.34)');gr.addColorStop(0.6,'rgba(12,18,26,.2)');gr.addColorStop(1,'rgba(12,18,26,0)');g.fillStyle=gr;g.fillRect(-1.1,-1.1,2.2,2.2);g.restore();};

/* ====================== MEDIEVAL: a gatehouse with the portcullis raised, round towers under cone roofs and pennants ====================== */
PE_SKIN.medieval=function(g,I,S,o){const A=o.A,stone='#aaa597',[sT,sL,sR]=PH.tri(stone),GY=-1.2,r=mulberry(5);
  FB.shadow(g,I,S,-6.8,6.8,GY-2.0,GY+2.0);
  /* moat strips either side of the bridge, with a stone kerb */
  [[-6.8,-1.85],[1.85,6.8]].forEach(([a,b])=>{FK.poly(g,[I(a,GY+2.6,0.02),I(b,GY+2.6,0.02),I(b,GY+3.9,0.02),I(a,GY+3.9,0.02)],'#4f7f95');FK.ground(g,I,S,a,b,GY+2.6,GY+3.9,(g,W,H)=>{g.fillStyle='rgba(255,255,255,.1)';for(let k=0;k<22;k++){g.fillRect(((k*37)%W),((k*53)%H),5,0.8);}});FK.ln(g,I(a,GY+3.9,0.02),I(b,GY+3.9,0.02),'#8c8979',S*0.2);FK.ln(g,I(b,GY+2.6,0.02),I(b,GY+3.9,0.02),'#8c8979',S*0.2);});
  const merlons=(x0,x1,y,z,n,dx)=>{for(let k=0;k<n;k++){const X=x0+(x1-x0)*(k+0.5)/n;FK.box(g,I,X-dx,X+dx,y-0.55,y,z,z+0.7,sT,sL,sR);}};
  const wing=(x0,x1)=>{FK.box(g,I,x0,x1,GY-0.9,GY+0.9,0,3.3,sT,sL,sR);FK.faceY(g,I,S,x0,x1,GY+0.9,0,3.3,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,x0*7+11,6.5,'rgba(30,30,30,.4)');g.fillStyle='rgba(20,18,12,.55)';for(let k=0;k<3;k++)g.fillRect(W*(0.12+k*0.3),H*0.5,1.2,6);},{dark:0});FK.faceX(g,I,S,x1,GY-0.9,GY+0.9,0,3.3,(g,W,H)=>FT_TEX.stone(g,W,H,stone,x1*5+3,6.5),{});merlons(x0,x1,GY+0.9,3.3,Math.round((x1-x0)/1.1),0.36);};
  const tower=(X)=>{const Y=GY+0.6,rr=1.55,cap=stone;
    FB.cyl(g,I,S,X,Y,rr,0,6.4,'#a9a496');PH.courses(g,I,S,X,Y,rr,0,6.4,0.8,'rgba(20,20,20,.22)');
    /* block texture via vertical joints */g.save();g.globalAlpha=0.35;for(let z=0.4;z<6.2;z+=0.8)for(let a=0.1;a<Math.PI;a+=0.42){const aa=a+((Math.round(z/0.8))%2)*0.2,p=I(X+Math.cos(aa)*rr*0.99,Y+Math.sin(aa)*rr*0.99,z),q=I(X+Math.cos(aa)*rr*0.99,Y+Math.sin(aa)*rr*0.99,z+0.8);FK.ln(g,p,q,'rgba(20,20,20,.5)',S*0.03);}g.restore();
    [55,80,105,130].forEach((deg,i)=>{const a=deg*Math.PI/180,p=I(X+Math.cos(a)*rr,Y+Math.sin(a)*rr,2.4+((i%2)?1.6:0));g.fillStyle='#17110c';g.fillRect(p[0]-S*0.06,p[1]-S*0.34,S*0.12,S*0.68);});
    /* corbelled battlement ring */
    FB.cyl(g,I,S,X,Y,rr+0.22,6.4,7.0,'#8f8a7c','#9b9686');
    /* the cone roof: land-colour tiles, flaring eave, a gilded finial and a pennant */
    const ap=FB.cone(g,I,S,X,Y,rr+0.55,7.0,11.4,A,6);{const c0=I(X,Y,7.0);g.beginPath();g.ellipse(c0[0],c0[1],(rr+0.55)*0.99*S,(rr+0.55)*0.495*S,0,0,Math.PI);g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=S*0.08;g.stroke();}
    g.save();g.globalAlpha=0.28;for(let k=0;k<14;k++){const a=Math.PI*(k/13),b=I(X+Math.cos(a)*(rr+0.55),Y+Math.sin(a)*(rr+0.55),7.0);FK.ln(g,b,ap,'#000',S*0.03);}g.restore();
    FK.ell(g,ap,S*0.14,S*0.14,'#e8c04a');PH.pole(g,I,S,X,Y,11.4,1.6,'#6b7380',0.09);
    /* a battered (flared) stone footing so the tower is planted */FB.cyl(g,I,S,X,Y,rr+0.28,0,0.75,'#8f8a7c');{const c1=I(X,Y,0.75);g.beginPath();g.ellipse(c1[0],c1[1],(rr+0.28)*0.99*S,(rr+0.28)*0.495*S,0,0,Math.PI);g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=S*0.06;g.stroke();}};
  /* painter's order: left wing and tower, the gatehouse, right wing and tower, then the things in front */
  wing(-6.8,-2.7);
  FK.box(g,I,-2.7,2.7,GY-1.5,GY+1.5,0,6.0,sT,sL,sR);
  FK.faceY(g,I,S,-2.7,2.7,GY+1.5,0,6.0,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,41,6.4,'rgba(30,28,24,.4)');
    /* the arch and the passage */const ax=11,aw=32,ah=40;PH.archPath(g,ax-2,0,aw+4,ah+3,16,'round');g.fillStyle='#7d7868';g.fill();PH.archPath(g,ax,0,aw,ah,16,'round');const gr=g.createLinearGradient(0,0,0,ah);gr.addColorStop(0,'#3d3326');gr.addColorStop(0.5,'#1a140e');gr.addColorStop(1,'#0c0907');g.fillStyle=gr;g.fill();
    g.fillStyle='rgba(255,226,160,.35)';g.fillRect(ax+aw*0.3,0,aw*0.4,4);
    /* the portcullis, raised into the arch: iron grid with spiked ends */g.save();PH.archPath(g,ax,0,aw,ah,16,'round');g.clip();g.strokeStyle='#4a4e57';g.lineWidth=1.5;for(let x=ax+2;x<ax+aw;x+=3.6){g.beginPath();g.moveTo(x,ah+2);g.lineTo(x,ah-17);g.stroke();g.fillStyle='#4a4e57';g.beginPath();g.moveTo(x-1.1,ah-17);g.lineTo(x+1.1,ah-17);g.lineTo(x,ah-21);g.closePath();g.fill();}for(let y=ah-15;y<ah+2;y+=4.5){g.beginPath();g.moveTo(ax,y);g.lineTo(ax+aw,y);g.stroke();}g.restore();
    /* arch moulding */g.strokeStyle='#6e6a5c';g.lineWidth=1.6;PH.archPath(g,ax-1,0,aw+2,ah+1.5,16.3,'round');g.stroke();
    /* shield plaque above the arch, a machicolation band and heraldic banners */
    g.fillStyle='#d9d3c0';g.beginPath();g.moveTo(W/2-4.4,ah+5.5);g.lineTo(W/2+4.4,ah+5.5);g.lineTo(W/2+4.4,ah+10);g.quadraticCurveTo(W/2+4.4,ah+14,W/2,ah+15.5);g.quadraticCurveTo(W/2-4.4,ah+14,W/2-4.4,ah+10);g.closePath();g.fill();g.fillStyle=A;g.beginPath();g.moveTo(W/2-3.4,ah+6.5);g.lineTo(W/2+3.4,ah+6.5);g.lineTo(W/2+3.4,ah+10);g.quadraticCurveTo(W/2+3.4,ah+13,W/2,ah+14.2);g.quadraticCurveTo(W/2-3.4,ah+13,W/2-3.4,ah+10);g.closePath();g.fill();g.fillStyle='#f4e7c0';g.fillRect(W/2-0.9,ah+6.5,1.8,8);g.fillRect(W/2-3.4,ah+9.6,6.8,1.7);
    g.fillStyle='#3a342a';for(let x=2;x<W-2;x+=5.2){g.beginPath();g.moveTo(x,H-9);g.lineTo(x+3.4,H-9);g.lineTo(x+3.4,H-5);g.quadraticCurveTo(x+1.7,H-2.5,x,H-5);g.closePath();g.fill();}g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,H-10,W,1.2);
    [ax-7.5,ax+aw+2.3].forEach(x=>{g.fillStyle=A;g.beginPath();g.moveTo(x,H-10);g.lineTo(x+5.2,H-10);g.lineTo(x+5.2,H-34);g.lineTo(x+2.6,H-30);g.lineTo(x,H-34);g.closePath();g.fill();g.fillStyle='#f4e7c0';g.beginPath();g.arc(x+2.6,H-21,1.5,0,7);g.fill();});},{dark:0});
  FK.faceX(g,I,S,2.7,GY-1.5,GY+1.5,0,6.0,(g,W,H)=>FT_TEX.stone(g,W,H,stone,13,6.4),{});
  merlons(-2.7,2.7,GY+1.5,6.0,6,0.36);
  tower(-4.7);wing(2.7,6.8);tower(4.7);
  /* the lowered drawbridge with its chains and iron-shod rail */
  FK.box(g,I,-1.6,1.6,GY+1.5,GY+4.3,0.05,0.28,'#9a7448','#7b5a36','#5f4528');FK.ground(g,I,S,-1.6,1.6,GY+1.5,GY+4.3,(g,W,H)=>{FT_TEX.planks(g,H,W,'#a07a4c',9,5);},[I(-1.6,GY+1.5,0.28),I(1.6,GY+1.5,0.28),I(1.6,GY+4.3,0.28),I(-1.6,GY+4.3,0.28)]);
  FK.faceY(g,I,S,-1.6,1.6,GY+4.3,0.05,0.28,(g,W,H)=>FT_TEX.planks(g,W,H,'#7b5a36',2,5),{dark:0});
  [-1.5,1.5].forEach(X=>{FK.ln(g,I(X,GY+4.3,0.3),I(X,GY+1.55,4.6),'#3b3f46',S*0.07);FK.ln(g,I(X,GY+4.25,0.3),I(X,GY+1.55,4.55),'#6b7078',S*0.03);});
  /* braziers either side of the bridge head */
  [[-2.6,GY+4.4],[2.6,GY+4.4]].forEach(([X,Y],i)=>{PH.pole(g,I,S,X,Y,0,1.7,'#3a3d44',0.14);const t=I(X,Y,1.8);FK.ell(g,t,S*0.42,S*0.2,'#2a2c32');FK.ell(g,[t[0],t[1]-S*0.04],S*0.32,S*0.15,'#6a2a14');});
  PH.guests(g,I,S,[[-0.3,GY+5.2,'#3b6ea8'],[0.5,GY+6.0,'#c9a227',null,'#7a2a22'],[-0.5,GY+6.7,'#7a2a22'],[0.2,GY+3.4,'#2e7d4f',null,'#5a3a22'],[-0.1,GY+0.2,'#9a6bb5']]);
};
PE_ANIM.medieval=function(g,I,S,o,t){const GY=-1.2;[-4.7,4.7].forEach((X,k)=>{const b=I(X,GY+0.6,11.4+1.6),w=Math.sin(t*3+k*1.7)*S*0.12;g.fillStyle=o.A;g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+S*0.9,b[1]+S*0.05+w,b[0]+S*1.8,b[1]+S*0.42+w*1.5);g.quadraticCurveTo(b[0]+S*0.9,b[1]+S*0.55+w,b[0],b[1]+S*0.85);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=S*0.04;g.beginPath();g.moveTo(b[0],b[1]+S*0.42);g.quadraticCurveTo(b[0]+S*0.9,b[1]+S*0.3+w,b[0]+S*1.7,b[1]+S*0.42+w*1.4);g.stroke();});[-2.6,2.6].forEach((X,i)=>{const t0=I(X,GY+4.4,1.8);PH.flame(g,[t0[0],t0[1]-S*0.05],S*0.5,t,i);});};
/* ====================== NORDIC: a timber gate under a shingled roof with carved dragon heads at the gable ends ====================== */
PE_SKIN.nordic=function(g,I,S,o){const A=o.A,wood='#4b3628',woodL='#6a4c37',woodD='#2f2118',ochre='#c98a3a',GY=-0.8,r=mulberry(9);
  FB.shadow(g,I,S,-6.8,6.8,GY-1.8,GY+2.0);
  const post=(X)=>{
    /* a two-step stone plinth, drawn first; the post stands on its top */
    const stoneT=(sd)=>(g,W,H)=>FT_TEX.stone(g,W,H,'#8a877c',sd,4,'rgba(20,20,18,.45)');
    FK.box(g,I,X-1.0,X+1.0,GY-1.0,GY+1.0,0,0.35,'#a8a59a','#8a877c','#68655b');FK.faceY(g,I,S,X-1.0,X+1.0,GY+1.0,0,0.35,stoneT(X*3+2),{dark:0});FK.faceX(g,I,S,X+1.0,GY-1.0,GY+1.0,0,0.35,stoneT(X*3+4),{});
    FK.box(g,I,X-0.8,X+0.8,GY-0.8,GY+0.8,0.35,0.75,'#b3b0a5','#918e83','#6f6c61');FK.faceY(g,I,S,X-0.8,X+0.8,GY+0.8,0.35,0.75,stoneT(X*3+6),{dark:0});FK.faceX(g,I,S,X+0.8,GY-0.8,GY+0.8,0.35,0.75,stoneT(X*3+8),{});
    FK.box(g,I,X-0.6,X+0.6,GY-0.6,GY+0.6,0.75,7.6,woodL,wood,woodD);
    FK.faceY(g,I,S,X-0.6,X+0.6,GY+0.6,0.75,7.6,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,X*3+5,3,'rgba(10,6,4,.5)');for(let y=14;y<H-10;y+=22){g.save();g.translate(0,y);PH.knot(g,W,18,ochre,A,W*0.3,9);g.restore();}g.fillStyle=ochre;g.fillRect(0,H*0.5-1,W,2);},{dark:0});
    FK.faceX(g,I,S,X+0.6,GY-0.6,GY+0.6,0.75,7.6,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,X*5+1,3);},{});};
  /* palisade wings */
  const palisade=(x0,x1)=>{for(let X=x0;X<x1;X+=0.46){const h=3.0+((X*7)%1)*0.5;FK.box(g,I,X,X+0.4,GY-0.3,GY+0.1,0,h,'#6a4c37','#4f382a','#382719');const t=I(X+0.2,GY+0.1,h);FK.poly(g,[I(X,GY+0.1,h),I(X+0.4,GY+0.1,h),I(X+0.2,GY+0.1,h+0.7)],'#4f382a');}FK.ln(g,I(x0,GY+0.12,2.0),I(x1,GY+0.12,2.0),woodD,S*0.1);};
  palisade(-6.8,-4.1);post(-3.2);
  /* crossbeam with hung round shields */
  FK.box(g,I,-3.9,3.9,GY-0.5,GY+0.5,5.3,6.4,woodL,wood,woodD);
  FK.faceY(g,I,S,-3.9,3.9,GY+0.5,5.3,6.4,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,19,3.4,'rgba(10,6,4,.5)');g.save();g.translate(0,H-7);for(let x=3;x<W-3;x+=9){g.save();g.translate(x,0);g.fillStyle=ochre;g.beginPath();g.arc(0,3,1.2,0,7);g.fill();g.restore();}g.restore();[8,24,40,56,70].forEach((x,i)=>{g.fillStyle=[A,'#e9dfc4',ochre,A,'#e9dfc4'][i];g.beginPath();g.arc(x,H*0.4,4.2,0,7);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.arc(x-1,H*0.4+1,3,0,7);g.fill();g.fillStyle='#bcc0c8';g.beginPath();g.arc(x,H*0.4,1.3,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=0.6;g.beginPath();g.arc(x,H*0.4,4.2,0,7);g.stroke();});},{dark:0});
  FK.box(g,I,-3.9,3.9,GY-0.45,GY+0.45,3.9,4.3,woodL,wood,woodD);
  /* hanging banners */[[-1.5],[1.5]].forEach(([X])=>FK.faceY(g,I,S,X-0.4,X+0.4,GY+0.48,2.7,5.3,(g,W,H)=>{g.fillStyle=A;g.beginPath();g.moveTo(0,H);g.lineTo(W,H);g.lineTo(W,H*0.18);g.lineTo(W/2,0);g.lineTo(0,H*0.18);g.closePath();g.fill();g.strokeStyle='#e9dfc4';g.lineWidth=1.2;g.beginPath();g.moveTo(W/2,H*0.7);g.lineTo(W/2,H*0.2);g.moveTo(W*0.22,H*0.55);g.lineTo(W/2,H*0.7);g.lineTo(W*0.78,H*0.55);g.stroke();},{dark:0}));
  /* the shingled gable roof, ridge along X */
  const rz0=7.1,rz1=9.5,y0=GY-1.7,y1=GY+1.7,xa=-4.6,xb=4.6;
  FK.poly(g,[I(xb,y0,rz0),I(xb,y1,rz0),I(xb,GY,rz1)],'#3d2b1f');
  FK.grid(g,I(xa,y1,rz0),I(xb,y1,rz0),I(xb,GY,rz1),I(xa,GY,rz1),5,26,(i,j,R,C)=>({fill:FK.sh('#5b4331',((i*7+j*3)%5)*0.045-0.08+(i%2?0.03:0)),stroke:'rgba(20,10,4,.35)',lw:0.5}));
  FK.ln(g,I(xa,y1,rz0),I(xb,y1,rz0),woodD,S*0.18);FK.ln(g,I(xa,GY,rz1),I(xb,GY,rz1),'#6e5039',S*0.2);FK.ln(g,I(xb,y1,rz0),I(xb,GY,rz1),'#2c1f16',S*0.16);
  g.save();g.beginPath();[I(xb,y0,rz0),I(xb,y1,rz0),I(xb,GY,rz1)].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();g.strokeStyle=ochre;g.lineWidth=S*0.07;const q0=I(xb,GY,rz1-0.5);for(let k=0;k<4;k++){const a=I(xb,GY-1.2+k*0.8,rz0+0.2),b=I(xb,GY-0.5+k*0.8,rz0+1.2);FK.ln(g,a,b,'rgba(201,138,58,.65)',S*0.06);}g.restore();
  /* the dragon heads: carved prows rising from both ends of the ridge */
  const dragon=(p,s,dir)=>{const X=(x,y)=>[p[0]+dir*x*s,p[1]+y*s];const body=[[0,0],[0.3,-1.2],[0.15,-2.3],[0.5,-3.0],[1.25,-3.35],[2.35,-3.15],[2.9,-2.85],[2.5,-2.6],[2.9,-2.35],[2.2,-2.25],[1.7,-1.9],[1.35,-1.5],[1.15,-0.8],[1.3,0]];
    g.fillStyle=woodD;g.beginPath();body.forEach(([x,y],i)=>{const q=X(x+0.14,y+0.14);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.closePath();g.fill();
    const gr=g.createLinearGradient(p[0],p[1]-3.4*s,p[0]+dir*3*s,p[1]);gr.addColorStop(0,'#7a5a42');gr.addColorStop(0.5,'#5a4231');gr.addColorStop(1,'#3b2a1f');g.fillStyle=gr;g.beginPath();body.forEach(([x,y],i)=>{const q=X(x,y);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.closePath();g.fill();
    g.fillStyle=A;g.beginPath();[[1.35,-2.55],[2.4,-2.55],[2.0,-2.35],[1.5,-2.2]].forEach(([x,y],i)=>{const q=X(x,y);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.closePath();g.fill();
    g.fillStyle='#f1e8cf';for(let k=0;k<3;k++){const q=X(1.65+k*0.28,-2.48),q2=X(1.72+k*0.28,-2.22);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q2[0],q2[1]);g.lineTo(X(1.8+k*0.28,-2.45)[0],X(1.8+k*0.28,-2.45)[1]);g.closePath();g.fill();}
    g.strokeStyle=ochre;g.lineWidth=s*0.11;g.lineCap='round';g.beginPath();[[0.3,-0.4],[0.55,-0.9]].forEach(()=>{});for(let k=0;k<5;k++){const q=X(0.55,-0.4-k*0.45);g.beginPath();g.arc(q[0],q[1],s*0.2,Math.PI*(dir>0?0.1:0.9),Math.PI*(dir>0?0.9:0.1+1),dir<0);g.stroke();}
    g.fillStyle='#f4d58a';const e=X(1.35,-3.0);g.beginPath();g.arc(e[0],e[1],s*0.17,0,7);g.fill();g.fillStyle='#1a1008';g.beginPath();g.arc(e[0]+dir*s*0.04,e[1],s*0.08,0,7);g.fill();
    g.fillStyle=woodD;g.beginPath();g.moveTo(X(0.2,-3.0)[0],X(0.2,-3.0)[1]);g.lineTo(X(-0.55,-3.85)[0],X(-0.55,-3.85)[1]);g.lineTo(X(0.55,-3.25)[0],X(0.55,-3.25)[1]);g.closePath();g.fill();g.beginPath();g.moveTo(X(0.7,-3.3)[0],X(0.7,-3.3)[1]);g.lineTo(X(0.2,-4.2)[0],X(0.2,-4.2)[1]);g.lineTo(X(1.05,-3.45)[0],X(1.05,-3.45)[1]);g.closePath();g.fill();};
  dragon(I(xa,GY,rz1),S*0.92,-1);
  post(3.2);palisade(4.1,6.8);
  dragon(I(xb,GY,rz1),S*0.92,1);
  /* torches and a brazier either side of the path */
  [[-2.2,GY+2.7],[2.2,GY+2.7]].forEach(([X,Y],i)=>{PH.pole(g,I,S,X,Y,0,2.2,woodD,0.14);const t=I(X,Y,2.35);FK.ell(g,t,S*0.3,S*0.14,'#3a3d44');FK.ell(g,[t[0],t[1]-S*0.03],S*0.22,S*0.1,'#6a2a14');});
  [[-3.9,GY+2.4],[3.9,GY+2.4]].forEach(([X,Y],i)=>{[[-0.28,0],[0.28,0],[0,0.28]].forEach(([dx,dy])=>FK.ln(g,I(X+dx,Y+dy,0),I(X+dx*0.4,Y+dy*0.4,1.25),'#2e3036',S*0.09));const t=I(X,Y,1.3);FK.ell(g,t,S*0.45,S*0.22,'#3a3d44');FK.ell(g,[t[0],t[1]-S*0.04],S*0.34,S*0.16,'#6a2a14');});
  PH.guests(g,I,S,[[-0.3,GY+3.4,'#2f5f8a',null,'#6b6258'],[0.6,GY+4.3,'#7a2a22',null,'#8c8272'],[-0.5,GY+5.3,'#c9a227',null,'#6b6258'],[0.2,GY+2.0,'#3a6a4a'],[-0.2,GY+6.3,'#a14a2a',null,'#8c8272']]);
};
PE_ANIM.nordic=function(g,I,S,o,t){const GY=-0.8;[-2.2,2.2].forEach((X,i)=>{const p=I(X,GY+2.7,2.35);PH.flame(g,[p[0],p[1]-S*0.04],S*0.4,t,i);});[-3.9,3.9].forEach((X,i)=>{const p=I(X,GY+2.4,1.3);PH.flame(g,[p[0],p[1]-S*0.06],S*0.45,t,i+4);});};

/* ====================== JUNGLE: a stepped Mayan stone archway with a corbelled vault, roof comb, vines and torches ====================== */
PE_SKIN.jungle=function(g,I,S,o){const A=o.A,st='#b4ae93',[sT,sL,sR]=PH.tri(st),GY=-0.6,jade=A,gold='#d9b04a',r=mulberry(14);
  FB.shadow(g,I,S,-6.8,6.8,GY-2.2,GY+2.6);
  /* the platform and three steps */
  FK.box(g,I,-5.8,5.8,GY-1.9,GY+1.9,0,0.9,sT,sL,sR);FK.faceY(g,I,S,-5.8,5.8,GY+1.9,0,0.9,(g,W,H)=>{FT_TEX.stone(g,W,H,st,31,5.5,'rgba(30,30,20,.45)');g.fillStyle='rgba(80,120,50,.3)';for(let k=0;k<14;k++)g.fillRect(k*W/14+((k*7)%5),H-3,W/18,3);},{dark:0});
  FK.faceX(g,I,S,5.8,GY-1.9,GY+1.9,0,0.9,(g,W,H)=>FT_TEX.stone(g,W,H,st,33,5.5),{});
  for(let i=2;i>=0;i--){const ya=GY+1.9+0.55*(2-i),yb=ya+0.55,h=0.3*(i+1);FK.box(g,I,-2.0,2.0,ya,yb,0,h,'#c5bfa4','#a9a38a','#8a8470');FK.faceY(g,I,S,-2.0,2.0,yb,0,h,(g,W,H)=>FT_TEX.stone(g,W,H,'#aaa48a',50+i,4,'rgba(30,30,20,.4)'),{dark:0});}
  /* stepped pylons with carved panels */
  const pylon=(s)=>{[[2.0,5.5,1.65,0.9,3.1],[2.45,5.05,1.4,3.1,5.0],[2.85,4.65,1.15,5.0,6.7]].forEach(([xi,xo,hy,z0,z1],li)=>{const x0=s>0?xi:-xo,x1=s>0?xo:-xi;FK.box(g,I,x0,x1,GY-hy,GY+hy,z0,z1,sT,sL,sR);
      FK.faceY(g,I,S,x0,x1,GY+hy,z0,z1,(g,W,H)=>{FT_TEX.stone(g,W,H,st,li*9+(s>0?3:5),7,'rgba(30,30,20,.4)');const n=Math.max(1,Math.round(W/17));for(let k=0;k<n;k++)PH.glyph(g,W*(k+0.5)/n,H/2,Math.min(W/n*0.8,H*0.62),li+k+(s>0?1:0),jade);g.fillStyle='rgba(76,122,52,.4)';for(let k=0;k<22;k++){const x=(k*37+li*11)%W;g.fillRect(x,H-2-(k%3),3,2+(k%3));}g.fillStyle='rgba(76,122,52,.22)';g.fillRect(0,0,W,3);},{dark:0});
      FK.faceX(g,I,S,x1,GY-hy,GY+hy,z0,z1,(g,W,H)=>FT_TEX.stone(g,W,H,st,li*5+2,7),{});});
    const cx=s*3.75;FK.box(g,I,cx-0.8,cx+0.8,GY-0.7,GY+0.7,6.7,7.3,sT,sL,sR);FK.ell(g,I(cx,GY,7.3),S*0.5,S*0.25,gold);FK.ell(g,I(cx,GY,7.35),S*0.28,S*0.14,jade);};
  pylon(-1);
  /* the central block with its corbelled (Maya) arch */
  FK.box(g,I,-2.0,2.0,GY-1.5,GY+1.5,0.9,7.4,sT,sL,sR);
  FK.faceY(g,I,S,-2.0,2.0,GY+1.5,0.9,7.4,(g,W,H)=>{FT_TEX.stone(g,W,H,st,61,7,'rgba(30,30,20,.4)');
    const pts=[[7,0],[7,22],[11,22],[11,36],[15,36],[15,49],[18,49],[18,58],[22,58],[22,49],[25,49],[25,36],[29,36],[29,22],[33,22],[33,0]];
    g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();const gr=g.createLinearGradient(0,0,0,58);gr.addColorStop(0,'#4a4332');gr.addColorStop(0.45,'#1b160e');gr.addColorStop(1,'#0c0a06');g.fillStyle=gr;g.fill();
    g.fillStyle='rgba(255,230,170,.35)';g.fillRect(15,0,10,3.5);
    g.strokeStyle='rgba(235,230,200,.5)';g.lineWidth=0.9;[[7,22,11],[11,36,15],[15,49,18],[18,58,22]].forEach(([x,y,x2])=>{g.beginPath();g.moveTo(x,y);g.lineTo(x2,y);g.stroke();g.beginPath();g.moveTo(40-x,y);g.lineTo(40-x2,y);g.stroke();});
    g.fillStyle=jade;g.fillRect(14.5,48.2,11,1.7);g.fillStyle=gold;g.fillRect(19.2,48.2,1.6,1.7);
    /* frieze: step-fret band in jade and gold */g.fillStyle='rgba(30,28,18,.35)';g.fillRect(0,H-9,W,7);for(let x=1;x<W-3;x+=5.5){g.strokeStyle=(Math.round(x/5.5)%2)?jade:gold;g.lineWidth=0.9;g.beginPath();g.moveTo(x,H-3);g.lineTo(x,H-8);g.lineTo(x+3.6,H-8);g.lineTo(x+3.6,H-5.5);g.lineTo(x+1.8,H-5.5);g.stroke();}},{dark:0});
  FK.faceX(g,I,S,2.0,GY-1.5,GY+1.5,0.9,7.4,(g,W,H)=>FT_TEX.stone(g,W,H,st,71,7),{});
  /* roof comb: an open lattice crest with a sun disc */
  FK.box(g,I,-1.5,1.5,GY-0.7,GY+0.7,7.4,7.9,sT,sL,sR);
  FK.faceY(g,I,S,-1.3,1.3,GY+0.45,7.9,10.9,(g,W,H)=>{const pts=[[0,0],[0,9],[3,9],[3,17],[6,17],[6,25],[9,25],[9,30],[17,30],[17,25],[20,25],[20,17],[23,17],[23,9],[26,9],[26,0]];g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=st;g.fill();g.strokeStyle='rgba(30,28,18,.5)';g.lineWidth=0.7;g.stroke();g.fillStyle='rgba(34,30,20,.55)';[[4.5,5],[21.5,5],[13,24],[8,13],[18,13]].forEach(([x,y])=>{g.beginPath();g.moveTo(x,y-2.4);g.lineTo(x+2,y);g.lineTo(x,y+2.4);g.lineTo(x-2,y);g.closePath();g.fill();});g.fillStyle=gold;g.beginPath();g.arc(13,15,5.6,0,7);g.fill();g.fillStyle=jade;g.beginPath();g.arc(13,15,3.6,0,7);g.fill();g.fillStyle=gold;g.beginPath();g.arc(13,15,1.4,0,7);g.fill();g.strokeStyle=gold;g.lineWidth=0.8;for(let k=0;k<12;k++){const a=k*Math.PI/6;g.beginPath();g.moveTo(13+Math.cos(a)*6,15+Math.sin(a)*6);g.lineTo(13+Math.cos(a)*8,15+Math.sin(a)*8);g.stroke();}},{dark:0});
  pylon(1);
  /* vines trailing down the pylons and the block */
  g.save();g.lineCap='round';const vine=(pts,w)=>{g.strokeStyle='#3d6b34';g.lineWidth=S*w;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();pts.forEach((p,i)=>{if(i%2){FK.ell(g,[p[0]+S*0.12,p[1]],S*0.2,S*0.11,'#4f8a3e');FK.ell(g,[p[0]-S*0.14,p[1]+S*0.1],S*0.18,S*0.1,'#3f7a35');}});};
  [[-5.0,GY+1.55,6.7],[-3.4,GY+1.2,5.0],[3.2,GY+1.2,5.0],[5.0,GY+1.55,6.7],[1.4,GY+1.55,7.3]].forEach(([X,Y,Z],k)=>{const pts=[];for(let q=0;q<7;q++)pts.push(I(X+Math.sin(q*1.3+k)*0.18,Y,Z-q*0.5-(k%2)*0.2));vine(pts,0.07);});g.restore();
  /* torch columns with carved bands, jungle plants */
  [-2.8,2.8].forEach((X,i)=>{FK.box(g,I,X-0.32,X+0.32,GY+3.2,GY+3.84,0,2.5,'#bdb79c','#a09a80','#7f7a64');FK.faceY(g,I,S,X-0.32,X+0.32,GY+3.84,0,2.5,(g,W,H)=>{FT_TEX.stone(g,W,H,'#a09a80',80+i,5);g.fillStyle=jade;g.fillRect(0,H*0.55,W,2);g.fillStyle=gold;g.fillRect(0,H*0.55+3,W,1);PH.glyph(g,W/2,H*0.3,W*0.8,i+1,jade);},{dark:0});const t=I(X,GY+3.52,2.5);FK.ell(g,t,S*0.5,S*0.25,'#8a8470');FK.ell(g,[t[0],t[1]-S*0.04],S*0.36,S*0.17,'#3a1a0a');});
  [[-5.9,GY+2.1],[5.9,GY+2.1],[-5.6,GY-1.6],[5.6,GY-1.6]].forEach(([X,Y],k)=>{const p=I(X,Y,k<2?0.9:0.5);PH.leafFan(g,p,S*2.0,7,'#3f7f3a',0.9);PH.leafFan(g,[p[0]+S*0.3,p[1]],S*1.4,5,'#55934a',0.8);});
  [[-2.1,GY+5.6],[2.3,GY+5.2],[-4.6,GY+4.4]].forEach(([X,Y],k)=>{const p=I(X,Y,0);PH.leafFan(g,p,S*1.0,5,'#4f8a3e',0.7);});
  PH.guests(g,I,S,[[-0.3,GY+4.6,'#c9a227',null,'#d8c9a0'],[0.5,GY+5.6,'#3a6a4a',null,'#c8b88a'],[-0.5,GY+6.4,'#a14a2a'],[0.2,GY+3.8,'#3b6ea8',null,'#d8c9a0'],[-0.1,GY+7.2,'#7a2a22']]);
};
PE_ANIM.jungle=function(g,I,S,o,t){const GY=-0.6;[-2.8,2.8].forEach((X,i)=>{const p=I(X,GY+3.52,2.5);PH.flame(g,[p[0],p[1]-S*0.06],S*0.55,t,i);});};
/* ====================== FRONTIER: a log fort gatehouse with blockhouse towers and a stockade ====================== */
PE_SKIN.frontier=function(g,I,S,o){const A=o.A,log='#8a5d36',logD='#5e3e24',roof='#4b3a2c',GY=-1.0;
  FB.shadow(g,I,S,-6.8,6.8,GY-2.2,GY+2.2);
  const palisade=(x0,x1)=>{for(let X=x0;X<x1-0.05;X+=0.5){const h=4.0+((Math.round(X*10)*7)%5)*0.12;FK.box(g,I,X,X+0.46,GY-0.3,GY+0.16,0,h,'#9a6c40','#7a5230','#573a22');FK.poly(g,[I(X,GY+0.16,h),I(X+0.46,GY+0.16,h),I(X+0.23,GY+0.16,h+0.8)],'#6a4528');FK.poly(g,[I(X+0.46,GY-0.3,h),I(X+0.46,GY+0.16,h),I(X+0.23,GY+0.16,h+0.8)],'#4a301c');}FK.ln(g,I(x0,GY+0.2,1.1),I(x1,GY+0.2,1.1),logD,S*0.15);FK.ln(g,I(x0,GY+0.2,2.9),I(x1,GY+0.2,2.9),logD,S*0.15);};
  const logFace=(x0,x1,y,z0,z1,seed,loop)=>FK.faceY(g,I,S,x0,x1,y,z0,z1,(g,W,H)=>{FT_TEX.logs(g,W,H,log,seed,6);if(loop)loop(g,W,H);},{dark:0});
  const logFaceX=(x,y0,y1,z0,z1,seed)=>FK.faceX(g,I,S,x,y0,y1,z0,z1,(g,W,H)=>FT_TEX.logs(g,W,H,log,seed,6),{});
  const blockhouse=(X)=>{const a=1.45,b=1.85;
    FK.box(g,I,X-a-0.15,X+a+0.15,GY-a-0.15,GY+a+0.15,0,0.5,'#a39c8d','#837c6e','#686254');FK.faceY(g,I,S,X-a-0.15,X+a+0.15,GY+a+0.15,0,0.5,(g,W,H)=>FT_TEX.stone(g,W,H,'#8d8678',X*3+1,3.5),{dark:0});
    FK.box(g,I,X-a,X+a,GY-a,GY+a,0.5,3.7,'#a97a4a',log,logD);logFace(X-a,X+a,GY+a,0.5,3.7,X*3+7,(g,W,H)=>{g.fillStyle='#1a1008';g.fillRect(W*0.2,H*0.52,2.2,7);g.fillRect(W*0.72,H*0.52,2.2,7);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,0,W,3);});logFaceX(X+a,GY-a,GY+a,0.5,3.7,X*5+2);
    /* overhanging upper storey on log corbels */
    [[-1,1],[1,1],[1,-1]].forEach(([sx,sy])=>FK.box(g,I,X+sx*b-0.25,X+sx*b+0.25,GY+sy*b-0.25,GY+sy*b+0.25,3.4,3.8,'#6a4528','#583a22','#42301b'));
    FK.box(g,I,X-b,X+b,GY-b,GY+b,3.7,5.9,'#a97a4a',log,logD);logFace(X-b,X+b,GY+b,3.7,5.9,X*3+11,(g,W,H)=>{g.fillStyle='#1a1008';g.fillRect(W*0.12,H*0.4,2.4,8);g.fillRect(W*0.46,H*0.38,2.4,9);g.fillRect(W*0.8,H*0.4,2.4,8);});logFaceX(X+b,GY-b,GY+b,3.7,5.9,X*5+9);
    /* hip roof of split shingles */const rb=2.2,rz=5.9,az=8.7;
    FK.grid(g,I(X-rb,GY+rb,rz),I(X+rb,GY+rb,rz),I(X,GY,az),I(X,GY,az),6,10,(i,j)=>({fill:FK.sh('#5a4332',((i*3+j*5)%5)*0.04-0.06),stroke:'rgba(20,10,4,.35)',lw:0.5}));
    FK.grid(g,I(X+rb,GY+rb,rz),I(X+rb,GY-rb,rz),I(X,GY,az),I(X,GY,az),6,10,(i,j)=>({fill:FK.sh('#43331f',((i*3+j*5)%5)*0.04-0.1),stroke:'rgba(20,10,4,.35)',lw:0.5}));
    FK.ln(g,I(X-rb,GY+rb,rz),I(X+rb,GY+rb,rz),'#2a1c10',S*0.16);FK.ln(g,I(X+rb,GY+rb,rz),I(X+rb,GY-rb,rz),'#1e140b',S*0.16);PH.pole(g,I,S,X,GY,az,1.9,'#6b7380',0.09);};
  palisade(-6.9,-5.95);blockhouse(-4.3);
  /* the gate house: log posts, a bridge-house above, a hung plank sign and a lantern */
  [-2.3,2.3].forEach(X=>{FK.box(g,I,X-0.32,X+0.32,GY-0.6,GY+0.6,0,4.8,'#a97a4a',log,logD);logFace(X-0.32,X+0.32,GY+0.6,0,4.8,X*9+1);logFaceX(X+0.32,GY-0.6,GY+0.6,0,4.8,X*7+5);});
  FK.box(g,I,-2.9,2.9,GY-1.2,GY+1.2,4.8,6.7,'#a97a4a',log,logD);logFace(-2.9,2.9,GY+1.2,4.8,6.7,77,(g,W,H)=>{g.fillStyle='#1a1008';g.fillRect(W*0.18,H*0.3,2.4,8);g.fillRect(W*0.5-1.2,H*0.3,2.4,8);g.fillRect(W*0.8,H*0.3,2.4,8);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,3);});logFaceX(2.9,GY-1.2,GY+1.2,4.8,6.7,78);
  FK.grid(g,I(-3.3,GY+1.7,6.7),I(3.3,GY+1.7,6.7),I(3.3,GY,8.0),I(-3.3,GY,8.0),4,16,(i,j)=>({fill:FK.sh('#5a4332',((i*3+j*5)%5)*0.04-0.06),stroke:'rgba(20,10,4,.35)',lw:0.5}));FK.ln(g,I(-3.3,GY+1.7,6.7),I(3.3,GY+1.7,6.7),'#2a1c10',S*0.16);FK.poly(g,[I(3.3,GY-1.7,6.7),I(3.3,GY+1.7,6.7),I(3.3,GY,8.0)],'#3a2a1c');
  /* hung sign: a burnt-in antler emblem on a weathered plank */
  FK.faceY(g,I,S,-1.15,1.15,GY+0.62,3.15,4.3,(g,W,H)=>{FT_TEX.planks(g,W,H,'#9c7a4c',4,4.6);g.strokeStyle='#2a1a0e';g.lineWidth=1.3;g.lineCap='round';[-1,1].forEach(s=>{const c=W/2;g.beginPath();g.moveTo(c+s*1,H*0.28);g.quadraticCurveTo(c+s*5,H*0.45,c+s*7,H*0.8);g.moveTo(c+s*3.2,H*0.45);g.lineTo(c+s*3.6,H*0.7);g.moveTo(c+s*5,H*0.6);g.lineTo(c+s*7.4,H*0.55);g.stroke();});g.beginPath();g.moveTo(W/2,H*0.25);g.lineTo(W/2,H*0.5);g.stroke();g.strokeStyle='rgba(20,10,4,.6)';g.lineWidth=1;g.strokeRect(0.8,0.8,W-1.6,H-1.6);},{dark:0});
  [-0.95,0.95].forEach(X=>FK.ln(g,I(X,GY+0.62,4.3),I(X,GY+0.62,4.8),'#2f2f33',S*0.04));
  FK.ln(g,I(0,GY+0.7,4.78),I(0,GY+0.7,4.5),'#2f2f33',S*0.05);FK.box(g,I,-0.18,0.18,GY+0.55,GY+0.9,3.9,4.5,'#2a2a30','#25252b','#1c1c20');FB.glow(g,I(0,GY+0.72,4.2),S*1.2,'rgba(255,200,110,.55)');FK.ell(g,I(0,GY+0.72,4.2),S*0.12,S*0.16,'#ffd98a');
  palisade(5.95,6.9);blockhouse(4.3);
  /* hitching rail, barrels, a hay bale, a wagon wheel */
  [[-5.0,GY+2.6],[4.8,GY+2.6]].forEach(([X,Y])=>{[[-0.6],[0.6]].forEach(([d])=>FK.box(g,I,X+d-0.1,X+d+0.1,Y-0.1,Y+0.1,0,1.1,'#7a5230','#5e3e24','#44301c'));FK.ln(g,I(X-0.7,Y,0.95),I(X+0.7,Y,0.95),'#6a4528',S*0.14);});
  [[-5.4,GY+4.0,1],[-4.6,GY+4.4,0],[5.5,GY+3.9,0]].forEach(([X,Y,k])=>{FB.cyl(g,I,S,X,Y,0.5,0,1.0,'#8a5d36');FK.ln(g,I(X-0.5,Y+0.1,0.3),I(X+0.5,Y+0.1,0.3),'#3a3d44',S*0.05);FK.ln(g,I(X-0.5,Y+0.1,0.72),I(X+0.5,Y+0.1,0.72),'#3a3d44',S*0.05);FK.ell(g,I(X,Y,1.0),S*0.5,S*0.25,'#a67a4a');});
  FK.box(g,I,4.2,5.4,GY+4.4,GY+5.2,0,0.8,'#d8c17a','#bda85f','#9c8a48');
  PH.guests(g,I,S,[[-0.3,GY+3.4,'#3a5a8a',null,'#6b4a2a'],[0.6,GY+4.4,'#a14a2a',null,'#3a2a1c'],[-0.5,GY+5.4,'#4a7a4a',null,'#6b4a2a'],[0.2,GY+2.4,'#c9a227',null,'#3a2a1c'],[-0.2,GY+6.4,'#7a2a22',null,'#6b4a2a']]);
};
PE_ANIM.frontier=function(g,I,S,o,t){const GY=-1.0;[-4.3,4.3].forEach((X,k)=>{const b=I(X,GY,8.7+1.9),w=Math.sin(t*3+k*1.4)*S*0.12;g.fillStyle=o.A;g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+S*0.9,b[1]+S*0.05+w,b[0]+S*1.7,b[1]+S*0.4+w*1.5);g.quadraticCurveTo(b[0]+S*0.9,b[1]+S*0.5+w,b[0],b[1]+S*0.8);g.closePath();g.fill();});const l=I(0,GY+0.72,4.2),f=0.85+Math.sin(t*6)*0.08+Math.sin(t*11)*0.05;FB.glow(g,l,S*1.2*f,'rgba(255,200,110,.45)');};
/* ====================== CLASSIC MIDWAY: a candy-striped arch with a bulb chase, bunting, balloons and flags ====================== */
PE_SKIN.classic=function(g,I,S,o){const A=o.A,cream='#f6eddc',gold='#e8b83a',blue='#2f5fa8',GY=-0.8;
  FB.shadow(g,I,S,-6.8,6.8,GY-1.6,GY+2.0);
  /* the two tapered, striped pylons */
  const pylon=(X)=>{FK.box(g,I,X-0.95,X+0.95,GY-0.95,GY+0.95,0,0.9,'#f1e8d2','#d9ceb4','#b3a98f');
    FK.box(g,I,X-0.7,X+0.7,GY-0.7,GY+0.7,0.9,6.8,cream,'#fbf3e0','#d8ccb2');
    FK.faceY(g,I,S,X-0.7,X+0.7,GY+0.7,0.9,6.8,(g,W,H)=>{g.fillStyle='#fbf3e0';g.fillRect(0,0,W,H);g.fillStyle=A;for(let x=0;x<W;x+=W/4){g.fillRect(x,0,W/8,H);}g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,0,W,H*0.04);g.fillStyle=gold;g.fillRect(0,H*0.6,W,1.6);},{dark:0});
    FK.faceX(g,I,S,X+0.7,GY-0.7,GY+0.7,0.9,6.8,(g,W,H)=>{g.fillStyle='#e3d8bf';g.fillRect(0,0,W,H);g.fillStyle=FK.sh(A,-0.25);for(let x=0;x<W;x+=W/4){g.fillRect(x,0,W/8,H);}},{});
    FK.box(g,I,X-0.9,X+0.9,GY-0.9,GY+0.9,6.8,7.3,'#f6e7c4',gold,'#b58a22');FB.disc(g,I(X,GY,7.3),S*0.55,S*0.27,gold);const b=I(X,GY,7.95);FK.ell(g,b,S*0.4,S*0.4,gold);FK.ell(g,[b[0]-S*0.1,b[1]-S*0.1],S*0.12,S*0.12,'rgba(255,255,255,.6)');PH.pole(g,I,S,X,GY,8.2,1.5,'#6b7380',0.08);};
  /* the arch: an extruded candy-striped band */
  const rx=4.85,rz=4.0,z0=6.4,th=1.25;PH.archBand(g,I,S,0,GY,1.0,rx,rz,z0,th,FK.sh(A,0.22),(i,n)=>Math.floor(i/3)%2?cream:A);
  /* scalloped trim round the outer edge */
  for(let k=0;k<=22;k++){const a=Math.PI*k/22,p=I(Math.cos(a)*(rx+0.12),GY+0.52,z0+Math.sin(a)*(rz+0.12*rz/rx));FK.ell(g,p,S*0.22,S*0.22,k%2?gold:cream);}
  /* the medallion at the crown: a gold star ringed with bulbs */
  const mc=I(0,GY+0.54,z0+rz-th*0.5);FK.ell(g,mc,S*1.3,S*1.3,'#f4e2a4');FK.ell(g,mc,S*1.08,S*1.08,A);PH.hexStar(g,mc,S*0.95,gold);PH.hexStar(g,mc,S*0.5,cream);
  pylon(-4.4);pylon(4.4);
  /* two ticket booths with striped awnings */
  [[-6.9,-5.6],[5.6,6.9]].forEach(([a,b])=>{FK.box(g,I,a,b,GY+1.2,GY+2.5,0,2.3,'#fbf3e0','#e5dac0','#bdb297');FK.faceY(g,I,S,a,b,GY+2.5,0,2.3,(g,W,H)=>{g.fillStyle='#fbf3e0';g.fillRect(0,0,W,H);g.fillStyle='#5a7f9a';g.fillRect(W*0.18,H*0.3,W*0.64,H*0.36);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(W*0.2,H*0.55,W*0.2,H*0.08);g.fillStyle=gold;g.fillRect(0,0,W,3);},{dark:0});
    const z=2.3;FK.poly(g,[I(a-0.15,GY+1.2,z),I(b+0.15,GY+1.2,z),I(b+0.15,GY+3.0,z-0.7),I(a-0.15,GY+3.0,z-0.7)],A);for(let k=0;k<5;k++){const x0=a-0.15+(b-a+0.3)*k/5,x1=a-0.15+(b-a+0.3)*(k+1)/5;if(k%2===0)continue;FK.poly(g,[I(x0,GY+1.2,z),I(x1,GY+1.2,z),I(x1,GY+3.0,z-0.7),I(x0,GY+3.0,z-0.7)],cream);}FK.ln(g,I(a-0.15,GY+3.0,z-0.7),I(b+0.15,GY+3.0,z-0.7),FK.sh(A,-0.3),S*0.1);});
  PH.guests(g,I,S,[[-0.3,GY+3.4,'#2f5fa8',null,'#e8b83a'],[0.6,GY+4.4,'#e23b3b'],[-0.5,GY+5.4,'#3a9a5a',null,'#f6eddc'],[0.2,GY+2.3,'#e8b83a'],[-0.2,GY+6.4,'#a14a8a']]);
};
PE_ANIM.classic=function(g,I,S,o,t){const A=o.A,GY=-0.8,rx=4.85,rz=4.0,z0=6.4,th=1.25;
  /* the bulb chase along the arch face */
  for(let k=0;k<=26;k++){const a=Math.PI*k/26,p=I(Math.cos(a)*(rx-th*0.5),GY+0.53,z0+Math.sin(a)*(rz-th*0.5*rz/rx)),on=((k+Math.floor(t*5))%3===0);FB.glow(g,p,S*(on?0.95:0.5),on?'rgba(255,236,160,.8)':'rgba(255,236,160,.18)');FK.ell(g,p,S*0.13,S*0.13,on?'#fff6c8':'#e9dcae');}
  /* bunting strings and waving pennants */
  const cols=[A,'#f6eddc','#2f5fa8','#e8b83a'],sw=Math.sin(t*1.6)*0.12;
  PH.bunting(g,I,S,[-4.4,GY,8.3],[-6.8,GY+1.6,4.4],0.9+sw,cols,8,0.5);PH.bunting(g,I,S,[4.4,GY,8.3],[6.8,GY+1.6,4.4],0.9-sw,cols,8,0.5);PH.bunting(g,I,S,[-4.4,GY+0.9,6.6],[4.4,GY+0.9,6.6],1.0+sw,cols.slice().reverse(),14,0.5);
  [-4.4,4.4].forEach((X,k)=>{const b=I(X,GY,9.7),w=Math.sin(t*3.2+k)*S*0.12;g.fillStyle=A;g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+S*0.9,b[1]+S*0.05+w,b[0]+S*1.7,b[1]+S*0.4+w*1.5);g.quadraticCurveTo(b[0]+S*0.9,b[1]+S*0.5+w,b[0],b[1]+S*0.85);g.closePath();g.fill();});
  /* balloon bunches tied to the pylon bases, bobbing */
  [[-6.0,GY+3.0],[6.1,GY+3.0],[-2.0,GY+4.8]].forEach(([X,Y],bi)=>{const anchor=I(X,Y,0.6),cols2=[A,'#f6eddc','#2f5fa8','#e8b83a','#3a9a5a','#e23b3b'];for(let k=0;k<6;k++){const ph=t*1.3+k*0.9+bi*2,bx=anchor[0]+(k-2.5)*S*0.38+Math.sin(ph)*S*0.18,by=anchor[1]-S*(5.2+((k*7+bi*3)%4)*0.55)+Math.sin(ph*0.8)*S*0.15;g.strokeStyle='rgba(60,50,40,.6)';g.lineWidth=S*0.03;g.beginPath();g.moveTo(anchor[0],anchor[1]);g.quadraticCurveTo(anchor[0]+(bx-anchor[0])*0.3,anchor[1]+(by-anchor[1])*0.6,bx,by+S*0.5);g.stroke();FK.ell(g,[bx,by],S*0.5,S*0.62,cols2[(k+bi)%6]);FK.ell(g,[bx-S*0.15,by-S*0.2],S*0.14,S*0.2,'rgba(255,255,255,.45)');FK.poly(g,[[bx-S*0.08,by+S*0.6],[bx+S*0.08,by+S*0.6],[bx,by+S*0.72]],cols2[(k+bi)%6]);}});};

/* ====================== ALPINE: a stone-and-timber lodge under a snow-laden roof, with a stone tower attached ====================== */
PE_SKIN.alpine=function(g,I,S,o){const A=o.A,stone='#9a9d9f',[sT,sL,sR]=PH.tri(stone),timber='#6e4d33',timD='#4c3322',plaster='#ece3cf',snow='#f4f8fc',snowS='#c9d6e6',GY=-0.6,r=mulberry(23);
  FB.shadow(g,I,S,-6.8,6.8,GY-2.8,GY+2.6);
  /* the lodge: stone ground floor, timber upper floor */
  const x0=-5.4,x1=2.2,y0=GY-2.2,y1=GY+1.4;
  FK.box(g,I,x0,x1,y0,y1,0,2.9,sT,sL,sR);
  FK.faceY(g,I,S,x0,x1,y1,0,2.9,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,23,7.5,'rgba(30,34,40,.4)');const px=(-1.3-x0)*10,pw=26;PH.archPath(g,px-2,0,pw+4,H-1,14,'round');g.fillStyle='#6f7479';g.fill();PH.archPath(g,px,0,pw,H-3,13,'round');const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#3a2c20');gr.addColorStop(1,'#14100c');g.fillStyle=gr;g.fill();g.fillStyle='rgba(255,226,160,.4)';g.fillRect(px+pw*0.3,0,pw*0.4,3);
    [[8,10],[W-36,10]].forEach(([wx])=>{g.fillStyle='#f0e4c4';g.fillRect(wx-1.5,6,12,15);g.fillStyle='#2c3a4a';g.fillRect(wx,7.5,9,12);g.fillStyle=A;g.fillRect(wx-5,6,4,15);g.fillRect(wx+10.5,6,4,15);g.fillStyle='rgba(255,220,150,.5)';g.fillRect(wx+1,8.5,7,5);});[[W*0.78],[W*0.92]].forEach(([wx])=>{g.fillStyle='#2c3a4a';g.fillRect(wx-3,7,6,12);g.fillStyle=A;g.fillRect(wx-6.5,7,3,12);g.fillRect(wx+3.5,7,3,12);});},{dark:0});
  FK.faceX(g,I,S,x1,y0,y1,0,2.9,(g,W,H)=>FT_TEX.stone(g,W,H,stone,29,7.5),{});
  FK.box(g,I,x0,x1,y0,y1,2.9,5.7,timber,'#7d593b',timD);
  FK.faceY(g,I,S,x0,x1,y1,2.9,5.7,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6e4d33',5,3.6,'rgba(15,8,4,.5)');g.fillStyle='#3d2a1b';g.fillRect(0,0,W,3);[[0.1],[0.34],[0.58],[0.82]].forEach(([f],i)=>{const wx=W*f;g.fillStyle='#e9dfc9';g.fillRect(wx-1.5,8,13,17);g.fillStyle='#2a3342';g.fillRect(wx,9.4,10,14.2);g.fillStyle='rgba(255,215,140,.5)';g.fillRect(wx+1,10.4,8,6);g.fillStyle=A;g.fillRect(wx-5.5,8,4,17);g.fillRect(wx+11.5,8,4,17);g.strokeStyle='#e9dfc9';g.lineWidth=0.8;g.beginPath();g.moveTo(wx+5,9.4);g.lineTo(wx+5,23.6);g.stroke();});},{dark:0});
  FK.faceX(g,I,S,x1,y0,y1,2.9,5.7,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6e4d33',8,3.6);g.fillStyle='#e9dfc9';g.fillRect(W*0.35,9,13,17);g.fillStyle='#2a3342';g.fillRect(W*0.35+1.5,10.4,10,14.2);},{});
  /* carved balcony along the first floor */
  FK.box(g,I,x0+0.4,x1-0.4,y1,y1+0.9,2.9,3.1,'#8a6444','#6e4d33','#523a27');
  for(let X=x0+0.6;X<x1-0.4;X+=0.7){const p=I(X,y1+0.85,3.1),q=I(X,y1+0.85,3.9);FK.ln(g,p,q,'#e9dfc9',S*0.1);FK.poly(g,[[q[0]-S*0.14,q[1]],[q[0]+S*0.14,q[1]],[q[0],q[1]-S*0.18]],A);}
  FK.ln(g,I(x0+0.4,y1+0.85,3.9),I(x1-0.4,y1+0.85,3.9),'#e9dfc9',S*0.12);
  for(let X=x0+1.2;X<x1-0.8;X+=2.2){FK.box(g,I,X,X+1.1,y1+0.5,y1+0.95,3.95,4.35,'#7a4a30','#6a3e28','#4a2c1c');for(let k=0;k<4;k++)FK.ell(g,I(X+0.2+k*0.24,y1+0.75,4.45),S*0.13,S*0.1,['#d9342b','#f2f2f2','#d9342b','#e86a8a'][k]);}
  /* the big overhanging roof, ridge along X, with a thick snow blanket */
  const rz0=5.7,rz1=8.5,ya=GY-3.0,yb=GY+3.0,xa=-5.9,xb=2.6;
  FK.poly(g,[I(xb,ya,rz0),I(xb,yb,rz0),I(xb,GY,rz1)],'#5a4636');
  FK.grid(g,I(xa,yb,rz0),I(xb,yb,rz0),I(xb,GY,rz1),I(xa,GY,rz1),4,22,(i,j)=>({fill:FK.sh('#4a3a2c',((i*3+j*7)%5)*0.04-0.06),stroke:'rgba(20,10,4,.35)',lw:0.5}));
  /* snow on the slope: a lumpy layer thicker toward the ridge */
  const sn=[];for(let k=0;k<=22;k++){const f=k/22,X=xa+(xb-xa)*f;sn.push(I(X,GY+0.15,rz1-0.05));}for(let k=22;k>=0;k--){const f=k/22,X=xa+(xb-xa)*f,Y=GY+3.0*(0.62+0.18*Math.sin(f*17+1)*Math.cos(f*7)),Z=rz0+(rz1-rz0)*(1-(Y-GY)/3.0);sn.push(I(X,Y,Z+0.05));}
  FK.poly(g,sn,snow);const eaves=[];for(let k=0;k<=22;k++){const f=k/22,X=xa+(xb-xa)*f,Y=GY+3.0*(0.62+0.18*Math.sin(f*17+1)*Math.cos(f*7)),Z=rz0+(rz1-rz0)*(1-(Y-GY)/3.0);eaves.push(I(X,Y,Z+0.05));}FK.curve(g,eaves,snowS,S*0.12);
  [[-4.2],[-1.9],[0.4]].forEach(([X])=>{const p=I(X,GY+2.0,6.7);for(let k=0;k<3;k++){const q=I(X+0.3*k,GY+2.05,6.6);FK.ell(g,q,S*0.3,S*0.17,'#8a8f96');}});
  FK.ln(g,I(xa,yb,rz0),I(xb,yb,rz0),'#3a2a1c',S*0.2);FK.ln(g,I(xb,yb,rz0),I(xb,GY,rz1),'#3a2a1c',S*0.16);
  for(let k=0;k<14;k++){const X=xa+0.4+k*0.6,p=I(X,yb,rz0-0.05);FK.poly(g,[[p[0]-S*0.06,p[1]],[p[0]+S*0.06,p[1]],[p[0],p[1]+S*(0.25+((k*7)%4)*0.18)]],'#dce9f6');}
  /* chimney */FK.box(g,I,-3.6,-2.8,GY-1.6,GY-0.8,6.6,9.2,'#9a9d9f','#7e8184','#62656a');FK.box(g,I,-3.7,-2.7,GY-1.7,GY-0.7,9.2,9.5,snow,'#dfe9f3','#b9c9da');
  /* the attached stone tower under a steep pyramid roof */
  const tx0=2.2,tx1=5.2,ty0=GY-1.9,ty1=GY+1.0;
  FK.box(g,I,tx0,tx1,ty0,ty1,0,8.4,sT,sL,sR);
  FK.faceY(g,I,S,tx0,tx1,ty1,0,8.4,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,41,7.5,'rgba(30,34,40,.4)');g.fillStyle='#15191f';[[0.5,22],[0.5,48],[0.5,70]].forEach(([f,y])=>{g.fillRect(W*f-1.2,y,2.4,9);});g.fillStyle='#e9dfc9';g.fillRect(W*0.5-5.5,H*0.5-4,11,13);g.fillStyle='#2a3342';g.fillRect(W*0.5-4,H*0.5-2.6,8,10.2);g.fillStyle=A;g.fillRect(W*0.5-8.2,H*0.5-4,2.4,13);g.fillRect(W*0.5+5.8,H*0.5-4,2.4,13);g.fillStyle=snowS;g.fillRect(0,H-2.2,W,2.2);},{dark:0});
  FK.faceX(g,I,S,tx1,ty0,ty1,0,8.4,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,43,7.5);g.fillStyle='#15191f';g.fillRect(W*0.5-1.2,24,2.4,10);g.fillRect(W*0.5-1.2,52,2.4,10);},{});
  /* timber belfry stage and the roof */
  FK.box(g,I,tx0-0.25,tx1+0.25,ty0-0.25,ty1+0.25,8.4,9.6,timber,'#7d593b',timD);FK.faceY(g,I,S,tx0-0.25,tx1+0.25,ty1+0.25,8.4,9.6,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6e4d33',3,3.4);g.fillStyle='#15191f';g.fillRect(W*0.5-4,H*0.2,8,H*0.62);g.fillStyle='#2a3342';g.fillRect(W*0.5-3,H*0.26,6,H*0.5);},{dark:0});FK.faceX(g,I,S,tx1+0.25,ty0-0.25,ty1+0.25,8.4,9.6,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6e4d33',4,3.4);g.fillStyle='#15191f';g.fillRect(W*0.5-3.5,H*0.2,7,H*0.62);},{});
  const cxm=(tx0+tx1)/2,cym=(ty0+ty1)/2,rb=2.05,az=13.2;
  FK.grid(g,I(cxm-rb,cym+rb,9.6),I(cxm+rb,cym+rb,9.6),I(cxm,cym,az),I(cxm,cym,az),7,8,(i,j)=>({fill:FK.sh('#4f3d2f',((i*3+j*5)%5)*0.04-0.04),stroke:'rgba(20,10,4,.3)',lw:0.5}));
  FK.grid(g,I(cxm+rb,cym+rb,9.6),I(cxm+rb,cym-rb,9.6),I(cxm,cym,az),I(cxm,cym,az),7,8,(i,j)=>({fill:FK.sh('#3d2f23',((i*3+j*5)%5)*0.04-0.08),stroke:'rgba(20,10,4,.3)',lw:0.5}));
  FK.poly(g,[I(cxm-rb,cym+rb,9.6),I(cxm+rb,cym+rb,9.6),I(cxm+rb*0.55,cym+rb*0.55,10.9),I(cxm-rb*0.55,cym+rb*0.55,10.9)],snow);FK.poly(g,[I(cxm+rb,cym+rb,9.6),I(cxm+rb,cym-rb,9.6),I(cxm+rb*0.55,cym-rb*0.55,10.9),I(cxm+rb*0.55,cym+rb*0.55,10.9)],snowS);
  FK.poly(g,[I(cxm-0.55,cym+0.55,12.2),I(cxm+0.55,cym+0.55,12.2),I(cxm,cym,az)],snow);FK.ln(g,I(cxm,cym,az),I(cxm,cym,az+1.4),'#6b7380',S*0.08);
  /* firs with snow, firewood, a sled */
  const fir=(X,Y,h)=>{const b=I(X,Y,0);FK.ln(g,b,[b[0],b[1]-S*0.7],'#4a3322',S*0.22);for(let k=0;k<4;k++){const w=S*(1.15-k*0.24),y=b[1]-S*(0.6+k*h*0.32);FK.poly(g,[[b[0]-w,y],[b[0]+w,y],[b[0],y-S*h*0.55]],'#2f5a42');FK.poly(g,[[b[0]-w*0.7,y-S*0.1],[b[0]+w*0.2,y-S*0.1],[b[0],y-S*h*0.55]],'#3f7a58');FK.poly(g,[[b[0]-w*0.82,y-S*0.05],[b[0]+w*0.82,y-S*0.05],[b[0]+w*0.45,y-S*0.28],[b[0]-w*0.45,y-S*0.28]],snow);}};
  fir(-6.0,GY+4.2,1.5);fir(6.0,GY+3.2,1.4);fir(5.3,GY+5.6,1.2);
  for(let k=0;k<5;k++){const p=I(-5.5+k*0.34,GY+2.2,0.25);FK.ell(g,p,S*0.2,S*0.14,'#a8794a');}for(let k=0;k<4;k++){const p=I(-5.35+k*0.34,GY+2.2,0.58);FK.ell(g,p,S*0.2,S*0.14,'#b9895a');}
  PH.guests(g,I,S,[[-0.3,GY+3.4,'#c8442f',null,'#f1f1f1'],[0.6,GY+4.4,'#2f6f9f',null,'#c8442f'],[-0.5,GY+5.4,'#e8c040',null,'#2f6f9f'],[0.2,GY+2.4,'#3a6a4a',null,'#f1f1f1'],[-0.2,GY+6.4,'#7a2a22',null,'#e8c040']]);
};
PE_ANIM.alpine=function(g,I,S,o,t){const A=o.A;const b=I(-3.2,-2.2,9.5);for(let k=0;k<8;k++){const age=(t*0.35+k/8)%1,x=b[0]+age*S*1.6+Math.sin(age*5+k)*S*0.25,y=b[1]-age*S*3.2,r=S*(0.22+age*0.55);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(235,238,242,'+(0.55*(1-age))+')');gr.addColorStop(1,'rgba(235,238,242,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
  const tx=(2.2+5.2)/2,ty=(-0.6-1.9-0.6+1.0)/2*0+(-0.6-1.9+(-0.6+1.0))/2,tip=I(tx,ty,13.2+1.4),w=Math.sin(t*3)*S*0.12;g.fillStyle=A;g.beginPath();g.moveTo(tip[0],tip[1]);g.quadraticCurveTo(tip[0]+S*0.8,tip[1]+S*0.04+w,tip[0]+S*1.5,tip[1]+S*0.36+w*1.5);g.quadraticCurveTo(tip[0]+S*0.8,tip[1]+S*0.46+w,tip[0],tip[1]+S*0.76);g.closePath();g.fill();};
/* ====================== BAVARIAN: a festive half-timbered gatehouse with a clock tower and onion dome ====================== */
PE_SKIN.bavarian=function(g,I,S,o){const A=o.A,blue='#2f7fc4',plaster='#f1e9d6',timber='#4a3426',roofR='#b5472b',GY=-0.8,r=mulberry(31);
  FB.shadow(g,I,S,-6.8,6.8,GY-2.2,GY+2.4);
  const beams=(g,W,H,cols,rows)=>{g.strokeStyle=timber;g.lineWidth=1.7;for(let i=0;i<=cols;i++){const x=W*i/cols;g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}for(let j=0;j<=rows;j++){const y=H*j/rows;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}g.lineWidth=1.2;for(let i=0;i<cols;i++){const x=W*i/cols,w=W/cols;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,H*0.5);g.moveTo(x+w,H);g.lineTo(x,H*0.5);g.stroke();}};
  /* wings: half-timbered, red-tile gables with a blue-white lozenge band */
  const wing=(x0,x1,seed)=>{FK.box(g,I,x0,x1,GY-1.6,GY+1.6,0,4.2,'#f6efdc',plaster,'#cfc5ad');
    FK.faceY(g,I,S,x0,x1,GY+1.6,0,4.2,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,seed);g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,0,W,H);beams(g,W,H,Math.round(W/9),2);g.fillStyle=timber;g.fillRect(0,0,W,3);
      for(let k=0;k<Math.round(W/18);k++){const wx=W*(k+0.5)/Math.round(W/18);g.fillStyle='#cfe2f2';g.fillRect(wx-3.2,H*0.52,6.4,9);g.fillStyle='rgba(40,60,90,.5)';g.fillRect(wx-0.4,H*0.52,0.8,9);g.fillStyle=A;g.fillRect(wx-5.2,H*0.52,2,9);g.fillRect(wx+3.2,H*0.52,2,9);g.fillStyle='#5a3a24';g.fillRect(wx-4,H*0.52-1.5,8,2);for(let q=0;q<4;q++){g.fillStyle=['#d9342b','#e8607a','#d9342b','#f2f2f2'][q];g.beginPath();g.arc(wx-3+q*2,H*0.52-2.6,1.1,0,7);g.fill();}}},{dark:0});
    FK.faceX(g,I,S,x1,GY-1.6,GY+1.6,0,4.2,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,seed+3);beams(g,W,H,3,2);},{});
    const rz0=4.2,rz1=7.0,eave=2.2,right=x0>0,xa=right?x0:x0-0.3,xb=right?x1+0.3:x1,yb=GY+eave,zr=(y)=>rz0+(rz1-rz0)*(1-(y-GY)/eave);
    /* the gable wall on the outer end: flush with the wall, up to the roof line (timbered pentagon) */
    if(right){const gp=[[GY-1.6,4.2],[GY+1.6,4.2],[GY+1.6,zr(GY+1.6)],[GY,rz1],[GY-1.6,zr(GY+1.6)]];FK.poly(g,gp.map(([Y,Z])=>I(x1,Y,Z)),plaster);g.save();g.beginPath();gp.forEach(([Y,Z],i)=>{const p=I(x1,Y,Z);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);});g.closePath();g.clip();for(let k=-3;k<=3;k++)FK.ln(g,I(x1,GY+k*0.55,4.2),I(x1,GY+k*0.55*0.2,rz1),timber,S*0.07);FK.ln(g,I(x1,GY-1.6,4.9),I(x1,GY+1.6,4.9),timber,S*0.08);g.restore();}
    /* the roof plane, overhanging the eave and the outer gable */
    FK.poly(g,[I(xa,yb,rz0),I(xb,yb,rz0),I(xb,yb,rz0-0.16),I(xa,yb,rz0-0.16)],'#3a2418');
    FK.grid(g,I(xa,yb,rz0),I(xb,yb,rz0),I(xb,GY,rz1),I(xa,GY,rz1),6,Math.round((xb-xa)*3.2),(i,j)=>({fill:i===1?(j%2?blue:'#f2f2f2'):FK.sh(roofR,((i*3+j*7)%5)*0.04-0.08),stroke:'rgba(40,10,4,.3)',lw:0.5}));
    FK.ln(g,I(xa,yb,rz0),I(xb,yb,rz0),'#3a2418',S*0.14);FK.ln(g,I(xa,GY,rz1),I(xb,GY,rz1),'#7a2c18',S*0.16);if(right)FK.ln(g,I(xb,yb,rz0),I(xb,GY,rz1),'#3a2418',S*0.14);
    /* two dormers sitting on the roof plane: wall, cheek, little gable roof */
    [x0+1.0,x1-1.0].forEach(dX=>{const Yd=GY+1.1,zw=zr(Yd),zh=zw+0.95,zp=zh+0.55,yb2=GY+0.4,hw=0.55;
      FK.poly(g,[I(dX+hw,Yd,zw),I(dX+hw,Yd,zh),I(dX+hw,yb2,zh),I(dX+hw,yb2,zr(yb2))],'#d9cfb8');
      FK.poly(g,[I(dX-hw,Yd,zw),I(dX+hw,Yd,zw),I(dX+hw,Yd,zh),I(dX-hw,Yd,zh)],plaster);
      FK.faceY(g,I,S,dX-hw,dX+hw,Yd,zw,zh,(g,W,H)=>{g.fillStyle=plaster;g.fillRect(0,0,W,H);g.fillStyle=timber;g.fillRect(0,0,W,1);g.fillRect(0,0,1,H);g.fillRect(W-1,0,1,H);g.fillStyle='#cfe2f2';g.fillRect(W*0.2,H*0.18,W*0.6,H*0.6);g.fillStyle=timber;g.fillRect(W*0.2,H*0.18,W*0.6,0.8);g.fillRect(W/2-0.3,H*0.18,0.6,H*0.6);g.fillStyle=A;g.fillRect(W*0.04,H*0.18,W*0.14,H*0.6);g.fillRect(W*0.82,H*0.18,W*0.14,H*0.6);},{dark:0});
      FK.poly(g,[I(dX-hw-0.12,Yd+0.15,zh),I(dX,Yd+0.15,zp),I(dX+hw+0.12,Yd+0.15,zh)],FK.sh(roofR,-0.12));
      FK.grid(g,I(dX,Yd+0.15,zp),I(dX,yb2,zp),I(dX+hw+0.12,yb2,zh),I(dX+hw+0.12,Yd+0.15,zh),3,4,(i,j)=>({fill:FK.sh(roofR,((i*3+j*7)%5)*0.04-0.04),stroke:'rgba(40,10,4,.3)',lw:0.5}));
      FK.ln(g,I(dX-hw-0.12,Yd+0.15,zh),I(dX,Yd+0.15,zp),'#3a2418',S*0.07);FK.ln(g,I(dX,Yd+0.15,zp),I(dX+hw+0.12,Yd+0.15,zh),'#3a2418',S*0.07);});};
  wing(-6.4,-2.4,5);
  /* the central clock tower */
  FK.box(g,I,-2.2,2.2,GY-1.9,GY+1.9,0,5.2,'#f6efdc',plaster,'#cfc5ad');
  FK.faceY(g,I,S,-2.2,2.2,GY+1.9,0,5.2,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,9);beams(g,W,H,4,3);g.fillStyle=timber;g.fillRect(0,0,W,3);const ax=W/2-12,aw=24;PH.archPath(g,ax-1.5,0,aw+3,32,12,'round');g.fillStyle='#8a6a48';g.fill();PH.archPath(g,ax,0,aw,30,12,'round');const gr=g.createLinearGradient(0,0,0,30);gr.addColorStop(0,'#3a2a1c');gr.addColorStop(1,'#14100c');g.fillStyle=gr;g.fill();g.fillStyle='rgba(255,226,160,.4)';g.fillRect(ax+aw*0.3,0,aw*0.4,3);
    g.fillStyle=blue;g.beginPath();g.moveTo(W/2-5,H-6);g.lineTo(W/2+5,H-6);g.lineTo(W/2,H-13);g.closePath();g.fill();g.fillStyle='#f2f2f2';g.beginPath();g.moveTo(W/2-2.4,H-6);g.lineTo(W/2+2.4,H-6);g.lineTo(W/2,H-9.6);g.closePath();g.fill();[[5],[W-5-8]].forEach(([wx])=>{g.fillStyle='#cfe2f2';g.fillRect(wx,28,8,11);g.fillStyle=A;g.fillRect(wx-3,28,2.4,11);g.fillRect(wx+8.6,28,2.4,11);});},{dark:0});
  FK.faceX(g,I,S,2.2,GY-1.9,GY+1.9,0,5.2,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,12);beams(g,W,H,3,3);},{});
  /* clock stage with a painted lozenge frieze */
  FK.box(g,I,-1.9,1.9,GY-1.6,GY+1.6,5.2,8.2,'#f6efdc',plaster,'#cfc5ad');
  const clockFace=(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,15);g.fillStyle=blue;g.fillRect(0,H-7,W,7);for(let x=0;x<W;x+=5){g.fillStyle='#f2f2f2';g.beginPath();g.moveTo(x+2.5,H-6.2);g.lineTo(x+4.6,H-3.5);g.lineTo(x+2.5,H-0.8);g.lineTo(x+0.4,H-3.5);g.closePath();g.fill();}g.fillStyle=timber;g.fillRect(0,0,W,2.4);g.fillRect(0,0,2,H);g.fillRect(W-2,0,2,H);const cx=W/2,cy=H*0.47,R=Math.min(W,H)*0.33;g.fillStyle=gold0;g.beginPath();g.arc(cx,cy,R+1.6,0,7);g.fill();g.fillStyle='#fbf6e8';g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.strokeStyle='#2a1c10';g.lineWidth=0.8;for(let k=0;k<12;k++){const a=k*Math.PI/6;g.beginPath();g.moveTo(cx+Math.cos(a)*R*0.82,cy+Math.sin(a)*R*0.82);g.lineTo(cx+Math.cos(a)*R*0.95,cy+Math.sin(a)*R*0.95);g.stroke();}};
  const gold0='#d4a83a';
  FK.faceY(g,I,S,-1.9,1.9,GY+1.6,5.2,8.2,(g,W,H)=>clockFace(g,W,H),{dark:0});
  FK.faceX(g,I,S,1.9,GY-1.6,GY+1.6,5.2,8.2,(g,W,H)=>clockFace(g,W,H),{});
  /* belfry and the onion dome */
  FK.box(g,I,-1.5,1.5,GY-1.2,GY+1.2,8.2,9.6,'#efe6cf','#f6efdc','#cfc5ad');FK.faceY(g,I,S,-1.5,1.5,GY+1.2,8.2,9.6,(g,W,H)=>{g.fillStyle='#e8dfc9';g.fillRect(0,0,W,H);PH.archPath(g,W*0.5-5,2,10,H-5,5,'round');g.fillStyle='#2a1c14';g.fill();g.fillStyle='#d4a83a';g.beginPath();g.arc(W/2,H*0.4,2.4,0,7);g.fill();g.fillStyle=timber;g.fillRect(0,0,W,2.2);},{dark:0});FK.faceX(g,I,S,1.5,GY-1.2,GY+1.2,8.2,9.6,(g,W,H)=>{g.fillStyle='#d9cfb8';g.fillRect(0,0,W,H);PH.archPath(g,W*0.5-4,2,8,H-5,4,'round');g.fillStyle='#2a1c14';g.fill();},{});
  FK.ell(g,I(0,GY,9.6),S*1.85,S*0.92,'#b9b19c');const ap=FB.dome(g,I,S,0,GY,1.65,9.6,3.0,k=>k%2?'#f4f6fa':blue,10,'rgba(20,40,80,.3)');FK.ell(g,[ap[0],ap[1]+S*0.1],S*0.3,S*0.15,gold0);PH.pole(g,I,S,0,GY,12.7,1.5,'#d4a83a',0.1);FK.ell(g,I(0,GY,12.9),S*0.3,S*0.3,gold0);
  wing(2.4,6.4,18);
  /* a maypole near the front, flower tubs, beer barrels */
  const mp=I(5.4,GY+4.2,0);FK.ln(g,mp,[mp[0],mp[1]-S*7.4],'#8a6a48',S*0.22);[[1.2,blue],[2.4,'#f2f2f2'],[3.6,A],[4.8,blue],[6.0,'#f2f2f2']].forEach(([z,c],k)=>{const p=[mp[0],mp[1]-S*z];FK.ell(g,p,S*0.55,S*0.2,c);FK.ln(g,[p[0]-S*0.5,p[1]],[p[0]-S*0.7,p[1]+S*0.5],'#3a9a5a',S*0.05);FK.ln(g,[p[0]+S*0.5,p[1]],[p[0]+S*0.7,p[1]+S*0.5],'#3a9a5a',S*0.05);});FK.ell(g,[mp[0],mp[1]-S*7.5],S*0.28,S*0.28,'#d4a83a');
  [[-5.4,GY+3.4],[-4.6,GY+3.9],[4.2,GY+3.0]].forEach(([X,Y],k)=>{FB.cyl(g,I,S,X,Y,0.5,0,0.95,'#8a5d36');FK.ln(g,I(X-0.5,Y+0.1,0.25),I(X+0.5,Y+0.1,0.25),'#3a3d44',S*0.05);FK.ln(g,I(X-0.5,Y+0.1,0.7),I(X+0.5,Y+0.1,0.7),'#3a3d44',S*0.05);FK.ell(g,I(X,Y,0.95),S*0.5,S*0.25,'#a67a4a');});
  PH.guests(g,I,S,[[-0.3,GY+3.4,'#2f7fc4',null,'#3a6a4a'],[0.6,GY+4.4,'#c8442f'],[-0.5,GY+5.4,'#f1f1f1',null,'#3a6a4a'],[0.2,GY+2.4,'#3a6a4a'],[-0.2,GY+6.4,'#a14a8a']]);
};
PE_ANIM.bavarian=function(g,I,S,o,t){const A=o.A,blue='#2f7fc4',GY=-0.8;
  /* clock hands on both faces */
  const hand=(face,ang,len,w,col)=>{const c=face==='y'?I(0,GY+1.61,6.7):I(1.91,GY,6.7),ux=face==='y'?I(1,GY+1.61,6.7)[0]-c[0]:I(1.91,GY-1,6.7)[0]-c[0],uy=face==='y'?I(1,GY+1.61,6.7)[1]-c[1]:I(1.91,GY-1,6.7)[1]-c[1];const dx=Math.sin(ang),dz=Math.cos(ang),px=c[0]+(ux*dx*len),py=c[1]+(uy*dx*len)-S*dz*len;g.strokeStyle=col;g.lineWidth=S*w;g.lineCap='round';g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(px,py);g.stroke();};
  [['y'],['x']].forEach(([f])=>{hand(f,Math.PI/3,0.78,0.09,'#2a1c10');hand(f,5.32,0.55,0.12,'#2a1c10');const c=f==='y'?I(0,GY+1.61,6.7):I(1.91,GY,6.7);FK.ell(g,c,S*0.1,S*0.1,'#2a1c10');});
  /* lozenge flags and bunting */
  const cols=[blue,'#f2f2f2'],sw=Math.sin(t*1.5)*0.1;PH.bunting(g,I,S,[-2.2,GY+1.95,4.7],[-6.4,GY+1.8,3.6],0.7+sw,cols,7,0.34);PH.bunting(g,I,S,[2.2,GY+1.95,4.7],[6.4,GY+1.8,3.6],0.7-sw,cols,7,0.34);
  [[-6.2],[6.2]].forEach(([X],k)=>{const b=I(X,GY,6.6+0.2),top=I(X,GY,6.6+2.2);FK.ln(g,b,top,'#6b7380',S*0.08);const w=Math.sin(t*3+k*1.3)*S*0.1;g.save();g.beginPath();g.moveTo(top[0],top[1]);g.quadraticCurveTo(top[0]+S*0.7,top[1]+S*0.05+w,top[0]+S*1.3,top[1]+S*0.2+w*1.4);g.lineTo(top[0]+S*1.3,top[1]+S*0.95+w*1.4);g.quadraticCurveTo(top[0]+S*0.7,top[1]+S*0.8+w,top[0],top[1]+S*0.9);g.closePath();g.clip();g.fillStyle='#f2f2f2';g.fillRect(top[0],top[1]-S,S*2,S*3);g.fillStyle=blue;for(let q=0;q<4;q++)for(let w2=0;w2<3;w2++){const cx=top[0]+S*(0.25+q*0.35),cy=top[1]+S*(0.15+w2*0.35);if((q+w2)%2===0){g.beginPath();g.moveTo(cx,cy-S*0.17);g.lineTo(cx+S*0.17,cy);g.lineTo(cx,cy+S*0.17);g.lineTo(cx-S*0.17,cy);g.closePath();g.fill();}}g.restore();});};

/* ====================== GOTHIC: a graveyard crypt with a central Gothic spire, iron fences and a violet-lit portal ====================== */
PE_SKIN.gothic=function(g,I,S,o){const A=o.A,stone='#4e525c',[sT,sL,sR]=PH.tri(stone),GY=-0.8,slate='#3a3e48',r=mulberry(41);
  FB.shadow(g,I,S,-6.8,6.8,GY-2.2,GY+2.2);
  /* the crypt: a long dark facade with pointed blind arcades and buttresses */
  const x0=-4.6,x1=4.6,y0=GY-1.9,y1=GY+1.3;FK.box(g,I,x0,x1,y0,y1,0,4.4,sT,sL,sR);
  FK.faceY(g,I,S,x0,x1,y1,0,4.4,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,43,7,'rgba(10,12,18,.5)');const cx=W/2,pw=28;
    PH.archPath(g,cx-pw/2-2,0,pw+4,H-6,17,'point');g.fillStyle='#363a44';g.fill();PH.archPath(g,cx-pw/2,0,pw,H-8,16,'point');const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a1a44');gr.addColorStop(0.5,'#1a1030');gr.addColorStop(1,'#0c0818');g.fillStyle=gr;g.fill();g.fillStyle=A;g.globalAlpha=0.5;PH.archPath(g,cx-pw/2+4,0,pw-8,H-14,13,'point');g.fill();g.globalAlpha=1;
    /* iron gates swung open: bars on both sides */g.strokeStyle='#15171c';g.lineWidth=1.3;[[cx-pw/2,1],[cx+pw/2,-1]].forEach(([x,s])=>{for(let k=0;k<4;k++){const bx=x+s*k*2.2;g.beginPath();g.moveTo(bx,0);g.lineTo(bx,H-16-k*1.5);g.stroke();}g.beginPath();g.moveTo(x,8);g.lineTo(x+s*7,8);g.moveTo(x,24);g.lineTo(x+s*7,24);g.stroke();});
    g.strokeStyle='#8a8f9a';g.lineWidth=1.5;PH.archPath(g,cx-pw/2-1,0,pw+2,H-7,16.5,'point');g.stroke();
    /* blind lancets in pairs either side */[[W*0.13],[W*0.25],[W*0.75],[W*0.87]].forEach(([lx])=>{PH.archPath(g,lx-4.2,8,8.4,H*0.62,11,'point');g.fillStyle='#262a34';g.fill();g.strokeStyle='#7a7f8a';g.lineWidth=0.9;g.stroke();g.strokeStyle='rgba(122,127,138,.7)';g.lineWidth=0.7;g.beginPath();g.moveTo(lx,8);g.lineTo(lx,8+H*0.62-11);g.stroke();g.fillStyle=A;g.globalAlpha=0.35;g.fillRect(lx-2.8,10,5.6,H*0.62-18);g.globalAlpha=1;});
    g.fillStyle='#2a2e38';g.fillRect(0,H-5,W,5);g.fillStyle='#3c404a';for(let x=2;x<W;x+=5.4){g.beginPath();g.moveTo(x,H-5);g.lineTo(x+3,H-5);g.lineTo(x+1.5,H-2.4);g.closePath();g.fill();}},{dark:0});
  FK.faceX(g,I,S,x1,y0,y1,0,4.4,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,47,7,'rgba(10,12,18,.5)');PH.archPath(g,W*0.5-4,6,8,H*0.55,11,'point');g.fillStyle='#262a34';g.fill();g.fillStyle=A;g.globalAlpha=0.3;g.fillRect(W*0.5-2.6,9,5.2,H*0.55-12);g.globalAlpha=1;},{});
  /* corner and mid buttresses with pinnacles */
  [-4.55,-2.2,2.2,4.55].forEach(X=>{FK.box(g,I,X-0.32,X+0.32,y1,y1+0.55,0,4.9,sT,sL,sR);FK.poly(g,[I(X-0.32,y1+0.55,4.9),I(X+0.32,y1+0.55,4.9),I(X,y1+0.3,5.9)],'#5a5f6a');FK.poly(g,[I(X+0.32,y1,4.9),I(X+0.32,y1+0.55,4.9),I(X,y1+0.3,5.9)],'#3a3e48');});
  /* the slate roof with an iron ridge crest */
  const rz0=4.4,rz1=5.8;FK.poly(g,[I(x1+0.3,y0-0.3,rz0),I(x1+0.3,y1+0.3,rz0),I(x1+0.3,GY-0.3,rz1)],'#2c2f38');FK.grid(g,I(x0-0.3,y1+0.4,rz0),I(x1+0.3,y1+0.4,rz0),I(x1+0.3,GY-0.3,rz1),I(x0-0.3,GY-0.3,rz1),4,24,(i,j)=>({fill:FK.sh(slate,((i*3+j*7)%5)*0.04-0.08),stroke:'rgba(0,0,0,.3)',lw:0.5}));FK.ln(g,I(x0-0.3,GY-0.3,rz1+0.05),I(x1+0.3,GY-0.3,rz1+0.05),'#15171c',S*0.1);
  for(let X=x0;X<=x1;X+=0.9){const p=I(X,GY-0.3,rz1+0.05);FK.poly(g,[[p[0]-S*0.08,p[1]],[p[0]+S*0.08,p[1]],[p[0],p[1]-S*0.3]],'#15171c');}
  /* the central tower and the tall stone spire with crockets */
  FK.box(g,I,-1.6,1.6,GY-1.6,GY+1.6,4.4,8.8,sT,sL,sR);
  FK.faceY(g,I,S,-1.6,1.6,GY+1.6,4.4,8.8,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,53,7,'rgba(10,12,18,.5)');[[W*0.28],[W*0.72]].forEach(([lx])=>{PH.archPath(g,lx-3.6,10,7.2,H*0.58,11,'point');g.fillStyle='#1c1830';g.fill();g.fillStyle=A;g.globalAlpha=0.6;PH.archPath(g,lx-2.4,12,4.8,H*0.58-4,9,'point');g.fill();g.globalAlpha=1;g.strokeStyle='#8a8f9a';g.lineWidth=0.8;PH.archPath(g,lx-3.6,10,7.2,H*0.58,11,'point');g.stroke();});g.fillStyle='#2a2e38';g.fillRect(0,H-4,W,4);},{dark:0});
  FK.faceX(g,I,S,1.6,GY-1.6,GY+1.6,4.4,8.8,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,57,7,'rgba(10,12,18,.5)');PH.archPath(g,W*0.5-3.6,10,7.2,H*0.58,11,'point');g.fillStyle='#1c1830';g.fill();g.fillStyle=A;g.globalAlpha=0.5;g.fillRect(W*0.5-2.2,14,4.4,H*0.58-12);g.globalAlpha=1;},{});
  /* back pinnacles, the spire, then the front pinnacles */
  const pin=(X,Y)=>{FK.box(g,I,X-0.28,X+0.28,Y-0.28,Y+0.28,8.8,9.6,sT,sL,sR);const t=I(X,Y,11.0),a=I(X-0.4,Y+0.4,9.6),b=I(X+0.4,Y+0.4,9.6),c=I(X+0.4,Y-0.4,9.6);FK.poly(g,[a,b,t],'#5a5f6a');FK.poly(g,[b,c,t],'#3a3e48');};
  pin(-1.45,-0.8-1.45);pin(1.45,-0.8-1.45);
  const bs=1.35,az=15.2,ap=I(0,GY,az),sa=I(-bs,GY+bs,8.8),sb=I(bs,GY+bs,8.8),sc2=I(bs,GY-bs,8.8);
  FK.poly(g,[sa,sb,ap],'#656a76');FK.poly(g,[sb,sc2,ap],'#3d414c');
  g.save();g.beginPath();[sa,sb,ap].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();g.strokeStyle='rgba(10,12,18,.35)';g.lineWidth=S*0.04;for(let k=1;k<13;k++){const f=k/13,l=[sa[0]+(ap[0]-sa[0])*f,sa[1]+(ap[1]-sa[1])*f],rr=[sb[0]+(ap[0]-sb[0])*f,sb[1]+(ap[1]-sb[1])*f];g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(rr[0],rr[1]);g.stroke();}g.fillStyle=A;g.globalAlpha=0.55;for(let k=0;k<3;k++){const f=0.18+k*0.2,c=[sa[0]+(ap[0]-sa[0])*f+(sb[0]-sa[0])*(1-f)*0.5,sa[1]+(ap[1]-sa[1])*f+(sb[1]-sa[1])*(1-f)*0.5];PH.archPath(g,c[0]-S*0.14,c[1]-S*0.45,S*0.28,S*0.5,S*0.16,'point');g.fill();}g.globalAlpha=1;g.restore();
  g.strokeStyle='#4a4f5a';g.lineWidth=S*0.1;g.beginPath();g.moveTo(sb[0],sb[1]);g.lineTo(ap[0],ap[1]);g.stroke();
  for(let k=1;k<10;k++){const f=k/10,p=[sb[0]+(ap[0]-sb[0])*f,sb[1]+(ap[1]-sb[1])*f];const s=S*(0.22-f*0.12);FK.poly(g,[[p[0],p[1]-s*0.4],[p[0]+s*1.2,p[1]+s*0.2],[p[0]+s*0.5,p[1]+s*0.9]],'#7a7f8a');}
  FK.ln(g,ap,[ap[0],ap[1]-S*1.3],'#9aa0ac',S*0.09);FK.ln(g,[ap[0]-S*0.3,ap[1]-S*0.9],[ap[0]+S*0.3,ap[1]-S*0.9],'#9aa0ac',S*0.08);
  pin(-1.45,GY+1.45);pin(1.45,GY+1.45);
  /* gargoyles on the cornice */
  [-4.4,-1.8,1.8,4.4].forEach((X,k)=>{const b=I(X,y1+0.6,4.2);g.fillStyle='#2e323c';g.beginPath();g.moveTo(b[0]-S*0.2,b[1]);g.lineTo(b[0]+S*0.2,b[1]);g.lineTo(b[0]+S*0.3,b[1]+S*0.4);g.lineTo(b[0]+S*0.05,b[1]+S*0.7);g.lineTo(b[0]-S*0.25,b[1]+S*0.4);g.closePath();g.fill();g.fillStyle='#d8e6c0';g.fillRect(b[0]-S*0.1,b[1]+S*0.3,S*0.06,S*0.06);g.fillRect(b[0]+S*0.05,b[1]+S*0.3,S*0.06,S*0.06);});
  /* the graveyard: tombstones, crosses and iron fences with spiked finials */
  const tomb=(X,Y,k)=>{if(k===0){FK.box(g,I,X-0.38,X+0.38,Y-0.12,Y+0.12,0,0.95,'#7a7f88','#666b74','#4c5058');FK.ell(g,I(X,Y+0.1,0.95),S*0.38,S*0.13,'#8a8f98');}else if(k===1){FK.box(g,I,X-0.1,X+0.1,Y-0.1,Y+0.1,0,1.1,'#7a7f88','#666b74','#4c5058');FK.box(g,I,X-0.4,X+0.4,Y-0.1,Y+0.1,0.6,0.85,'#7a7f88','#666b74','#4c5058');}else{FK.box(g,I,X-0.5,X+0.5,Y-0.3,Y+0.3,0,0.3,'#6a6f78','#585d66','#44474f');FK.box(g,I,X-0.32,X+0.32,Y-0.2,Y+0.2,0.3,0.55,'#757a84','#626771','#4a4d56');}};
  [[-5.4,GY+2.8,0],[-3.8,GY+3.6,1],[-5.2,GY+4.8,2],[-3.2,GY+5.6,0],[4.0,GY+2.9,1],[5.4,GY+3.8,0],[3.6,GY+5.0,0],[5.2,GY+5.4,1]].forEach(([X,Y,k])=>tomb(X,Y,k));
  const fence=(X0,X1,Y)=>{for(let X=X0;X<=X1+0.01;X+=0.5){FK.ln(g,I(X,Y,0),I(X,Y,1.45),'#15171c',S*0.08);FK.poly(g,[[I(X,Y,1.45)[0]-S*0.1,I(X,Y,1.45)[1]],[I(X,Y,1.45)[0]+S*0.1,I(X,Y,1.45)[1]],[I(X,Y,1.45)[0],I(X,Y,1.45)[1]-S*0.34]],'#15171c');}FK.ln(g,I(X0,Y,1.15),I(X1,Y,1.15),'#15171c',S*0.07);FK.ln(g,I(X0,Y,0.35),I(X1,Y,0.35),'#15171c',S*0.07);};
  fence(-6.8,-2.0,GY+6.4);fence(2.0,6.8,GY+6.4);
  /* a dead tree, mist, lamps */
  const tb=I(-6.0,GY+1.2,0);g.strokeStyle='#1d1b1a';g.lineCap='round';g.lineWidth=S*0.3;g.beginPath();g.moveTo(tb[0],tb[1]);g.lineTo(tb[0]+S*0.1,tb[1]-S*2.6);g.stroke();[[0.1,-2.6,-1.1,-1.5],[0.1,-2.6,1.0,-1.7],[0.0,-1.9,-0.9,-0.8],[0.05,-2.0,0.9,-1.1]].forEach(([a,b,c,d],k)=>{g.lineWidth=S*0.13;g.beginPath();g.moveTo(tb[0]+S*a,tb[1]+S*b*0.85);g.lineTo(tb[0]+S*(a+c*0.5),tb[1]+S*(b+d*0.45));g.lineTo(tb[0]+S*(a+c),tb[1]+S*(b+d));g.stroke();});
  [[-2.4,GY+4.2],[2.4,GY+4.2]].forEach(([X,Y],i)=>{PH.pole(g,I,S,X,Y,0,2.3,'#15171c',0.12);const t=I(X,Y,2.4);FK.ell(g,t,S*0.3,S*0.14,'#22252c');});
  PH.guests(g,I,S,[[-0.3,GY+3.2,'#2a2a38',null,'#15171c'],[0.5,GY+4.4,'#5a3a6a'],[-0.5,GY+5.3,'#3a3a44'],[0.2,GY+2.3,'#6a2a3a'],[-0.1,GY+6.6,'#3a4a5a']]);
};
PE_ANIM.gothic=function(g,I,S,o,t){const A=o.A,GY=-0.8;[-2.4,2.4].forEach((X,i)=>{const p=I(X,GY+4.2,2.4);FB.glow(g,p,S*(1.6+Math.sin(t*5+i)*0.15),'rgba(130,255,170,.4)');g.fillStyle='#8fffb0';g.beginPath();g.moveTo(p[0]-S*0.2,p[1]);g.quadraticCurveTo(p[0],p[1]-S*(1.0+Math.sin(t*7+i)*0.12),p[0]+S*0.2,p[1]);g.closePath();g.fill();});
  const pc=I(0,GY+1.3,1.9);FB.glow(g,pc,S*(2.4+Math.sin(t*2)*0.25),'rgba(160,110,255,.35)');
  /* drifting mist */for(let k=0;k<7;k++){const p=I(-5+((k*2.1+t*0.35)%10),GY+2.2+((k*3.7)%4.5),0.3);const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],S*1.8);gr.addColorStop(0,'rgba(215,225,232,.22)');gr.addColorStop(1,'rgba(215,225,232,0)');g.fillStyle=gr;g.beginPath();g.ellipse(p[0],p[1],S*2.4,S*0.9,0,0,7);g.fill();}
  /* bats */for(let k=0;k<3;k++){const a=t*0.7+k*2.1,p=I(Math.cos(a)*3.4,GY-0.8+Math.sin(a*1.3)*2.0,11+Math.sin(a*2+k)*1.2),f=Math.sin(t*14+k)*0.5;g.fillStyle='#14121a';g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[0]-S*0.5,p[1]-S*(0.3+f*0.4),p[0]-S*0.9,p[1]+S*0.05);g.quadraticCurveTo(p[0]-S*0.4,p[1]+S*0.1,p[0],p[1]+S*0.15);g.quadraticCurveTo(p[0]+S*0.4,p[1]+S*0.1,p[0]+S*0.9,p[1]+S*0.05);g.quadraticCurveTo(p[0]+S*0.5,p[1]-S*(0.3+f*0.4),p[0],p[1]);g.fill();}};
/* ====================== FIESTA: a festive stucco gate with an arcade either side and a belltower in the middle ====================== */
PE_SKIN.fiesta=function(g,I,S,o){const A=o.A,pink='#e46f8a',yel='#f0c24a',tur='#3fbfae',terr='#c8643c',cream='#f6ecd6',GY=-0.8,r=mulberry(47);
  FB.shadow(g,I,S,-6.8,6.8,GY-2.0,GY+2.2);
  const wing=(x0,x1,col,seed)=>{FK.box(g,I,x0,x1,GY-1.6,GY+1.6,0,3.7,FK.sh(col,0.15),col,FK.sh(col,-0.3));
    FK.faceY(g,I,S,x0,x1,GY+1.6,0,3.7,(g,W,H)=>{FT_TEX.stucco(g,W,H,col,seed);const n=Math.round(W/11),aw=W/n;for(let k=0;k<n;k++){const ax=k*aw+aw*0.16,w=aw*0.68;PH.archPath(g,ax-1,0,w+2,H-9,w/2+1,'round');g.fillStyle='rgba(255,246,226,.9)';g.fill();PH.archPath(g,ax,0,w,H-10,w/2,'round');const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#5a2a20');gr.addColorStop(1,'#2a120c');g.fillStyle=gr;g.fill();g.fillStyle='rgba(255,210,140,.25)';g.fillRect(ax+w*0.2,0,w*0.6,3);g.fillStyle=cream;g.fillRect(k*aw-0.7,0,1.4,H-9);}
      g.fillStyle=tur;g.fillRect(0,H-9,W,2.2);g.fillStyle=cream;g.fillRect(0,H-6.8,W,1.2);g.fillStyle=A;for(let x=0;x<W;x+=3){g.beginPath();g.moveTo(x,H-5.6);g.lineTo(x+1.5,H-3);g.lineTo(x+3,H-5.6);g.closePath();g.fill();}},{dark:0});
    FK.faceX(g,I,S,x1,GY-1.6,GY+1.6,0,3.7,(g,W,H)=>{FT_TEX.stucco(g,W,H,col,seed+2);},{});
    /* clay-tile eave and a scalloped crest */FK.box(g,I,x0-0.2,x1+0.2,GY-1.6,GY+2.1,3.7,4.0,'#d8794a',terr,'#9a4a28');FK.faceY(g,I,S,x0-0.2,x1+0.2,GY+2.1,3.7,4.0,(g,W,H)=>{g.fillStyle=terr;g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.22)';for(let x=0;x<W;x+=3){g.fillRect(x,0,0.7,H);}},{dark:0});
    for(let X=x0+0.1;X<x1;X+=0.7){const p=I(X+0.3,GY+1.5,4.0);FK.ell(g,[p[0],p[1]-S*0.12],S*0.24,S*0.16,cream);}
    /* marigold garland swags across the arcade front */
    for(let k=0;k<Math.round((x1-x0)/1.1);k++){const a=x0+k*1.1+0.1,b=a+1.1;let prev=null;for(let q=0;q<=6;q++){const f=q/6,X=a+(b-a)*f,Z=3.45-Math.sin(f*Math.PI)*0.35,p=I(X,GY+1.72,Z);FK.ell(g,p,S*0.12,S*0.12,q%2?'#f08a1c':'#f5b73a');}}};
  wing(-6.4,-1.8,yel,3);
  /* the bell tower */
  FK.box(g,I,-1.8,1.8,GY-1.8,GY+1.8,0,6.6,FK.sh(pink,0.15),pink,FK.sh(pink,-0.3));
  FK.faceY(g,I,S,-1.8,1.8,GY+1.8,0,6.6,(g,W,H)=>{FT_TEX.stucco(g,W,H,pink,11);const ax=W/2-11,aw=22;PH.archPath(g,ax-1.6,0,aw+3.2,34,12.6,'round');g.fillStyle=cream;g.fill();PH.archPath(g,ax,0,aw,32,11,'round');const gr=g.createLinearGradient(0,0,0,32);gr.addColorStop(0,'#5a2a20');gr.addColorStop(1,'#241008');g.fillStyle=gr;g.fill();g.fillStyle='rgba(255,210,140,.3)';g.fillRect(ax+aw*0.3,0,aw*0.4,3);
    /* talavera tile panel */const py=H*0.58;for(let y=0;y<3;y++)for(let x=0;x<7;x++){g.fillStyle=((x+y)%2)?'#2f6fb5':cream;g.fillRect(4+x*4.1,py+y*4.1,3.9,3.9);g.fillStyle=((x+y)%2)?cream:tur;g.beginPath();g.arc(4+x*4.1+1.95,py+y*4.1+1.95,1.1,0,7);g.fill();}g.fillStyle=yel;g.fillRect(0,H-6,W,2);g.fillStyle=cream;g.fillRect(0,H-4,W,4);for(let x=2;x<W;x+=6){g.fillStyle=A;g.beginPath();g.arc(x+1.5,H-2,1.5,0,7);g.fill();}},{dark:0});
  FK.faceX(g,I,S,1.8,GY-1.8,GY+1.8,0,6.6,(g,W,H)=>{FT_TEX.stucco(g,W,H,pink,13);g.fillStyle=cream;g.fillRect(0,H-4,W,4);},{});
  FK.box(g,I,-1.55,1.55,GY-1.55,GY+1.55,6.6,8.6,FK.sh(pink,0.2),FK.sh(pink,0.05),FK.sh(pink,-0.3));
  const belfry=(g,W,H,dark)=>{g.fillStyle=dark?FK.sh(pink,-0.25):FK.sh(pink,0.05);g.fillRect(0,0,W,H);PH.archPath(g,W*0.5-7,3,14,H-9,7,'round');g.fillStyle='#2a1208';g.fill();g.fillStyle=cream;g.fillRect(0,H-3,W,3);};
  FK.faceY(g,I,S,-1.55,1.55,GY+1.55,6.6,8.6,(g,W,H)=>belfry(g,W,H,false),{dark:0});FK.faceX(g,I,S,1.55,GY-1.55,GY+1.55,6.6,8.6,(g,W,H)=>belfry(g,W,H,true),{});
  FK.box(g,I,-1.8,1.8,GY-1.8,GY+1.8,8.6,8.9,cream,'#e6dcc4','#c4b99e');
  const ap=FB.dome(g,I,S,0,GY,1.45,8.9,2.5,k=>['#2f6fb5',cream,yel,cream,tur,cream][k%6],12,'rgba(20,30,60,.28)');
  FK.ell(g,[ap[0],ap[1]+S*0.1],S*0.26,S*0.13,yel);PH.pole(g,I,S,0,GY,11.2,0.9,yel,0.1);PH.hexStar(g,[I(0,GY,12.3)[0],I(0,GY,12.3)[1]],S*0.45,yel);
  wing(1.8,6.4,tur,8);
  /* potted agaves, marigold planters, a fountain-less front court */
  const agave=(X,Y)=>{const b=I(X,Y,0.4);FB.cyl(g,I,S,X,Y,0.45,0,0.45,terr,'#5a2a14');for(let k=0;k<9;k++){const a=-Math.PI/2+(k-4)*0.32;g.strokeStyle=FK.sh('#4f8a6a',(k%2?0.1:-0.12));g.lineWidth=S*0.18;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(b[0]+Math.cos(a)*S*1.1,b[1]+Math.sin(a)*S*1.0);g.stroke();}};
  [[-5.4,GY+3.4],[5.2,GY+3.2],[-4.4,GY+5.2],[4.2,GY+5.4]].forEach(([X,Y],k)=>{if(k%2===0)agave(X,Y);else{FB.cyl(g,I,S,X,Y,0.5,0,0.7,terr,'#4a2a14');for(let q=0;q<7;q++){FK.ell(g,[I(X,Y,0.7)[0]+(q-3)*S*0.15,I(X,Y,0.7)[1]-S*0.16-((q*5)%3)*S*0.1],S*0.2,S*0.16,q%2?'#f08a1c':'#f5b73a');}}});
  PH.guests(g,I,S,[[-0.3,GY+3.4,'#e8447a',null,'#d9b24a'],[0.6,GY+4.4,'#2f6fb5',null,'#d9b24a'],[-0.5,GY+5.4,'#f0c24a'],[0.2,GY+2.4,'#3fbfae',null,'#d9b24a'],[-0.2,GY+6.4,'#c8442f']]);
};
PE_ANIM.fiesta=function(g,I,S,o,t){const A=o.A,GY=-0.8,cols=['#e8447a','#f0c24a','#3fbfae','#2f6fb5','#f08a1c','#8a5ad0'];
  /* the bell, swinging in the arch */const bc=I(0,GY+1.56,7.6),sw=Math.sin(t*2.2)*0.28;g.save();g.translate(bc[0],bc[1]-S*0.55);g.rotate(sw);g.fillStyle='#e2b24a';g.beginPath();g.moveTo(-S*0.45,S*0.7);g.quadraticCurveTo(-S*0.55,S*0.15,0,-S*0.05);g.quadraticCurveTo(S*0.55,S*0.15,S*0.45,S*0.7);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-S*0.25,S*0.05,S*0.1,S*0.55);g.fillStyle='#8a5a1a';g.beginPath();g.arc(0,S*0.75,S*0.12,0,7);g.fill();g.restore();
  /* papel picado strings */
  const pap=(A0,B0,sag,ph)=>{let prev=null;for(let k=0;k<=12;k++){const f=k/12,X=A0[0]+(B0[0]-A0[0])*f,Y=A0[1]+(B0[1]-A0[1])*f,Z=A0[2]+(B0[2]-A0[2])*f-sag*4*f*(1-f),p=I(X,Y,Z);if(prev)FK.ln(g,prev,p,'rgba(60,40,30,.5)',S*0.035);prev=p;}for(let k=0;k<12;k++){const f=(k+0.5)/12,X=A0[0]+(B0[0]-A0[0])*f,Y=A0[1]+(B0[1]-A0[1])*f,Z=A0[2]+(B0[2]-A0[2])*f-sag*4*f*(1-f),p=I(X,Y,Z),w=Math.sin(t*2.4+k*0.7+ph)*S*0.08;g.fillStyle=cols[(k+Math.round(ph))%6];g.beginPath();g.moveTo(p[0]-S*0.3,p[1]);g.lineTo(p[0]+S*0.3,p[1]);g.lineTo(p[0]+S*0.3+w,p[1]+S*0.7);g.lineTo(p[0]-S*0.3+w,p[1]+S*0.7);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(p[0],p[1]+S*0.18);g.lineTo(p[0]+S*0.12+w*0.5,p[1]+S*0.36);g.lineTo(p[0]+w*0.5,p[1]+S*0.54);g.lineTo(p[0]-S*0.12+w*0.5,p[1]+S*0.36);g.closePath();g.fill();}};
  pap([-1.8,GY+1.9,6.2],[-6.4,GY+1.8,3.9],0.9,0);pap([1.8,GY+1.9,6.2],[6.4,GY+1.8,3.9],0.9,2);pap([-6.4,GY+1.9,5.0],[6.4,GY+1.9,5.0],1.6,1);};

/* ====================== SPACE: an obsidian arch around a starless void, lit along its inner edge ====================== */
PE_SKIN.space=function(g,I,S,o){const A=o.A,GY=-0.4,r=mulberry(53);
  FB.shadow(g,I,S,-6.8,6.8,GY-2.0,GY+2.2);
  /* a lit docking ring in the plaza */
  const rc=I(0,GY+5.2,0.02);g.strokeStyle=A;g.globalAlpha=0.6;g.lineWidth=S*0.08;g.beginPath();g.ellipse(rc[0],rc[1],S*3.1,S*1.55,0,0,7);g.stroke();g.globalAlpha=0.3;g.beginPath();g.ellipse(rc[0],rc[1],S*2.2,S*1.1,0,0,7);g.stroke();g.globalAlpha=1;
  const rx=4.5,rz=7.6,z0=0.5,th=1.45,d=1.8,yv=GY-0.35,rxi=rx-th,rzi=rz-th*rz/rx;
  /* the void behind the frame */
  const vp=[];for(let k=0;k<=40;k++){const a=Math.PI*k/40;vp.push(I(Math.cos(a)*rxi,yv,z0+Math.sin(a)*rzi));}vp.push(I(rxi,yv,z0));vp.push(I(-rxi,yv,z0));
  g.save();g.beginPath();vp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();const vc=I(0,yv,z0+rzi*0.55);const gr=g.createRadialGradient(vc[0],vc[1],0,vc[0],vc[1],S*rxi*1.5);gr.addColorStop(0,'#010003');gr.addColorStop(0.55,'#08031a');gr.addColorStop(1,'#1c0d3e');g.fillStyle=gr;g.fillRect(vc[0]-S*8,vc[1]-S*12,S*16,S*24);
  for(let k=0;k<90;k++){const p=[vc[0]+(r()-0.5)*S*rxi*2,vc[1]+(r()-0.5)*S*rzi*1.9];g.fillStyle='rgba(220,230,255,'+(0.25+r()*0.6)+')';g.fillRect(p[0],p[1],S*(0.04+r()*0.06),S*(0.04+r()*0.06));}
  for(let arm=0;arm<3;arm++){g.strokeStyle='rgba(150,120,255,.5)';g.lineWidth=S*0.16;g.beginPath();for(let a=0;a<4.5;a+=0.1){const rr=S*(0.1+a*0.32),ang=a+arm*2.094;const x=vc[0]+Math.cos(ang)*rr,y=vc[1]-S*0.6+Math.sin(ang)*rr*0.55;a?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  FB.glow(g,[vc[0],vc[1]-S*0.6],S*1.6,'rgba(200,170,255,.5)');g.restore();
  /* the obsidian frame */
  PH.archBand(g,I,S,0,GY,d,rx,rz,z0,th,'#2c3552',(i,n)=>{const f=i/n;return FK.sh('#161c30',0.12-Math.abs(f-0.3)*0.45);},0,Math.PI,36);
  /* lit inner edge and a faint outer rim */
  const edge=(off,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineJoin='round';g.beginPath();for(let k=0;k<=40;k++){const a=Math.PI*k/40,p=I(Math.cos(a)*(rx-off),GY+d/2+0.01,z0+Math.sin(a)*(rz-off*rz/rx));k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);}g.stroke();};
  g.save();g.globalAlpha=0.35;edge(th,A,S*0.34);g.restore();edge(th,A,S*0.1);edge(th-0.05,'#ffffff',S*0.03);g.save();g.globalAlpha=0.45;edge(0.04,A,S*0.05);g.restore();
  /* light seams crossing the frame */
  [0.2,0.5,0.8].forEach(f=>{const a=Math.PI*f,p=I(Math.cos(a)*(rx-th*0.15),GY+d/2+0.01,z0+Math.sin(a)*(rz-th*0.15*rz/rx)),q=I(Math.cos(a)*(rx-th*0.85),GY+d/2+0.01,z0+Math.sin(a)*(rz-th*0.85*rz/rx));FK.ln(g,p,q,'rgba(130,210,255,.35)',S*0.05);});
  /* plinths at the feet, with light strips */
  [-1,1].forEach(s=>{const X=s*(rx-th/2);FK.box(g,I,X-1.1,X+1.1,GY-1.1,GY+1.1,0,0.5,'#2a3350','#1c2338','#12172a');FK.ln(g,I(X-1.05,GY+1.1,0.25),I(X+1.05,GY+1.1,0.25),A,S*0.07);FK.ln(g,I(X+1.1,GY-1.05,0.25),I(X+1.1,GY+1.05,0.25),FK.sh(A,-0.4),S*0.07);});
  /* cold mist hugging the base */
  for(let k=0;k<7;k++){const p=I(-4.5+k*1.5,GY+1.0+((k*2.3)%2.4),0.25);const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],S*2);gr.addColorStop(0,'rgba(150,190,255,.2)');gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(p[0],p[1],S*2.4,S*0.8,0,0,7);g.fill();}
  PH.guests(g,I,S,[[-0.3,GY+3.2,'#e8eef6','#7fd6ff'],[0.6,GY+4.2,'#c8d4e6','#7fd6ff'],[-0.5,GY+5.0,'#e8eef6','#7fd6ff'],[0.3,GY+6.0,'#aab8d0','#7fd6ff'],[-0.2,GY+6.9,'#e8eef6','#7fd6ff']]);
};
PE_ANIM.space=function(g,I,S,o,t){const A=o.A,GY=-0.4,rx=4.5,rz=7.6,z0=0.5,th=1.45,yv=GY-0.35,rxi=rx-th,rzi=rz-th*rz/rx;
  const vp=[];for(let k=0;k<=40;k++){const a=Math.PI*k/40;vp.push(I(Math.cos(a)*rxi,yv,z0+Math.sin(a)*rzi));}vp.push(I(rxi,yv,z0));vp.push(I(-rxi,yv,z0));
  g.save();g.beginPath();vp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();const vc=I(0,yv,z0+rzi*0.55),r=mulberry(9);
  for(let k=0;k<44;k++){const p=[vc[0]+(r()-0.5)*S*rxi*2,vc[1]+(r()-0.5)*S*rzi*1.9],tw=0.5+0.5*Math.sin(t*(1.5+r()*3)+k);g.fillStyle='rgba(255,255,255,'+(tw*0.9)+')';g.fillRect(p[0]-S*0.03,p[1]-S*0.03,S*0.09,S*0.09);}
  g.globalCompositeOperation='lighter';for(let arm=0;arm<3;arm++){g.strokeStyle='rgba(170,140,255,.28)';g.lineWidth=S*0.12;g.beginPath();for(let a=0;a<4.5;a+=0.1){const rr=S*(0.1+a*0.32),ang=a+arm*2.094+t*0.35;const x=vc[0]+Math.cos(ang)*rr,y=vc[1]-S*0.6+Math.sin(ang)*rr*0.55;a?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}FB.glow(g,[vc[0],vc[1]-S*0.6],S*(1.5+Math.sin(t*1.6)*0.2),'rgba(200,170,255,.3)');g.restore();
  /* a pulse running up the lit edge */const f=((t*0.35)%1);if(!o.stat)for(let k=0;k<10;k++){const a=Math.PI*(f+k*0.012)%Math.PI,p=I(Math.cos(a)*(rx-th),GY+0.91,z0+Math.sin(a)*(rz-th*rz/rx));FB.glow(g,p,S*(0.55-k*0.035),'rgba(150,225,255,'+(0.3-k*0.025)+')');}
  /* orbit ring with two moons, and drifting shards */
  const oc=I(0,GY,z0+rz*0.72);g.save();g.translate(oc[0],oc[1]);g.rotate(-0.2);g.strokeStyle='rgba(130,210,255,.38)';g.lineWidth=S*0.05;g.beginPath();g.ellipse(0,0,S*6.2,S*1.9,0,0,7);g.stroke();[0,Math.PI].forEach((ph,k)=>{const a=t*0.5+ph,x=Math.cos(a)*S*6.2,y=Math.sin(a)*S*1.9,front=Math.sin(a)>0;FB.glow(g,[x,y],S*0.8,'rgba(130,210,255,.4)');FK.ell(g,[x,y],S*0.24,S*0.24,front?'#e8f6ff':'#8aa0b8');});g.restore();
  [[-6.1,GY+0.6,0],[6.1,GY+0.4,1.7]].forEach(([X,Y,ph],k)=>{const z=3.4+Math.sin(t*0.9+ph)*0.35,b=I(X,Y,z),h=S*2.6;g.fillStyle='rgba(8,12,26,.3)';g.beginPath();g.ellipse(I(X,Y,0.05)[0],I(X,Y,0.05)[1],S*0.55,S*0.25,0,0,7);g.fill();const gr=g.createLinearGradient(b[0]-S*0.5,0,b[0]+S*0.5,0);gr.addColorStop(0,'#2a3350');gr.addColorStop(1,'#0e1322');g.fillStyle=gr;g.beginPath();g.moveTo(b[0],b[1]-h*0.5);g.lineTo(b[0]+S*0.5,b[1]);g.lineTo(b[0],b[1]+h*0.5);g.lineTo(b[0]-S*0.5,b[1]);g.closePath();g.fill();g.strokeStyle=A;g.lineWidth=S*0.06;g.stroke();FB.glow(g,b,S*1.4,'rgba(120,210,255,.28)');});};
/* ====================== WILD WEST: a big sandstone rock arch spanning the trail ====================== */
PE_SKIN.western=function(g,I,S,o){const A=o.A,GY=-0.6,r=mulberry(59);
  FB.shadow(g,I,S,-7.0,7.0,GY-3.2,GY+3.4);
  /* ---- stone model: a closed, clockwise outline in the XZ plane, extruded along Y; layered in horizontal strata ---- */
  const bands=['#c9703f','#dd9456','#b5552f','#e8b57d','#a04e2c','#d07a48','#ebc48f','#aa5c36'],BH=0.34;
  const bandAt=(z,oi)=>{const idx=Math.floor(z/BH)+oi;return bands[(((idx*5+Math.floor(idx/3))%8)+8)%8];};
  const nzf=(t,s)=>Math.sin(t*2.7+s)*0.5+Math.sin(t*6.1+s*2.3)*0.3+Math.sin(t*13.7+s*4.1)*0.2;
  const tex=(g,W,H,seed,oi,haze)=>{const rr=mulberry(seed);const n=Math.ceil(H/(BH*10))+1;
    for(let i=-1;i<=n;i++){const y0=i*BH*10,y1=y0+BH*10,c=bandAt(i*BH+0.001,oi);g.fillStyle=haze?FK.mix(c,'#ecd0b0',haze):c;g.beginPath();for(let x=0;x<=W;x+=2){const yy=y1+Math.sin(x*0.34+i*1.7+seed)*0.7;x?g.lineTo(x,yy):g.moveTo(x,yy);}for(let x=W;x>=0;x-=2){const yy=y0+Math.sin(x*0.34+(i-1)*1.7+seed)*0.7;g.lineTo(x,yy);}g.closePath();g.fill();
      g.strokeStyle='rgba(50,20,8,.22)';g.lineWidth=0.7;g.beginPath();for(let x=0;x<=W;x+=2){const yy=y0+Math.sin(x*0.34+(i-1)*1.7+seed)*0.7;x?g.lineTo(x,yy):g.moveTo(x,yy);}g.stroke();g.strokeStyle='rgba(255,226,180,.14)';g.beginPath();for(let x=0;x<=W;x+=2){const yy=y0+1.1+Math.sin(x*0.34+(i-1)*1.7+seed)*0.7;x?g.lineTo(x,yy):g.moveTo(x,yy);}g.stroke();}
    for(let k=0;k<W/3.5;k++){const x=rr()*W,len=H*(0.15+rr()*0.4),gr=g.createLinearGradient(0,H,0,H-len);gr.addColorStop(0,'rgba(70,26,10,.2)');gr.addColorStop(1,'rgba(70,26,10,0)');g.fillStyle=gr;g.fillRect(x,H-len,1+rr()*2.2,len);}
    for(let k=0;k<W*H/40;k++){g.fillStyle=rr()<0.5?'rgba(60,24,10,.2)':'rgba(255,226,180,.12)';g.beginPath();g.ellipse(rr()*W,rr()*H,0.5+rr()*1.4,0.3+rr()*0.7,0,0,7);g.fill();}
    for(let k=0;k<5;k++){let x=rr()*W,y=H*(0.2+rr()*0.7);g.strokeStyle='rgba(50,20,8,.38)';g.lineWidth=0.7;g.beginPath();g.moveTo(x,y);for(let q=0;q<5;q++){x+=(rr()-0.5)*5;y-=1.5+rr()*3.5;g.lineTo(x,y);}g.stroke();}
    const gb=g.createLinearGradient(0,0,0,H*0.35);gb.addColorStop(0,'rgba(60,24,10,.34)');gb.addColorStop(1,'rgba(60,24,10,0)');g.fillStyle=gb;g.fillRect(0,0,W,H*0.35);};
  /* the strips are the stone's thickness: the +X sides and the sun-lit tops (those whose outward normal faces the viewer) */
  const rockBack=(poly,y0,y1,oi,haze)=>{const n=poly.length;for(let i=0;i<n;i++){const p=poly[i],q=poly[(i+1)%n],dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz);if(L<1e-6)continue;const nx=-dz/L,nz=dx/L;if(nx+nz<=0.02)continue;let c=FK.sh(FK.mix(bandAt((p[1]+q[1])/2,oi),'#d58a52',0.55),nz*0.12-nx*0.24+((i*7)%5-2)*0.008);if(haze)c=FK.mix(c,'#ecd0b0',haze);FK.poly(g,[I(p[0],y0,p[1]),I(q[0],y0,q[1]),I(q[0],y1,q[1]),I(p[0],y1,p[1])],c);}};
  const rockFront=(poly,y1,seed,oi,haze)=>{const xs=poly.map(p=>p[0]),zs=poly.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z1=Math.max(...zs);
    FK.faceY(g,I,S,x0,x1,y1,0,z1,(g,W,H)=>tex(g,W,H,seed,oi,haze),{clip:poly,dark:0});
    const n=poly.length;for(let i=0;i<n;i++){const p=poly[i],q=poly[(i+1)%n],dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz);if(L<1e-6)continue;const nx=-dz/L,nz=dx/L;if(nz>0.35&&nx>-0.2)FK.ln(g,I(p[0],y1,p[1]),I(q[0],y1,q[1]),'rgba(255,230,190,.42)',S*0.06);}};
  const blob=(xa,xb,h,seed,flat)=>{const pts=[],n=12;pts.push([xa,0]);for(let i=0;i<=n;i++){const t=i/n,x=xa+(xb-xa)*t,e=Math.pow(Math.sin(Math.PI*t),0.62);pts.push([x+0.18*nzf(t*5,seed),Math.max(0.05,h*e*(flat?Math.min(1,e*1.6):1)*(1+0.16*nzf(t*7,seed+2)))]);}pts.push([xb,0]);return pts.filter((p,i,a)=>i===0||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>0.02);};
  /* ---- the mesa behind, hazed with distance ---- */
  const mesa=[[-0.4,0],[-0.9,1.6],[-0.5,2.9],[-0.8,4.4],[-0.2,5.5],[0.8,5.9],[2.4,6.0],[3.4,5.6],[3.7,4.3],[4.5,3.1],[5.0,1.6],[5.8,0]];
  rockBack(mesa,GY-5.2,GY-3.4,3,0.3);rockFront(mesa,GY-3.4,17,3,0.3);
  /* ---- the arch outline ---- */
  const Lz=2.6,Zi=2.0,arch=[];
  for(let i=0;i<=8;i++){const z=Lz*i/8;arch.push([-6.0+0.6*(z/Lz)+0.26*nzf(z*1.3,1)+0.1*Math.sin(z*9),z]);}
  for(let i=1;i<=34;i++){const a=Math.PI*(1-i/34),w=1+0.06*nzf(a*2.2,3)+0.022*Math.sin(a*19);arch.push([0.15+Math.cos(a)*5.45*w,Lz+Math.sin(a)*5.0*w]);}
  for(let i=1;i<=8;i++){const z=Lz*(1-i/8);arch.push([5.6+0.7*(1-z/Lz)+0.24*nzf(z*1.1,2)+0.1*Math.sin(z*8),z]);}
  arch.push([3.45,0]);
  for(let i=0;i<=6;i++){const z=Zi*i/6;arch.push([3.3+0.22*nzf(z*1.6,5)+0.09*Math.sin(z*8),z]);}
  for(let i=1;i<=28;i++){const a=Math.PI*i/28,w=1+0.05*nzf(a*2.5,7)+0.02*Math.sin(a*17);arch.push([-0.1+Math.cos(a)*3.3*w,Zi+Math.sin(a)*3.75*w]);}
  for(let i=1;i<=6;i++){const z=Zi*(1-i/6);arch.push([-3.45-0.2*nzf(z*1.4,9)-0.08*Math.sin(z*8),z]);}
  const Y0=GY-1.3,Y1=GY+1.3;
  rockBack(arch,Y0,Y1,0,0);
  /* the plank sign hangs in the opening from the crown on chains: it goes behind the front face of the right leg */
  [-1.0,1.0].forEach(X=>FK.ln(g,I(X,GY+0.9,5.45),I(X,GY+0.9,4.85),'#3a3d44',S*0.05));
  FK.faceY(g,I,S,-1.25,1.25,GY+0.9,3.65,4.9,(g,W,H)=>{FT_TEX.planks(g,W,H,'#9c7a4c',4,4.2);g.strokeStyle='#2a1a0e';g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.arc(W/2,H*0.55,H*0.3,Math.PI*0.15,Math.PI*0.85,true);g.stroke();for(let k=-2;k<=2;k++){g.fillStyle='#2a1a0e';g.beginPath();g.arc(W/2+k*H*0.15,H*0.55-Math.sqrt(Math.max(0,(H*0.3)**2-(k*H*0.15)**2))+0.2,0.8,0,7);g.fill();}PH.hexStar(g,[W/2,H*0.5],H*0.18,'#2a1a0e');g.strokeStyle='rgba(30,16,8,.6)';g.lineWidth=1;g.strokeRect(0.8,0.8,W-1.6,H-1.6);},{dark:0});
  rockFront(arch,Y1,23,0,0);
  /* scrub and small stones on the crown */
  [[-3.9,5.5],[-1.3,7.4],[1.9,7.2],[4.3,5.6]].forEach(([X,Z],i)=>{const p=I(X,GY+0.3,Z+0.04);PH.boulder(g,p,S*(0.34+(i%2)*0.16),S*0.2,bandAt(Z,0),40+i);if(i%2===0)PH.leafFan(g,[p[0]+S*0.4,p[1]],S*0.5,4,'#7a8a4a',0.5);});
  /* ---- foot outcrops in front of the legs, to bed the arch into the ground ---- */
  const oL=blob(-6.7,-3.7,1.5,11,false),oR=blob(3.6,6.9,1.9,13,false);
  rockBack(oL,GY+0.8,GY+2.2,5,0);rockFront(oL,GY+2.2,31,5,0);rockBack(oR,GY+0.8,GY+2.1,2,0);rockFront(oR,GY+2.1,37,2,0);
  [[-5.2,GY+3.4,0.9],[6.1,GY+3.2,0.7],[-3.0,GY+2.4,0.5],[3.2,GY+2.2,0.45]].forEach(([X,Y,k],i)=>{const p=I(X,Y,0.15);PH.boulder(g,p,S*k,S*k*0.55,bandAt(i*0.9,i),120+i);});
  /* ---- cacti, a wagon wheel, a skull on a post, hitching rails ---- */
  PH.cactus(g,I,S,-6.3,GY+4.4,3.3,[[-1,0,1.8,1.2],[1,0,2.3,1.0]]);PH.cactus(g,I,S,6.4,GY+4.8,2.6,[[1,0,1.5,1.0]]);PH.cactus(g,I,S,-4.6,GY+5.6,0.9,[]);
  [[-4.4,GY+4.0],[4.4,GY+3.9]].forEach(([X,Y])=>{[-0.7,0.7].forEach(d=>FK.box(g,I,X+d-0.1,X+d+0.1,Y-0.1,Y+0.1,0,1.1,'#7a5230','#5e3e24','#44301c'));FK.ln(g,I(X-0.8,Y,0.95),I(X+0.8,Y,0.95),'#6a4528',S*0.14);});
  const wc=I(5.3,GY+3.2,0.9);g.strokeStyle='#6a4528';g.lineWidth=S*0.12;g.beginPath();g.ellipse(wc[0],wc[1],S*0.9,S*1.05,-0.2,0,7);g.stroke();for(let k=0;k<6;k++){const a=k*Math.PI/3;FK.ln(g,wc,[wc[0]+Math.cos(a)*S*0.9,wc[1]+Math.sin(a)*S*1.05],'#6a4528',S*0.07);}
  PH.pole(g,I,S,-3.3,GY+5.0,0,1.5,'#6a4528',0.14);const sk=I(-3.3,GY+5.0,1.65);FK.ell(g,sk,S*0.3,S*0.26,'#efe6d2');FK.ell(g,[sk[0]-S*0.1,sk[1]],S*0.07,S*0.08,'#2a1a10');FK.ell(g,[sk[0]+S*0.1,sk[1]],S*0.07,S*0.08,'#2a1a10');
  PH.guests(g,I,S,[[-0.3,GY+3.9,'#7a3a2a',null,'#6b4a2a'],[0.6,GY+4.8,'#3a5a8a',null,'#3a2a1c'],[-0.5,GY+5.7,'#c9a227',null,'#8a6a42'],[0.2,GY+3.0,'#a14a2a',null,'#3a2a1c'],[-0.2,GY+6.6,'#4a7a4a',null,'#6b4a2a']]);
};
PE_ANIM.western=function(g,I,S,o,t){const GY=-0.6;
  /* a tumbleweed rolling across the front of the plaza */
  const f=((t*0.09)%1),X=-6.4+f*12.8,Y=GY+5.4-0.5*Math.abs(Math.sin(f*20)),b=I(X,Y,0.45+Math.abs(Math.sin(t*5))*0.15),R=S*0.55;g.save();g.translate(b[0],b[1]);g.rotate(t*2.5);g.strokeStyle='#9a7a48';g.lineWidth=S*0.05;g.lineCap='round';const rr=mulberry(5);for(let k=0;k<14;k++){const a=rr()*Math.PI*2,r2=R*(0.5+rr()*0.5);g.beginPath();g.ellipse(0,0,r2,r2*(0.5+rr()*0.5),a,0,Math.PI*(1+rr()));g.stroke();}g.restore();
  /* a little dust drifting off the plaza */if(!o.stat)for(let k=0;k<5;k++){const age=(t*0.2+k/5)%1,p=I(-4+k*2.1,GY+5.5-age*1.2,0.3+age*0.8);const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],S*1.2);gr.addColorStop(0,'rgba(226,190,130,'+(0.22*(1-age))+')');gr.addColorStop(1,'rgba(226,190,130,0)');g.fillStyle=gr;g.beginPath();g.ellipse(p[0],p[1],S*1.8,S*0.7,0,0,7);g.fill();}};

/* arch cut-out for y-up texture space (art/faceY/faceX): flat base at y, round or pointed head */
PH.archUp=function(g,x,y,w,h,rise,kind){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-rise);if(kind==='point'){g.quadraticCurveTo(x,y+h-rise*0.25,x+w/2,y+h);g.quadraticCurveTo(x+w,y+h-rise*0.25,x+w,y+h-rise);}else g.arc(x+w/2,y+h-rise,w/2,Math.PI,0,true);g.lineTo(x+w,y);g.closePath();};

/* ====================== AMERICANA: a depot on a grassy hill, a brick-portal tunnel through it ====================== */
PE_SKIN.americana=function(g,I,S,o){const A=o.A,GY=-1.0,brick='#a3472f',cream='#eadfbd',slate='#7b372e',zb=3.6,dz=1.0,zp=4.6;
  FB.shadow(g,I,S,-7.4,7.4,GY-2.9,GY+3.2);
  const Y0=GY-3.0,Y1=GY+3.0;
  const prof=[[-7.0,0],[-6.4,0.6],[-5.7,1.5],[-5.0,2.6],[-4.4,3.7],[-3.9,zp],[3.9,zp],[4.4,3.7],[5.0,2.6],[5.7,1.5],[6.4,0.6],[7.0,0]];
  /* the hill: top strips shaded by slope, then the grassy front */
  for(let i=0;i<prof.length-1;i++){const [xa,za]=prof[i],[xb,zb2]=prof[i+1],d=zb2-za,col=d>0.05?'#7fb457':d<-0.05?'#4c8738':'#8bbf60';FK.poly(g,[I(xa,Y0,za),I(xb,Y0,zb2),I(xb,Y1,zb2),I(xa,Y1,za)],col);}
  FK.faceY(g,I,S,-7.0,7.0,Y1,0,zp,(g,W,H)=>{const gg=g.createLinearGradient(0,H,0,0);gg.addColorStop(0,'#2f5f26');gg.addColorStop(1,'#4f8a3a');g.fillStyle=gg;g.fillRect(0,0,W,H);const rr=mulberry(9);for(let k=0;k<320;k++){g.fillStyle=rr()<0.5?'rgba(255,255,255,.08)':'rgba(20,50,10,.14)';g.fillRect(rr()*W,rr()*H,1+rr()*2,1+rr()*2.5);}for(let k=0;k<34;k++){g.fillStyle=['#f4e04a','#ffffff','#e0587a'][k%3];g.fillRect(rr()*W,rr()*H*0.6,1.5,1.5);}},{clip:prof,dark:0});
  /* the brick tunnel portal */
  FK.box(g,I,-3.0,3.0,Y1,Y1+0.45,0,zb,'#b6563b',brick,FK.sh(brick,-0.3));
  FK.faceY(g,I,S,-3.0,3.0,Y1+0.45,0,zb,(g,W,H)=>{FT_TEX.stone(g,W,H,brick,23,3.2,'rgba(50,20,10,.4)');const cx=W/2;
    PH.archUp(g,cx-19,0,38,33.5,19,'round');g.fillStyle=cream;g.fill();
    PH.archUp(g,cx-17,0,34,32,17,'round');const gr=g.createLinearGradient(0,0,0,28);gr.addColorStop(0,'#14100c');gr.addColorStop(1,'#2a2018');g.fillStyle=gr;g.fill();
    g.save();PH.archUp(g,cx-17,0,34,32,17,'round');g.clip();g.fillStyle='rgba(10,6,4,.25)';g.fillRect(cx-17,0,34,3);g.restore();
    for(let k=0;k<13;k++){const a=Math.PI*(k+0.5)/13,rr=18.0;g.fillStyle=k%2?'#d9ccaa':'#f3ead0';g.beginPath();g.arc(cx+Math.cos(a)*rr,15+Math.sin(a)*rr,1.7,0,7);g.fill();}
    g.fillStyle='#c9b98f';g.fillRect(cx-2,33.2,4,2.6);
    g.fillStyle=cream;g.fillRect(0,H-2.2,W,2.2);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,H-3.4,W,1.2);},{dark:0});
  FK.faceX(g,I,S,3.0,Y1,Y1+0.45,0,zb,(g,W,H)=>FT_TEX.stone(g,W,H,brick,29,3.2,'rgba(50,20,10,.4)'),{});
  FK.box(g,I,-3.2,3.2,Y1-0.1,Y1+0.6,zb,zb+0.22,'#f3ead0',cream,FK.sh(cream,-0.3));
  /* flower beds along the foot of the hill */
  [[-3.4,-6.0],[3.4,6.0]].forEach(([a,b])=>{for(let q=0;q<26;q++){const X=Math.min(a,b)+(Math.abs(b-a))*q/25,p=I(X,Y1+0.7+((q*7)%3)*0.12,0);FK.ell(g,[p[0],p[1]-S*0.1],S*0.2,S*0.14,['#e04a4a','#fff6d8','#f2c63a','#e0587a'][q%4]);FK.ell(g,[p[0],p[1]],S*0.22,S*0.1,'#3f7a35');}});
  /* trees on the shoulders */
  const tree=(X,Z,s)=>{const b=I(X,GY,Z);FK.ln(g,b,[b[0],b[1]-S*1.3*s],'#5a3a22',S*0.22*s);FK.ell(g,[b[0]+S*0.15,b[1]-S*1.8*s],S*1.0*s,S*0.85*s,'#3f7a35');FK.ell(g,[b[0]-S*0.1,b[1]-S*2.1*s],S*0.8*s,S*0.7*s,'#58953f');FK.ell(g,[b[0]-S*0.25,b[1]-S*2.25*s],S*0.4*s,S*0.3*s,'#78b450');};
  tree(-6.2,0.9,0.9);tree(5.6,1.5,1.0);tree(6.5,0.5,0.75);
  /* rails along the hilltop, with brick buffer stops */
  for(let X=-3.7;X<=3.7;X+=0.36)FK.ln(g,I(X,GY+2.3,zp),I(X,GY+2.95,zp),'#5a3a22',S*0.07);FK.ln(g,I(-3.8,GY+2.45,zp),I(3.8,GY+2.45,zp),'#9aa4b4',S*0.05);FK.ln(g,I(-3.8,GY+2.8,zp),I(3.8,GY+2.8,zp),'#9aa4b4',S*0.05);[-3.8,3.8].forEach(X=>FK.box(g,I,X-0.15,X+0.15,GY+2.3,GY+2.95,zp,zp+0.45,'#c0603f','#a3472f','#7a3220'));
  const J=(X,Y,Z)=>I(X,Y,Z+dz);
  /* a wing of the depot: clapboard walls, a gabled slate roof that overhangs the eave; the outer end of the right wing shows its gable */
  const wallTex=(g,W,H,seed,wins)=>{FT_TEX.planks(g,W,H,'#e9dcb4',seed,3.1,'rgba(90,70,40,.3)');g.fillStyle=brick;g.fillRect(0,0,W,6);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,6,W,1);g.fillStyle='#f6eed6';g.fillRect(0,H-2.4,W,2.4);
    wins.forEach(wx=>{PH.archUp(g,wx-3.4,5.5,6.8,14.5,3.4,'round');g.fillStyle='#fbf6e6';g.fill();PH.archUp(g,wx-2.5,6.4,5.0,12.8,2.5,'round');const gr=g.createLinearGradient(0,6,0,20);gr.addColorStop(0,'#6f8aa0');gr.addColorStop(1,'#2e3e52');g.fillStyle=gr;g.fill();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(wx-1.7,12,1.0,6);g.fillStyle='#fbf6e6';g.fillRect(wx-2.5,12.4,5.0,0.8);g.fillStyle='#6e4228';g.fillRect(wx-3.2,3.9,6.4,1.7);for(let k=0;k<5;k++){g.fillStyle=['#e04a4a','#f4c63a','#e0587a','#fff6d8','#e04a4a'][k];g.fillRect(wx-2.9+k*1.3,5.3,1.1,1.1);}});};
  const wing=(x0,x1,right,seed)=>{const wt=6.0,rz0=wt,rz1=7.6,eave=1.9,xa=right?x0:x0-0.3,xb=right?x1+0.3:x1,yb=GY+eave,zr=(y)=>rz0+(rz1-rz0)*(1-(y-GY)/eave);
    FK.box(g,J,x0,x1,GY-1.5,GY+1.5,zb,wt,'#f3ead0',cream,FK.sh(cream,-0.32));
    FK.faceY(g,J,S,x0,x1,GY+1.5,zb,wt,(g,W,H)=>wallTex(g,W,H,seed,[W*0.28,W*0.72]),{dark:0});
    if(right){FK.faceX(g,J,S,x1,GY-1.5,GY+1.5,zb,wt,(g,W,H)=>{wallTex(g,W,H,seed+4,[W*0.3,W*0.7]);},{});
      const gp=[[GY-1.5,wt],[GY+1.5,wt],[GY+1.5,zr(GY+1.5)],[GY,rz1],[GY-1.5,zr(GY+1.5)]];FK.poly(g,gp.map(([Y,Z])=>J(x1,Y,Z)),'#e4d7ae');const vp=J(x1,GY,wt+0.95);FK.ell(g,vp,S*0.34,S*0.34,'#fbf6e6');FK.ell(g,vp,S*0.22,S*0.22,'#3a4658');}
    FK.poly(g,[J(xa,yb,rz0),J(xb,yb,rz0),J(xb,yb,rz0-0.14),J(xa,yb,rz0-0.14)],'#4a2018');
    FK.grid(g,J(xa,yb,rz0),J(xb,yb,rz0),J(xb,GY,rz1),J(xa,GY,rz1),6,Math.round((xb-xa)*7),(i,j)=>({fill:FK.sh(slate,((i*5+j*3)%7-3)*0.028+i*0.012),stroke:'rgba(20,6,6,.18)',lw:0.5}));
    FK.ln(g,J(xa,yb,rz0),J(xb,yb,rz0),'#4a2018',S*0.1);FK.ln(g,J(xa,GY,rz1),J(xb,GY,rz1),'#3a1810',S*0.12);if(right)FK.ln(g,J(xb,yb,rz0),J(xb,GY,rz1),'#4a2018',S*0.1);};
  wing(-3.6,-1.3,false,6);
  /* the brick chimney on the left wing */
  FK.box(g,J,-2.8,-2.2,GY-0.3,GY+0.3,6.6,9.0,'#c0603f',brick,FK.sh(brick,-0.34));FK.box(g,J,-2.9,-2.1,GY-0.4,GY+0.4,9.0,9.22,'#d8c9a6','#b8a884','#8a7c5e');
  /* the entrance pavilion with the clock */
  FK.box(g,J,-1.3,1.3,GY-0.8,GY+1.9,zb,8.0,'#f3ead0',cream,FK.sh(cream,-0.32));
  FK.faceY(g,J,S,-1.3,1.3,GY+1.9,zb,8.0,(g,W,H)=>{FT_TEX.planks(g,W,H,'#ecdfb8',8,3.1,'rgba(90,70,40,.3)');g.fillStyle=brick;g.fillRect(0,0,W,6);
    PH.archUp(g,W/2-5.6,0,11.2,22,5.6,'round');g.fillStyle='#fbf6e6';g.fill();PH.archUp(g,W/2-4.6,0,9.2,20.6,4.6,'round');g.fillStyle='#7a2f26';g.fill();g.fillStyle='#d8b24a';g.fillRect(W/2-0.3,0,0.6,17);g.fillStyle='rgba(255,236,170,.55)';g.beginPath();g.arc(W/2,17.2,3.0,Math.PI,0);g.fill();
    const cy=30,cr=6.6;g.fillStyle='#8a5a38';g.beginPath();g.arc(W/2,cy,cr+1.6,0,7);g.fill();g.fillStyle='#fbf6e6';g.beginPath();g.arc(W/2,cy,cr,0,7);g.fill();g.strokeStyle='#3a2a1a';g.lineWidth=0.7;for(let k=0;k<12;k++){const a=k*Math.PI/6;g.beginPath();g.moveTo(W/2+Math.cos(a)*cr*0.78,cy+Math.sin(a)*cr*0.78);g.lineTo(W/2+Math.cos(a)*cr*0.94,cy+Math.sin(a)*cr*0.94);g.stroke();}g.lineWidth=1.1;g.beginPath();g.moveTo(W/2,cy);g.lineTo(W/2+Math.cos(-2.62)*cr*0.55,cy+Math.sin(-2.62)*cr*0.55);g.stroke();g.beginPath();g.moveTo(W/2,cy);g.lineTo(W/2+Math.cos(-0.5)*cr*0.72,cy+Math.sin(-0.5)*cr*0.72);g.stroke();
    g.fillStyle='#f6eed6';g.fillRect(0,H-2.4,W,2.4);g.fillStyle=A;for(let x=0;x<W;x+=4){g.beginPath();g.moveTo(x,H-2.4);g.lineTo(x+2,H-5);g.lineTo(x+4,H-2.4);g.fill();}},{dark:0});
  FK.faceX(g,J,S,1.3,GY-0.8,GY+1.9,zb,8.0,(g,W,H)=>{FT_TEX.planks(g,W,H,'#ecdfb8',9,3.1,'rgba(90,70,40,.3)');g.fillStyle=brick;g.fillRect(0,0,W,6);PH.archUp(g,W/2-3,20,6,16,3,'round');g.fillStyle='#34465a';g.fill();},{});
  FK.box(g,J,-1.6,1.6,GY-1.1,GY+2.2,8.0,8.2,'#f3ead0','#e4d7ae','#b8ab84');
  FK.poly(g,[J(1.6,GY+2.2,8.2),J(1.6,GY-1.1,8.2),J(0.0,GY+0.55,10.2)],FK.sh(slate,-0.3));
  FK.poly(g,[J(-1.6,GY+2.2,8.2),J(1.6,GY+2.2,8.2),J(0.0,GY+0.55,10.2)],slate);
  FK.ln(g,J(-1.6,GY+2.2,8.2),J(0,GY+0.55,10.2),'rgba(20,6,6,.35)',S*0.05);FK.ln(g,J(1.6,GY+2.2,8.2),J(0,GY+0.55,10.2),'rgba(20,6,6,.3)',S*0.05);
  PH.pennant(g,J,S,0,GY+0.55,10.2,1.5,A,1.7,0.75,0);
  wing(1.3,3.6,true,7);
  /* lamp posts, a bench, luggage and bunting */
  [-3.6,3.6].forEach(X=>{PH.pole(g,I,S,X,GY+4.3,0,2.4,'#2d3340',0.1);const t=I(X,GY+4.3,2.55);FK.ell(g,t,S*0.26,S*0.18,'#fff0b8');FB.glow(g,t,S*1.2,'rgba(255,230,150,.35)');});
  const trunk=(X,Y,c)=>{FK.box(g,I,X-0.35,X+0.35,Y-0.25,Y+0.25,0,0.5,FK.sh(c,0.15),c,FK.sh(c,-0.3));FK.ln(g,I(X-0.35,Y+0.25,0.28),I(X+0.35,Y+0.25,0.28),'#d8c18a',S*0.05);};
  trunk(-5.2,GY+4.4,'#7a4a2c');trunk(-4.6,GY+4.8,'#2f5f6f');trunk(5.0,GY+4.5,'#8a5a38');
  PH.guests(g,I,S,[[-0.5,GY+5.0,'#2f5f9f',null,'#e8d8a8'],[0.5,GY+5.9,A,null,'#4a3a2a'],[-0.6,GY+6.7,'#3f7a45'],[0.3,GY+4.5,'#f0c24a',null,'#8a4a2a'],[-0.1,GY+7.5,'#7a3a8a']]);
};
PE_ANIM.americana=function(g,I,S,o,t){const GY=-1.0;for(let k=0;k<5;k++){const f=((t*0.5+k*0.2)%1),p=I(-2.5+f*0.6,GY,10.4+f*2.6);g.fillStyle='rgba(245,245,250,'+(0.7*(1-f))+')';g.beginPath();g.arc(p[0]+Math.sin(f*6+k)*S*0.15,p[1],S*(0.3+f*0.5),0,7);g.fill();}};

/* ====================== RETRO-FUTURE: a googie arch on tapered legs, a saucer riding the crown ====================== */
PE_SKIN.retro_future=function(g,I,S,o){const A=o.A,GY=-0.8,wh='#f2f5f7',aq='#34c4d6',aqd='#1c7f94',yel='#ffd23f';
  FB.shadow(g,I,S,-7.2,7.2,GY-2.4,GY+2.8);
  const sb=(p,s,col)=>{for(let k=0;k<8;k++){const a=k*Math.PI/4+0.2,e=[p[0]+Math.cos(a)*s,p[1]+Math.sin(a)*s*0.8];FK.ln(g,p,e,'#e9eef2',s*0.09);FK.ell(g,e,s*0.13,s*0.13,k%2?yel:col);}FK.ell(g,p,s*0.3,s*0.3,col);FK.ell(g,[p[0]-s*0.08,p[1]-s*0.08],s*0.1,s*0.1,'rgba(255,255,255,.7)');};
  /* breeze-block wings with coloured portholes */
  const wing=(x0,x1,seed)=>{FK.box(g,I,x0,x1,GY-0.45,GY+0.45,0,2.0,'#ffffff',wh,FK.sh(wh,-0.3));
    FK.faceY(g,I,S,x0,x1,GY+0.45,0,2.0,(g,W,H)=>{g.fillStyle=wh;g.fillRect(0,0,W,H);const cs=4.2;for(let y=0;y<H-2;y+=cs)for(let x=0;x<W-1;x+=cs){const k=(((x/cs)|0)+((y/cs)|0)*2+seed)%5;g.fillStyle='rgba(60,90,110,.16)';g.fillRect(x,y,cs,0.5);g.fillRect(x,y,0.5,cs);g.fillStyle=k===0?A:k===2?aq:k===4?yel:'#cfd9e1';g.beginPath();g.arc(x+cs/2,y+cs/2,cs*0.34,0,7);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(x+cs*0.4,y+cs*0.4,cs*0.1,0,7);g.fill();}g.fillStyle=aq;g.fillRect(0,H-2,W,2);},{dark:0});
    FK.faceX(g,I,S,x1,GY-0.45,GY+0.45,0,2.0,(g,W,H)=>{g.fillStyle=wh;g.fillRect(0,0,W,H);g.fillStyle=aq;g.fillRect(0,H-2,W,2);},{});
    FK.box(g,I,x0-0.1,x1+0.1,GY-0.6,GY+0.6,2.0,2.2,aq,FK.sh(aq,-0.1),FK.sh(aq,-0.35));};
  /* tapered legs */
  const leg=(xc)=>{const wb=0.3,wt=0.66,yy=0.75,zt=4.6;
    FK.poly(g,[I(xc+wb,GY-yy,0),I(xc+wb,GY+yy,0),I(xc+wt,GY+yy,zt),I(xc+wt,GY-yy,zt)],FK.sh(wh,-0.3));
    FK.poly(g,[I(xc-wb,GY+yy,0),I(xc+wb,GY+yy,0),I(xc+wt,GY+yy,zt),I(xc-wt,GY+yy,zt)],wh);
    FK.poly(g,[I(xc-0.09,GY+yy,0.2),I(xc+0.09,GY+yy,0.2),I(xc+0.2,GY+yy,zt),I(xc-0.2,GY+yy,zt)],aq);
    [1.3,2.6].forEach(z=>{const w=wb+(wt-wb)*z/zt;FK.poly(g,[I(xc-w,GY+yy,z),I(xc+w,GY+yy,z),I(xc+w+0.02,GY+yy,z+0.22),I(xc-w-0.02,GY+yy,z+0.22)],A);FK.poly(g,[I(xc+w,GY-yy,z),I(xc+w,GY+yy,z),I(xc+w+0.02,GY+yy,z+0.22),I(xc+w+0.02,GY-yy,z+0.22)],FK.sh(A,-0.3));});
    sb(I(xc,GY+yy+0.15,3.5),S*0.5,A);};
  wing(-6.8,-4.9,1);
  leg(-3.95);
  /* the arch: white band, aqua crown, a lit inner seam */
  const rx=4.5,rz=3.4,z0=4.4,th=0.9,d=1.5,y=GY;
  PH.archBand(g,I,S,0,y,d,rx,rz,z0,th,aq,(i,n)=>FK.mix(wh,'#bfe0ea',Math.abs(i/n-0.5)*0.9),0,Math.PI,36);
  const seam=(k,col,w)=>{g.beginPath();for(let i=0;i<=36;i++){const a=Math.PI*i/36,p=I(Math.cos(a)*(rx-k),y+d/2+0.01,z0+Math.sin(a)*(rz-k*rz/rx));i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);}g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.stroke();};
  seam(th-0.06,'rgba(255,170,90,.35)',S*0.3);seam(th-0.06,A,S*0.11);seam(th*0.45,aq,S*0.1);seam(0.1,'#ffffff',S*0.06);
  leg(3.95);
  wing(4.9,6.8,3);
  /* the spire and saucer riding the crown */
  const apex=z0+rz;FK.poly(g,[I(-0.22,y+0.1,apex-0.1),I(0.22,y+0.1,apex-0.1),I(0.06,y,10.4),I(-0.06,y,10.4)],wh);
  [-1,1].forEach(s=>{PH.pole(g,I,S,s*4.0,y,4.6,2.7,'#cfd9e1',0.08);sb(I(s*4.0,y,7.6),S*0.62,s<0?yel:A);});
  FB.glow(g,I(0,y,10.0),S*2.6,'rgba(80,230,255,.5)');
  FB.cyl(g,I,S,0,y,2.15,10.0,10.45,wh,'#cfe8f0');FB.cyl(g,I,S,0,y,1.55,10.45,10.95,aq,FK.sh(aq,0.25));
  for(let k=0;k<13;k++){const a=Math.PI*(k+0.5)/13,p=I(Math.cos(a)*2.0,y+Math.sin(a)*2.0,10.25);FK.ell(g,p,S*0.12,S*0.1,k%2?yel:A);}
  FB.dome(g,I,S,0,y,0.95,10.95,1.15,k=>k%2?'#b8ecf6':'#8fd8ea',8,'rgba(30,90,110,.3)');
  PH.pole(g,I,S,0,y,12.0,1.0,'#cfd9e1',0.06);FK.ell(g,I(0,y,13.05),S*0.14,S*0.14,A);
  /* atomic lamp posts and planter pods */
  [-5.7,5.7].forEach((X,i)=>{PH.pole(g,I,S,X,GY+2.6,0,3.2,'#cfd9e1',0.09);[2.3,2.9].forEach(z=>FK.ell(g,I(X,GY+2.6,z),S*0.4,S*0.2,i?aq:A));const t=I(X,GY+2.6,3.3);FK.ell(g,t,S*0.7,S*0.28,wh);FK.ell(g,[t[0],t[1]-S*0.12],S*0.5,S*0.2,yel);FB.glow(g,t,S*1.6,'rgba(255,230,140,.4)');});
  [[-2.9,GY+3.4,A],[3.1,GY+3.6,aq],[-5.0,GY+4.2,yel]].forEach(([X,Y,c])=>{FB.cyl(g,I,S,X,Y,0.65,0,0.55,wh,'#d9e6ec');const t=I(X,Y,0.55);FK.ell(g,[t[0],t[1]-S*0.35],S*0.55,S*0.5,aqd);FK.ell(g,[t[0]+S*0.1,t[1]-S*0.5],S*0.28,S*0.26,FK.sh(aqd,0.2));for(let q=0;q<3;q++)FK.ell(g,[t[0]+(q-1)*S*0.32,t[1]-S*0.78-(q%2)*S*0.1],S*0.12,S*0.12,c);});
  PH.guests(g,I,S,[[-0.4,GY+4.2,'#ff7a3d',null,'#f4f6f8'],[0.5,GY+5.1,'#34c4d6'],[-0.5,GY+5.9,'#f2c14a',null,'#7a3a8a'],[0.3,GY+3.4,'#e8447a'],[-0.1,GY+6.8,'#4a6a9a',null,'#f4f6f8']]);
};
PE_ANIM.retro_future=function(g,I,S,o,t){const A=o.A,y=-0.8,aq='#34c4d6',yel='#ffd23f';for(let k=0;k<13;k++){const a=Math.PI*(k+0.5)/13,p=I(Math.cos(a)*2.0,y+Math.sin(a)*2.0,10.25),on=(Math.floor(t*6)+k)%3===0;if(on)FB.glow(g,p,S*0.5,'rgba(255,240,170,.8)');}
  const b=I(0,y,13.05);FB.glow(g,b,S*(0.8+0.3*Math.sin(t*5)),'rgba(255,130,70,.7)');};

/* ====================== TIKI: carved totem posts, a lashed lintel and a thatched gable, spears and torches ====================== */
PH.tikiFace=function(g,cx,cy,w,h,k,A){const wood=['#8a5530','#7d4a28','#94603a'][k%3],dk='#2a170b',cr='#f0e0b8',tl='#2a9d9a';
  g.fillStyle=FK.sh(wood,-0.25);g.beginPath();g.ellipse(cx,cy,w*0.56,h*0.58,0,0,7);g.fill();
  g.fillStyle=wood;g.beginPath();g.moveTo(cx-w*0.5,cy-h*0.42);g.lineTo(cx-w*0.5,cy+h*0.4);g.lineTo(cx+w*0.5,cy+h*0.4);g.lineTo(cx+w*0.5,cy-h*0.42);g.closePath();g.fill();
  g.fillStyle='rgba(255,230,180,.12)';g.fillRect(cx-w*0.5,cy+h*0.25,w,h*0.12);
  /* headband and painted brow */
  g.fillStyle=A;g.fillRect(cx-w*0.5,cy+h*0.3,w,h*0.12);g.fillStyle=cr;for(let q=0;q<5;q++){g.beginPath();g.moveTo(cx-w*0.5+q*w*0.2,cy+h*0.3);g.lineTo(cx-w*0.5+q*w*0.2+w*0.1,cy+h*0.42);g.lineTo(cx-w*0.5+q*w*0.2+w*0.2,cy+h*0.3);g.closePath();g.fill();}
  [-1,1].forEach(s=>{g.strokeStyle=dk;g.lineWidth=h*0.075;g.lineCap='round';g.beginPath();g.moveTo(cx+s*w*0.42,cy+h*0.24);g.lineTo(cx+s*w*0.08,cy+h*0.17);g.stroke();
    g.fillStyle=cr;g.beginPath();g.ellipse(cx+s*w*0.24,cy+h*0.07,w*0.14,h*0.085,0,0,7);g.fill();g.fillStyle=dk;g.beginPath();g.arc(cx+s*w*0.24,cy+h*0.07,w*0.065,0,7);g.fill();g.fillStyle=A;g.beginPath();g.arc(cx+s*w*0.36,cy-h*0.1,w*0.07,0,7);g.fill();});
  g.fillStyle=FK.sh(wood,-0.42);g.beginPath();g.moveTo(cx-w*0.07,cy+h*0.12);g.lineTo(cx+w*0.07,cy+h*0.12);g.lineTo(cx+w*0.18,cy-h*0.1);g.lineTo(cx-w*0.18,cy-h*0.1);g.closePath();g.fill();
  g.fillStyle=dk;g.fillRect(cx-w*0.32,cy-h*0.36,w*0.64,h*0.2);g.fillStyle=cr;for(let q=0;q<5;q++)g.fillRect(cx-w*0.29+q*w*0.12,cy-h*0.24,w*0.085,h*0.08);g.fillStyle=A;g.fillRect(cx-w*0.1,cy-h*0.36,w*0.2,h*0.07);
  g.strokeStyle='rgba(255,230,180,.16)';g.lineWidth=0.6;g.strokeRect(cx-w*0.5,cy-h*0.42,w,h*0.82);};
PE_SKIN.tiki=function(g,I,S,o){const A=o.A,GY=-0.8,wood='#6b4226',dk='#3d2414',teal='#2a9d9a',cream='#f0e0b8',red='#b3382c',r=mulberry(61);
  FB.shadow(g,I,S,-7.2,7.2,GY-2.4,GY+3.0);
  const spear=(a,b,tip,tuft)=>{const pa=I(...a),pb=I(...b),dx=pb[0]-pa[0],dy=pb[1]-pa[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;FK.ln(g,pa,pb,'#5a3a20',S*0.1);FK.ln(g,pa,pb,'rgba(255,220,170,.25)',S*0.03);
    FK.poly(g,[pb,[pb[0]-uy*S*0.22-ux*S*0.5,pb[1]+ux*S*0.22-uy*S*0.5],[pb[0]+ux*S*1.1,pb[1]+uy*S*1.1],[pb[0]+uy*S*0.22-ux*S*0.5,pb[1]-ux*S*0.22-uy*S*0.5]],tip||'#cfd3d8');
    const q=[pb[0]-ux*S*0.9,pb[1]-uy*S*0.9];FK.ell(g,q,S*0.22,S*0.3,tuft||red);FK.ell(g,[q[0]-ux*S*0.3,q[1]-uy*S*0.3],S*0.15,S*0.22,cream);};
  /* bamboo palisade wings */
  const wing=(x0,x1,sd)=>{FK.box(g,I,x0,x1,GY-0.35,GY+0.35,0,1.9,'#d9c277','#c9b068','#8a7a42');
    FK.faceY(g,I,S,x0,x1,GY+0.35,0,1.9,(g,W,H)=>{const rr=mulberry(sd);for(let x=0;x<W;x+=2.6){const c=['#c9b068','#b8a058','#d6c07a','#9aa860'][((x/2.6)|0)%4];g.fillStyle=c;g.fillRect(x,0,2.4,H-1.5-rr()*2);g.fillStyle='rgba(60,40,10,.35)';g.fillRect(x+2.2,0,0.4,H);for(let y=5+rr()*4;y<H-3;y+=9){g.fillStyle='rgba(60,40,10,.4)';g.fillRect(x,y,2.4,0.7);}}g.fillStyle='#8a4a28';g.fillRect(0,H*0.3,W,1.6);g.fillRect(0,H*0.7,W,1.6);},{dark:0});
    FK.faceX(g,I,S,x1,GY-0.35,GY+0.35,0,1.9,(g,W,H)=>{g.fillStyle='#b8a058';g.fillRect(0,0,W,H);},{});};
  /* the thatched gable, set behind the posts */
  const Y0=GY-1.8,Y1=GY+0.2;
  const palm=(X,Y,lean,h)=>{const b=I(X,Y,0),t=[b[0]+lean*S,b[1]-h*S];g.strokeStyle='#6a4a2a';g.lineWidth=S*0.34;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+lean*S*0.1,b[1]-h*S*0.55,t[0],t[1]);g.stroke();g.strokeStyle='rgba(30,16,6,.35)';g.lineWidth=S*0.08;for(let q=1;q<7;q++){const f=q/7,px=b[0]+(t[0]-b[0])*f,py=b[1]+(t[1]-b[1])*f;g.beginPath();g.moveTo(px-S*0.16,py);g.lineTo(px+S*0.16,py);g.stroke();}
    for(let k=0;k<9;k++){const a=-Math.PI*0.95+k*Math.PI*1.9/8,L=S*(2.3+((k%3)*0.2));g.strokeStyle=FK.sh('#3f8a3a',k%2?0.12:-0.1);g.lineWidth=S*0.3;g.lineCap='round';g.beginPath();g.moveTo(t[0],t[1]);g.quadraticCurveTo(t[0]+Math.cos(a)*L*0.6,t[1]+Math.sin(a)*L*0.6-S*0.7,t[0]+Math.cos(a)*L,t[1]+Math.sin(a)*L*0.5+S*0.7);g.stroke();}
    [[-0.2,0.1],[0.2,0.15],[0,0.3]].forEach(([dx,dy])=>FK.ell(g,[t[0]+dx*S,t[1]+dy*S],S*0.2,S*0.2,'#5a3a1a'));};
  palm(-7.0,GY-1.2,-1.0,5.2);palm(6.6,GY-1.8,1.1,5.4);
  wing(-6.9,-4.8,3);
  FK.poly(g,[I(5.5,Y0,6.6),I(5.5,Y1,6.6),I(5.5,Y1,6.3),I(5.5,Y0,6.3)],'#8a6a30');
  FK.grid(g,I(0,Y0,11.0),I(0,Y1,11.0),I(5.5,Y1,6.6),I(5.5,Y0,6.6),9,10,(i,j)=>({fill:FK.sh(['#c9a85a','#b8964a','#d6b668','#a8883e'][(i*3+j*5+((i+j)%3))%4],-0.1-i*0.02),stroke:'rgba(70,45,10,.3)',lw:0.5}));
  g.save();g.lineCap='round';for(let k=0;k<14;k++){const Y=Y0+(Y1-Y0)*k/13,a=I(5.5,Y,6.6),b=I(5.5+0.12,Y,6.05+((k*7)%4)*0.08);FK.ln(g,a,b,'#a8883e',S*0.1);}g.restore();
  FK.ln(g,I(0,Y0,11.0),I(0,Y1,11.0),dk,S*0.24);
  FK.faceY(g,I,S,-5.5,5.5,Y1,6.6,11.0,(g,W,H)=>{g.fillStyle='#4a2e18';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=3.2){g.fillStyle=FK.sh('#4a2e18',(((x/3.2)|0)%2?0.06:-0.06));g.fillRect(x,0,3,H);}
    g.fillStyle=A;g.fillRect(0,0,W,1.8);g.fillStyle=cream;for(let x=0;x<W;x+=6){g.beginPath();g.moveTo(x,1.8);g.lineTo(x+3,5.4);g.lineTo(x+6,1.8);g.closePath();g.fill();}
    PH.tikiFace(g,W/2,H*0.5,24,28,1,A);},{clip:[[-5.5,6.6],[5.5,6.6],[0,11.0]],dark:0});
  FK.ln(g,I(-5.6,Y1+0.04,6.5),I(0,Y1+0.04,11.1),dk,S*0.3);FK.ln(g,I(5.6,Y1+0.04,6.5),I(0,Y1+0.04,11.1),dk,S*0.3);
  [-1,1].forEach(s=>{const a=I(0.1*s,Y1+0.06,10.9),b=I(0.95*s,Y1+0.06,12.0),c=I(1.25*s,Y1+0.06,11.7);FK.curve(g,[a,b,c],dk,S*0.26,false);FK.ell(g,c,S*0.16,S*0.16,A);});
  /* the lintel, tapa-patterned and lashed to the posts */
  FK.box(g,I,-3.0,3.0,GY-0.7,GY+0.7,5.2,6.8,'#7a4a2a',wood,FK.sh(wood,-0.4));
  FK.faceY(g,I,S,-3.0,3.0,GY+0.7,5.2,6.8,(g,W,H)=>{g.fillStyle='#3a2212';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=6){g.fillStyle=cream;g.beginPath();g.moveTo(x,0);g.lineTo(x+3,H*0.4);g.lineTo(x+6,0);g.closePath();g.fill();g.fillStyle=((x/6)|0)%2?A:red;g.beginPath();g.moveTo(x,H);g.lineTo(x+3,H*0.6);g.lineTo(x+6,H);g.closePath();g.fill();}
    for(let x=0;x<W-6;x+=12){g.fillStyle=teal;g.beginPath();g.moveTo(x+6,H*0.5);g.lineTo(x+9,H*0.3);g.lineTo(x+12,H*0.5);g.lineTo(x+9,H*0.7);g.closePath();g.fill();}g.fillStyle='#d8c08a';g.fillRect(0,H/2-0.5,W,1);},{dark:0});
  FK.faceX(g,I,S,-3.0,GY-0.7,GY+0.7,5.2,6.8,(g,W,H)=>{g.fillStyle='#4a2e18';g.fillRect(0,0,W,H);},{});
  /* the great carved posts */
  const post=(xc,sd)=>{const x0=xc-0.8,x1=xc+0.8;FK.box(g,I,x0,x1,GY-0.9,GY+0.9,0,8.0,'#8a5530',wood,FK.sh(wood,-0.4));
    FK.faceY(g,I,S,x0,x1,GY+0.9,0,8.0,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,sd,2.6,'rgba(20,10,4,.5)');[0,1,2].forEach(k=>PH.tikiFace(g,W/2,13+k*26,13.5,20,k+sd,A));
      [5.6,6.5].forEach(z=>{g.fillStyle='#c9a96a';g.fillRect(0,z*10-1.6+0*H,W,3.2);g.strokeStyle='#8a6a38';g.lineWidth=0.7;for(let x=-4;x<W;x+=2.4){g.beginPath();g.moveTo(x,z*10-1.6);g.lineTo(x+4,z*10+1.6);g.stroke();}});},{dark:0});
    FK.faceX(g,I,S,x1,GY-0.9,GY+0.9,0,8.0,(g,W,H)=>{FT_TEX.planks(g,W,H,FK.sh(wood,-0.2),sd+3,2.6,'rgba(20,10,4,.5)');[0,1,2].forEach(k=>{g.fillStyle=A;g.beginPath();g.moveTo(2,10+k*26);g.lineTo(W/2,16+k*26);g.lineTo(W-2,10+k*26);g.lineTo(W/2,4+k*26);g.closePath();g.fill();g.fillStyle=cream;g.fillRect(W/2-1,9+k*26,2,2);});[5.6,6.5].forEach(z=>{g.fillStyle='#b8995a';g.fillRect(0,z*10-1.6,W,3.2);});},{});
    FK.box(g,I,x0-0.2,x1+0.2,GY-1.1,GY+1.1,8.0,8.4,'#7a4a2a',dk,FK.sh(dk,-0.4));
    FK.faceY(g,I,S,xc-1.4,xc+1.4,GY+0.9,8.4,11.2,(g,W,H)=>{g.fillStyle=dk;g.beginPath();g.arc(W/2,0,W*0.36,0,Math.PI);g.fill();for(let k=0;k<11;k++){const a=Math.PI*(0.1+0.8*k/10),L=15+11*Math.sin(a),cx=W/2,cl=[A,teal,cream,red,'#e8b83a'][k%5],px=-Math.sin(a),py=Math.cos(a);g.fillStyle=cl;g.beginPath();g.moveTo(cx+Math.cos(a)*5+px*2.2,Math.sin(a)*5+py*2.2);g.lineTo(cx+Math.cos(a)*L,Math.sin(a)*L);g.lineTo(cx+Math.cos(a)*5-px*2.2,Math.sin(a)*5-py*2.2);g.closePath();g.fill();g.strokeStyle='rgba(30,16,6,.35)';g.lineWidth=0.5;g.stroke();}
      PH.tikiFace(g,W/2,8,11,13,xc>0?2:0,A);},{dark:0});};
  post(-3.8,2);post(3.8,4);
  wing(4.8,6.9,5);
  /* crossed spears over the crest line and leaning racks */
  spear([-1.6,GY+0.5,9.3],[1.9,GY+0.5,13.1],'#cfd3d8',A);spear([1.6,GY+0.5,9.3],[-1.9,GY+0.5,13.1],'#cfd3d8',teal);
  [[-1,0],[1,1]].forEach(([s,k])=>{[0,1,2].forEach(q=>{const bx=s*(5.2+q*0.35),by=GY+1.5+q*0.1;spear([bx,by,0],[bx+s*(0.5+q*0.1),by,5.6+q*0.5],q===1?'#d9a54a':'#cfd3d8',q%2?teal:A);});});
  /* lava rock, palms and hibiscus */
  [[-5.2,GY+1.5,0.7],[5.4,GY+1.6,0.8],[-3.0,GY+1.5,0.5],[3.2,GY+1.4,0.55],[6.3,GY+2.4,0.5]].forEach(([X,Y,s],i)=>PH.boulder(g,I(X,Y,0.2),S*s,S*s*0.7,'#4a403c',i+4));
  [[-5.9,GY+2.5],[-4.2,GY+2.7],[5.2,GY+3.1],[6.0,GY+2.6]].forEach(([X,Y],i)=>{const p=I(X,Y,0);PH.leafFan(g,p,S*0.9,5,'#3f8a3a',0.7);[[-0.25,-0.5],[0.2,-0.7],[0.0,-0.4]].forEach(([dx,dy],q)=>FK.ell(g,[p[0]+dx*S,p[1]+dy*S],S*0.2,S*0.17,q%2?'#e0443a':'#f0a030'));});
  /* bamboo torches and a few guests */
  [-2.4,2.4].forEach(X=>{PH.pole(g,I,S,X,GY+3.4,0,3.2,'#b8a058',0.14);const t=I(X,GY+3.4,3.2);FK.ell(g,t,S*0.42,S*0.22,'#5a3a1a');FK.ell(g,[t[0],t[1]-S*0.05],S*0.3,S*0.14,'#2a1608');});
  PH.guests(g,I,S,[[-0.4,GY+4.6,'#e0662a',null,'#f0e0b8'],[0.5,GY+5.5,'#2a9d9a'],[-0.5,GY+6.3,'#f0c24a',null,'#7a3a2a'],[0.3,GY+3.9,'#c8442f'],[-0.1,GY+7.1,'#3a6a9a',null,'#f0e0b8']]);
};
PE_ANIM.tiki=function(g,I,S,o,t){const GY=-0.8;[-2.4,2.4].forEach((X,i)=>{const p=I(X,GY+3.4,3.2);PH.flame(g,[p[0],p[1]-S*0.08],S*0.6,t,i);});};

/* ====================== CARIBBEAN: a sun-bleached Spanish colonial gate between two weathered bell towers, a pirate flag aloft ====================== */
PH.weather=function(g,W,H,seed,o){o=o||{};const rr=mulberry(seed);
  for(let k=0;k<(o.streak===undefined?7:o.streak);k++){const x=rr()*W,len=H*(0.18+rr()*0.5),gr=g.createLinearGradient(0,H,0,H-len);gr.addColorStop(0,'rgba(70,52,30,.3)');gr.addColorStop(1,'rgba(70,52,30,0)');g.fillStyle=gr;g.fillRect(x,H-len,1+rr()*2.4,len);}
  for(let k=0;k<(o.peel===undefined?3:o.peel);k++){const x=rr()*W*0.8+W*0.1,y=rr()*H*0.55+H*0.12,w=2+rr()*3.6,h=1.8+rr()*3.4,pts=[];for(let q=0;q<9;q++){const a=q/9*Math.PI*2,rad=0.65+rr()*0.55;pts.push([x+Math.cos(a)*w*rad,y+Math.sin(a)*h*rad]);}
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle='#b9714a';g.fill();g.save();g.clip();g.strokeStyle='rgba(50,20,10,.42)';g.lineWidth=0.6;for(let yy=y-h*1.3;yy<y+h*1.3;yy+=2.3){g.beginPath();g.moveTo(x-w*1.3,yy);g.lineTo(x+w*1.3,yy);g.stroke();}g.fillStyle='rgba(30,10,4,.18)';g.fillRect(x-w*1.3,y+h*0.2,w*2.6,h);g.restore();g.strokeStyle='rgba(80,50,26,.6)';g.lineWidth=0.8;g.stroke();}
  for(let k=0;k<(o.crack===undefined?2:o.crack);k++){let x=rr()*W,y=H*(0.55+rr()*0.4);g.strokeStyle='rgba(50,34,18,.55)';g.lineWidth=0.7;g.beginPath();g.moveTo(x,y);for(let q=0;q<7;q++){x+=(rr()-0.5)*3.4;y-=2+rr()*3.4;g.lineTo(x,y);}g.stroke();}
  for(let k=0;k<26;k++){const x=rr()*W,y=rr()*H*0.2;g.fillStyle=rr()<0.6?'rgba(70,112,52,.5)':'rgba(96,130,60,.4)';g.beginPath();g.ellipse(x,y,1.2+rr()*3,0.8+rr()*1.4,0,0,7);g.fill();}
  g.fillStyle='rgba(255,252,236,.1)';for(let k=0;k<6;k++)g.fillRect(rr()*W,rr()*H,4+rr()*8,0.8);};
PE_SKIN.caribbean=function(g,I,S,o){const A=o.A,GY=-0.8,ply='#d8b676',tile='#b8603a',dk='#2e2418',r=mulberry(83);
  FB.shadow(g,I,S,-7.2,7.2,GY-2.4,GY+3.2);
  const palm=(X,Y,lean,h)=>{const b=I(X,Y,0),t=[b[0]+lean*S,b[1]-h*S];g.strokeStyle='#7a5a38';g.lineWidth=S*0.32;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+lean*S*0.1,b[1]-h*S*0.55,t[0],t[1]);g.stroke();for(let k=0;k<9;k++){const a=-Math.PI*0.95+k*Math.PI*1.9/8,L=S*(2.2+((k%3)*0.2));g.strokeStyle=FK.sh(k%3?'#4f8a3e':'#6a8a3a',k%2?0.1:-0.1);g.lineWidth=S*0.28;g.beginPath();g.moveTo(t[0],t[1]);g.quadraticCurveTo(t[0]+Math.cos(a)*L*0.6,t[1]+Math.sin(a)*L*0.6-S*0.6,t[0]+Math.cos(a)*L,t[1]+Math.sin(a)*L*0.5+S*0.8);g.stroke();}};
  palm(-7.0,GY-1.0,-1.0,5.4);
  const bell=(g,cx,cy,s)=>{g.fillStyle='#4a3220';g.fillRect(cx-s*1.2,cy+s*0.9,s*2.4,s*0.28);g.fillStyle='#b0894a';g.beginPath();g.moveTo(cx-s,cy-s);g.quadraticCurveTo(cx-s*1.1,cy+s*0.2,cx-s*0.5,cy+s*0.9);g.lineTo(cx+s*0.5,cy+s*0.9);g.quadraticCurveTo(cx+s*1.1,cy+s*0.2,cx+s,cy-s);g.closePath();g.fill();g.fillStyle='rgba(70,130,110,.5)';g.fillRect(cx+s*0.1,cy-s,s*0.5,s*1.8);g.fillStyle='rgba(255,230,160,.35)';g.fillRect(cx-s*0.6,cy-s*0.8,s*0.18,s*1.4);g.fillStyle='#3a2a18';g.beginPath();g.arc(cx,cy-s*1.0,s*0.2,0,7);g.fill();};
  /* a bell tower with a belfry and a tiled, gap-toothed roof */
  const tower=(xc,sd)=>{const x0=xc-1.1,x1=xc+1.1,zt=8.4,zb2=10.4,e=1.4;const pl=FK.sh(ply,-0.04*(sd%3));
    FK.box(g,I,x0,x1,GY-1.1,GY+1.1,0,zt,FK.sh(pl,0.14),pl,FK.sh(pl,-0.34));
    FK.faceY(g,I,S,x0,x1,GY+1.1,0,zt,(g,W,H)=>{FT_TEX.stucco(g,W,H,pl,sd);g.save();g.beginPath();g.rect(0,0,W,8);g.clip();FT_TEX.stone(g,W,8,'#b9aa8c',sd+5,4,'rgba(40,30,20,.4)');g.restore();PH.weather(g,W,H,sd*7,{peel:2,crack:2});
      [32,58].forEach(y=>{PH.archUp(g,W/2-2.4,y,4.8,12,2.4,'round');g.fillStyle='#d9ceb0';g.fill();PH.archUp(g,W/2-1.7,y+0.8,3.4,10.6,1.7,'round');g.fillStyle='#2a1c12';g.fill();});
      g.fillStyle='#cdbf9c';g.fillRect(0,H*0.5,W,1.4);g.fillRect(0,H*0.78,W,1.4);},{dark:0});
    FK.faceX(g,I,S,x1,GY-1.1,GY+1.1,0,zt,(g,W,H)=>{FT_TEX.stucco(g,W,H,FK.sh(pl,-0.1),sd+2);g.save();g.beginPath();g.rect(0,0,W,8);g.clip();FT_TEX.stone(g,W,8,'#a89a7c',sd+6,4,'rgba(40,30,20,.4)');g.restore();PH.weather(g,W,H,sd*5+1,{peel:2,crack:1});PH.archUp(g,W/2-1.7,36,3.4,11,1.7,'round');g.fillStyle='#2a1c12';g.fill();},{});
    FK.box(g,I,xc-1.3,xc+1.3,GY-1.3,GY+1.3,zt,zt+0.25,'#e6d8b4','#cdbf9c','#9a8e72');
    const bx0=xc-0.9,bx1=xc+0.9;FK.box(g,I,bx0,bx1,GY-0.9,GY+0.9,zt+0.25,zb2,FK.sh(pl,0.14),pl,FK.sh(pl,-0.34));
    FK.faceY(g,I,S,bx0,bx1,GY+0.9,zt+0.25,zb2,(g,W,H)=>{FT_TEX.stucco(g,W,H,pl,sd+9);PH.weather(g,W,H,sd*3,{peel:1,crack:1,streak:3});PH.archUp(g,W/2-5.6,0,11.2,17,5.6,'round');g.fillStyle='#d9ceb0';g.fill();PH.archUp(g,W/2-4.6,0,9.2,16,4.6,'round');g.fillStyle='#1c120a';g.fill();bell(g,W/2,8.2,3.2);},{dark:0});
    FK.faceX(g,I,S,bx1,GY-0.9,GY+0.9,zt+0.25,zb2,(g,W,H)=>{FT_TEX.stucco(g,W,H,FK.sh(pl,-0.1),sd+11);PH.weather(g,W,H,sd*3+2,{peel:1,crack:0,streak:3});PH.archUp(g,W/2-4.6,0,9.2,16,4.6,'round');g.fillStyle='#1c120a';g.fill();},{});
    FK.box(g,I,xc-1.15,xc+1.15,GY-1.15,GY+1.15,zb2,zb2+0.15,'#e6d8b4','#cdbf9c','#9a8e72');
    const base=zb2+0.15,A0=I(xc-e,GY+e,base),B0=I(xc+e,GY+e,base),C0=I(xc+e,GY-e,base),T=I(xc,GY,base+2.4);
    const roofFace=(P,Q,col)=>{g.save();g.beginPath();g.moveTo(P[0],P[1]);g.lineTo(Q[0],Q[1]);g.lineTo(T[0],T[1]);g.closePath();g.clip();g.fillStyle=col;g.fillRect(Math.min(P[0],Q[0],T[0])-2,T[1]-2,Math.abs(Q[0]-P[0])+Math.abs(T[0]-P[0])+6,Math.abs(P[1]-T[1])+Math.abs(Q[1]-T[1])+6);
      for(let k=1;k<9;k++){const f=k/9,a=[P[0]+(T[0]-P[0])*f,P[1]+(T[1]-P[1])*f],b=[Q[0]+(T[0]-Q[0])*f,Q[1]+(T[1]-Q[1])*f];g.strokeStyle='rgba(60,20,8,.4)';g.lineWidth=S*0.05;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();for(let q=0;q<7;q++){const u=(q+((k%2)?0.5:0))/7,x=a[0]+(b[0]-a[0])*u;g.beginPath();g.moveTo(x,a[1]+(b[1]-a[1])*u);g.lineTo(x+(T[0]-x)*0.11,a[1]+(b[1]-a[1])*u+(T[1]-a[1])*0.11);g.stroke();}}
      for(let q=0;q<5;q++){const f=0.2+((q*37+sd*13)%60)/100,u=0.1+((q*53+sd*7)%80)/100,a=[P[0]+(T[0]-P[0])*f,P[1]+(T[1]-P[1])*f],b=[Q[0]+(T[0]-Q[0])*f,Q[1]+(T[1]-Q[1])*f],x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;g.fillStyle='#3a2416';g.beginPath();g.ellipse(x,y,S*0.22,S*0.12,0,0,7);g.fill();}
      g.fillStyle='rgba(80,120,60,.35)';for(let q=0;q<8;q++){const f=0.05+((q*29+sd)%50)/100,x=P[0]+(Q[0]-P[0])*((q*17%10)/10)+0*f;g.beginPath();g.ellipse(x,P[1]-S*0.1*(q%3),S*0.3,S*0.1,0,0,7);g.fill();}g.restore();};
    roofFace(B0,C0,FK.sh(tile,-0.34));roofFace(A0,B0,FK.sh(tile,-0.02));
    FK.ell(g,[T[0],T[1]-S*0.1],S*0.22,S*0.22,'#d9ceb0');PH.pennant(g,I,S,xc,GY,base+2.4,0.9,'#7a1f1a',1.3,0.55,1);};
  tower(-4.1,3);
  /* the gate wall: arch, doors off their hinges, curved parapet */
  FK.box(g,I,-3.0,3.0,GY-1.0,GY+1.0,0,6.0,FK.sh(ply,0.14),ply,FK.sh(ply,-0.34));
  FK.faceY(g,I,S,-3.0,3.0,GY+1.0,0,6.0,(g,W,H)=>{FT_TEX.stucco(g,W,H,ply,17);g.save();g.beginPath();g.rect(0,0,W,7);g.clip();FT_TEX.stone(g,W,7,'#b9aa8c',19,4,'rgba(40,30,20,.4)');g.restore();PH.weather(g,W,H,31,{peel:3,crack:3,streak:9});const cx=W/2;
    for(let k=0;k<15;k++){const a=Math.PI*(k+0.5)/15,rr0=19.4;if(k===4||k===11)continue;g.save();g.translate(cx+Math.cos(a)*rr0,26+Math.sin(a)*rr0);g.rotate(a-Math.PI/2);g.fillStyle=k%2?'#cdbf9c':'#dcd0b2';g.fillRect(-2.2,-3,4.4,6);g.strokeStyle='rgba(60,44,26,.4)';g.lineWidth=0.5;g.strokeRect(-2.2,-3,4.4,6);g.restore();}
    g.fillStyle='#cdbf9c';g.fillRect(cx-16.4,0,2.4,26);g.fillRect(cx+14,0,2.4,26);
    PH.archUp(g,cx-16,0,32,42,16,'round');const gr=g.createLinearGradient(0,0,0,42);gr.addColorStop(0,'#2a1c12');gr.addColorStop(1,'#120a06');g.fillStyle=gr;g.fill();
    g.save();PH.archUp(g,cx-16,0,32,42,16,'round');g.clip();
    g.fillStyle='#5a3a22';g.beginPath();g.moveTo(cx-16,0);g.lineTo(cx-9.5,3);g.lineTo(cx-9.5,37);g.lineTo(cx-16,31);g.closePath();g.fill();g.strokeStyle='rgba(20,10,4,.6)';g.lineWidth=0.6;for(let q=1;q<4;q++){g.beginPath();g.moveTo(cx-16+q*1.6,q*0.7);g.lineTo(cx-16+q*1.6,31+q*1.2);g.stroke();}g.fillStyle='#8a8f96';for(let q=0;q<4;q++){g.beginPath();g.arc(cx-12.5,6+q*8,0.7,0,7);g.fill();}g.fillRect(cx-16,10,6.5,1.4);g.fillRect(cx-16,24,6.5,1.4);
    g.fillStyle='#4e331e';g.beginPath();g.moveTo(cx+16,0);g.lineTo(cx+11,0);g.lineTo(cx+10,26);g.lineTo(cx+16,35);g.closePath();g.fill();g.strokeStyle='rgba(20,10,4,.6)';for(let q=0;q<4;q++){g.beginPath();g.moveTo(cx+15-q*1.4,0);g.lineTo(cx+15-q*1.4,30);g.stroke();}g.fillStyle='#8a8f96';g.fillRect(cx+10.5,12,5.5,1.2);
    g.fillStyle='#5a3a22';g.save();g.translate(cx+2,0);g.rotate(0.35);g.fillRect(-1,0,2,7);g.restore();g.restore();
    g.fillStyle='#bfb18f';g.beginPath();g.moveTo(cx-2,41);g.lineTo(cx+2,41);g.lineTo(cx+3,47);g.lineTo(cx-3,47);g.closePath();g.fill();g.strokeStyle='rgba(60,44,26,.5)';g.lineWidth=0.5;g.stroke();
    },{dark:0});
  FK.faceX(g,I,S,3.0,GY-1.0,GY+1.0,0,6.0,(g,W,H)=>FT_TEX.stucco(g,W,H,FK.sh(ply,-0.1),23),{});
  FK.box(g,I,-3.15,3.15,GY-1.15,GY+1.15,5.9,6.1,'#e6d8b4','#cdbf9c','#9a8e72');
  const half=[[0,8.85],[-0.6,8.75],[-1.0,8.4],[-1.2,8.1],[-1.6,7.95],[-1.9,7.6],[-2.0,7.2],[-2.3,6.95],[-2.7,6.8],[-3.0,6.5],[-3.0,6.1]],cl=half.concat(half.slice().reverse().slice(1).map(([x,z])=>[-x,z])).filter((p,i,a)=>i===0||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]);
  FK.faceY(g,I,S,-3.0,3.0,GY+1.0,6.1,8.9,(g,W,H)=>{FT_TEX.stucco(g,W,H,ply,41);g.fillStyle='#d9ceb0';g.beginPath();g.arc(W/2,H*0.42,5.4,0,7);g.fill();g.fillStyle='#2a1c12';g.beginPath();g.arc(W/2,H*0.42,4.0,0,7);g.fill();g.strokeStyle='rgba(120,150,170,.5)';g.lineWidth=0.7;g.beginPath();g.moveTo(W/2-4,H*0.42);g.lineTo(W/2+4,H*0.42);g.moveTo(W/2,H*0.42-4);g.lineTo(W/2,H*0.42+4);g.stroke();PH.weather(g,W,H,47,{peel:2,crack:1,streak:5});},{clip:cl.map(([x,z])=>[x,z]),dark:0});
  FK.ln(g,I(0,GY+0.3,8.85),I(0,GY+0.3,12.4),'#4a3220',S*0.12);
  /* the pirate flag, tattered, with a skull and crossed bones */
  {const t=I(0,GY+0.3,12.4),L=S*3.1,Hh=S*1.9,w=(i)=>Math.sin(i*1.3+0.9)*S*0.16,top=[],bot=[];for(let i=0;i<=8;i++){const f=i/8;top.push([t[0]+L*f,t[1]+w(i)+f*S*0.1]);bot.push([t[0]+L*f+(i>=5?-S*0.12*((i*7)%3):0),t[1]+Hh*(1-(i>=6?(i%2?0.12:0.02)*(i-5):0))+w(i+2)]);}
    g.fillStyle='#16151a';g.beginPath();top.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));bot.slice().reverse().forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle='rgba(120,120,130,.35)';g.lineWidth=S*0.04;g.stroke();
    const c=[t[0]+L*0.46,t[1]+Hh*0.5+w(3)*0.6],k=S;g.strokeStyle='#e8e4d6';g.lineWidth=k*0.11;g.lineCap='round';[[-1,-1,1,1],[-1,1,1,-1]].forEach(([a,b,cc,d])=>{g.beginPath();g.moveTo(c[0]+a*k*0.55,c[1]+b*k*0.4+k*0.1);g.lineTo(c[0]+cc*k*0.55,c[1]+d*k*0.4+k*0.1);g.stroke();[[a,b],[cc,d]].forEach(([x,y])=>{g.beginPath();g.arc(c[0]+x*k*0.58,c[1]+y*k*0.42+k*0.1,k*0.09,0,7);g.fillStyle='#e8e4d6';g.fill();});});
    g.fillStyle='#ece8da';g.beginPath();g.ellipse(c[0],c[1]-k*0.08,k*0.3,k*0.27,0,0,7);g.fill();g.fillRect(c[0]-k*0.16,c[1]+k*0.1,k*0.32,k*0.2);g.fillStyle='#16151a';g.beginPath();g.arc(c[0]-k*0.11,c[1]-k*0.1,k*0.075,0,7);g.arc(c[0]+k*0.11,c[1]-k*0.1,k*0.075,0,7);g.fill();g.fillRect(c[0]-k*0.02,c[1]+k*0.02,k*0.04,k*0.07);for(let q=0;q<3;q++)g.fillRect(c[0]-k*0.1+q*k*0.1,c[1]+k*0.22,k*0.02,k*0.08);}
  tower(4.1,5);
  /* a cannon, barrels, crates and cannonballs */
  const wheel=(X,Y,R)=>{const pts=[];for(let k=0;k<20;k++){const a=k*Math.PI/10;pts.push(I(X,Y+Math.cos(a)*R,R+Math.sin(a)*R));}FK.poly(g,pts,'#4a3220');const c=I(X,Y,R);for(let k=0;k<4;k++){const a=k*Math.PI/4;FK.ln(g,I(X,Y+Math.cos(a)*R,R+Math.sin(a)*R),I(X,Y-Math.cos(a)*R,R-Math.sin(a)*R),'#2a1c12',S*0.06);}FK.ell(g,c,S*0.1,S*0.1,'#8a8f96');};
  const cx0=4.6,cy0=GY+3.0;FK.box(g,I,cx0-0.4,cx0+0.4,cy0-0.7,cy0+0.7,0.3,0.7,'#7a5230','#5e3e22','#3e2814');
  FK.ln(g,I(cx0,cy0-0.5,1.05),I(cx0,cy0+1.25,1.2),'#23262b',S*0.62);FK.ln(g,I(cx0-0.06,cy0-0.4,1.2),I(cx0-0.06,cy0+1.1,1.3),'rgba(180,190,200,.35)',S*0.12);FK.ell(g,I(cx0,cy0+1.28,1.2),S*0.3,S*0.17,'#0e0f12');
  wheel(cx0+0.4,cy0,0.5);
  [[5.6,GY+3.5],[5.9,GY+3.8],[5.75,GY+3.65]].forEach(([X,Y],i)=>FK.ell(g,I(X,Y,0.2+(i===2?0.3:0)),S*0.2,S*0.18,'#2a2c30'));
  const barrel=(X,Y,s)=>{FB.cyl(g,I,S,X,Y,0.5*s,0,0.95*s,'#8a5a34','#a8774a');PH.courses(g,I,S,X,Y,0.5*s,0,0.95*s,0.32*s,'rgba(30,20,12,.55)');};
  barrel(-3.6,GY+2.7,1);barrel(-2.9,GY+3.1,1);barrel(-3.3,GY+3.8,0.85);
  FK.box(g,I,-4.7,-3.9,GY+2.4,GY+3.2,0,0.7,'#a47a4a','#8a6238','#5e4224');FK.ln(g,I(-4.7,GY+3.2,0.35),I(-3.9,GY+3.2,0.35),'#4a3220',S*0.05);
  /* creeping vines and a lantern, and a few guests */
  g.save();g.lineCap='round';[[-5.2,GY+1.15,7.0],[5.2,GY+1.15,6.0],[2.85,GY+1.05,5.4]].forEach(([X,Y,Z],k)=>{const pts=[];for(let q=0;q<8;q++)pts.push(I(X+Math.sin(q*1.2+k)*0.15,Y,Z-q*0.55));g.strokeStyle='#4f7a36';g.lineWidth=S*0.07;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();pts.forEach((p,i)=>{if(i%2)FK.ell(g,[p[0]+S*0.1,p[1]],S*0.16,S*0.09,'#5a8f3e');});});g.restore();
  const lp=I(0,GY+1.25,5.1);FK.ln(g,[lp[0],lp[1]-S*0.9],lp,'#3a2c20',S*0.05);FK.ell(g,[lp[0],lp[1]+S*0.1],S*0.22,S*0.3,'#2a2420');FK.ell(g,[lp[0],lp[1]+S*0.1],S*0.12,S*0.2,'#ffd88a');FB.glow(g,[lp[0],lp[1]+S*0.1],S*1.1,'rgba(255,200,110,.35)');
  PH.guests(g,I,S,[[-0.4,GY+4.6,'#2a9d9a',null,'#e8d8a8'],[0.6,GY+5.5,'#c8442f',null,'#3a2a1a'],[-0.5,GY+6.3,'#e8d8a8'],[0.2,GY+3.8,'#f0c24a',null,'#7a2f26'],[-0.1,GY+7.1,'#3a5a8a']]);
};


/* ===== ancient-land helpers ===== */
/* an engaged pilaster / column strip in y-up texture space: base, fluted shaft, capital */
PH.pil=function(g,x,w,y0,y1,col){g.fillStyle=FK.sh(col,-0.14);g.fillRect(x-0.5,y0,w+1,2);const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,FK.sh(col,0.14));gr.addColorStop(0.55,col);gr.addColorStop(1,FK.sh(col,-0.24));g.fillStyle=gr;g.fillRect(x,y0+2,w,y1-y0-6);
  g.strokeStyle='rgba(70,60,40,.35)';g.lineWidth=0.5;const n=Math.max(2,Math.round(w/1.2));for(let k=1;k<n;k++){const xx=x+w*k/n;g.beginPath();g.moveTo(xx,y0+2);g.lineTo(xx,y1-4);g.stroke();}
  g.fillStyle=FK.sh(col,0.06);g.fillRect(x-0.5,y1-4,w+1,3);g.fillStyle=FK.sh(col,-0.12);g.beginPath();g.arc(x+0.5,y1-3.2,0.9,0,7);g.arc(x+w-0.5,y1-3.2,0.9,0,7);g.fill();g.fillStyle=col;g.fillRect(x-0.9,y1-1.2,w+1.8,1.2);};
/* texture mapped through three world points (origin, +u end, +v end): for leaning faces */
PH.skew=function(g,P0,P1,P2,W,H,fn,clip,dark){g.save();if(clip){g.beginPath();clip.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();}g.transform((P1[0]-P0[0])/W,(P1[1]-P0[1])/W,(P2[0]-P0[0])/H,(P2[1]-P0[1])/H,P0[0],P0[1]);fn(g,W,H);if(dark){g.fillStyle='rgba(8,12,28,'+dark+')';g.fillRect(-5,-5,W+10,H+10);}g.restore();};
/* a free-standing fluted column with base and capital */
PH.column=function(g,I,S,X,Y,r,z0,z1,col){FB.cyl(g,I,S,X,Y,r*1.25,z0,z0+r*0.7,FK.sh(col,-0.08),FK.sh(col,0.1));const t=FB.cyl(g,I,S,X,Y,r,z0+r*0.7,z1-r*0.9,col);g.save();g.lineCap='round';for(let k=-3;k<=3;k++){const a=I(X+k*r*0.28,Y+r*0.86*Math.sqrt(Math.max(0,1-(k*0.28)**2)),z0+r*0.7),b=I(X+k*r*0.28,Y+r*0.86*Math.sqrt(Math.max(0,1-(k*0.28)**2)),z1-r*0.9);FK.ln(g,a,b,'rgba(60,50,30,.22)',S*0.03);}g.restore();FB.cyl(g,I,S,X,Y,r*1.3,z1-r*0.9,z1-r*0.3,FK.sh(col,0.06),FK.sh(col,0.14));FK.box(g,I,X-r*1.5,X+r*1.5,Y-r*1.5,Y+r*1.5,z1-r*0.3,z1,FK.sh(col,0.14),col,FK.sh(col,-0.3));};
/* a small standing statue */
PH.statue=function(g,p,s,col){g.fillStyle=FK.sh(col,-0.3);g.fillRect(p[0]-s*0.2,p[1]-s*0.55,s*0.4,s*0.55);g.fillStyle=col;g.fillRect(p[0]-s*0.26,p[1]-s*1.3,s*0.52,s*0.8);g.beginPath();g.arc(p[0],p[1]-s*1.5,s*0.2,0,7);g.fill();g.strokeStyle=col;g.lineWidth=s*0.14;g.lineCap='round';g.beginPath();g.moveTo(p[0]+s*0.25,p[1]-s*1.15);g.lineTo(p[0]+s*0.5,p[1]-s*1.75);g.stroke();g.fillStyle='rgba(255,255,255,.2)';g.fillRect(p[0]-s*0.26,p[1]-s*1.3,s*0.14,s*0.8);};
/* cypress / olive trees */
PH.cypress=function(g,p,h,s){FK.ln(g,p,[p[0],p[1]-s*0.5],'#4a3626',s*0.18);g.fillStyle='#3a6a3a';g.beginPath();g.moveTo(p[0],p[1]-s*h);g.quadraticCurveTo(p[0]+s*0.62,p[1]-s*h*0.55,p[0]+s*0.4,p[1]-s*0.4);g.lineTo(p[0]-s*0.4,p[1]-s*0.4);g.quadraticCurveTo(p[0]-s*0.62,p[1]-s*h*0.55,p[0],p[1]-s*h);g.fill();g.fillStyle='rgba(120,170,100,.35)';g.beginPath();g.moveTo(p[0]-s*0.05,p[1]-s*h*0.95);g.quadraticCurveTo(p[0]-s*0.45,p[1]-s*h*0.55,p[0]-s*0.3,p[1]-s*0.5);g.lineTo(p[0]-s*0.1,p[1]-s*0.5);g.closePath();g.fill();};
PH.olive=function(g,p,s){g.strokeStyle='#5a4a3a';g.lineWidth=s*0.3;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[0]-s*0.5,p[1]-s*0.8,p[0]-s*0.1,p[1]-s*1.6);g.stroke();g.beginPath();g.moveTo(p[0]-s*0.2,p[1]-s*1.0);g.quadraticCurveTo(p[0]+s*0.4,p[1]-s*1.2,p[0]+s*0.6,p[1]-s*1.7);g.lineWidth=s*0.16;g.stroke();[[-0.1,-2.0,1.0,0.55,'#7d8f68'],[0.6,-2.0,0.8,0.45,'#8a9c74'],[-0.7,-1.8,0.7,0.4,'#6d7f5a'],[0.2,-2.3,0.7,0.4,'#95a680']].forEach(([dx,dy,rx,ry,c])=>FK.ell(g,[p[0]+dx*s,p[1]+dy*s],rx*s,ry*s,c));};

/* ====================== ANCIENT GREECE: a Hadrian's-Arch gateway in pale marble, with a colonnaded attic and a pediment ====================== */
PE_SKIN.greece=function(g,I,S,o){const A=o.A,GY=-0.8,mb='#ece5d3',[mT,mL,mR]=PH.tri(mb),r=mulberry(73);
  FB.shadow(g,I,S,-7.2,7.2,GY-2.4,GY+2.8);
  const blk=(sd,ch)=>(g,W,H)=>FT_TEX.stone(g,W,H,mb,sd,ch||5.5,'rgba(100,88,64,.28)');
  /* tumbled drums and a broken column on the ground */
  const drum=(X,Y,rr,h)=>{FB.cyl(g,I,S,X,Y,rr,0,h,mb,FK.sh(mb,0.1));};
  /* ruined wall pieces, stepped and broken, either side */
  const ruin=(x0,x1,sd)=>{let X=x0,k=0;while(X<x1-0.05){const w=Math.min(0.95,x1-X),h=[1.0,2.0,1.4,2.6,1.1,1.8,0.8][(k+sd)%7];FK.box(g,I,X,X+w,GY-0.7,GY+0.7,0,h,mT,mL,mR);FK.faceY(g,I,S,X,X+w,GY+0.7,0,h,blk(sd+k,4.6),{dark:0});FK.faceX(g,I,S,X+w,GY-0.7,GY+0.7,0,h,blk(sd+k+9,4.6),{});X+=w;k++;}};
  ruin(-6.7,-3.5,2);
  /* the lower storey with its arch and engaged pilasters */
  FK.box(g,I,-3.4,3.4,GY-0.95,GY+0.95,0,5.6,mT,mL,mR);
  FK.faceY(g,I,S,-3.4,3.4,GY+0.95,0,5.6,(g,W,H)=>{FT_TEX.stone(g,W,H,mb,3,5.5,'rgba(100,88,64,.26)');const cx=W/2;
    PH.archUp(g,cx-17.5,0,35,47.5,17.5,'round');g.fillStyle='#d9d0b8';g.fill();
    PH.archUp(g,cx-16,0,32,46,16,'round');const gr=g.createLinearGradient(0,0,0,46);gr.addColorStop(0,'#3a3226');gr.addColorStop(1,'#14100a');g.fillStyle=gr;g.fill();
    g.save();PH.archUp(g,cx-16,0,32,46,16,'round');g.clip();g.restore();
    for(let k=0;k<11;k++){const a=Math.PI*(k+0.5)/11;g.strokeStyle='rgba(90,76,52,.45)';g.lineWidth=0.6;g.beginPath();g.moveTo(cx+Math.cos(a)*16.1,30+Math.sin(a)*16.1);g.lineTo(cx+Math.cos(a)*17.4,30+Math.sin(a)*17.4);g.stroke();}
    [4.2,11.6].forEach(x=>PH.pil(g,x,4.6,0,H-1,mb));[W-4.2-4.6,W-11.6-4.6].forEach(x=>PH.pil(g,x,4.6,0,H-1,mb));
    g.fillStyle='rgba(120,100,60,.08)';for(let k=0;k<30;k++)g.fillRect(r()*W,r()*H,2+r()*5,0.7);},{dark:0});
  FK.faceX(g,I,S,3.4,GY-0.95,GY+0.95,0,5.6,(g,W,H)=>{FT_TEX.stone(g,W,H,mb,5,5.5,'rgba(100,88,64,.26)');PH.pil(g,3.2,4.6,0,H-1,mb);PH.pil(g,W-7.8,4.6,0,H-1,mb);},{});
  /* entablature with a painted band and dentils */
  FK.box(g,I,-3.6,3.6,GY-1.1,GY+1.1,5.6,6.3,mT,mL,mR);
  FK.faceY(g,I,S,-3.6,3.6,GY+1.1,5.6,6.3,(g,W,H)=>{g.fillStyle=mb;g.fillRect(0,0,W,H);g.fillStyle=A;g.fillRect(0,H*0.38,W,H*0.24);for(let x=2;x<W-1;x+=3.2){g.fillStyle='#f6efe0';g.beginPath();g.arc(x,H*0.5,0.9,0,7);g.fill();}g.fillStyle='rgba(120,100,60,.4)';for(let x=0.5;x<W;x+=1.8)g.fillRect(x,H-2.2,0.9,2.2);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,H-0.7,W,0.7);},{dark:0});
  FK.faceX(g,I,S,3.6,GY-1.1,GY+1.1,5.6,6.3,(g,W,H)=>{g.fillStyle=FK.sh(mb,-0.1);g.fillRect(0,0,W,H);g.fillStyle=A;g.fillRect(0,H*0.38,W,H*0.24);},{});
  /* the upper storey: three bays between four pilasters */
  FK.box(g,I,-2.9,2.9,GY-0.8,GY+0.8,6.3,9.0,mT,mL,mR);
  FK.faceY(g,I,S,-2.9,2.9,GY+0.8,6.3,9.0,(g,W,H)=>{FT_TEX.stone(g,W,H,mb,8,5.2,'rgba(100,88,64,.26)');
    g.fillStyle='#9db8cf';g.fillRect(21.5,3,15,H-8);const sg=g.createLinearGradient(0,3,0,H-5);sg.addColorStop(0,'rgba(255,255,255,.35)');sg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sg;g.fillRect(21.5,3,15,H-8);
    [26,32].forEach(x=>{g.fillStyle='#d9d0b8';g.fillRect(x-0.8,3,1.6,H-8);g.fillStyle='#bdb49a';g.fillRect(x-1.2,H-6,2.4,1);});g.fillStyle='#d9d0b8';g.fillRect(20.7,H-6,16.6,1.3);
    [[8.3,5.0],[44.7,5.0]].forEach(([x,w])=>{g.fillStyle='#2a2418';PH.archUp(g,x,4,w,13,w/2,'round');g.fill();g.fillStyle='rgba(255,236,190,.2)';g.fillRect(x+1,4,w*0.3,10);});
    [2,15,38.5,51.5].forEach(x=>PH.pil(g,x,4.5,0,H-1,mb));},{dark:0});
  FK.faceX(g,I,S,2.9,GY-0.8,GY+0.8,6.3,9.0,(g,W,H)=>{FT_TEX.stone(g,W,H,FK.sh(mb,-0.04),9,5.2);PH.pil(g,2,4,0,H-1,mb);PH.pil(g,W-6,4,0,H-1,mb);},{});
  /* the crowning cornice and the pediment with a recessed tympanum */
  FK.box(g,I,-3.1,3.1,GY-1.0,GY+1.0,9.0,9.3,mT,mL,mR);
  FK.poly(g,[I(0,GY-1.0,9.3),I(0,GY+1.0,9.3),I(0,GY+1.0,10.7)],'#e0d8c2');
  FK.grid(g,I(0,GY-1.0,10.7),I(0,GY+1.0,10.7),I(3.1,GY+1.0,9.3),I(3.1,GY-1.0,9.3),3,6,(i,j)=>({fill:FK.sh('#d6a07a',((i*3+j*5)%4)*0.03-0.06),stroke:'rgba(80,40,20,.25)',lw:0.5}));
  FK.poly(g,[I(-3.1,GY+1.0,9.3),I(3.1,GY+1.0,9.3),I(0,GY+1.0,10.9)],mb);FK.poly(g,[I(-2.4,GY+1.02,9.4),I(2.4,GY+1.02,9.4),I(0,GY+1.02,10.55)],'#ddd4bc');FK.ln(g,I(-3.1,GY+1.04,9.3),I(0,GY+1.04,10.9),'#f6efe0',S*0.1);FK.ln(g,I(3.1,GY+1.04,9.3),I(0,GY+1.04,10.9),'#f6efe0',S*0.1);
  FK.poly(g,[I(-0.45,GY+1.03,9.9),I(0.45,GY+1.03,9.9),I(0,GY+1.03,10.35)],A);
  [-3.1,3.1].forEach(X=>{FK.ell(g,I(X,GY+0.9,9.55),S*0.3,S*0.26,FK.sh(mb,-0.05));});FK.ell(g,I(0,GY+1.0,11.1),S*0.34,S*0.3,FK.sh(mb,-0.05));
  /* ruin pieces and fallen drums on the right, a broken column on the left */
  ruin(3.5,6.7,5);
  PH.column(g,I,S,-5.0,GY+2.6,0.38,0,2.9,mb);FK.ell(g,I(-5.0,GY+2.6,2.95),S*0.45,S*0.22,'#f6efe0');
  PH.column(g,I,S,5.2,GY+2.4,0.38,0,1.5,mb);drum(4.1,GY+3.6,0.38,0.5);drum(6.0,GY+3.0,0.36,0.6);
  const lyingDrum=(X,Y)=>{const p=I(X,Y,0.34);g.fillStyle=mb;g.beginPath();g.ellipse(p[0],p[1],S*0.8,S*0.35,-0.45,0,7);g.fill();g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.ellipse(p[0],p[1]+S*0.15,S*0.8,S*0.18,-0.45,0,Math.PI);g.fill();FK.ell(g,[p[0]-S*0.55,p[1]+S*0.2],S*0.2,S*0.34,FK.sh(mb,-0.12));};lyingDrum(-3.4,GY+3.7);lyingDrum(2.2,GY+4.4);
  /* olives, cypress and a few guests */
  PH.olive(g,I(-6.3,GY+3.4,0),S*1.05);PH.olive(g,I(6.5,GY+4.2,0),S*0.9);PH.cypress(g,I(-7.1,GY+0.3,0),5.4,S*0.85);PH.cypress(g,I(6.8,GY+0.8,0),4.6,S*0.9);
  PH.guests(g,I,S,[[-0.4,GY+4.8,'#2a6fb5',null,'#e8d8a8'],[0.5,GY+5.7,'#f0f0f0',null,'#3a2a1a'],[-0.5,GY+6.5,'#c9a227'],[0.2,GY+4.0,'#a14a2a',null,'#e8d8a8'],[-0.1,GY+7.3,'#4a7a4a']]);
};

/* ====================== ANCIENT ROME: a three-arched triumphal arch, free-standing columns carrying statues, a blank-panelled attic ====================== */
PE_SKIN.rome=function(g,I,S,o){const A=o.A,GY=-0.8,mb='#e6dcc0',col='#dcd0ac',[mT,mL,mR]=PH.tri(mb),r=mulberry(79);
  FB.shadow(g,I,S,-7.4,7.4,GY-2.4,GY+3.2);
  const X0=-6.2,X1=6.2,YF=GY+1.0,ZB=7.6;
  /* main body with a triple arcade */
  FK.box(g,I,X0,X1,GY-1.0,GY+1.0,0,ZB,mT,mL,mR);
  FK.faceY(g,I,S,X0,X1,YF,0,ZB,(g,W,H)=>{FT_TEX.stone(g,W,H,mb,13,6,'rgba(100,88,64,.27)');
    const arch=(cx,w,h,rise)=>{PH.archUp(g,cx-w/2-1.6,0,w+3.2,h+1.6,rise+1.6,'round');g.fillStyle='#cfc3a0';g.fill();PH.archUp(g,cx-w/2,0,w,h,rise,'round');const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a3224');gr.addColorStop(1,'#12100a');g.fillStyle=gr;g.fill();g.save();PH.archUp(g,cx-w/2,0,w,h,rise,'round');g.clip();g.restore();
      for(let k=0;k<9;k++){const a=Math.PI*(k+0.5)/9,rr=w/2+0.9;g.strokeStyle='rgba(90,76,52,.4)';g.lineWidth=0.6;g.beginPath();g.moveTo(cx+Math.cos(a)*(w/2),h-rise+Math.sin(a)*(w/2));g.lineTo(cx+Math.cos(a)*(w/2+1.6),h-rise+Math.sin(a)*(w/2+1.6));g.stroke();}};
    arch(W/2,30,58,15);arch(20,16,38,8);arch(W-20,16,38,8);
    /* spandrel victories (round bosses) and side roundels */
    [[W/2-21,60],[W/2+21,60]].forEach(([x,y])=>{g.fillStyle='#d3c6a2';g.beginPath();g.arc(x,y,4.5,0,7);g.fill();g.fillStyle='#bfb18a';g.beginPath();g.arc(x,y,3,0,7);g.fill();});
    [20,W-20].forEach(x=>{const y=52;g.fillStyle='#cbbf9a';g.beginPath();g.arc(x,y,8.4,0,7);g.fill();g.fillStyle='#a69a78';g.beginPath();g.arc(x,y,6.6,0,7);g.fill();g.fillStyle='#d9ceac';g.beginPath();g.arc(x,y+0.8,5.6,0,7);g.fill();g.fillStyle='#8a7e62';g.fillRect(x-2.6,y-2.4,5.2,0.8);g.beginPath();g.arc(x-1,y+0.6,1.1,0,7);g.arc(x+1.6,y-0.6,1.1,0,7);g.fill();g.fillRect(x-3.4,y+1.4,6.8,0.8);});
    g.fillStyle='rgba(120,100,60,.1)';for(let k=0;k<40;k++)g.fillRect(r()*W,r()*H,2+r()*6,0.7);
    g.fillStyle='rgba(60,70,40,.12)';for(let k=0;k<12;k++)g.fillRect(r()*W,H-6*r(),3+r()*5,1);},{dark:0});
  FK.faceX(g,I,S,X1,GY-1.0,GY+1.0,0,ZB,(g,W,H)=>{FT_TEX.stone(g,W,H,mb,15,6,'rgba(100,88,64,.27)');g.fillStyle='#cfc3a0';g.beginPath();g.arc(W/2,H*0.66,8,0,7);g.fill();g.fillStyle='#a69a78';g.beginPath();g.arc(W/2,H*0.66,6.2,0,7);g.fill();g.fillStyle='#d9ceac';g.beginPath();g.arc(W/2,H*0.66,5.2,0,7);g.fill();},{});
  /* the main entablature, proud of the wall */
  FK.box(g,I,X0-0.3,X1+0.3,GY-1.3,GY+1.3,ZB-0.5,ZB+0.2,mT,mL,mR);
  FK.faceY(g,I,S,X0-0.3,X1+0.3,GY+1.3,ZB-0.5,ZB+0.2,(g,W,H)=>{g.fillStyle=mb;g.fillRect(0,0,W,H);g.fillStyle='rgba(110,92,56,.35)';for(let x=0.6;x<W;x+=2.2)g.fillRect(x,0,1,2.2);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,H-0.8,W,0.8);},{dark:0});
  FK.faceX(g,I,S,X1+0.3,GY-1.3,GY+1.3,ZB-0.5,ZB+0.2,(g,W,H)=>{g.fillStyle=FK.sh(mb,-0.1);g.fillRect(0,0,W,H);},{});
  /* the attic: a blank dedication panel in the middle, relief panels either side, pilasters between */
  const AZ0=ZB+0.2,AZ1=AZ0+2.6;
  FK.box(g,I,-5.4,5.4,GY-0.8,GY+0.8,AZ0,AZ1,mT,mL,mR);
  FK.faceY(g,I,S,-5.4,5.4,GY+0.8,AZ0,AZ1,(g,W,H)=>{FT_TEX.stone(g,W,H,mb,21,6,'rgba(100,88,64,.27)');
    g.fillStyle='#cfc3a0';g.fillRect(34,2.4,40,H-5.4);g.fillStyle='#e9e0c6';g.fillRect(35.6,4,36.8,H-8.6);g.strokeStyle='rgba(110,92,56,.35)';g.lineWidth=0.7;g.strokeRect(37,5.4,34,H-11.4);
    [[8,0],[22,1],[W-22-12,2],[W-8-12,3]].forEach(([x,k])=>{g.fillStyle='#cfc3a0';g.fillRect(x-0.8,3.2,13.6,H-6.8);g.fillStyle='#b5a884';g.fillRect(x,4,12,H-8.4);
      for(let q=0;q<5;q++){const fx=x+1.2+q*2.2,fh=3+((q+k)%3)*1.8;g.fillStyle='#e3d8b8';g.fillRect(fx,5.6,1.2,fh+2);g.beginPath();g.arc(fx+0.6,5.6+fh+2.8,0.9,0,7);g.fill();}g.fillStyle='#d3c6a2';g.fillRect(x,H-7.4,12,0.8);});
    [3.6,30.4,77.6,104.4].forEach(x=>PH.pil(g,x,3,0,H-1.6,mb));g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,H-0.8,W,0.8);},{dark:0});
  FK.faceX(g,I,S,5.4,GY-0.8,GY+0.8,AZ0,AZ1,(g,W,H)=>{FT_TEX.stone(g,W,H,FK.sh(mb,-0.05),23,6);g.fillStyle='#b5a884';g.fillRect(4,4,W-8,H-8);},{});
  FK.box(g,I,-5.6,5.6,GY-1.0,GY+1.0,AZ1,AZ1+0.35,mT,mL,mR);
  FK.faceY(g,I,S,-5.6,5.6,GY+1.0,AZ1,AZ1+0.35,(g,W,H)=>{g.fillStyle=mb;g.fillRect(0,0,W,H);g.fillStyle='rgba(110,92,56,.35)';for(let x=0.6;x<W;x+=2.2)g.fillRect(x,0,1,H*0.5);},{dark:0});
  /* four free-standing columns on plinths, each carrying an entablature block and a statue */
  [[-5.65],[-2.45],[2.45],[5.65]].sort((a,b)=>a[0]-b[0]).forEach(([X])=>{const Y=YF+0.55;
    FK.box(g,I,X-0.7,X+0.7,Y-0.7,Y+0.7,0,0.8,mT,mL,mR);FK.faceY(g,I,S,X-0.7,X+0.7,Y+0.7,0,0.8,(g,W,H)=>{FT_TEX.stone(g,W,H,mb,X*7+40,4);},{dark:0});
    PH.column(g,I,S,X,Y,0.46,0.8,ZB-0.5,col);
    FK.box(g,I,X-0.78,X+0.78,Y-0.78,Y+0.78,ZB-0.5,ZB+0.2,mT,mL,mR);FK.faceY(g,I,S,X-0.78,X+0.78,Y+0.78,ZB-0.5,ZB+0.2,(g,W,H)=>{g.fillStyle=mb;g.fillRect(0,0,W,H);g.fillStyle='rgba(110,92,56,.3)';for(let x=0.5;x<W;x+=1.7)g.fillRect(x,0,0.8,H*0.5);},{dark:0});
    FK.box(g,I,X-0.5,X+0.5,Y-0.5,Y+0.5,ZB+0.2,ZB+0.5,mT,mL,mR);PH.statue(g,I(X,Y,ZB+0.5),S*1.3,'#c9bfa0');});
  /* red banners on poles, cypress, guests */
  [-7.0,7.0].forEach((X,i)=>{PH.pole(g,I,S,X,GY+2.6,0,6.0,'#6a4528',0.1);const t=I(X,GY+2.6,6.0);FK.poly(g,[[t[0],t[1]],[t[0]+S*0.95,t[1]+S*0.1],[t[0]+S*0.95,t[1]+S*2.3],[t[0],t[1]+S*2.0]],A);FK.ln(g,[t[0],t[1]+S*0.1],[t[0]+S*0.95,t[1]+S*0.2],'#d9b24a',S*0.1);});
  PH.cypress(g,I(-7.0,GY-0.6,0),5.6,S*0.9);PH.cypress(g,I(7.1,GY-0.5,0),5.0,S*0.9);
  PH.guests(g,I,S,[[-0.4,GY+4.9,'#a02a3a',null,'#e8d8a8'],[0.5,GY+5.8,'#f0e8d0',null,'#3a2a1a'],[-0.5,GY+6.6,'#c9a227'],[0.2,GY+4.2,'#6a4a8a',null,'#e8d8a8'],[-0.1,GY+7.4,'#4a7a4a']]);
};

/* ====================== ANCIENT BABYLON: a glazed blue-brick gate with striding bulls and dragons, stepped towers and walls ====================== */
PH.bull=function(g,x,y,u,col){g.save();g.translate(x,y);g.scale(u,u);g.fillStyle=col;g.strokeStyle=col;g.lineCap='round';[0.6,1.5,4.9,5.8].forEach(lx=>g.fillRect(lx,0,0.55,2.7));g.beginPath();g.ellipse(3.3,3.6,3.1,1.5,0,0,7);g.fill();g.beginPath();g.ellipse(5.9,4.3,1.3,1.1,0,0,7);g.fill();g.beginPath();g.ellipse(7.4,4.0,1.1,0.8,-0.5,0,7);g.fill();g.lineWidth=0.38;g.beginPath();g.moveTo(7.2,4.7);g.quadraticCurveTo(7.6,5.9,8.4,5.7);g.stroke();g.beginPath();g.moveTo(0.4,4.3);g.quadraticCurveTo(-0.8,3.4,-0.3,1.8);g.stroke();g.fillStyle='#1f56a6';g.beginPath();g.arc(7.6,4.2,0.2,0,7);g.fill();g.restore();};
PH.sirrush=function(g,x,y,u,col){g.save();g.translate(x,y);g.scale(u,u);g.fillStyle=col;g.strokeStyle=col;g.lineCap='round';[5.0,5.7].forEach(lx=>g.fillRect(lx,0,0.55,2.4));[0.9,1.6].forEach(lx=>{g.fillRect(lx,0.5,0.5,2.0);g.fillRect(lx-0.4,0,1.3,0.5);});g.beginPath();g.ellipse(3.0,3.2,2.7,1.25,0,0,7);g.fill();g.lineWidth=1.0;g.beginPath();g.moveTo(5.2,3.7);g.quadraticCurveTo(6.6,4.6,6.0,7.0);g.stroke();g.beginPath();g.ellipse(6.8,7.6,1.15,0.55,-0.25,0,7);g.fill();g.lineWidth=0.3;g.beginPath();g.moveTo(6.2,8.0);g.lineTo(5.9,9.0);g.stroke();g.beginPath();g.moveTo(7.8,7.5);g.lineTo(8.6,7.1);g.moveTo(7.8,7.5);g.lineTo(8.6,7.8);g.stroke();g.lineWidth=0.5;g.beginPath();g.moveTo(0.5,3.6);g.quadraticCurveTo(-1.2,4.0,-0.7,6.6);g.stroke();g.beginPath();g.moveTo(-1.1,6.5);g.lineTo(-0.3,6.5);g.lineTo(-0.7,7.4);g.closePath();g.fill();g.fillStyle='#1f56a6';g.beginPath();g.arc(7.1,7.7,0.18,0,7);g.fill();g.restore();};
PH.lion=function(g,x,y,u,col){g.save();g.translate(x,y);g.scale(u,u);g.fillStyle=col;g.strokeStyle=col;g.lineCap='round';[0.7,1.6,4.3,5.2].forEach(lx=>g.fillRect(lx,0,0.55,2.3));g.beginPath();g.ellipse(3.0,2.9,2.7,1.05,0,0,7);g.fill();g.fillStyle=FK.sh(col,-0.25);g.beginPath();g.arc(5.9,3.9,1.35,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(6.5,3.7,0.85,0,7);g.fill();g.lineWidth=0.35;g.beginPath();g.moveTo(0.4,3.4);g.quadraticCurveTo(-0.9,4.0,-0.4,5.6);g.stroke();g.beginPath();g.arc(-0.4,5.8,0.35,0,7);g.fill();g.fillStyle='#1f56a6';g.beginPath();g.arc(6.8,3.9,0.15,0,7);g.fill();g.restore();};
PH.rosette=function(g,x,y,r,col,core){g.fillStyle=col;for(let k=0;k<8;k++){const a=k*Math.PI/4;g.beginPath();g.arc(x+Math.cos(a)*r*0.62,y+Math.sin(a)*r*0.62,r*0.36,0,7);g.fill();}g.fillStyle=core;g.beginPath();g.arc(x,y,r*0.42,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(x,y,r*0.2,0,7);g.fill();};
PE_SKIN.babylon=function(g,I,S,o){const A=o.A,GY=-0.8,blue='#1f56a6',gold='#e0a82e',cream='#f1e6c8',r=mulberry(83),[bT,bL,bR]=PH.tri(blue);
  FB.shadow(g,I,S,-7.4,7.4,GY-2.2,GY+3.0);
  const bricks=(g,W,H,sd)=>{const rr=mulberry(sd);g.fillStyle=blue;g.fillRect(0,0,W,H);const bh=3.2,bw=6.2;for(let y=0,row=0;y<H;y+=bh,row++)for(let x=-(row%2)*bw/2;x<W;x+=bw){g.fillStyle=FK.sh(blue,(rr()-0.5)*0.2);g.fillRect(x+0.3,y+0.3,bw-0.6,bh-0.6);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+0.3,y+bh-1.1,bw-0.6,0.6);}};
  const band=(g,W,y,h)=>{g.fillStyle=cream;g.fillRect(0,y,W,h);g.fillStyle='#14305f';g.fillRect(0,y,W,0.8);g.fillRect(0,y+h-0.8,W,0.8);for(let x=h*0.7;x<W-h*0.3;x+=h*1.35)PH.rosette(g,x,y+h/2,h*0.42,gold,'#17469a');};
  const plinth=(g,W)=>{g.fillStyle='#161820';g.fillRect(0,0,W,6);g.fillStyle=cream;for(let x=1;x<W;x+=3.4)g.fillRect(x,4.4,1.7,1.6);g.fillStyle=gold;g.fillRect(0,3.6,W,0.7);};
  const field=(g,W,y,h,fn)=>{g.fillStyle='#17469a';g.fillRect(2,y,W-4,h);g.strokeStyle=cream;g.lineWidth=0.7;g.strokeRect(2,y,W-4,h);fn();};
  const towerTex=(sd,sw)=>(g,W,H)=>{bricks(g,W,H,sd);plinth(g,W);const u=Math.min(2.5,(W-8)/8.6);
    field(g,W,8,18,()=>PH.sirrush(g,(W-8.6*u)/2+0.8*u,9.6,u*0.9,'#e0b04a'));band(g,W,27.6,4);field(g,W,33,18,()=>PH.bull(g,(W-8.4*u)/2+0.6*u,34.4,u*0.9,cream));band(g,W,52.6,4);field(g,W,58,18,()=>PH.sirrush(g,(W-8.6*u)/2+0.8*u,59.6,u*0.9,'#e0b04a'));band(g,W,77.6,4);
    g.fillStyle=gold;g.fillRect(0,H-9,W,0.8);for(let x=2;x<W;x+=4.2){g.fillStyle=cream;g.beginPath();g.moveTo(x,H-1);g.lineTo(x+1.4,H-7.4);g.lineTo(x+2.8,H-1);g.closePath();g.fill();}};
  const merlons=(x0,x1,y,z,n,w)=>{for(let k=0;k<n;k++){const X=x0+(x1-x0)*(k+0.5)/n;FK.box(g,I,X-w/2,X+w/2,y-0.45,y,z,z+0.7,FK.sh(blue,0.2),blue,FK.sh(blue,-0.3));FK.ln(g,I(X-w/2,y,z+0.62),I(X+w/2,y,z+0.62),gold,S*0.05);}};
  const wall=(x0,x1,sd)=>{FK.box(g,I,x0,x1,GY-0.9,GY+0.9,0,4.4,bT,bL,bR);FK.faceY(g,I,S,x0,x1,GY+0.9,0,4.4,(g,W,H)=>{bricks(g,W,H,sd);plinth(g,W);field(g,W,8,16,()=>PH.lion(g,(W-8.4)/2+0.6,9.4,1.45,'#e8d49a'));band(g,W,26.6,4);g.fillStyle=gold;g.fillRect(0,H-3,W,0.8);for(let x=1;x<W;x+=3.2){g.fillStyle=cream;g.fillRect(x,H-2.2,1.6,2.2);}},{dark:0});FK.faceX(g,I,S,x1,GY-0.9,GY+0.9,0,4.4,(g,W,H)=>{bricks(g,W,H,sd+3);plinth(g,W);band(g,W,22,4);},{});merlons(x0,x1,GY+0.9,4.4,3,0.7);};
  const tower=(X0,X1,sd)=>{FK.box(g,I,X0,X1,GY-1.4,GY+1.4,0,9.6,bT,bL,bR);FK.faceY(g,I,S,X0,X1,GY+1.4,0,9.6,towerTex(sd),{dark:0});FK.faceX(g,I,S,X1,GY-1.4,GY+1.4,0,9.6,towerTex(sd+5),{});
    FK.box(g,I,X0-0.12,X1+0.12,GY-1.52,GY+1.52,9.6,9.9,FK.sh(cream,0.05),cream,FK.sh(cream,-0.3));
    const u0=X0+0.35,u1=X1-0.35;FK.box(g,I,u0,u1,GY-1.05,GY+1.05,9.9,11.7,bT,bL,bR);FK.faceY(g,I,S,u0,u1,GY+1.05,9.9,11.7,(g,W,H)=>{bricks(g,W,H,sd+8);g.fillStyle='#17469a';g.fillRect(2,2.5,W-4,H-8);PH.rosette(g,W/2,H*0.42,3.6,gold,cream);band(g,W,H-4,4);},{dark:0});FK.faceX(g,I,S,u1,GY-1.05,GY+1.05,9.9,11.7,(g,W,H)=>{bricks(g,W,H,sd+9);band(g,W,H-4,4);},{});
    merlons(u0,u1,GY+1.05,11.7,3,0.7);FK.ln(g,I(u1,GY-1.05,12.0),I(u1,GY+1.05,12.0),'rgba(0,0,0,0)',1);};
  const palm=(X,Y,lean,h)=>{const b=I(X,Y,0),t=[b[0]+lean*S,b[1]-h*S];g.strokeStyle='#7a5a38';g.lineWidth=S*0.3;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+lean*S*0.1,b[1]-h*S*0.55,t[0],t[1]);g.stroke();for(let k=0;k<9;k++){const a=-Math.PI*0.95+k*Math.PI*1.9/8,L=S*(2.1+((k%3)*0.2));g.strokeStyle=FK.sh('#4f8a3e',k%2?0.1:-0.1);g.lineWidth=S*0.26;g.beginPath();g.moveTo(t[0],t[1]);g.quadraticCurveTo(t[0]+Math.cos(a)*L*0.6,t[1]+Math.sin(a)*L*0.6-S*0.6,t[0]+Math.cos(a)*L,t[1]+Math.sin(a)*L*0.5+S*0.8);g.stroke();}[[-0.2,0.1],[0.2,0.15]].forEach(([dx,dy])=>FK.ell(g,[t[0]+dx*S,t[1]+dy*S],S*0.2,S*0.2,'#a86a2a'));};
  palm(-7.0,GY-1.2,-0.9,5.2);palm(7.0,GY-1.6,0.9,5.4);
  wall(-7.0,-4.6,3);tower(-4.6,-1.7,5);
  /* the central gate block with its arch, archivolts and a bull frieze */
  FK.box(g,I,-1.7,1.7,GY-1.2,GY+1.2,0,7.0,bT,bL,bR);
  FK.faceY(g,I,S,-1.7,1.7,GY+1.2,0,7.0,(g,W,H)=>{bricks(g,W,H,17);const cx=W/2,w=23,h=52,rise=11.5;
    PH.archUp(g,cx-w/2-3.2,0,w+6.4,h+3.2,rise+3.2,'round');g.fillStyle=cream;g.fill();PH.archUp(g,cx-w/2-2.2,0,w+4.4,h+2.2,rise+2.2,'round');g.fillStyle='#14305f';g.fill();PH.archUp(g,cx-w/2-1.2,0,w+2.4,h+1.2,rise+1.2,'round');g.fillStyle=gold;g.fill();
    PH.archUp(g,cx-w/2,0,w,h,rise,'round');const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a2418');gr.addColorStop(1,'#0e0c08');g.fillStyle=gr;g.fill();
    g.save();PH.archUp(g,cx-w/2,0,w,h,rise,'round');g.clip();g.restore();
    for(let k=0;k<7;k++){const a=Math.PI*(k+0.5)/7;PH.rosette(g,cx+Math.cos(a)*(w/2+2.7),h-rise+Math.sin(a)*(w/2+2.7),1.15,gold,'#14305f');}
    plinth(g,W);band(g,W,55,4);[[3,0],[12.5,1],[22,2]].forEach(([x])=>{PH.bull(g,x,61,0.95,cream);});g.fillStyle=gold;g.fillRect(0,H-2.6,W,0.8);},{dark:0});
  FK.faceX(g,I,S,1.7,GY-1.2,GY+1.2,0,7.0,(g,W,H)=>{bricks(g,W,H,19);plinth(g,W);band(g,W,40,4);},{});
  FK.box(g,I,-1.85,1.85,GY-1.35,GY+1.35,7.0,7.3,FK.sh(cream,0.05),cream,FK.sh(cream,-0.3));merlons(-1.7,1.7,GY+1.2,7.3,5,0.6);
  tower(1.7,4.6,9);wall(4.6,7.0,6);
  /* braziers, gold banners, a few guests */
  [-3.0,3.0].forEach((X,i)=>{PH.pole(g,I,S,X,GY+3.6,0,1.6,'#6a4a28',0.14);const t=I(X,GY+3.6,1.7);FK.ell(g,t,S*0.5,S*0.24,'#b8742a');FK.ell(g,[t[0],t[1]-S*0.05],S*0.38,S*0.17,'#3a1a0a');});
  [-1.9,1.9].forEach(X=>{PH.pole(g,I,S,X,GY+2.0,0,4.2,'#6a4a28',0.09);const t=I(X,GY+2.0,4.2);FK.poly(g,[[t[0],t[1]],[t[0]+S*0.85,t[1]+S*0.1],[t[0]+S*0.85,t[1]+S*1.9],[t[0],t[1]+S*1.7]],gold);FK.poly(g,[[t[0]+S*0.15,t[1]+S*0.3],[t[0]+S*0.7,t[1]+S*0.35],[t[0]+S*0.7,t[1]+S*1.2],[t[0]+S*0.15,t[1]+S*1.15]],blue);});
  PH.guests(g,I,S,[[-0.4,GY+5.2,'#c9a227',null,'#f0e8d0'],[0.5,GY+6.0,'#1f56a6',null,'#3a2a1a'],[-0.5,GY+6.8,'#a02a3a'],[0.2,GY+4.6,'#f0e8d0',null,'#3a2a1a'],[-0.1,GY+7.6,'#4a7a4a']]);
};
PE_ANIM.babylon=function(g,I,S,o,t){const GY=-0.8;[-3.0,3.0].forEach((X,i)=>{const p=I(X,GY+3.6,1.7);PH.flame(g,[p[0],p[1]-S*0.08],S*0.55,t,i);});};

/* ====================== ANCIENT EGYPT: the pylon gateway of a falcon-god's temple ====================== */
PH.falcon=function(g,p,s,col){g.save();g.translate(p[0],p[1]);g.scale(s,s);const hi=FK.sh(col,0.18),gd='#d9a82a';
  g.fillStyle=col;g.beginPath();g.moveTo(-1.0,0);g.lineTo(-1.1,-2.6);g.quadraticCurveTo(-1.0,-4.4,-0.2,-5.0);g.lineTo(0.9,-5.0);g.quadraticCurveTo(1.2,-4.2,1.1,-2.6);g.lineTo(1.1,0);g.closePath();g.fill();
  g.fillStyle=hi;g.beginPath();g.moveTo(-0.9,-0.2);g.lineTo(-0.9,-2.7);g.quadraticCurveTo(-0.8,-4.0,-0.35,-4.6);g.lineTo(-0.35,-0.2);g.closePath();g.fill();
  g.fillStyle=col;g.beginPath();g.ellipse(0.2,-5.6,0.75,0.8,0,0,7);g.fill();g.beginPath();g.moveTo(0.8,-5.7);g.lineTo(1.5,-5.4);g.lineTo(0.9,-5.0);g.closePath();g.fill();
  g.fillStyle=gd;g.beginPath();g.arc(0.55,-5.7,0.14,0,7);g.fill();g.fillRect(0.05,-5.2,0.9,0.18);
  g.fillStyle='#cfc4a4';g.beginPath();g.moveTo(-0.3,-6.2);g.quadraticCurveTo(-0.6,-7.4,-0.15,-8.4);g.quadraticCurveTo(0.35,-7.4,0.6,-6.2);g.closePath();g.fill();
  g.fillStyle='#a02a2a';g.beginPath();g.moveTo(-0.55,-6.2);g.lineTo(-0.5,-7.0);g.lineTo(0.1,-6.9);g.lineTo(0.15,-6.2);g.closePath();g.fill();
  g.fillStyle=FK.sh(col,0.08);g.beginPath();g.ellipse(-0.1,-2.4,0.38,1.6,0,0,7);g.fill();
  g.restore();};
PE_SKIN.egypt=function(g,I,S,o){const A=o.A,GY=-0.8,sd='#e0c48a',[sT,sL,sR]=PH.tri(sd),gold='#d9a82a',blue='#2a5fa8',red='#b8442a',r=mulberry(91);
  FB.shadow(g,I,S,-7.4,7.4,GY-2.2,GY+3.4);
  const sand=(g,W,H,s)=>{const rr=mulberry(s);g.fillStyle=sd;g.fillRect(0,0,W,H);for(let k=0;k<W*H/14;k++){g.fillStyle=`rgba(${rr()<.5?'120,90,50':'255,240,200'},${0.05+rr()*0.07})`;g.fillRect(rr()*W,rr()*H,1+rr()*4,0.6);}for(let y=7.5;y<H;y+=7.5){g.fillStyle='rgba(110,80,40,.18)';g.fillRect(0,y,W,0.5);}};
  const reg=(g,x,y,w,h)=>{g.fillStyle='#ead2a0';g.fillRect(x,y,w,h);g.strokeStyle=red;g.lineWidth=0.7;g.strokeRect(x,y,w,h);};
  const figs=(g,x0,x1,y,h,seed)=>{const rr=mulberry(seed);for(let x=x0+2;x<x1-2;x+=h*0.55){const c=[red,blue,'#2f7a56',gold][Math.floor(rr()*4)];g.fillStyle=c;g.fillRect(x,y+h*0.42,h*0.26,h*0.5);g.fillStyle='#8a5a38';g.beginPath();g.arc(x+h*0.13,y+h*0.3,h*0.13,0,7);g.fill();g.fillStyle=c;g.fillRect(x-h*0.12,y+h*0.45,h*0.14,h*0.07);g.fillRect(x+h*0.24,y+h*0.38,h*0.2,h*0.06);if(rr()<.45){g.fillRect(x+h*0.4,y+h*0.12,h*0.05,h*0.5);}}};
  const disc=(g,cx,cy,s)=>{g.fillStyle=gold;g.beginPath();g.arc(cx,cy,s,0,7);g.fill();g.fillStyle='#b8442a';g.beginPath();g.arc(cx,cy,s*0.6,0,7);g.fill();g.fillStyle=blue;[-1,1].forEach(d=>{g.beginPath();g.moveTo(cx+d*s,cy);g.quadraticCurveTo(cx+d*s*3,cy-s*0.7,cx+d*s*5,cy+s*0.1);g.lineTo(cx+d*s*4.5,cy+s*0.7);g.quadraticCurveTo(cx+d*s*3,cy+s*0.3,cx+d*s,cy+s*0.5);g.closePath();g.fill();g.fillStyle=gold;g.beginPath();g.moveTo(cx+d*s*1.4,cy+s*0.1);g.quadraticCurveTo(cx+d*s*3,cy-s*0.3,cx+d*s*4.4,cy+s*0.25);g.lineTo(cx+d*s*4.2,cy+s*0.45);g.quadraticCurveTo(cx+d*s*3,cy+s*0.05,cx+d*s*1.4,cy+s*0.35);g.closePath();g.fill();g.fillStyle=blue;});};
  const cavetto=(X0,X1,Y0,Y1,z)=>{FK.box(g,I,X0-0.2,X1+0.2,Y0-0.2,Y1+0.2,z,z+0.35,FK.sh(sd,0.12),FK.sh(sd,0.02),FK.sh(sd,-0.25));FK.faceY(g,I,S,X0-0.2,X1+0.2,Y1+0.2,z,z+0.35,(g,W,H)=>{g.fillStyle=sd;g.fillRect(0,0,W,H);for(let x=0.6;x<W;x+=2.3){g.fillStyle=k=>0;g.fillStyle=(Math.floor(x/2.3)%2)?blue:red;g.fillRect(x,H*0.25,1.5,H*0.6);}g.fillStyle=gold;g.fillRect(0,0,W,1);},{dark:0});};
  const pylon=(X0,X1,seed,mir)=>{const Y0=GY-1.1,Y1=GY+1.1,H=10.2;
    FK.box(g,I,X0,X1,Y0,Y1,0,H,sT,sL,sR);
    FK.faceY(g,I,S,X0,X1,Y1,0,H,(g,W,Hh)=>{sand(g,W,Hh,seed);g.fillStyle='rgba(60,40,20,.22)';g.fillRect(0,0,W,2);
      reg(g,12,8,W-24,22);figs(g,12,W-12,8,22,seed);reg(g,12,36,W-24,22);
      /* falcon-god enthroned, then a king smiting */
      disc(g,W/2,46,2.6);figs(g,12,W-12,66,22,seed+4);reg(g,12,64,W-24,22);
      /* flagpole niches */
      [5,W-9].forEach(x=>{g.fillStyle='#4a3420';g.fillRect(x,Hh*0.22,4,Hh*0.55);g.fillStyle='#2a1c10';g.fillRect(x+0.6,Hh*0.22+1,2.8,Hh*0.55-2);});},{dark:0});
    FK.faceX(g,I,S,X1,Y0,Y1,0,H,(g,W,Hh)=>{sand(g,W,Hh,seed+7);reg(g,2,8,W-4,22);figs(g,2,W-2,8,22,seed+9);reg(g,2,36,W-4,22);},{});
    cavetto(X0,X1,Y0,Y1,H);
    /* flagpoles standing in the niches */
    const tw=X1-X0;[X0+0.7,X1-0.7].forEach(X=>{PH.pole(g,I,S,X,Y1-0.1,H,1.5,'#7a5a38',0.07);const t=I(X,Y1-0.1,H+1.5);FK.poly(g,[[t[0],t[1]],[t[0]+S*0.7,t[1]+S*0.2],[t[0],t[1]+S*0.65]],A);});};
  /* low enclosure walls with a cavetto top */
  const wall=(x0,x1,sdd)=>{FK.box(g,I,x0,x1,GY-0.7,GY+0.7,0,2.2,sT,sL,sR);FK.faceY(g,I,S,x0,x1,GY+0.7,0,2.2,(g,W,H)=>{sand(g,W,H,sdd);g.fillStyle=red;g.fillRect(0,H-3.4,W,1);g.fillStyle=blue;g.fillRect(0,H-2.4,W,1);},{dark:0});FK.faceX(g,I,S,x1,GY-0.7,GY+0.7,0,2.2,(g,W,H)=>sand(g,W,H,sdd+3),{});cavetto(x0,x1,GY-0.7,GY+0.7,2.2);};
  const palm=(X,Y,lean,h)=>{const b=I(X,Y,0),t=[b[0]+lean*S,b[1]-h*S];g.strokeStyle='#7a5a38';g.lineWidth=S*0.28;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+lean*S*0.1,b[1]-h*S*0.55,t[0],t[1]);g.stroke();for(let k=0;k<9;k++){const a=-Math.PI*0.95+k*Math.PI*1.9/8,L=S*(2.0+((k%3)*0.2));g.strokeStyle=FK.sh('#4f8a3e',k%2?0.1:-0.1);g.lineWidth=S*0.24;g.beginPath();g.moveTo(t[0],t[1]);g.quadraticCurveTo(t[0]+Math.cos(a)*L*0.6,t[1]+Math.sin(a)*L*0.6-S*0.6,t[0]+Math.cos(a)*L,t[1]+Math.sin(a)*L*0.5+S*0.8);g.stroke();}};
  palm(-7.2,GY-1.4,-0.8,4.6);
  wall(-7.0,-5.3,5);pylon(-5.3,-1.9,11);
  /* gate block between the pylons, with a deep doorway under the winged sun */
  FK.box(g,I,-1.9,1.9,GY-1.1,GY+1.1,0,7.0,sT,sL,sR);
  FK.faceY(g,I,S,-1.9,1.9,GY+1.1,0,7.0,(g,W,H)=>{sand(g,W,H,23);const cx=W/2;g.fillStyle='#1a1208';g.fillRect(cx-10,0,20,46);const gr=g.createLinearGradient(0,0,0,46);gr.addColorStop(0,'#2a2014');gr.addColorStop(1,'#0c0804');g.fillStyle=gr;g.fillRect(cx-10,0,20,46);
    g.fillStyle=sd;g.fillRect(cx-12,46,24,4);g.fillStyle=gold;g.fillRect(cx-12,45.5,24,0.8);g.strokeStyle='#8a5a30';g.lineWidth=1.6;g.strokeRect(cx-11,0,22,46);
    disc(g,cx,H-10,3.6);g.fillStyle=gold;for(let x=3;x<W-2;x+=3){g.fillRect(x,H-3.5,1.4,1.4);}},{dark:0});
  FK.faceX(g,I,S,1.9,GY-1.1,GY+1.1,0,7.0,(g,W,H)=>sand(g,W,H,29),{});
  cavetto(-1.9,1.9,GY-1.1,GY+1.1,7.0);
  pylon(1.9,5.3,17);wall(5.3,7.0,9);
  palm(7.1,GY-1.6,0.8,5.0);
  /* obelisks, a falcon on each side of the doorway, braziers and guests */
  const obel=(X,Y,h)=>{const w=0.42,w2=0.25;const b=[I(X-w,Y+w,0),I(X+w,Y+w,0),I(X+w,Y-w,0)],tp=[I(X-w2,Y+w2,h),I(X+w2,Y+w2,h),I(X+w2,Y-w2,h)];FK.box(g,I,X-0.6,X+0.6,Y-0.6,Y+0.6,0,0.5,FK.sh(sd,0.1),FK.sh(sd,0),FK.sh(sd,-0.2));FK.poly(g,[I(X-w,Y+w,0.5),I(X+w,Y+w,0.5),I(X+w2,Y+w2,h),I(X-w2,Y+w2,h)],FK.sh(sd,0.05));FK.poly(g,[I(X+w,Y+w,0.5),I(X+w,Y-w,0.5),I(X+w2,Y-w2,h),I(X+w2,Y+w2,h)],FK.sh(sd,-0.2));FK.poly(g,[I(X-w2,Y+w2,h),I(X+w2,Y+w2,h),I(X+w2,Y-w2,h),I(X,Y,h+0.7)],gold);FK.ln(g,I(X-w2*0.2,Y+w+0.01,1.2),I(X-w2*0.2,Y+w2+0.01,h-0.5),'rgba(110,70,30,.5)',S*0.05);};
  obel(-6.4,GY+2.4,6.0);obel(6.4,GY+2.4,6.0);
  const fal=(X,Y)=>{FK.box(g,I,X-0.55,X+0.55,Y-0.55,Y+0.55,0,0.7,FK.sh(sd,0.1),FK.sh(sd,0),FK.sh(sd,-0.2));PH.falcon(g,I(X,Y+0.1,0.7),S*0.3,'#262830');};
  fal(-2.3,GY+2.4);fal(2.3,GY+2.4);
  PH.guests(g,I,S,[[-0.3,GY+5.2,'#f0e8d0',null,'#3a2a1a'],[0.6,GY+6.1,'#1fb5a8',null,'#3a2a1a'],[-0.5,GY+7.0,'#c9a227'],[0.2,GY+4.8,'#a14a2a',null,'#3a2a1a'],[-0.1,GY+7.9,'#4a7a8a']]);
};

/* ====================== JURASSIC ISLAND: a monumental stone gate between jungle walls, flaming torches, great timber lintel ====================== */
PH.fern=function(g,p,s,seed){const rr=mulberry(seed||3);for(let k=0;k<11;k++){const a=-Math.PI*0.97+k*Math.PI*0.97*2/10*0.5+ (k>5?Math.PI*0.0:0);const ang=-Math.PI*(0.08+0.84*k/10),L=s*(1.5+rr()*0.6);g.strokeStyle=FK.sh('#3f8a3a',(rr()-0.4)*0.3);g.lineWidth=s*0.24;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[0]+Math.cos(ang)*L*0.6,p[1]+Math.sin(ang)*L*0.9,p[0]+Math.cos(ang)*L,p[1]+Math.sin(ang)*L*0.35+s*0.25);g.stroke();}};
PE_SKIN.jurassic=function(g,I,S,o){const A=o.A,GY=-0.8,rock='#8c8372',[rT,rL,rR]=PH.tri(rock),wood='#5a3b22',[wT,wL,wR]=PH.tri(wood),r=mulberry(61);
  FB.shadow(g,I,S,-7.6,7.6,GY-2.2,GY+3.0);
  const stoneTex=(sd)=>(g,W,H)=>{FT_TEX.stone(g,W,H,rock,sd,9,'rgba(30,26,20,.5)');const rr=mulberry(sd+2);g.fillStyle='rgba(60,100,40,.28)';for(let k=0;k<14;k++){const x=rr()*W;g.fillRect(x,H-rr()*H*0.35,1.2+rr()*2,H);}g.fillStyle='rgba(50,110,40,.35)';for(let k=0;k<22;k++)g.fillRect(rr()*W,rr()*H*0.5,2+rr()*5,2+rr()*3);g.fillStyle='rgba(20,16,10,.55)';g.fillRect(W*0.42,H*0.25,2.4,H*0.42);g.fillRect(W*0.62,H*0.55,2.4,H*0.3);};
  const logTex=(g,W,H)=>{g.fillStyle=FK.sh(wood,-0.2);g.fillRect(0,0,W,H);for(let x=0;x<W;x+=3.4){g.fillStyle=FK.sh(wood,(((x*7)%5)-2)*0.04);g.fillRect(x+0.2,0,3,H);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+3,0,0.4,H);}};
  /* the palisade of sharpened logs, running back on both sides */
  const palisade=(x0,x1)=>{for(let X=x0;X<x1;X+=0.62){const h=4.4+((Math.round(X*10))%5)*0.25;FB.cyl(g,I,S,X,GY+0.3,0.3,0,h,FK.sh(wood,((Math.round(X*7))%3-1)*0.06),FK.sh(wood,0.1));const t=I(X,GY+0.3,h),b=[t[0]-S*0.3,t[1]],c=[t[0]+S*0.3,t[1]];FK.poly(g,[[t[0]-S*0.3,t[1]+S*0.05],[t[0],t[1]-S*0.7],[t[0]+S*0.3,t[1]+S*0.05]],FK.sh(wood,0.14));}FK.ln(g,I(x0,GY+0.55,1.5),I(x1,GY+0.55,1.5),'#3a2614',S*0.12);FK.ln(g,I(x0,GY+0.55,3.2),I(x1,GY+0.55,3.2),'#3a2614',S*0.12);};
  const palm=(X,Y,lean,h)=>{const b=I(X,Y,0),t=[b[0]+lean*S,b[1]-h*S];g.strokeStyle='#6a4a2c';g.lineWidth=S*0.3;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+lean*S*0.1,b[1]-h*S*0.55,t[0],t[1]);g.stroke();for(let k=0;k<9;k++){const a=-Math.PI*0.95+k*Math.PI*1.9/8,L=S*(2.1+((k%3)*0.25));g.strokeStyle=FK.sh('#3f8a3a',k%2?0.12:-0.12);g.lineWidth=S*0.28;g.beginPath();g.moveTo(t[0],t[1]);g.quadraticCurveTo(t[0]+Math.cos(a)*L*0.6,t[1]+Math.sin(a)*L*0.6-S*0.6,t[0]+Math.cos(a)*L,t[1]+Math.sin(a)*L*0.5+S*0.8);g.stroke();}};
  palm(-7.3,GY-1.8,-0.9,6.2);palm(7.4,GY-2.0,0.9,6.6);
  palisade(-7.6,-5.8);
  /* one great tower, built from two stacked stone masses and a capstone */
  const tower=(X0,X1,sd)=>{
    FK.box(g,I,X0,X1,GY-1.3,GY+1.3,0,8.8,rT,rL,rR);
    FK.faceY(g,I,S,X0,X1,GY+1.3,0,8.8,stoneTex(sd),{dark:0});FK.faceX(g,I,S,X1,GY-1.3,GY+1.3,0,8.8,stoneTex(sd+7),{});
    FK.box(g,I,X0+0.2,X1-0.2,GY-1.1,GY+1.1,8.8,11.0,rT,rL,rR);
    FK.faceY(g,I,S,X0+0.2,X1-0.2,GY+1.1,8.8,11.0,stoneTex(sd+3),{dark:0});FK.faceX(g,I,S,X1-0.2,GY-1.1,GY+1.1,8.8,11.0,stoneTex(sd+9),{});
    FK.box(g,I,X0,X1,GY-1.35,GY+1.35,11.0,11.5,FK.sh(rock,0.14),FK.sh(rock,0.0),FK.sh(rock,-0.28));};
  tower(-5.6,-2.6,5);
  /* the heavy timber lintel spanning the opening */
  FK.box(g,I,-2.8,2.8,GY-0.75,GY+0.75,7.8,9.0,wT,wL,wR);FK.faceY(g,I,S,-2.8,2.8,GY+0.75,7.8,9.0,(g,W,H)=>{logTex(g,W,H);g.fillStyle='#2a2a30';for(let x=3;x<W;x+=8){g.beginPath();g.arc(x,H/2,0.9,0,7);g.fill();}g.fillStyle='rgba(30,30,36,.8)';g.fillRect(0,H*0.42,W,1.2);},{dark:0});
  FK.box(g,I,-2.8,2.8,GY-0.75,GY+0.75,9.0,9.25,FK.sh(rock,0.1),FK.sh(rock,0),FK.sh(rock,-0.25));
  tower(2.6,5.6,11);
  palisade(5.8,7.6);
  /* torches: tall bronze braziers on the towers and burning poles at the foot */
  [-4.1,4.1].forEach((X,i)=>{const b=I(X,GY+0.9,11.5);FB.cyl(g,I,S,X,GY+0.9,0.34,11.5,12.3,'#3a342c','#6a5a3c');FK.ell(g,[b[0],b[1]-S*0.85],S*0.55,S*0.25,'#2a1a10');});
  [-3.2,3.2].forEach((X,i)=>{PH.pole(g,I,S,X,GY+2.6,0,3.0,'#5a3a22',0.13);FB.cyl(g,I,S,X,GY+2.6,0.28,3.0,3.5,'#3a342c','#6a5a3c');});
  /* ferns, rocks and a few guests */
  [[-5.6,GY+2.4,1.1],[5.7,GY+2.6,1.0],[-6.5,GY+1.0,0.9],[6.8,GY+1.2,0.9],[-3.9,GY+3.3,0.8],[4.2,GY+3.6,0.8]].forEach(([X,Y,s],k)=>PH.fern(g,I(X,Y,0),S*s,k+3));
  [[-5.0,GY+3.1,0.6],[5.3,GY+3.2,0.5],[3.6,GY+4.5,0.35]].forEach(([X,Y,s])=>{const p=I(X,Y,0.2);FK.ell(g,p,S*s*1.1,S*s*0.6,FK.sh(rock,-0.1));FK.ell(g,[p[0]-S*s*0.2,p[1]-S*s*0.15],S*s*0.7,S*s*0.35,FK.sh(rock,0.12));});
  PH.guests(g,I,S,[[-0.4,GY+4.6,'#6a8a3a',null,'#3a2a1a'],[0.5,GY+5.5,'#d9c27a',null,'#3a2a1a'],[-0.5,GY+6.4,'#a14a2a'],[0.2,GY+3.9,'#3a6a8a',null,'#3a2a1a'],[-0.1,GY+7.3,'#f0f0f0']]);
};
PE_ANIM.jurassic=function(g,I,S,o,t){const GY=-0.8;[-4.1,4.1].forEach((X,i)=>{const b=I(X,GY+0.9,12.3);PH.flame(g,[b[0],b[1]-S*0.85],S*0.75,t,i);});[-3.2,3.2].forEach((X,i)=>{const b=I(X,GY+2.6,3.5);PH.flame(g,[b[0],b[1]],S*0.6,t,i+2);});};

/* ====================== JAPAN: a quiet garden under a great vermilion torii ====================== */
PE_SKIN.japan=function(g,I,S,o){const A=o.A,GY=-0.8,red='#d2391f',blk='#1c1a1a',stone='#a9a89e',r=mulberry(77);
  /* raked gravel garden: pale ground wash with concentric ripples */
  const ring=(X,Y,rad,col,lw)=>{const p=I(X,Y,0);g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.ellipse(p[0],p[1],0.99*rad*S,0.495*rad*S,0,0,7);g.stroke();};
  
  { const gp=I(0,GY+1.4,0);const gr=g.createRadialGradient(gp[0],gp[1],S*1.5,gp[0],gp[1],S*6.6);gr.addColorStop(0,'rgba(226,214,184,.55)');gr.addColorStop(0.8,'rgba(222,210,180,.5)');gr.addColorStop(1,'rgba(222,210,180,0)');g.save();g.translate(gp[0],gp[1]);g.scale(1,0.5);g.translate(-gp[0],-gp[1]);g.fillStyle=gr;g.beginPath();g.arc(gp[0],gp[1],S*6.6,0,7);g.fill();g.restore();}
  FB.shadow(g,I,S,-3.2,3.2,GY-0.6,GY+1.0);
  for(let k=0;k<7;k++)ring(-4.4,GY+3.0,0.7+k*0.38,'rgba(140,130,104,.55)',S*0.035);for(let k=0;k<6;k++)ring(4.6,GY+2.4,0.6+k*0.36,'rgba(140,130,104,.55)',S*0.035);
  const pine=(X,Y,s)=>{const b=I(X,Y,0);g.strokeStyle='#5a3e2a';g.lineWidth=S*0.3*s;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]-S*0.8*s,b[1]-S*1.5*s,b[0]+S*0.2*s,b[1]-S*3.0*s);g.stroke();[[-0.1,-1.7,1.2],[0.9,-2.5,1.1],[-0.7,-3.2,1.0],[0.3,-3.9,0.9]].forEach(([dx,dy,w],k)=>{const p=[b[0]+dx*S*s,b[1]+dy*S*s];FK.ell(g,[p[0],p[1]+S*0.12*s],S*w*s,S*0.38*s,'#1f4a30');FK.ell(g,p,S*w*s,S*0.36*s,FK.sh('#2f6a42',k%2?0.05:-0.04));FK.ell(g,[p[0]-S*0.1*s,p[1]-S*0.1*s],S*w*0.7*s,S*0.2*s,FK.sh('#4a8a58',0.05));});};
  const tree=(X,Y,s,col,col2)=>{const b=I(X,Y,0);g.strokeStyle='#5a3e2a';g.lineWidth=S*0.28*s;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+S*0.3*s,b[1]-S*1.2*s,b[0]-S*0.1*s,b[1]-S*2.2*s);g.stroke();[[0,-2.8,1.5],[-1.0,-2.3,1.1],[1.0,-2.4,1.1],[0.1,-3.5,1.0]].forEach(([dx,dy,w],k)=>{const p=[b[0]+dx*S*s,b[1]+dy*S*s];FK.ell(g,p,S*w*s,S*w*0.78*s,k%2?col:col2);});for(let k=0;k<16;k++)FK.ell(g,[b[0]+(r()-0.5)*S*3.2*s,b[1]-S*(1.8+r()*2.4)*s],S*0.1*s,S*0.07*s,FK.sh(col,0.25));};
  const lantern=(X,Y)=>{FB.cyl(g,I,S,X,Y,0.36,0,0.3,stone,FK.sh(stone,0.1));FB.cyl(g,I,S,X,Y,0.15,0.3,1.2,FK.sh(stone,-0.04),FK.sh(stone,0.08));FB.cyl(g,I,S,X,Y,0.34,1.2,1.4,stone,FK.sh(stone,0.12));FK.box(g,I,X-0.26,X+0.26,Y-0.26,Y+0.26,1.4,2.0,FK.sh(stone,0.1),stone,FK.sh(stone,-0.2));const w=I(X,Y+0.27,1.7);FK.ell(g,w,S*0.16,S*0.2,'#ffcf6a');FB.glow(g,w,S*1.1,'rgba(255,200,100,.35)');FB.cone(g,I,S,X,Y,0.55,2.0,2.6,FK.sh(stone,-0.08),0);FK.ell(g,I(X,Y,2.7),S*0.12,S*0.12,FK.sh(stone,0.1));};
  const bamboo=(x0,x1,Y)=>{for(let X=x0;X<x1;X+=0.28){const h=1.7+((Math.round(X*9))%3)*0.07;FK.ln(g,I(X,Y,0),I(X,Y,h),FK.sh('#c8b46a',((Math.round(X*5))%3-1)*0.06),S*0.11);}[0.5,1.3].forEach(z=>FK.ln(g,I(x0,Y,z),I(x1,Y,z),'#6a5a30',S*0.09));};
  pine(-6.2,GY-1.4,1.25);tree(6.4,GY-1.0,1.15,'#d2492a','#e8742e');bamboo(-6.8,-3.4,GY-1.9);bamboo(3.4,6.8,GY-1.9);
  tree(-5.4,GY+2.3,0.95,'#f3b8c8','#f8d0dc');
  /* the great torii */
  const px=2.5;
  [-px,px].forEach(X=>{FB.cyl(g,I,S,X,GY,0.5,0,0.45,'#2a2626','#403a38');});
  /* the tie beam (nuki) and a short centre strut */
  FK.box(g,I,-3.3,3.3,GY-0.2,GY+0.2,6.2,6.8,FK.sh(red,0.1),red,FK.sh(red,-0.3));
  FK.box(g,I,-0.18,0.18,GY-0.15,GY+0.15,6.8,8.4,FK.sh(red,0.1),red,FK.sh(red,-0.3));
  FK.box(g,I,-0.9,0.9,GY-0.17,GY+0.17,6.9,8.0,FK.sh('#1c1a1a',0.1),'#1c1a1a','#0e0c0c');FK.poly(g,[I(-0.7,GY+0.2,7.1),I(0.7,GY+0.2,7.1),I(0.7,GY+0.2,7.8),I(-0.7,GY+0.2,7.8)],'#2c2822');FK.ln(g,I(-0.7,GY+0.21,7.1),I(0.7,GY+0.21,7.1),'#d9a82a',S*0.04);FK.ln(g,I(-0.7,GY+0.21,7.8),I(0.7,GY+0.21,7.8),'#d9a82a',S*0.04);
  /* the second pillar, drawn after the beams (nearer) */
  FK.box(g,I,-3.3,3.3,GY-0.2,GY+0.2,8.0,8.5,FK.sh(red,0.1),red,FK.sh(red,-0.3));
  [-px,px].forEach(X=>FB.cyl(g,I,S,X,GY,0.36,0.45,9.0,red,'#e85a3a'));
  /* the sweeping kasagi: top surface, then the front face, then the end caps */
  const kz=X=>9.0+0.9*Math.pow(Math.abs(X)/4.2,2.3),N=14,xs=[];for(let k=0;k<=N;k++)xs.push(-4.2+8.4*k/N);
  for(let k=0;k<N;k++){const a=xs[k],b=xs[k+1];FK.poly(g,[I(a,GY+0.4,kz(a)+0.3),I(b,GY+0.4,kz(b)+0.3),I(b,GY-0.4,kz(b)+0.3),I(a,GY-0.4,kz(a)+0.3)],'#2a2626');}
  for(let k=0;k<N;k++){const a=xs[k],b=xs[k+1];FK.poly(g,[I(a,GY+0.4,kz(a)+0.3),I(b,GY+0.4,kz(b)+0.3),I(b,GY+0.4,kz(b)-0.35),I(a,GY+0.4,kz(a)-0.35)],k%2?red:FK.sh(red,0.03));FK.poly(g,[I(a,GY+0.4,kz(a)+0.3),I(b,GY+0.4,kz(b)+0.3),I(b,GY+0.4,kz(b)+0.12),I(a,GY+0.4,kz(a)+0.12)],'#1c1a1a');}
  FK.poly(g,[I(4.2,GY+0.4,kz(4.2)+0.3),I(4.2,GY-0.4,kz(4.2)+0.3),I(4.2,GY-0.4,kz(4.2)-0.35),I(4.2,GY+0.4,kz(4.2)-0.35)],FK.sh(red,-0.25));
  [-4.2,4.2].forEach(X=>FK.ell(g,I(X,GY+0.4,kz(X)+0.28),S*0.12,S*0.08,'#2a2626'));
  /* garden furnishings */
  lantern(-3.6,GY+2.0);lantern(3.8,GY+1.8);
  [[-1.0,GY+2.6],[0.3,GY+3.4],[-0.6,GY+4.4],[0.6,GY+5.3],[-0.2,GY+6.3]].forEach(([X,Y],k)=>FK.ell(g,I(X,Y,0.05),S*(0.38+(k%2)*0.06),S*0.2,FK.sh('#8a8a80',k%2?0.05:-0.04)));
  const wb=I(5.2,GY+3.6,0);FB.cyl(g,I,S,5.2,GY+3.6,0.5,0,0.7,FK.sh(stone,-0.05),FK.sh(stone,0.12));FK.ell(g,[wb[0],wb[1]-S*0.7],S*0.4,S*0.2,'#7ab0c8');FK.ln(g,[wb[0]-S*0.7,wb[1]-S*1.3],[wb[0]-S*0.1,wb[1]-S*0.9],'#b89a50',S*0.1);
  [[-6.6,GY+3.9,0.5],[6.4,GY+4.8,0.4],[-2.6,GY+5.2,0.3]].forEach(([X,Y,s])=>{const p=I(X,Y,0.15);FK.ell(g,p,S*s*1.2,S*s*0.6,FK.sh(stone,-0.12));FK.ell(g,[p[0]-S*s*0.2,p[1]-S*s*0.2],S*s*0.8,S*s*0.4,FK.sh(stone,0.1));});
  PH.guests(g,I,S,[[-0.4,GY+2.2,'#f0f0f0',null,'#1a1a1a'],[0.5,GY+3.8,'#5a7ab5',null,'#1a1a1a'],[-0.3,GY+5.0,'#d9809a'],[0.3,GY+6.0,'#3a3a3a',null,'#3a2a1a'],[0.0,GY+7.0,'#7a9a5a']]);
};

/* ====================== CHINA: a three-bay paifang archway of red lacquer columns, painted brackets and glazed tile roofs ====================== */
PH.shishi=function(g,p,s,col){g.save();g.translate(p[0],p[1]);g.scale(s,s);const hi=FK.sh(col,0.15),lo=FK.sh(col,-0.2);g.fillStyle=col;g.beginPath();g.moveTo(-1.3,0);g.lineTo(-1.3,-2.2);g.quadraticCurveTo(-1.3,-3.8,-0.4,-4.2);g.lineTo(0.5,-4.2);g.quadraticCurveTo(1.4,-3.6,1.3,-2.2);g.lineTo(1.3,0);g.closePath();g.fill();g.fillStyle=hi;g.beginPath();g.ellipse(0.1,-5.0,1.05,1.0,0,0,7);g.fill();g.fillStyle=lo;g.beginPath();g.ellipse(0.1,-4.2,1.25,0.45,0,0,7);g.fill();g.fillStyle=col;[-1,1].forEach(d=>{g.beginPath();g.arc(0.1+d*0.95,-5.5,0.35,0,7);g.fill();});g.fillStyle='#2a1c10';g.beginPath();g.arc(-0.25,-5.15,0.13,0,7);g.arc(0.45,-5.15,0.13,0,7);g.fill();g.fillStyle=hi;g.beginPath();g.ellipse(0.1,-1.3,0.55,0.9,0,0,7);g.fill();g.restore();};
PE_SKIN.china=function(g,I,S,o){const A=o.A,GY=-0.8,red='#c8302a',[cT,cL,cR]=PH.tri(red),gold='#e0b030',teal='#2a8a82',blue='#2a5fa8',tile='#2f8a62',r=mulberry(53);
  FB.shadow(g,I,S,-6.8,6.8,GY-1.8,GY+2.8);
  /* painted beam texture: blue-green ground, gold scrolls and lotus discs */
  const paint=(g,W,H)=>{g.fillStyle=blue;g.fillRect(0,0,W,H);g.fillStyle=teal;g.fillRect(0,H*0.62,W,H*0.38);g.fillStyle=gold;g.fillRect(0,0,W,1);g.fillRect(0,H-1,W,1);for(let x=3;x<W-1;x+=H*1.15){g.fillStyle='#f0e6c0';g.beginPath();g.arc(x,H*0.36,H*0.2,0,7);g.fill();g.fillStyle=gold;g.beginPath();g.arc(x,H*0.36,H*0.11,0,7);g.fill();g.fillStyle='#e8d890';g.fillRect(x+H*0.48,H*0.3,H*0.5,H*0.08);g.fillStyle='#f0e6c0';g.beginPath();g.arc(x+H*0.58,H*0.82,H*0.1,0,7);g.fill();}};
  const bracket=(g,W,H)=>{g.fillStyle='#1d4a80';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=2.6){g.fillStyle=(Math.floor(x/2.6)%2)?teal:'#c8302a';g.fillRect(x+0.2,H*0.12,2.1,H*0.78);g.fillStyle=gold;g.fillRect(x+0.2,H*0.12,2.1,0.8);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+2.3,0,0.3,H);}};
  /* beams and brackets */
  const beam=(x0,x1,z0,z1,tex,tn)=>{FK.box(g,I,x0,x1,GY-0.55,GY+0.55,z0,z1,cT,cL,cR);FK.faceY(g,I,S,x0,x1,GY+0.55,z0,z1,tex,{dark:0});FK.faceX(g,I,S,x1,GY-0.55,GY+0.55,z0,z1,(g,W,H)=>{g.fillStyle=blue;g.fillRect(0,0,W,H);g.fillStyle=teal;g.fillRect(0,H*0.62,W,H*0.38);g.fillStyle=gold;g.fillRect(0,0,W,1);},{});};
  /* hipped glazed roof with upturned corners; ridge runs along X */
  const roof=(x0,x1,zb,h,ov,yo)=>{const ya=GY+yo,yb=GY-yo,rx0=x0+h*0.9,rx1=x1-h*0.9,zc=zb+0.4;
    FK.poly(g,[I(x1+ov,yb,zc),I(x1+ov,ya,zc),I(rx1,GY,zb+h),I(rx1,GY,zb+h)],FK.sh(tile,-0.32));
    /* right hip slope */
    FK.poly(g,[I(x1+ov,ya,zc),I(x1+ov,yb,zc),I(rx1,GY-0.02,zb+h),I(rx1,GY+0.02,zb+h)],FK.sh(tile,-0.3));
    for(let k=1;k<6;k++){const f=k/6;FK.ln(g,I(x1+ov,ya+(yb-ya)*f,zc*(1)),I(rx1,GY,zb+h),'rgba(10,50,30,.35)',S*0.03);}
    /* front slope */
    FK.poly(g,[I(x0-ov,ya,zc),I(x1+ov,ya,zc),I(rx1,GY,zb+h),I(rx0,GY,zb+h)],tile);
    const N=Math.round((x1-x0)*3);for(let k=1;k<N;k++){const f=k/N;FK.ln(g,I(x0-ov+(x1-x0+2*ov)*f,ya,zc),I(rx0+(rx1-rx0)*f,GY,zb+h),'rgba(10,60,36,.42)',S*0.035);}
    for(let k=1;k<4;k++){const f=k/4;FK.ln(g,I(x0-ov+(rx0-x0+ov)*f,ya+(GY-ya)*f,zc+(zb+h-zc)*f),I(x1+ov+(rx1-x1-ov)*f,ya+(GY-ya)*f,zc+(zb+h-zc)*f),'rgba(10,60,36,.28)',S*0.03);}
    /* eave edge: gold-trimmed tile row with upturned corners */
    FK.ln(g,I(x0-ov-0.2,ya+0.15,zc+0.45),I(x0-ov+0.9,ya+0.1,zc-0.02),gold,S*0.09);FK.ln(g,I(x0-ov+0.9,ya+0.1,zc-0.02),I(x1+ov-0.9,ya+0.1,zc-0.02),gold,S*0.09);FK.ln(g,I(x1+ov-0.9,ya+0.1,zc-0.02),I(x1+ov+0.2,ya+0.15,zc+0.45),gold,S*0.09);
    /* ridge and its end ornaments */
    FK.ln(g,I(rx0,GY,zb+h+0.05),I(rx1,GY,zb+h+0.05),gold,S*0.16);[rx0,rx1].forEach((X,i)=>{const p=I(X,GY,zb+h+0.25);g.fillStyle=gold;g.beginPath();g.moveTo(p[0]-S*0.22*(i?-1:1),p[1]+S*0.15);g.quadraticCurveTo(p[0]-S*0.3*(i?-1:1),p[1]-S*0.55,p[0]+S*0.1*(i?-1:1),p[1]-S*0.55);g.quadraticCurveTo(p[0]+S*0.2*(i?-1:1),p[1]-S*0.2,p[0]+S*0.15*(i?-1:1),p[1]+S*0.15);g.closePath();g.fill();});
    /* under-eave brackets */
    FK.box(g,I,x0-ov+0.3,x1+ov-0.3,ya-0.4,ya-0.15,zb-0.75,zb-0.2,FK.sh('#1d4a80',0.05),'#1d4a80',FK.sh('#1d4a80',-0.3));};
  const eaveStrip=(x0,x1,zb)=>{FK.faceY(g,I,S,x0,x1,GY+0.58,zb-0.75,zb-0.1,bracket,{dark:0});};
  /* stone drum bases and four red columns: tall centre pair, lower outer pair */
  const col=(X,h)=>{FB.cyl(g,I,S,X,GY,0.62,0,0.8,'#b8b4a8','#d0ccbf');FK.box(g,I,X-0.5,X+0.5,GY-0.5,GY+0.5,0,0.18,'#d0ccbf','#b8b4a8','#8a867a');FB.cyl(g,I,S,X,GY,0.38,0.8,h,red,'#e04a3a');FK.ell(g,I(X,GY+0.3,0.9),S*0.05,S*0.05,gold);};
  col(-5.4,5.6);
  beam(-5.05,-2.15,4.8,5.6,paint);
  eaveStrip(-6.4,-1.0,6.2);roof(-6.6,-1.0,6.2,1.1,0.6,1.3);
  col(-1.8,8.0);
  beam(-1.45,1.45,7.2,8.0,paint);
  FK.faceY(g,I,S,-1.4,1.4,GY+0.3,8.0,9.0,(g,W,H)=>{g.fillStyle=gold;g.fillRect(0,0,W,H);g.fillStyle='#8a1f1a';g.fillRect(1.2,1.2,W-2.4,H-2.4);g.strokeStyle=gold;g.lineWidth=0.7;g.strokeRect(2.6,2.6,W-5.2,H-5.2);[[3.8,3.8],[W-3.8,3.8],[3.8,H-3.8],[W-3.8,H-3.8]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,1.2,0,7);g.stroke();});g.fillStyle=gold;g.beginPath();g.moveTo(W/2,H*0.2);g.lineTo(W/2+4,H/2);g.lineTo(W/2,H*0.8);g.lineTo(W/2-4,H/2);g.closePath();g.fill();g.fillStyle='#8a1f1a';g.beginPath();g.arc(W/2,H/2,1.6,0,7);g.fill();},{dark:0});
  col(1.8,8.0);
  eaveStrip(-3.2,3.2,9.8);roof(-3.4,3.4,9.8,1.5,0.7,1.5);
  beam(2.15,5.05,4.8,5.6,paint);
  col(5.4,5.6);
  eaveStrip(1.0,6.4,6.2);roof(1.0,6.6,6.2,1.1,0.6,1.3);
  /* stone lions on pedestals, red lanterns hanging from the lower roofs */
  [-3.2,3.2].forEach(X=>{FK.box(g,I,X-0.7,X+0.7,GY+2.1-0.7,GY+2.1+0.7,0,0.9,'#cfcabc','#b8b3a4','#8a867a');PH.shishi(g,I(X,GY+2.1,0.9),S*0.36,'#c6c1b2');});
  [[-3.0],[3.0]].forEach(([X])=>{const t=I(X,GY+0.9,5.2);FK.ln(g,I(X,GY+0.9,5.6),t,'#3a2a1a',S*0.04);FK.ell(g,[t[0],t[1]+S*0.55],S*0.34,S*0.5,red);FK.ell(g,[t[0],t[1]+S*0.55],S*0.34,S*0.08,gold);FK.ln(g,[t[0],t[1]+S*1.0],[t[0],t[1]+S*1.5],gold,S*0.07);FB.glow(g,[t[0],t[1]+S*0.55],S*1.2,'rgba(255,170,80,.25)');});
  /* a pair of potted peonies and a bamboo clump */
  const pot=(X,Y)=>{FB.cyl(g,I,S,X,Y,0.45,0,0.6,'#3a6aa0','#4a7ab0');for(let k=0;k<5;k++)FK.ell(g,I(X+(k-2)*0.2,Y,0.9+(k%2)*0.2),S*0.28,S*0.24,k%2?'#e88aa0':'#f0a8b8');};
  pot(-5.5,GY+2.5);pot(5.7,GY+2.4);
  [[-6.6,GY-0.6],[6.9,GY-0.9]].forEach(([X,Y])=>{for(let k=0;k<5;k++){const b=I(X+(k-2)*0.25,Y+(k%2)*0.3,0);g.strokeStyle=FK.sh('#6a9a4a',(k%3-1)*0.08);g.lineWidth=S*0.12;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(b[0]+(k-2)*S*0.12,b[1]-S*(3.2+k%3*0.4));g.stroke();for(let q=0;q<3;q++)FK.ell(g,[b[0]+(k-2)*S*0.12+S*0.3,b[1]-S*(2.4+q*0.55)],S*0.4,S*0.13,'#5a9a40');}});
  PH.guests(g,I,S,[[-0.3,GY+4.4,'#c8302a',null,'#1a1a1a'],[0.6,GY+5.3,'#e0b030',null,'#1a1a1a'],[-0.5,GY+6.2,'#2a8a82'],[0.2,GY+3.9,'#f0f0f0',null,'#1a1a1a'],[-0.1,GY+7.1,'#5a4a8a']]);
};

/* ====================== GALACTIC OUTPOST: a sun-baked adobe gate with a thick stone arch, salvaged silo tanks and vent boxes bolted overhead ====================== */
PE_SKIN.galactic=function(g,I,S,o){const A=o.A,GY=-0.8,ad='#c9a46a',[aT,aL,aR]=PH.tri(ad),cream='#dccba4',rust='#9a5a34',steel='#4a4650',teal='#3fb6b0',amber='#f2a93a',r=mulberry(97);
  FB.shadow(g,I,S,-7.4,7.4,GY-2.0,GY+3.2);
  const WX=6.6,WH=6.6;
  /* adobe plaster with weathered patches, stone courses low down and abstract glyph bands (marks only, no lettering) */
  const glyphBand=(g,x,y,w,h)=>{g.fillStyle='rgba(90,60,30,.3)';g.fillRect(x,y,w,h);g.fillStyle='rgba(240,225,185,.55)';const rr=mulberry(x*3+y);for(let k=x+1.6;k<x+w-2;k+=3.2){const t=Math.floor(rr()*2)*2;if(t===0){g.beginPath();g.arc(k+0.8,y+h/2,Math.min(1.1,h*0.25),0,7);g.fill();}else if(t===1){g.fillRect(k,y+h/2-0.4,2.2,0.8);}else{g.beginPath();g.moveTo(k,y+h-1.4);g.lineTo(k+1.1,y+1.4);g.lineTo(k+2.2,y+h-1.4);g.closePath();g.fill();}}};
  const wallTex=(sd,arch)=>(g,W,H)=>{const rr=mulberry(sd);g.fillStyle=ad;g.fillRect(0,0,W,H);for(let k=0;k<W*H/16;k++){g.fillStyle=`rgba(${rr()<.5?'120,80,40':'255,235,190'},${0.05+rr()*0.08})`;g.fillRect(rr()*W,rr()*H,2+rr()*6,1+rr()*2);}
    /* low stone courses */
    for(let y=0,row=0;y<9;y+=4.5,row++)for(let x=-(row%2)*6;x<W;x+=12){g.fillStyle=FK.sh('#b8996a',(rr()-0.5)*0.15);g.fillRect(x+0.4,y+0.4,11.2,4.1);}g.fillStyle='rgba(60,36,16,.3)';g.fillRect(0,9,W,0.7);
    /* plaster chips showing stone underneath */
    for(let k=0;k<7;k++){const x=rr()*W,y=14+rr()*H*0.6;g.fillStyle='#b09068';g.beginPath();g.moveTo(x,y);g.lineTo(x+4+rr()*5,y+rr()*2);g.lineTo(x+3+rr()*4,y+3+rr()*3);g.lineTo(x-1,y+2+rr()*3);g.closePath();g.fill();}
    for(let k=0;k<12;k++){const x=rr()*W;g.fillStyle='rgba(110,70,34,.2)';g.fillRect(x,H-rr()*H*0.5,1+rr()*1.5,rr()*H*0.5);}
    if(arch){const cx=W/2,w=46,h=42,rise=23;
      /* thick archivolt of pale cut stone, radial voussoirs */
      PH.archUp(g,cx-w/2-7,0,w+14,h+7,rise+7,'round');g.fillStyle='#e0d0a8';g.fill();
      g.save();PH.archUp(g,cx-w/2-7,0,w+14,h+7,rise+7,'round');g.clip();for(let k=0;k<17;k++){const a=Math.PI*k/16,cx0=cx,cy0=h-rise;g.strokeStyle='rgba(90,64,34,.5)';g.lineWidth=0.7;g.beginPath();g.moveTo(cx0+Math.cos(a)*(w/2),cy0+Math.sin(a)*(w/2));g.lineTo(cx0+Math.cos(a)*(w/2+7.2),cy0+Math.sin(a)*(w/2+7.2));g.stroke();}
        for(let y=0;y<h-rise;y+=5){g.strokeStyle='rgba(90,64,34,.5)';g.beginPath();g.moveTo(cx-w/2-7,y);g.lineTo(cx-w/2,y);g.moveTo(cx+w/2,y);g.lineTo(cx+w/2+7,y);g.stroke();}
        for(let k=0;k<30;k++){g.fillStyle='rgba(120,84,44,.18)';g.fillRect(rr()*W,rr()*H,2+rr()*4,1);}g.restore();
      PH.archUp(g,cx-w/2,0,w,h,rise,'round');const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#22180e');gr.addColorStop(1,'#080604');g.fillStyle=gr;g.fill();
      /* glyph bands left and right of the arch */
      glyphBand(g,5,40,24,7);glyphBand(g,W-29,40,24,7);glyphBand(g,5,30,14,5);glyphBand(g,W-19,30,14,5);
      /* a small round porthole beside the arch and a bolted plate */
      g.fillStyle='#6a5a44';g.beginPath();g.arc(cx+w/2+11,34,2.6,0,7);g.fill();g.fillStyle='#14100a';g.beginPath();g.arc(cx+w/2+11,34,1.8,0,7);g.fill();
      g.fillStyle=FK.sh(steel,0.1);g.fillRect(cx-w/2-17,58,9,6);g.fillStyle='#d8c8a0';[[cx-w/2-16,59],[cx-w/2-9.6,59],[cx-w/2-16,63],[cx-w/2-9.6,63]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,0.4,0,7);g.fill();});}};
  /* the wall with its irregular, broken top: three stepped masses */
  FK.box(g,I,-WX,WX,GY-1.3,GY+1.3,0,WH,aT,aL,aR);
  FK.faceY(g,I,S,-WX,WX,GY+1.3,0,WH,wallTex(5,true),{dark:0});FK.faceX(g,I,S,WX,GY-1.3,GY+1.3,0,WH,wallTex(8,false),{});
  /* stepped parapet blocks along the top, rounded and weathered */
  [[-6.6,-3.6,WH,WH+0.7],[-3.6,-0.4,WH,WH+0.35],[3.0,6.6,WH,WH+0.9]].forEach(([a,b,z0,z1])=>{FK.box(g,I,a,b,GY-1.3,GY+1.3,z0,z1,FK.sh(ad,0.12),ad,FK.sh(ad,-0.24));});
  /* heavy tank mounting plates under each silo */
  const plate=(X,Y,w)=>{FK.box(g,I,X-w,X+w,Y-w,Y+w,WH+0.35,WH+0.7,FK.sh(steel,0.1),steel,FK.sh(steel,-0.3));};
  /* vent boxes: dark steel with louvres, stacked on the crown */
  const vent=(X0,X1,z0,z1)=>{FK.box(g,I,X0,X1,GY-0.8,GY+0.8,z0,z1,FK.sh(steel,0.12),steel,FK.sh(steel,-0.3));FK.faceY(g,I,S,X0,X1,GY+0.8,z0,z1,(g,W,H)=>{g.fillStyle=steel;g.fillRect(0,0,W,H);for(let y=1.6;y<H-1;y+=2.1){g.fillStyle='#16141a';g.fillRect(2,y,W-4,0.9);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(2,y+0.9,W-4,0.4);}g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,H-0.7,W,0.7);},{dark:0});};
  vent(-1.5,1.3,WH+0.35,WH+1.7);vent(-0.9,0.8,WH+1.7,WH+2.3);
  /* silo tanks: cream drums with domed caps and rusted skirts */
  const tank=(X,Y,rad,z0,z1,seed,skirt)=>{const b=I(X,Y,z0),t=I(X,Y,z1),rx=0.99*rad*S,ry=0.495*rad*S;
    g.fillStyle=FK.sh(steel,-0.1);g.beginPath();g.moveTo(b[0]-rx,b[1]);g.bezierCurveTo(b[0]-rx,b[1]+S*rad*1.3,b[0]+rx,b[1]+S*rad*1.3,b[0]+rx,b[1]);g.closePath();g.fill();
    if(skirt){g.fillStyle=FK.sh(steel,0.05);g.beginPath();g.moveTo(b[0]-rx*1.04,b[1]-S*0.2);g.lineTo(b[0]+rx*1.04,b[1]-S*0.2);g.lineTo(b[0]+rx*0.9,b[1]+S*0.7);g.lineTo(b[0]-rx*0.9,b[1]+S*0.7);g.closePath();g.fill();for(let k=-3;k<=3;k++){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=S*0.03;g.beginPath();g.moveTo(b[0]+k*rx*0.3,b[1]-S*0.2);g.lineTo(b[0]+k*rx*0.27,b[1]+S*0.7);g.stroke();}}
    FB.cyl(g,I,S,X,Y,rad,z0,z1,cream,FK.sh(cream,0.1));
    const rr=mulberry(seed);g.save();g.beginPath();g.rect(b[0]-rx,t[1],rx*2,b[1]-t[1]);g.clip();for(let k=0;k<7;k++){const x=b[0]-rx*0.9+rr()*rx*1.8,len=(b[1]-t[1])*(0.2+rr()*0.5);const gr=g.createLinearGradient(0,t[1],0,t[1]+len);gr.addColorStop(0,'rgba(120,64,30,.5)');gr.addColorStop(1,'rgba(120,64,30,0)');g.fillStyle=gr;g.fillRect(x,t[1],S*0.12+rr()*S*0.16,len);}
    [0.25,0.7].forEach(f=>{const p=I(X,Y,z0+(z1-z0)*f);g.strokeStyle='rgba(90,60,40,.55)';g.lineWidth=S*0.07;g.beginPath();g.ellipse(p[0],p[1],rx,ry,0,0.05,Math.PI-0.05);g.stroke();});
    g.restore();
    /* small dark slots in the drum and a stack of rivets */
    const sl=I(X-rad*0.25,Y+rad*0.97,z0+(z1-z0)*0.5);g.fillStyle='rgba(30,20,14,.75)';g.fillRect(sl[0]-S*0.04,sl[1]-S*0.22,S*0.09,S*0.4);
    g.fillStyle=FK.sh(cream,-0.18);g.beginPath();g.moveTo(t[0]-rx,t[1]);g.bezierCurveTo(t[0]-rx,t[1]-S*rad*1.25,t[0]+rx,t[1]-S*rad*1.25,t[0]+rx,t[1]);g.ellipse(t[0],t[1],rx,ry,0,0,Math.PI,false);g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(t[0]-rx*0.3,t[1]-S*rad*0.5,rx*0.35,S*rad*0.2,-0.3,0,7);g.fill();
    FK.ell(g,[t[0],t[1]-S*rad*0.95],S*rad*0.18,S*rad*0.1,steel);};
  plate(-4.9,GY-0.2,1.25);plate(-2.9,GY+0.5,1.15);
  tank(-4.9,GY-0.2,1.1,WH+0.7,WH+3.6,4,true);
  tank(-2.9,GY+0.5,1.0,WH+0.7,WH+3.3,9,true);
  /* a rust-red pipe and a tall tank over the right shoulder */
  plate(4.6,GY+0.1,1.55);
  tank(4.6,GY+0.1,1.4,WH+0.9,WH+4.6,2,true);
  /* a louvred shutter box on the far right */
  FK.box(g,I,5.9,6.6,GY-0.9,GY+0.9,WH+0.7,WH+1.7,FK.sh('#6a2a2a',0.1),'#6a2a2a',FK.sh('#6a2a2a',-0.3));
  /* cables swagging from tanks down to the wall and arch */
  const cab=(a,b,sag,col)=>{const pa=I(a[0],a[1],a[2]),pb=I(b[0],b[1],b[2]);g.strokeStyle=col||'#1c1a20';g.lineWidth=S*0.045;g.beginPath();g.moveTo(pa[0],pa[1]);g.quadraticCurveTo((pa[0]+pb[0])/2,(pa[1]+pb[1])/2+S*sag,pb[0],pb[1]);g.stroke();};
  cab([-4.2,GY+1.4,WH+0.5],[-1.9,GY+1.4,WH+0.4],1.2);cab([-3.5,GY+1.4,WH+0.5],[0.6,GY+1.4,WH-1.0],1.8);cab([1.3,GY+1.4,WH+0.6],[4.0,GY+1.4,WH+0.4],1.0);cab([-6.0,GY+1.4,WH-0.4],[-2.6,GY+1.4,WH+0.3],1.5);cab([-3.9,GY+1.4,WH+0.3],[-3.0,GY+1.4,WH-2.4],0.9);
  /* a rust-red salvaged pipe run on the left, with a bolted elbow */
  FK.ln(g,I(-6.7,GY+1.7,0.55),I(-4.9,GY+1.7,0.55),'#7a3a26',S*0.42);FK.ln(g,I(-6.7,GY+1.7,0.7),I(-4.9,GY+1.7,0.7),'#a35a3a',S*0.14);FK.ln(g,I(-4.9,GY+1.7,0.55),I(-4.9,GY+1.7,2.5),'#7a3a26',S*0.42);FK.ln(g,I(-4.9,GY+1.7,0.55),I(-4.9,GY+1.7,2.5),'#a35a3a',S*0.14);FK.ell(g,I(-4.9,GY+1.7,0.55),S*0.28,S*0.28,'#5a2a1a');
  /* light fixtures on tall stands, a bin, crates, barrels and stools */
  [-6.1,5.9].forEach((X,i)=>{PH.pole(g,I,S,X,GY+2.9,0,3.0,'#2a262c',0.08);const t=I(X,GY+2.9,3.1);FK.box(g,I,X-0.25,X+0.25,GY+2.9-0.2,GY+2.9+0.2,3.1,3.5,FK.sh(steel,0.1),steel,FK.sh(steel,-0.3));FB.glow(g,[t[0],t[1]-S*0.2],S*1.2,'rgba(255,200,110,.3)');FK.ell(g,[t[0],t[1]-S*0.1],S*0.14,S*0.1,amber);});
  const crate=(X,Y,s,col)=>FK.box(g,I,X-s,X+s,Y-s,Y+s,0,s*1.5,FK.sh(col,0.1),col,FK.sh(col,-0.28));
  crate(-7.0,GY+0.5,0.4,FK.sh(steel,0.05));
  FB.cyl(g,I,S,5.2,GY+2.2,0.45,0,1.3,'#8a3a2a',FK.sh('#8a3a2a',0.2));FB.cyl(g,I,S,6.3,GY+1.8,0.4,0,1.0,FK.sh(steel,0.1),FK.sh(steel,0.25));
  crate(6.9,GY+0.4,0.45,FK.sh(rust,-0.05));
  [-5.2,-4.3].forEach(X=>{FK.box(g,I,X-0.32,X+0.32,GY+2.5-0.32,GY+2.5+0.32,0,0.9,FK.sh(steel,0.08),steel,FK.sh(steel,-0.28));});
  const bin=I(-3.6,GY+2.6,0);FK.box(g,I,-3.9,-3.3,GY+2.3,GY+2.9,0,1.1,'#7a8088','#5a6068','#3a4048');
  /* low desert scrub */
  [[-7.2,GY+2.2],[7.2,GY+2.6]].forEach(([X,Y])=>{const b=I(X,Y,0);for(let q=0;q<7;q++){const a=-Math.PI*(0.12+0.76*q/6);g.strokeStyle=FK.sh('#7a8a5a',(q%2)*0.1-0.05);g.lineWidth=S*0.1;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+Math.cos(a)*S*0.8,b[1]+Math.sin(a)*S*1.2,b[0]+Math.cos(a)*S*1.2,b[1]+Math.sin(a)*S*1.9);g.stroke();}});
  [[-6.3,GY+3.4,0.5],[3.8,GY+4.0,0.4],[6.9,GY+3.4,0.5]].forEach(([X,Y,s])=>{const p=I(X,Y,0.2);FK.ell(g,p,S*s*1.1,S*s*0.6,FK.sh(ad,-0.2));FK.ell(g,[p[0]-S*s*0.2,p[1]-S*s*0.15],S*s*0.7,S*s*0.35,FK.sh(ad,-0.05));});
  PH.guests(g,I,S,[[-0.4,GY+4.6,'#7a5a8a',null,'#2a1a10'],[0.5,GY+5.5,'#d9a050',null,'#3a2a1a'],[-0.5,GY+6.4,'#3fb6b0'],[0.2,GY+3.9,'#a14a2a',null,'#2a1a10'],[-0.1,GY+7.3,'#d8d0c0']]);
};


/* ===== per-land info: used by the demo and as defaults (accent = land colour, ground = the tile colour under the sprite) ===== */
const PE_INFO={
  greece:{land:'Ancient Greece',title:'The Marble Arch',accent:'#2a6fb5',ground:'#d9d0b8',desc:'A pale-marble gateway after Hadrian\'s Arch: a round arch between fluted pilasters under a painted entablature, an upper storey of three pilastered bays, a pediment with acroteria, ruined wall courses, broken columns, olives and cypress.'},
  rome:{land:'Ancient Rome',title:'The Triumphal Arch',accent:'#a02a3a',ground:'#d8cfae',desc:'A three-arched triumphal arch after the Arch of Constantine: a tall central arch and two lower side arches with roundel reliefs, four free-standing columns carrying statues, and an attic with a blank dedication panel and relief panels; banners and cypress.'},
  babylon:{land:'Ancient Babylon',title:'The Blue Glazed Gate',accent:'#e0a82e',ground:'#d8c08a',desc:'A blue glazed-brick gate with crenellated towers, rows of striding bulls and sirrush dragons in ochre relief between rosette bands, an arched passage and flanking walls with a lion procession, date palms and gold banners.'},
  egypt:{land:'Ancient Egypt',title:'The Falcon Temple Pylon',accent:'#1fb5a8',ground:'#e0cd9a',desc:'A temple pylon after the Temple of Horus: two battered towers with cavetto cornices, painted relief registers and flag-pole niches around a deep doorway under a winged sun disc, black granite falcon statues, obelisks and palms.'},
  jurassic:{land:'Jurassic Island',title:'The Great Stone Gate',accent:'#e8742e',ground:'#7a9a5a',desc:'A monumental gate of weathered, vine-draped stone: two massive towers capped with flaming braziers, a heavy timber lintel over the opening, burning torch posts, sharpened-log palisades, ferns and palms.'},
  japan:{land:'Japan',title:'The Garden Torii',accent:'#d2391f',ground:'#cfc8b0',desc:'A quiet raked-gravel garden under a great vermilion torii with a sweeping kasagi, stone lanterns, a pine, maple and cherry, a bamboo fence, stepping stones and a stone water basin.'},
  china:{land:'China',title:'The Paifang Archway',accent:'#c8302a',ground:'#cdbf9a',desc:'A traditional three-bay paifang: four red lacquer columns on stone drums, painted blue-green beams and bracket bands, a blank gold-framed plaque, glazed green tile roofs with upturned eaves, stone guardian lions and red lanterns.'},
  galactic:{land:'Galactic Outpost',title:'The Outpost Gate',accent:'#3fb6b0',ground:'#cdb08f',desc:'A sun-baked adobe gate with a thick pale-stone arch and black passage, glyph bands without lettering, salvaged cream silo tanks with domed caps and rusty skirts, louvred vent boxes, cables, pipes, crates, barrels and light stands.'},
  americana:{land:'Americana',title:'The Depot on the Hill',accent:'#c8402f',ground:'#86b867',desc:'A clapboard railroad depot perched on a grassy hill, with a brick-portal tunnel for guests to walk through the hill beneath it, a clock pavilion under a pyramid roof, a chimney puffing steam, a water tower, lamp posts, bunting and flower beds.'},
  retro_future:{land:'Retro-Future',title:'The Skypad Gateway',accent:'#ff7a3d',ground:'#cfd6dc',desc:'A googie arch of white and aqua sweeping between two tapered legs, a saucer with a glass dome on a spire above it, starburst ornaments, a lit inner seam, atomic lamp posts and planter pods, breeze-block wings with coloured portholes.'},
  tiki:{land:'Tiki',title:'The Great Tiki Gate',accent:'#e0662a',ground:'#d3be8a',desc:'A huge Polynesian gate: two towering carved tiki posts under a lashed lintel and a steep thatched roof with a carved mask, crossed spears and bargeboard horns, spear racks, flaming torches, lava rock and palms.'},
  caribbean:{land:'Caribbean',title:'The Weathered Fort Gate',accent:'#2a9d9a',ground:'#e3cf9d',desc:'A sun-bleached Spanish colonial gate arch with a curved parapet and a black pirate flag, flanked by two cracked bell towers with tiled caps and bells, peeling plaster, moss, sagging doors, cannon, barrels and palms.'},
  medieval:{land:'Medieval',title:'The Raised Portcullis Gatehouse',accent:'#c0392b',ground:'#8aa66a',desc:'Stone gatehouse with the portcullis hauled up into the arch, a lowered drawbridge over a moat, round towers under cone roofs with pennants, a machicolated parapet and heraldic banners.'},
  nordic:{land:'Nordic',title:'The Dragon Gate',accent:'#2f6f9f',ground:'#7f9a8c',desc:'A timber gate of two knotwork-carved posts under a shingled gable, with a carved dragon head rising from each end of the ridge, hung round shields and banners, palisade wings and braziers.'},
  jungle:{land:'Jungle',title:'The Corbel-Arch Gateway',accent:'#2fb59a',ground:'#4e7d3c',desc:'A Mayan stone archway: stepped pylons with carved glyph panels, a corbelled (stepped-vault) opening, a fret frieze and a roof comb with a sun disc, vines, ferns and flaming torch columns.'},
  frontier:{land:'Frontier',title:'The Log Fort Gatehouse',accent:'#b5482a',ground:'#7f8b55',desc:'Two overhanging log blockhouses with shingled hip roofs and pennants, a bridge-house over the gate, a hung plank sign, a lantern, pointed-log stockade wings, a hitching rail and barrels.'},
  classic:{land:'Classic Midway',title:'The Candy-Stripe Arch',accent:'#e23b3b',ground:'#d8c394',desc:'Striped pylons carrying a candy-striped arch with a gold star medallion and a bulb-lined edge; bunting, pennants, balloon bunches and two striped-awning ticket booths on a checkered path.'},
  alpine:{land:'Alpine',title:'The Lodge with the Tower',accent:'#c8442f',ground:'#7f9a8c',desc:'A stone-and-timber lodge with a carved balcony and a snow-laden roof weighted with stones, an attached stone tower under a steep shingled roof, a chimney with smoke, snowy firs and stacked firewood.'},
  bavarian:{land:'Bavarian',title:'The Clock-Tower Gate',accent:'#2f7fc4',ground:'#8fbf68',desc:'A half-timbered gatehouse: a central clock tower with a blue-and-white onion dome and a clock face reading ten past ten, red-tile gabled wings with a lozenge band, lozenge flags and bunting, a maypole and barrels.'},
  gothic:{land:'Gothic',title:'The Crypt Gate',accent:'#8b5cf6',ground:'#5e6a5f',desc:'A crypt facade with a violet-lit pointed portal and open iron gates, blind lancet arcades and buttresses, a tall crocketed stone spire at the centre, gargoyles, a graveyard, spiked fences, mist and bats.'},
  fiesta:{land:'Fiesta',title:'La Puerta de la Fiesta',accent:'#e8447a',ground:'#e0c097',desc:'A pink stucco bell tower with a bell in its arch and a talavera-tile dome, flanked by yellow and turquoise round-arch arcades with marigold garlands, papel picado strings and a tiled path.'},
  space:{land:'Space',title:'The Void Arch',accent:'#38d6ff',ground:'#8d95a7',desc:'A tall obsidian arch edged with a lit seam around a starfield void with a spiral galaxy, an orbit ring with two moons, floating monolith shards, a lit docking ring and low cold mist.'},
  western:{land:'Wild West',title:'The Great Rock Arch',accent:'#c9602e',ground:'#e5d2a3',desc:'A sandstone rock arch of banded strata spanning the trail between two rock pillars, a butte behind, a hung plank sign, saguaro cacti, a wagon wheel, a skull on a post and a tumbleweed in the foreground.'}
};

/* ===== API ===== */
const PE_ORDER=['medieval','nordic','jungle','frontier','classic','alpine','bavarian','gothic','fiesta','space','western','americana','retro_future','tiki','caribbean','greece','rome','babylon','egypt','jurassic','japan','china','galactic'];
const PE_ALIAS={wildwest:'western',wild_west:'western',alps:'alpine',german:'bavarian',midway:'classic',moon:'space',retro:'retro_future',retrofuture:'retro_future',jetsons:'retro_future',polynesian:'tiki',pirate:'caribbean',colonial:'caribbean',train:'americana',hellenic:'greece',athens:'greece',roman:'rome',constantine:'rome',ishtar:'babylon',mesopotamia:'babylon',horus:'egypt',pharaoh:'egypt',dino:'jurassic',jurassicpark:'jurassic',jp:'japan',torii:'japan',chinese:'china',paifang:'china',batuu:'galactic',outpost:'galactic'};
/* each skin was drawn with its gate at Y=GY; this shifts the whole entrance so the gate sits at the centre of the hex slot (a hair behind it, so the front props stay inside) */
const PE_GY={medieval:-1.2,nordic:-0.8,jungle:-0.6,frontier:-1.0,classic:-0.8,alpine:-0.6,bavarian:-0.8,gothic:-0.8,fiesta:-0.8,space:-0.4,western:-0.6,americana:-1.0,retro_future:-0.8,tiki:-0.8,caribbean:-0.8,greece:-0.8,rome:-0.8,babylon:-0.8,egypt:-0.8,jurassic:-0.8,japan:-0.8,china:-0.8,galactic:-0.8};
const PE_TFIX={medieval:1.3,nordic:0.5,jungle:0.5,frontier:1.3,classic:1.0,alpine:0.8,bavarian:1.0,gothic:0.6,fiesta:1.1,space:1.0,western:6.6,americana:0.5,retro_future:0.6,tiki:0.5,caribbean:0.7,greece:0.5,rome:0.5,babylon:0.5,egypt:0.5,jurassic:0.5,japan:0.5,china:0.5,galactic:0.5};
const PE_K=0.09; /* sprite scale: S = R * PE_K (was 0.08) */
function parkEntranceResolve(theme){const t=PE_ALIAS[theme]||theme;return PE_SKIN[t]?t:'classic';}
function parkEntranceSprite(R,theme,accent,scale){const C=parkEntranceSprite._c=parkEntranceSprite._c||{};const sc=scale||Math.max(1,Math.min(2,(typeof devicePixelRatio==='number'?devicePixelRatio:1))),A=accent||PE_INFO[theme].accent,key=[R,theme,A,sc].join('|');if(C[key])return C[key];
  const W=Math.ceil(2.1*R),H=Math.ceil(2.34*R),oy=Math.ceil(1.74*R),cv=document.createElement('canvas');cv.width=Math.ceil(W*sc);cv.height=Math.ceil(H*sc);const g=cv.getContext('2d');g.scale(sc,sc);const S=R*PE_K,cx=W/2,sy=-PE_GY[theme]-0.4,I=(X,Y,Z)=>[cx+(X-(Y+sy))*0.7*S,oy+(X+(Y+sy))*0.35*S-Z*S];
  PE_SKIN[theme](g,I,S,{A:A});if(PE_ANIM[theme])PE_ANIM[theme](g,I,S,{A:A,stat:true},PE_TFIX[theme]);return C[key]={canvas:cv,ox:W/2,oy,w:W,h:H};}
/* drawParkEntrance(ctx, cx, cy, R, {theme, accent, flip, tile, scale}): (cx,cy) = centre of the hex slot on the ground. Static: baked once and blitted. */
function drawParkEntrance(ctx,cx,cy,R,o){o=o||{};const th=parkEntranceResolve(o.theme||o.themeId),A=o.accent||PE_INFO[th].accent,s=parkEntranceSprite(R,th,A,o.scale);
  ctx.save();ctx.translate(cx,cy);if(o.flip)ctx.scale(-1,1);
  if(o.tile){ctx.beginPath();for(let k=0;k<6;k++){const a=Math.PI/180*(60*k+30);ctx[k?'lineTo':'moveTo'](R*Math.cos(a),R*Math.sin(a)*0.58);}ctx.closePath();ctx.fillStyle=typeof o.tile==='string'?o.tile:PE_INFO[th].ground;ctx.fill();}
  ctx.drawImage(s.canvas,-s.ox,-s.oy,s.w,s.h);ctx.restore();}
/* ground circles (tile-local px) the entrance covers, to keep scenery out of its way */
function parkEntranceFootprint(R){const S=R*PE_K,P=(X,Y)=>[(X-Y)*0.7*S,(X+Y)*0.35*S],c=[];for(let Y=-3;Y<=6.1;Y+=2)for(let X=-6.4;X<=6.5;X+=2.1){const p=P(X,Y);c.push({x:p[0],y:p[1],r:2.0*S});}return c;}


/* ===================== DEMO HARNESS ===================== */
const $=id=>document.getElementById(id);let DR=100;
window.drawParkEntrance = drawParkEntrance;
window.parkEntranceFootprint = parkEntranceFootprint;
return { draw: drawParkEntrance, footprint: parkEntranceFootprint };
})();
