/* Static two-hex Dark Ride and one-hex Flying Theater illustrations. */
const REGIONAL_TRACKED_RIDE_SPRITES = (() => {
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shade(hex, amt){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const f=c=>Math.round(amt<0?c*(1+amt):c+(255-c)*amt);return `rgb(${f(r)},${f(g)},${f(b)})`;}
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
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+rx*0.35,y+ry*0.25,rx*0.4,ry*0.5,0,0,7);ctx.fill();},
  /* pointed (lancet) arch outline in the X-Z plane at depth Y, centred on xc, half-width w */
  arch(x,y,u,Y,xc,w,z0,zs,zt){const I=(X,Z)=>TH.iso(x,y,u,X,Y,Z),L=[],Rr=[];for(let t=0;t<=8;t++){const s=t/8,q=1-s,
      X=q*q*(xc-w)+2*q*s*(xc-w*0.85)+s*s*xc,Z=q*q*zs+2*q*s*(zs+(zt-zs)*0.85)+s*s*zt;L.push(I(X,Z));Rr.push(I(2*xc-X,Z));}
    return [I(xc-w,z0)].concat(L,Rr.slice().reverse(),[I(xc+w,z0)]);}
};
const FD={
  proj(cx,cy,S){return(X,Y,Z)=>[cx+(X-Y)*0.7*S,cy+(X+Y)*0.35*S-Z*S];},
  poly(g,pts,fill,stroke,lw){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill();g.strokeStyle=fill;g.lineWidth=0.6;g.stroke();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();}},
  ell(g,x,y,rx,ry,fill){g.fillStyle=fill;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();},
  ln(g,a,b,col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();},
  /* art on a vertical plane: local units are TENTHS of a world unit, x along (ux,uy) to the screen-right, y up. clipPts = screen polygon */
  art(g,Pj,S,clipPts,O,ux,uy,z0,fn,Wt,Ht){const o=Pj(O[0],O[1],z0),o2=Pj(O[0]+ux/10,O[1]+uy/10,z0);g.save();g.beginPath();clipPts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();g.transform(o2[0]-o[0],o2[1]-o[1],0,-S/10,o[0],o[1]);fn(g,Wt,Ht);g.restore();},
  txt(g,str,x,y,size,col,maxW,font){g.save();g.scale(1,-1);g.font='bold '+size+'px '+(font||'Arial Black, Arial, sans-serif');g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(str,x,-y,maxW);g.restore();},
  /* box rotated by psi; draws visible faces, calls deco(face,kind) so the caller can paint on them; returns the faces */
  box(g,Pj,S,x0,y0,z0,l,w,h,psi,col,deco,o){o=o||{};const c=Math.cos(psi),s=Math.sin(psi),pts=[[-l/2,-w/2],[l/2,-w/2],[l/2,w/2],[-l/2,w/2]].map(([a,b])=>[x0+a*c-b*s,y0+a*s+b*c]),faces=[];
    for(let i=0;i<4;i++){const A=pts[i],B=pts[(i+1)%4],dx=B[0]-A[0],dy=B[1]-A[1],len=Math.hypot(dx,dy),nx=dy/len,ny=-dx/len;if(nx+ny>0.02){let ux=dx/len,uy=dy/len,O0=A;if(ux-uy<0){ux=-ux;uy=-uy;O0=B;}faces.push({i,kind:i%2===0?'long':'end',A,B,nx,ny,ux,uy,O:O0,W:len,d:(A[0]+B[0]+A[1]+B[1])/2});}}
    faces.sort((p,q)=>p.d-q.d).forEach(f=>{const amt=Math.max(-0.5,Math.min(0.3,-0.12+0.14*f.ny-0.22*f.nx)),poly=[Pj(f.A[0],f.A[1],z0),Pj(f.B[0],f.B[1],z0),Pj(f.B[0],f.B[1],z0+h),Pj(f.A[0],f.A[1],z0+h)];FD.poly(g,poly,shade(col,amt));
      if(deco)FD.art(g,Pj,S,poly,f.O,f.ux,f.uy,z0,(gg,W,H)=>deco(gg,f,W,H,amt),f.W*10,h*10);});
    if(!o.noTop)FD.poly(g,pts.map(p=>Pj(p[0],p[1],z0+h)),o.top||shade(col,0.16));return{pts,faces};}
};
/* ---------------- Dark ride ---------------- */
const DR_STYLES={haunted:{wall:'#3a3150',def:'GHOST HOUSE'},funhouse:{wall:'#f6efe0',def:'FUN HOUSE'},adventure:{wall:'#b6aa86',def:'TEMPLE RIDE'},space:{wall:'#2a3345',def:'STAR VOYAGE'}};
function drFacade(g,style,W,H,A,name){const cx=W/2;
  if(style==='haunted'){const wall='#3a3150',stone='#6a6285',dk='#0c0a14';g.fillStyle='#17122a';g.fillRect(0,0,W,H);g.fillStyle=wall;g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,H*0.62);g.lineTo(W*0.78,H*0.66);g.lineTo(W*0.62,H*0.8);g.lineTo(W*0.54,H*0.82);g.lineTo(cx,H);g.lineTo(W*0.46,H*0.82);g.lineTo(W*0.38,H*0.8);g.lineTo(W*0.22,H*0.66);g.lineTo(0,H*0.62);g.closePath();g.fill();
    g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;for(let x=W*0.05;x<W;x+=W*0.07){g.beginPath();g.moveTo(x,0);g.lineTo(x,H*0.6);g.stroke();}
    const pw=Math.min(W*0.4,48),ph=H*0.5;g.beginPath();g.moveTo(cx-pw/2,0);g.lineTo(cx-pw/2,ph*0.6);g.quadraticCurveTo(cx-pw/2,ph*0.92,cx,ph);g.quadraticCurveTo(cx+pw/2,ph*0.92,cx+pw/2,ph*0.6);g.lineTo(cx+pw/2,0);g.closePath();g.fillStyle=dk;g.fill();
    const gr=g.createRadialGradient(cx,ph*0.35,0,cx,ph*0.35,pw*0.7);gr.addColorStop(0,A);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fill();g.strokeStyle=stone;g.lineWidth=3;g.stroke();
    [[W*0.17],[W*0.83]].forEach(([x])=>{g.beginPath();g.moveTo(x-5,H*0.26);g.lineTo(x+5,H*0.26);g.lineTo(x+5,H*0.44);g.lineTo(x,H*0.52);g.lineTo(x-5,H*0.44);g.closePath();g.fillStyle='#b6f07a';g.fill();g.strokeStyle=stone;g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(x,H*0.26);g.lineTo(x,H*0.5);g.strokeStyle=dk;g.lineWidth=1;g.stroke();});
    g.fillStyle='#2a2036';g.fillRect(W*0.12,H*0.55,W*0.76,H*0.13);g.strokeStyle='#8a7a5a';g.lineWidth=2;g.strokeRect(W*0.12,H*0.55,W*0.76,H*0.13);FD.txt(g,name,cx,H*0.615,H*0.09,'#f0e6c8',W*0.72);
    g.beginPath();g.arc(cx,H*0.8,H*0.06,0,7);g.fillStyle='#b6f07a';g.fill();g.strokeStyle=stone;g.lineWidth=2;g.stroke();g.fillStyle='#0c0a14';[[-0.02],[0.02]].forEach(([d])=>{g.beginPath();g.arc(cx+d*W*1.6,H*0.81,H*0.012,0,7);g.fill();});
    g.strokeStyle='#14101e';g.lineWidth=1.5;for(let x=2;x<W;x+=6){g.beginPath();g.moveTo(x,0);g.lineTo(x,H*0.13);g.stroke();g.beginPath();g.moveTo(x-2,H*0.13);g.lineTo(x,H*0.17);g.lineTo(x+2,H*0.13);g.fillStyle='#14101e';g.fill();}
    g.strokeStyle='rgba(220,220,235,.35)';g.lineWidth=0.8;for(let k=1;k<5;k++){g.beginPath();g.moveTo(0,H*0.62);g.lineTo(W*0.2*k/4*1.4,H*(0.62-0.1*k));g.stroke();}}
  else if(style==='funhouse'){const N=Math.max(8,Math.round(W/9));for(let i=0;i<N;i++){g.fillStyle=i%2?'#f6efe0':A;g.fillRect(i*W/N,0,W/N+0.5,H);}
    g.fillStyle='#f2c230';g.fillRect(0,H*0.78,W,H*0.05);const M=Math.max(7,Math.round(W/10));for(let i=0;i<M;i++){g.beginPath();g.arc((i+0.5)*W/M,H*0.78,W/M/2,0,Math.PI);g.fillStyle=i%2?'#d9342b':'#f6efe0';g.fill();}
    [[-0.17],[0.17]].forEach(([d])=>{g.beginPath();g.arc(cx+d*W,H*0.6,H*0.075,0,7);g.fillStyle='#fff';g.fill();g.strokeStyle='#14141a';g.lineWidth=2;g.stroke();g.beginPath();g.arc(cx+d*W,H*0.6,H*0.035,0,7);g.fillStyle='#2a5fa8';g.fill();});
    g.beginPath();g.arc(cx,H*0.5,H*0.05,0,7);g.fillStyle='#d9342b';g.fill();
    const mw=Math.min(W*0.5,56),mh=H*0.42;g.beginPath();g.ellipse(cx,H*0.2,mw/2,mh/2,0,0,7);g.fillStyle='#14090c';g.fill();const gr=g.createRadialGradient(cx,H*0.2,0,cx,H*0.2,mw/2);gr.addColorStop(0,A);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fill();
    g.strokeStyle='#d9342b';g.lineWidth=5;g.beginPath();g.ellipse(cx,H*0.2,mw/2,mh/2,0,0,7);g.stroke();g.fillStyle='#fff';for(let k=-3;k<=3;k++){g.fillRect(cx+k*mw*0.13-2,H*0.2+mh/2-6,4,5);g.fillRect(cx+k*mw*0.13-2,H*0.2-mh/2+1,4,5);}
    for(let k=0;k<18;k++){const a=k/18*6.283;g.beginPath();g.arc(cx+Math.cos(a)*(mw/2+7),H*0.2+Math.sin(a)*(mh/2+7),1.8,0,7);g.fillStyle='#ffe08a';g.fill();}
    g.fillStyle='#14141a';g.fillRect(W*0.08,H*0.86,W*0.84,H*0.11);FD.txt(g,name,cx,H*0.915,H*0.08,'#ffe08a',W*0.8);
    for(let i=0;i<N;i+=2){g.beginPath();g.moveTo(i*W/N,H);g.lineTo((i+1)*W/N,H);g.lineTo((i+0.5)*W/N,H+8);g.fillStyle=i%4?'#f2c230':'#2fb5a8';g.fill();}}
  else if(style==='adventure'){const st='#b6aa86',dk='#1a140c';g.fillStyle='#7d7152';g.fillRect(0,0,W,H);g.fillStyle=st;g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,H*0.7);g.lineTo(W*0.78,H*0.7);g.lineTo(W*0.78,H*0.84);g.lineTo(W*0.62,H*0.84);g.lineTo(W*0.62,H);g.lineTo(W*0.38,H);g.lineTo(W*0.38,H*0.84);g.lineTo(W*0.22,H*0.84);g.lineTo(W*0.22,H*0.7);g.lineTo(0,H*0.7);g.closePath();g.fill();
    g.strokeStyle='rgba(60,45,20,.35)';g.lineWidth=1;for(let y=H*0.1,r=0;y<H;y+=H*0.1,r++){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();for(let x=(r%2)*W*0.06;x<W;x+=W*0.12){g.beginPath();g.moveTo(x,y-H*0.1);g.lineTo(x,y);g.stroke();}}
    const pw=Math.min(W*0.36,40),ph=H*0.42;g.fillStyle=dk;g.fillRect(cx-pw/2,0,pw,ph);g.fillStyle='#8a7e5e';g.fillRect(cx-pw/2-4,ph,pw+8,H*0.06);const gr=g.createLinearGradient(0,0,0,ph);gr.addColorStop(0,A);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(cx-pw/2,0,pw,ph);
    g.beginPath();g.arc(cx,H*0.62,H*0.105,0,7);g.fillStyle='#8f845f';g.fill();g.strokeStyle='#5a4e30';g.lineWidth=2;g.stroke();[[-1],[1]].forEach(([d])=>{g.fillStyle=A;g.fillRect(cx+d*H*0.045-2.5,H*0.635,5,5);});g.fillStyle='#3a2e18';g.fillRect(cx-H*0.05,H*0.575,H*0.1,H*0.025);
    [W*0.12,W*0.88].forEach(x=>{g.fillStyle='#6a5e40';g.fillRect(x-4,0,8,H*0.5);g.beginPath();g.moveTo(x-5,H*0.5);g.lineTo(x,H*0.64);g.lineTo(x+5,H*0.5);g.closePath();g.fillStyle='#ff9a2a';g.fill();g.beginPath();g.moveTo(x-2.5,H*0.5);g.lineTo(x,H*0.58);g.lineTo(x+2.5,H*0.5);g.fillStyle='#ffe08a';g.fill();});
    g.fillStyle='#6f664a';g.fillRect(W*0.1,H*0.77,W*0.8,H*0.1);FD.txt(g,name,cx,H*0.82,H*0.07,'#e8dcae',W*0.76);g.strokeStyle='#3f7a38';g.lineWidth=2;[0.06,0.26,0.7,0.93].forEach(f=>{g.beginPath();g.moveTo(W*f,H);g.quadraticCurveTo(W*f+6,H*0.8,W*f-3,H*0.62);g.stroke();});}
  else {const wall='#2a3345';g.fillStyle=wall;g.fillRect(0,0,W,H);g.strokeStyle='rgba(120,160,200,.2)';g.lineWidth=1;for(let y=H*0.12;y<H;y+=H*0.12){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
    g.shadowColor=A;g.shadowBlur=8;g.strokeStyle=A;g.lineWidth=2.5;g.strokeRect(3,3,W-6,H-6);g.shadowBlur=0;
    const rr=Math.min(W*0.27,H*0.26),cy=H*0.42;g.beginPath();g.arc(cx,cy,rr,0,7);const gr=g.createRadialGradient(cx,cy,0,cx,cy,rr);gr.addColorStop(0,'#05070d');gr.addColorStop(0.7,'#0a1020');gr.addColorStop(1,A);g.fillStyle=gr;g.fill();g.shadowColor=A;g.shadowBlur=10;g.strokeStyle=A;g.lineWidth=4;g.stroke();g.shadowBlur=0;
    for(let k=0;k<40;k++){const a=k*2.4,d=Math.sqrt((k+1)/40)*rr*0.85;g.beginPath();g.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,0.9,0,7);g.fillStyle='#fff';g.fill();}
    for(let k=0;k<12;k++){const a=k/12*6.283;g.beginPath();g.moveTo(cx+Math.cos(a)*(rr+3),cy+Math.sin(a)*(rr+3));g.lineTo(cx+Math.cos(a)*(rr+9),cy+Math.sin(a)*(rr+9));g.strokeStyle='#4fd8ff';g.lineWidth=2;g.stroke();}
    g.fillStyle='#0d1424';g.fillRect(W*0.08,H*0.8,W*0.84,H*0.13);g.strokeStyle='#4fd8ff';g.lineWidth=1.5;g.strokeRect(W*0.08,H*0.8,W*0.84,H*0.13);FD.txt(g,name,cx,H*0.865,H*0.08,'#8ff0ff',W*0.8);
    for(let i=0;i<5;i++){g.beginPath();g.arc(W*0.1+i*W*0.04,H*0.07,2.2,0,7);g.fillStyle=i%2?'#ff5a5a':'#5aff8a';g.fill();g.beginPath();g.arc(W*0.9-i*W*0.04,H*0.07,2.2,0,7);g.fill();}}}
function drSideFace(g,style,W,H,A){const col=DR_STYLES[style].wall;g.fillStyle=col;g.fillRect(0,0,W,H);
  if(style==='haunted'){g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;for(let x=4;x<W;x+=7){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}[W*0.3,W*0.7].forEach(x=>{g.beginPath();g.moveTo(x-5,H*0.3);g.lineTo(x+5,H*0.3);g.lineTo(x+5,H*0.62);g.lineTo(x,H*0.76);g.lineTo(x-5,H*0.62);g.closePath();g.fillStyle='#b6f07a';g.fill();g.strokeStyle='#6a6285';g.lineWidth=2;g.stroke();});}
  else if(style==='funhouse'){const N=Math.max(6,Math.round(W/9));for(let i=0;i<N;i++){g.fillStyle=i%2?'#f6efe0':A;g.fillRect(i*W/N,0,W/N+0.5,H);}[W*0.3,W*0.7].forEach(x=>{g.beginPath();g.arc(x,H*0.55,H*0.14,0,7);g.fillStyle='#ffe08a';g.fill();g.strokeStyle='#14141a';g.lineWidth=2;g.stroke();});}
  else if(style==='adventure'){g.strokeStyle='rgba(60,45,20,.35)';g.lineWidth=1;for(let y=H*0.12,r=0;y<H;y+=H*0.12,r++){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();for(let x=(r%2)*8;x<W;x+=16){g.beginPath();g.moveTo(x,y-H*0.12);g.lineTo(x,y);g.stroke();}}[W*0.3,W*0.7].forEach(x=>{g.fillStyle='#2a2216';g.fillRect(x-5,H*0.3,10,H*0.4);g.fillStyle=A;g.fillRect(x-3,H*0.38,6,H*0.2);});}
  else{g.strokeStyle='rgba(120,160,200,.2)';g.lineWidth=1;for(let y=H*0.12;y<H;y+=H*0.12){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}[W*0.25,W*0.5,W*0.75].forEach(x=>{g.beginPath();g.arc(x,H*0.55,H*0.12,0,7);g.fillStyle='#4fd8ff';g.fill();g.strokeStyle='#8aa0b8';g.lineWidth=2;g.stroke();});g.shadowColor=A;g.shadowBlur=6;g.strokeStyle=A;g.lineWidth=2;g.strokeRect(2,2,W-4,H-4);g.shadowBlur=0;}}
function drBigFace(g,W,H,A){g.fillStyle='#272b38';g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=1;for(let x=0;x<W;x+=25){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}g.fillStyle=A;g.fillRect(0,H*0.84,W,H*0.05);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,H*0.89,W,1.5);
  const dx=W*0.72;g.fillStyle='#14161e';g.fillRect(dx,0,13,H*0.42);g.fillStyle='#34d058';g.beginPath();g.arc(dx+6.5,H*0.46,2,0,7);g.fill();}
function drLayout(R,mode,dir){const side=mode==='side',S=R*0.074,psi=side?Math.PI*0.75:(dir==='NE-SW'?1.2490:0.3217),c=Math.cos(psi),s=Math.sin(psi);
  const L1=side?11:9,L2=side?21:19,Wsm=side?8:8,Wbg=side?10:9.5,Ltot=L1+L2,endVis=(c+s)>0.3,bsign=(s-c>0)?-1:1,face=endVis?'end':'long',Hs=4.6,Hf=7.2,Hb=6.0;
  return{S,psi,c,s,L1,L2,Wsm,Wbg,Ltot,face,bsign,Hs,Hf,Hb};}
function drDraw(g,cx,cy,R,o,mode){const L=drLayout(R,mode,o.dir),S=L.S,Pj=FD.proj(cx,cy,S),A=o.accent||'#f8fafc',style=DR_STYLES[o.style]?o.style:'haunted',name=(o.name||DR_STYLES[style].def).toUpperCase(),wall=DR_STYLES[style].wall,{psi,c,s}=L;
  const W2=(a,b)=>[a*c-b*s,a*s+b*c];
  /* soft shadow */g.save();g.translate(S*0.9,S*0.5);g.globalAlpha=0.22;FD.poly(g,[[-L.Ltot/2,-L.Wbg/2],[L.Ltot/2,-L.Wbg/2],[L.Ltot/2,L.Wbg/2],[-L.Ltot/2,L.Wbg/2]].map(([a,b])=>{const w=W2(a,b);return Pj(w[0],w[1],0);}),'#0c1218');g.restore();
  const aBig=-L.Ltot/2+L.L2/2,aSm=L.Ltot/2-L.L1/2,wb=W2(aBig,0),ws=W2(aSm,0);
  /* big show building */
  const big=FD.box(g,Pj,S,wb[0],wb[1],0,L.L2,L.Wbg,L.Hb,psi,'#272b38',(gg,f,W,H)=>{drBigFace(gg,W,H,A);},{top:'#3a3f4e'});
  const rr=mulberry(7);for(let k=0;k<3;k++){const a=aBig+(k-1)*L.L2*0.28,b=(k%2?-1:1)*L.Wbg*0.18,w=W2(a,b);FD.box(g,Pj,S,w[0],w[1],L.Hb,2.4,1.7,0.9,psi,'#8a93a3',null);}
  { const w=W2(aBig+L.L2*0.3,L.Wbg*0.22);const p=Pj(w[0],w[1],L.Hb+0.9);FD.ell(g,p[0],p[1],S*0.55,S*0.27,'#5d6575');FD.ln(g,Pj(w[0],w[1],L.Hb+0.9),Pj(w[0],w[1],L.Hb+2.6),'#5d6575',S*0.25);const q=Pj(w[0],w[1],L.Hb+2.7);FD.ell(g,q[0],q[1],S*0.6,S*0.3,'#8a93a3'); }
  /* entrance building: body + false-front slab carrying the themed front */
  FD.box(g,Pj,S,ws[0],ws[1],0,L.L1,L.Wsm,L.Hs,psi,wall,(gg,f,W,H)=>drSideFace(gg,style,W,H,A),{top:shade(wall,-0.35)});
  const th=0.8;let slab;if(L.face==='end'){const w=W2(L.Ltot/2-th/2,0);slab=FD.box(g,Pj,S,w[0],w[1],0,th,L.Wsm+0.6,L.Hf,psi,wall,(gg,f,W,H)=>{if(f.kind==='end')drFacade(gg,style,W,H,A,name);},{top:shade(wall,-0.45)});}
  else{const w=W2(aSm,L.bsign*(L.Wsm/2-th/2));slab=FD.box(g,Pj,S,w[0],w[1],0,L.L1+0.6,th,L.Hf,psi,wall,(gg,f,W,H)=>{if(f.kind==='long')drFacade(gg,style,W,H,A,name);},{top:shade(wall,-0.45)});}
  /* queue posts in front of the facade */
  const fo=L.face==='end'?W2(L.Ltot/2+1.3,0):W2(aSm,L.bsign*(L.Wsm/2+1.3)),fu=L.face==='end'?[-s,c]:[c,s];let pts=[];for(let k=-2;k<=2;k++){const sp=L.face==='end'?L.Wsm*0.3:L.L1*0.28,x=fo[0]+fu[0]*k*sp*0.9,y=fo[1]+fu[1]*k*sp*0.9;pts.push([x,y]);}
  pts=pts.sort((p,q)=>(p[0]+p[1])-(q[0]+q[1]));pts.forEach((p,i)=>{const b=Pj(p[0],p[1],0),t=Pj(p[0],p[1],1.0);if(i)FD.ln(g,Pj(pts[i-1][0],pts[i-1][1],0.85),Pj(p[0],p[1],0.85),A,S*0.07);FD.ln(g,b,t,'#d9b44a',S*0.1);FD.ell(g,t[0],t[1],S*0.12,S*0.12,'#f0d27a');});}
function darkRideSprite(R,mode,dir,accent,style,name,scale){darkRideSprite._c=darkRideSprite._c||{};const sc=scale||getBakeScale(),key=[mode,dir,Math.round(R*sc),R,accent,style,name,sc].join('|');if(darkRideSprite._c[key])return darkRideSprite._c[key];
  const side=mode==='side',W=Math.ceil((side?3.4:2.4)*R),H=Math.ceil((side?1.9:2.0)*R),oy=(side?1.15:1.25)*R,cv=document.createElement('canvas');cv.width=Math.ceil(W*sc);cv.height=Math.ceil(H*sc);const g=cv.getContext('2d');g.scale(sc,sc);
  drDraw(g,W/2,oy,R,{accent,style,name,dir},mode);return darkRideSprite._c[key]={canvas:cv,ox:W/2,oy,w:W,h:H};}
function drawRideActivity(ctx,cx,cy,R,options,span,yOffset){
  if(options.t==null)return;
  const phase=(options.t%2.8)/2.8,x=cx+(phase*2-1)*R*span,y=cy+R*yOffset,accent=options.accent||'#f8fafc';
  ctx.save();ctx.globalAlpha=0.78;ctx.shadowColor=accent;ctx.shadowBlur=R*0.12;ctx.fillStyle=accent;
  ctx.beginPath();ctx.ellipse(x,y,R*0.055,R*0.028,0,0,7);ctx.fill();ctx.restore();
}
function drawDarkRideSide(ctx,cx,cy,R,o){o=o||{};const s=darkRideSprite(R,'side','',o.accent||'#d9342b',o.style||'haunted',o.name||'');ctx.drawImage(s.canvas,cx-s.ox,cy-s.oy,s.w,s.h);drawRideActivity(ctx,cx,cy,R,o,0.55,0.12);}
function drawDarkRideDiag(ctx,cx,cy,R,o){o=o||{};const d=o.dir==='NE-SW'?'NE-SW':'NW-SE',s=darkRideSprite(R,'diag',d,o.accent||'#d9342b',o.style||'haunted',o.name||'');ctx.drawImage(s.canvas,cx-s.ox,cy-s.oy,s.w,s.h);drawRideActivity(ctx,cx,cy,R,o,0.35,0.12);}
function darkRideFootprint(R,mode,dir){const L=drLayout(R,mode,dir),m=dir==='NE-SW'?-1:1,c=[],S=L.S,{c:cs,s:sn}=L;const proj=(a,b)=>{const X=a*cs-b*sn,Y=a*sn+b*cs;return[(X-Y)*0.7*S,(X+Y)*0.35*S];};
  for(let a=-L.Ltot/2;a<=L.Ltot/2+0.01;a+=2.2){const b=a<-L.Ltot/2+L.L2?L.Wbg:L.Wsm,p=proj(a,0);c.push({x:p[0],y:p[1],r:S*(b*0.5+(mode==='side'?1.2:1.6))*(mode==='side'?0.75:0.8)});}
  const q=proj(L.Ltot/2+1.6,0);c.push({x:q[0],y:q[1],r:S*4.2});return{tiles:(mode==='side'?[[-0.866*R,0],[0.866*R,0]]:[[-0.433*R,-0.435*R],[0.433*R,0.435*R]]).map(h=>[h[0]*m,h[1]]),circles:c.map(k=>({x:k.x,y:k.y,r:k.r}))};}
function footprintForTile(fp,i){const t=fp.tiles[i];return fp.circles.map(c=>({x:c.x-t[0],y:c.y-t[1],r:c.r}));};
/* DRAW ORDER: a ride must paint OVER any scenery that stands behind it.
 * circles = the ride's footprint (darkRideFootprint(...).circles, or flyingTheaterFootprint(R)); (x,y) = the scenery item's ground point,
 * both in the same px space (relative to the sprite centre). Returns true only for scenery IN FRONT of the ride: draw those AFTER the ride sprite.
 * Everything else (behind or beside it) is drawn BEFORE the ride, in y order. Do not sort the ride against scenery by its centre line. */
function sceneryInFront(circles,x,y){let f=-Infinity;for(const c of circles){const dx=x-c.x;if(Math.abs(dx)<c.r)f=Math.max(f,c.y+Math.sqrt(c.r*c.r-dx*dx)/1.7);}return f>-Infinity&&y>f;};
/* ---------------- Flying theater: wide curved-roof hangar (generic, theme it with the land colour) ---------------- */
function ftDraw(g,cx,cy,R,A,name){const S=R*0.08,Pj=FD.proj(cx,cy,S),I=Pj,hx=4.8,y0=-3.2,y1=2.4,wh=2.8,ab=3.3,N=28,A2=shade(A,-0.28),wallC='#aebacb';
  g.save();g.translate(S*0.7,S*0.45);g.globalAlpha=0.22;FD.poly(g,[I(-hx-0.4,y0-0.4,0),I(hx+0.4,y0-0.4,0),I(hx+0.4,3.7,0),I(-hx-0.4,3.7,0)],'#0c1218');g.restore();
  /* forecourt: plain paving with land-colour borders */
  FD.poly(g,[I(-hx-0.4,y1,0.02),I(hx+0.4,y1,0.02),I(hx+0.4,3.6,0.02),I(-hx-0.4,3.6,0.02)],'#b9c0cc');FD.poly(g,[I(-hx-0.4,3.3,0.03),I(hx+0.4,3.3,0.03),I(hx+0.4,3.6,0.03),I(-hx-0.4,3.6,0.03)],A);FD.poly(g,[I(-3.4,y1+0.25,0.03),I(3.4,y1+0.25,0.03),I(3.4,y1+0.55,0.03),I(-3.4,y1+0.55,0.03)],A2);
  /* +X side wall */
  const sideP=[I(hx,y1,0),I(hx,y0,0),I(hx,y0,wh),I(hx,y1,wh)];FD.poly(g,sideP,wallC);FD.art(g,Pj,S,sideP,[hx,y1],0,-1,0,(gg,W,H)=>{gg.fillStyle=wallC;gg.fillRect(0,0,W,H);gg.strokeStyle='rgba(40,55,80,.26)';gg.lineWidth=1;for(let x=0;x<W;x+=3){gg.beginPath();gg.moveTo(x,0);gg.lineTo(x,H);gg.stroke();}
    gg.fillStyle=A;gg.fillRect(0,0,W,6);gg.fillStyle=A2;gg.fillRect(0,H-4,W,4);for(let k=0;k<5;k++){const x=19+k*7.4;gg.fillStyle='#cfe9ff';gg.fillRect(x,12,5,6);gg.strokeStyle='#44546a';gg.lineWidth=1;gg.strokeRect(x,12,5,6);}gg.fillStyle='#3d4a5e';gg.fillRect(5,6,8,14);gg.fillStyle=A;gg.fillRect(4,20,10,1.6);},(y1-y0)*10,wh*10);
  /* barrel roof, far side first; a wide land-colour band runs along the crown */
  const ring=t=>[hx*Math.cos(t),wh+ab*Math.sin(t)];for(let k=0;k<N;k++){const t0=Math.PI-k/N*Math.PI,t1=Math.PI-(k+1)/N*Math.PI,p0=ring(t0),p1=ring(t1),tm=(t0+t1)/2,amt=0.2*Math.sin(tm)-0.28*Math.max(0,Math.cos(tm))+0.02,band=(k>=10&&k<=17)||k===4||k===23;
    FD.poly(g,[I(p0[0],y0,p0[1]),I(p0[0],y1,p0[1]),I(p1[0],y1,p1[1]),I(p1[0],y0,p1[1])],shade(band?(k>=10&&k<=17?A:A2.startsWith('#')?A2:A):'#8f9db2',band?amt:amt));}
  for(let y=y0+0.4;y<y1;y+=0.8){g.beginPath();for(let k=0;k<=N;k++){const q=ring(Math.PI-k/N*Math.PI),pt=I(q[0],y,q[1]);k?g.lineTo(pt[0],pt[1]):g.moveTo(pt[0],pt[1]);}g.strokeStyle='rgba(30,45,70,.3)';g.lineWidth=S*0.05;g.stroke();}
  g.beginPath();for(let k=0;k<=N;k++){const q=ring(Math.PI-k/N*Math.PI),pt=I(q[0],y1,q[1]);k?g.lineTo(pt[0],pt[1]):g.moveTo(pt[0],pt[1]);}g.strokeStyle=A2;g.lineWidth=S*0.26;g.stroke();
  for(let k=0;k<3;k++){const v=I(0.2,y0+1.2+k*1.9,wh+ab+0.05);FD.ell(g,v[0],v[1],S*0.45,S*0.22,'#5d6a80');FD.ell(g,v[0],v[1]-S*0.18,S*0.34,S*0.16,'#7d8aa0');}
  /* front arched face: big land-colour tympanum, wide door with land-colour sliding leaves, a blank sign (or your text) */
  const arch=[I(-hx,y1,0),I(hx,y1,0),I(hx,y1,wh)];for(let k=0;k<=N;k++){const q=ring(k/N*Math.PI);arch.push(I(q[0],y1,q[1]));}arch.push(I(-hx,y1,wh));
  FD.poly(g,arch,wallC);FD.art(g,Pj,S,arch,[-hx,y1],1,0,0,(gg,W,H)=>{gg.fillStyle=wallC;gg.fillRect(0,0,W,H);
    gg.fillStyle=A;gg.beginPath();gg.moveTo(5,36);gg.lineTo(W-5,36);for(let k=0;k<=24;k++){const t=k/24*Math.PI;gg.lineTo(W/2+(W/2-5)*Math.cos(t),wh*10+(H-wh*10-5)*Math.sin(t));}gg.closePath();gg.fill();
    gg.fillStyle=A2;gg.beginPath();gg.moveTo(W/2-15,36);gg.lineTo(W/2+15,36);gg.lineTo(W/2+10,H-14);gg.lineTo(W/2-10,H-14);gg.closePath();gg.fill();
    gg.strokeStyle='rgba(30,45,70,.22)';gg.lineWidth=1;for(let x=0;x<W;x+=3){gg.beginPath();gg.moveTo(x,0);gg.lineTo(x,H);gg.stroke();}
    const dw=56,dx=(W-dw)/2,dh=33;gg.fillStyle='#0c1118';gg.fillRect(dx,0,dw,dh);const gr=gg.createLinearGradient(0,0,0,dh);gr.addColorStop(0,A);gr.addColorStop(1,'rgba(0,0,0,0)');gg.fillStyle=gr;gg.fillRect(dx,0,dw,dh);gg.fillStyle='rgba(255,255,255,.14)';gg.beginPath();gg.ellipse(W/2,dh*0.55,dw*0.34,dh*0.3,0,0,7);gg.fill();
    gg.fillStyle=A;gg.fillRect(dx-14,0,14,dh+1);gg.fillRect(dx+dw,0,14,dh+1);gg.strokeStyle=A2;gg.lineWidth=1.2;for(let k=1;k<7;k++){gg.beginPath();gg.moveTo(dx-14+k*2,0);gg.lineTo(dx-14+k*2,dh);gg.stroke();gg.beginPath();gg.moveTo(dx+dw+k*2,0);gg.lineTo(dx+dw+k*2,dh);gg.stroke();}
    for(let x=dx;x<dx+dw;x+=7){gg.fillStyle=((x-dx)/7)%2?'#14141a':'#f6efe0';gg.beginPath();gg.moveTo(x,0);gg.lineTo(x+7,0);gg.lineTo(x+10,3);gg.lineTo(x+3,3);gg.closePath();gg.fill();}
    const pw=dw*0.86,px=(W-pw)/2;gg.fillStyle='#121a26';gg.fillRect(px,38.5,pw,10);gg.strokeStyle='#f6efe0';gg.lineWidth=1.2;gg.strokeRect(px,38.5,pw,10);
    if(name)FD.txt(gg,name,W/2,43.5,5.6,'#f2f6fb',pw*0.92);else{for(let k=0;k<9;k++){gg.fillStyle=k%2?'#f6efe0':A;gg.fillRect(px+3+k*(pw-6)/9,41,(pw-6)/9-1.6,5);}}
    for(let k=0;k<=22;k++){const t=k/22*Math.PI,x=W/2+(W/2-2.4)*Math.cos(t),y=wh*10+(H-wh*10-2.4)*Math.sin(t);if(y<8)continue;gg.beginPath();gg.arc(x,y,1.25,0,7);gg.fillStyle='#fff3b0';gg.fill();}},hx*20,(wh+ab)*10);}
/* ground circles (tile-local px) for placeThemeAssets(..., {avoid: flyingTheaterFootprint(R)}) */
function flyingTheaterFootprint(R){const u=R*0.08,P=(X,Y)=>[(X-Y)*0.7*u,(X+Y)*0.35*u],c=[];for(let Y=-2.8;Y<=2.2;Y+=1.5)[-3.6,-1.2,1.2,3.6].forEach(X=>{const p=P(X,Y);c.push({x:p[0],y:p[1],r:2.3*u});});[-4,-1.4,1.4,4].forEach(X=>{const p=P(X,3.1);c.push({x:p[0],y:p[1],r:1.9*u});});return c;}
function flyingTheaterSprite(R,accent,name,scale){flyingTheaterSprite._c=flyingTheaterSprite._c||{};const sc=scale||getBakeScale(),key=[Math.round(R*sc),R,accent,name,sc].join('|');if(flyingTheaterSprite._c[key])return flyingTheaterSprite._c[key];
  const W=Math.ceil(1.8*R),H=Math.ceil(1.6*R),oy=1.05*R,cv=document.createElement('canvas');cv.width=Math.ceil(W*sc);cv.height=Math.ceil(H*sc);const g=cv.getContext('2d');g.scale(sc,sc);ftDraw(g,W/2,oy,R,accent,name);return flyingTheaterSprite._c[key]={canvas:cv,ox:W/2,oy,w:W,h:H};}
function drawFlyingTheater(ctx,cx,cy,R,o){o=o||{};const s=flyingTheaterSprite(R,o.accent||'#38bdf8',o.name||'');ctx.drawImage(s.canvas,cx-s.ox,cy-s.oy,s.w,s.h);drawRideActivity(ctx,cx,cy,R,o,0.24,0.16);}
/* ===== END FLYING THEATER + DARK RIDE ===== */


return { drawDarkRideSide, drawDarkRideDiag, drawFlyingTheater, darkRideFootprint, flyingTheaterFootprint, sceneryInFront, footprintForTile };
})();
window.drawDarkRideSide = REGIONAL_TRACKED_RIDE_SPRITES.drawDarkRideSide;
window.drawDarkRideDiag = REGIONAL_TRACKED_RIDE_SPRITES.drawDarkRideDiag;
window.drawFlyingTheater = REGIONAL_TRACKED_RIDE_SPRITES.drawFlyingTheater;

/* ===== FLYING THEATER SKINS V10 ===== */
const FLYING_THEATER_PACK_V10 = (() => {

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


/* ====================== 0. UNTHEMED: modern flight-simulation hall (accent = land colour) ====================== */
FT_SKIN.standard=function(g,I,S,o){const A=o.A,A2=FK.sh(A,-0.32),r=mulberry(11),wallL='#cfd5df',wallR='#b2bac8',top='#e6eaf0';
  /* main hall */
  FK.box(g,I,-4.0,4.0,-3.6,2.2,0,4.6,top,wallL,wallR);
  FK.faceY(g,I,S,-4.0,4.0,2.2,0,4.6,(g,W,H)=>{FT_TEX.panels(g,W,H,wallL,3,10,23,'rgba(40,52,74,.3)');g.fillStyle=A;g.fillRect(0,H-9,W,4);g.fillStyle=A2;g.fillRect(0,H-4,W,4);g.fillStyle='rgba(30,40,60,.5)';for(let k=0;k<7;k++)g.fillRect(8+k*11,8,6,3);});
  FK.faceX(g,I,S,4.0,-3.6,2.2,0,4.6,(g,W,H)=>{FT_TEX.panels(g,W,H,wallL,5,10,23,'rgba(40,52,74,.3)');g.fillStyle=A;g.fillRect(0,H-9,W,4);g.fillStyle=A2;g.fillRect(0,H-4,W,4);for(let k=0;k<6;k++){const x=10+k*9.5;g.fillStyle='#4a566c';g.fillRect(x,26,6,12);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=0.6;for(let j=0;j<4;j++){g.beginPath();g.moveTo(x,28+j*3);g.lineTo(x+6,28+j*3);g.stroke();}}g.fillStyle='#e8c33a';g.fillRect(W-14,0,8,22);g.fillStyle='#22262e';g.fillRect(W-12,0,4,18);});
  /* roof slab + parapet */
  FK.poly(g,[I(-4.0,-3.6,4.8),I(4.0,-3.6,4.8),I(4.0,2.2,4.8),I(-4.0,2.2,4.8)],'#dfe4ec');FK.ln(g,I(-4.0,2.2,4.8),I(4.0,2.2,4.8),A,S*0.14);FK.ln(g,I(4.0,2.2,4.8),I(4.0,-3.6,4.8),FK.sh(A,-0.2),S*0.14);
  /* the sphere screen: a big white dome with panel seams and an accent ring */
  const ap=FB.dome(g,I,S,0.2,-0.9,3.1,4.8,3.1,k=>k%2?'#f4f7fb':'#e3e9f1',16,'rgba(70,90,120,.35)');
  g.strokeStyle=A;g.lineWidth=S*0.22;g.beginPath();{const c=I(0.2,-0.9,4.8),rx=0.99*3.1*S*0.96;g.ellipse(c[0],c[1]-S*0.25,rx,rx*0.5,0,0,Math.PI);g.stroke();}
  for(let k=1;k<4;k++){const c=I(0.2,-0.9,4.8),f=k/4,rr=0.99*3.1*S*Math.sqrt(1-f*f*0.9);g.strokeStyle='rgba(70,90,120,.25)';g.lineWidth=S*0.05;g.beginPath();g.ellipse(c[0],c[1]-S*3.1*f*0.95,rr,rr*0.48,0,0,Math.PI);g.stroke();}
  FK.ell(g,[ap[0],ap[1]],S*0.3,S*0.15,'#9aa6b8');FK.ln(g,[ap[0],ap[1]],[ap[0],ap[1]-S*1.2],'#6a7586',S*0.08);
  /* rooftop plant */
  [[2.3,0.4],[1.0,1.0]].forEach(([X,Y],i)=>{FK.box(g,I,X,X+1.3,Y,Y+0.9,4.8,5.5,'#b9c1cd','#9ea8b6','#838e9e');for(let k=0;k<3;k++)FK.ln(g,I(X+0.3+k*0.35,Y+0.9,4.95),I(X+0.3+k*0.35,Y+0.9,5.4),'rgba(30,40,60,.5)',S*0.06);FK.ell(g,I(X+0.65,Y+0.45,5.5),S*0.3,S*0.15,'#8b95a6');});
  /* glass lobby wing */
  FK.box(g,I,-4.0,1.8,2.2,4.1,0,2.9,'#e8ecf2','#6f9bc4','#4f7ba4');
  FK.faceY(g,I,S,-4.0,1.8,4.1,0,2.9,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#9fd0f0');gr.addColorStop(0.5,'#6aa6d6');gr.addColorStop(1,'#3d78ae');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.22)';for(let k=0;k<3;k++){g.beginPath();g.moveTo(10+k*26,0);g.lineTo(22+k*26,0);g.lineTo(48+k*26,H);g.lineTo(36+k*26,H);g.closePath();g.fill();}g.strokeStyle='#2a3646';g.lineWidth=1.2;for(let x=0;x<=W;x+=14.5){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}g.beginPath();g.moveTo(0,H*0.62);g.lineTo(W,H*0.62);g.stroke();g.fillStyle='#161e2a';g.fillRect(W*0.26,0,W*0.16,H*0.72);g.fillStyle='rgba(255,230,160,.45)';g.fillRect(W*0.27,2,W*0.14,H*0.7);g.strokeStyle='#2a3646';g.beginPath();g.moveTo(W*0.34,0);g.lineTo(W*0.34,H*0.72);g.stroke();});
  FK.faceX(g,I,S,1.8,2.2,4.1,0,2.9,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#5d93c4');gr.addColorStop(1,'#2a5f92');g.fillStyle=gr;g.fillRect(0,0,W,H);g.strokeStyle='#1d2a3a';g.lineWidth=1.2;for(let x=0;x<=W;x+=9.5){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}g.beginPath();g.moveTo(0,H*0.62);g.lineTo(W,H*0.62);g.stroke();},{dark:0.1});
  /* canopy + columns + blank marquee */
  [[-3.6],[ -0.6],[1.5]].forEach(([X])=>FK.ln(g,I(X,4.9,0),I(X,4.9,2.7),'#8e98a8',S*0.2));
  FK.box(g,I,-4.2,2.0,4.0,5.2,2.7,3.0,A,A2,FK.sh(A,-0.45));FK.poly(g,[I(-4.2,5.2,3.0),I(2.0,5.2,3.0),I(2.0,5.2,3.0)],A);
  FK.faceY(g,I,S,-3.9,0.5,5.2,3.0,4.1,(g,W,H)=>{g.fillStyle='#10161f';g.fillRect(0,0,W,H);g.strokeStyle='#e8eef6';g.lineWidth=1;g.strokeRect(1.5,1.5,W-3,H-3);if(o.name)FK.txt(g,o.name,W/2,H/2,Math.min(9,H*0.5),'#f2f6fb',W*0.9);else{g.fillStyle=A;const cx=W/2,cy=H/2;g.beginPath();g.moveTo(cx,cy+4);g.quadraticCurveTo(cx-20,cy+10,cx-38,cy-1);g.quadraticCurveTo(cx-20,cy+1,cx,cy-3);g.closePath();g.fill();g.beginPath();g.moveTo(cx,cy+4);g.quadraticCurveTo(cx+20,cy+10,cx+38,cy-1);g.quadraticCurveTo(cx+20,cy+1,cx,cy-3);g.closePath();g.fill();g.fillStyle='#f2f6fb';g.beginPath();g.ellipse(cx,cy+1,3.2,6,0,0,7);g.fill();}},{dark:0});
  FK.ln(g,I(-3.9,5.2,4.1),I(0.5,5.2,4.1),A2,S*0.1);[[-3.9],[0.5]].forEach(([X])=>FK.ln(g,I(X,5.15,3.0),I(X,5.15,4.1),'#8e98a8',S*0.1));
  for(let k=0;k<9;k++){const p=I(-4.0+k*0.9,5.2,2.78);FK.ell(g,p,S*0.07,S*0.07,'#fff3b0');}
  /* flag */
  FK.ln(g,I(3.6,2.6,0),I(3.6,2.6,5.6),'#8e98a8',S*0.1);FK.poly(g,[I(3.6,2.6,5.6),I(3.6,3.6,5.5),I(3.6,3.6,5.0),I(3.6,2.6,5.0)],A);
};
/* ====================== 1. WESTERN: Barnstormers' Sky Barn ====================== */
FT_SKIN.western=function(g,I,S,o){const r=mulberry(21),barn='#9a3a24',barnD='#7a2c1c',tin='#9aa2aa',white='#f1e8d4',wood='#8a5a33';
  /* loading deck in front of the doors */
  FK.box(g,I,-3.2,3.2,2.6,5.0,0,0.35,'#b58a56','#9a7040','#7a5430');FK.faceY(g,I,S,-3.2,3.2,5.0,0,0.35,(g,W,H)=>FT_TEX.planks(g,W,H,'#9a7040',2,5),{dark:0});FK.ground(g,I,S,-3.2,3.2,2.6,5.0,(g,W,H)=>{FT_TEX.planks(g,H,W,'#b88c58',4,5);},[I(-3.2,2.6,0.35),I(3.2,2.6,0.35),I(3.2,5.0,0.35),I(-3.2,5.0,0.35)]);
  /* stone footing + barn body */
  FK.box(g,I,-3.6,3.6,-3.8,2.6,0,3.6,'#a8553a',barn,barnD);
  FK.faceY(g,I,S,-3.6,3.6,2.6,0,3.6,(g,W,H)=>{FT_TEX.planks(g,W,H,barn,7,5.2);g.fillStyle='#8a8176';g.fillRect(0,0,W,4);g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=0.6;for(let x=0;x<W;x+=6){g.beginPath();g.moveTo(x,0);g.lineTo(x,4);g.stroke();}g.fillStyle=white;g.fillRect(0,H-3,W,3);g.fillRect(0,4,3,H-7);g.fillRect(W-3,4,3,H-7);
    const dx=W*0.5-17,dw=34,dh=29;g.fillStyle='#2a1a12';g.fillRect(dx-2,4,dw+4,dh+2);const gr=g.createLinearGradient(0,4,0,4+dh);gr.addColorStop(0,'#ffd27a');gr.addColorStop(1,'#e07a2a');g.fillStyle=gr;g.fillRect(dx,4,dw,dh);
    /* biplane head-on silhouette inside the glow */g.fillStyle='#2a160e';g.fillRect(dx+5,24,24,2.4);g.fillRect(dx+3,13,28,2.2);g.beginPath();g.ellipse(dx+17,19,2.6,5.5,0,0,7);g.fill();g.fillRect(dx+8,13,1,11);g.fillRect(dx+25,13,1,11);g.fillRect(dx+13.5,4,7,5.5);g.strokeStyle='rgba(42,22,14,.6)';g.lineWidth=1;g.beginPath();g.arc(dx+17,18.5,6.5,0,7);g.stroke();
    /* sliding leaves, white X-braced */[[dx-17,17],[dx+dw,17]].forEach(([x,w])=>{g.fillStyle=barn;g.fillRect(x,4,w,dh);g.strokeStyle=white;g.lineWidth=1.6;g.strokeRect(x+0.8,4.8,w-1.6,dh-1.6);g.beginPath();g.moveTo(x+0.8,4.8);g.lineTo(x+w-0.8,4+dh-0.8);g.moveTo(x+w-0.8,4.8);g.lineTo(x+0.8,4+dh-0.8);g.stroke();});
    g.strokeStyle='#3a3a40';g.lineWidth=1.4;g.beginPath();g.moveTo(dx-18,36);g.lineTo(dx+dw+18,36);g.stroke();for(let k=0;k<6;k++){g.fillStyle='#4a4a52';g.beginPath();g.arc(dx-14+k*11,36,1.4,0,7);g.fill();}});
  FK.faceX(g,I,S,3.6,-3.8,2.6,0,3.6,(g,W,H)=>{FT_TEX.planks(g,W,H,barn,9,5.2);g.fillStyle='#8a8176';g.fillRect(0,0,W,4);g.fillStyle=white;g.fillRect(0,H-3,W,3);for(let k=0;k<4;k++){const x=12+k*14;g.fillStyle='#ffd88a';g.fillRect(x,14,9,12);g.strokeStyle=white;g.lineWidth=1.4;g.strokeRect(x,14,9,12);g.beginPath();g.moveTo(x,14);g.lineTo(x+9,26);g.moveTo(x+9,14);g.lineTo(x,26);g.stroke();}});
  /* gambrel roof: lower steep slope + upper shallow slope (right side), gable end on the front face */
  const tinFn=(base)=>(i,j,rows,cols)=>{const rib=j%2?0.1:-0.05,rust=(Math.sin(i*1.7+j*0.9)+Math.sin(j*2.3))>1.55;return{fill:rust?'#9a6048':FK.sh(base,rib+(r()-0.5)*0.05),stroke:'rgba(40,46,54,.22)',lw:0.5};};
  FB.slopeRight(g,I,2.3,3.9,-4.2,3.0,5.9,3.5,5,16,tinFn(tin));FB.slopeRight(g,I,0,2.3,-4.2,3.0,7.1,5.9,4,16,tinFn('#b4bcc4'));
  FK.poly(g,[I(-3.6,2.62,3.6),I(3.6,2.62,3.6),I(2.3,2.62,5.9),I(0,2.62,7.1),I(-2.3,2.62,5.9)],barn,white,S*0.1);FK.faceY(g,I,S,-3.6,3.6,2.62,3.6,7.1,(g,W,H)=>{FT_TEX.planks(g,W,H,barn,5,5.2);const cx=W/2;g.fillStyle='#2a1a12';g.fillRect(cx-8,8,16,16);g.fillStyle=wood;g.fillRect(cx-6.6,9.4,13.2,13.2);g.strokeStyle=white;g.lineWidth=1.2;g.strokeRect(cx-8,8,16,16);g.beginPath();g.moveTo(cx-8,8);g.lineTo(cx+8,24);g.moveTo(cx+8,8);g.lineTo(cx-8,24);g.stroke();g.fillStyle=white;g.beginPath();g.moveTo(cx,H-4);g.lineTo(cx-13,H-26);g.lineTo(cx+13,H-26);g.closePath();g.fill();g.fillStyle=barn;g.beginPath();g.moveTo(cx,H-8);g.lineTo(cx-9,H-24);g.lineTo(cx+9,H-24);g.closePath();g.fill();},{clip:[[-3.6,3.6],[3.6,3.6],[2.3,5.9],[0,7.1],[-2.3,5.9]],dark:0});
  FK.ln(g,I(-3.7,2.7,3.55),I(-2.3,2.7,5.95),white,S*0.12);FK.ln(g,I(-2.3,2.7,5.95),I(0,2.7,7.15),white,S*0.12);FK.ln(g,I(0,2.7,7.15),I(2.3,2.7,5.95),white,S*0.12);FK.ln(g,I(2.3,2.7,5.95),I(3.7,2.7,3.55),white,S*0.12);
  /* hoist beam over the hayloft door */FK.ln(g,I(0,2.7,7.0),I(0,3.7,7.0),'#4a3020',S*0.16);FK.ln(g,I(0,3.7,7.0),I(0,3.7,6.4),'#2a2a30',S*0.05);FK.ell(g,I(0,3.7,6.3),S*0.1,S*0.1,'#2a2a30');
  /* cupola with a biplane weathervane */
  FK.box(g,I,-0.5,0.5,-1.5,-0.5,7.1,8.2,'#c8a878',white,'#d8c8a0');for(let k=0;k<3;k++)FK.ln(g,I(-0.4,-0.5,7.35+k*0.28),I(0.4,-0.5,7.35+k*0.28),'rgba(40,24,10,.6)',S*0.07);FK.poly(g,[I(-0.7,-1.7,8.2),I(0.7,-1.7,8.2),I(0.7,-0.3,8.2),I(-0.7,-0.3,8.2)],'#8a2e1e');FK.poly(g,[I(-0.7,-0.3,8.2),I(0.7,-0.3,8.2),I(0,-1.0,9.0)],'#a8402a');FK.poly(g,[I(0.7,-1.7,8.2),I(0.7,-0.3,8.2),I(0,-1.0,9.0)],'#6a2216');
  {const p=I(0,-1.0,9.0);FK.ln(g,p,[p[0],p[1]-S*0.8],'#2a2a30',S*0.07);FK.ln(g,[p[0]-S*0.5,p[1]-S*0.7],[p[0]+S*0.5,p[1]-S*0.7],'#2a2a30',S*0.1);FK.ln(g,[p[0]-S*0.45,p[1]-S*1.0],[p[0]+S*0.45,p[1]-S*1.0],'#2a2a30',S*0.1);FK.ln(g,[p[0],p[1]-S*0.7],[p[0]+S*0.6,p[1]-S*0.85],'#2a2a30',S*0.08);}
  /* lean-to hangar bay on the right */
  FK.box(g,I,3.6,4.9,-2.2,1.2,0,2.2,'#8a6a46','#7a3a26','#6a2a1c');FK.faceX(g,I,S,4.9,-2.2,1.2,0,2.2,(g,W,H)=>{FT_TEX.planks(g,W,H,barn,3,5);g.fillStyle='#2a1a12';g.fillRect(6,0,W-12,H-8);g.fillStyle='#e0902f';g.fillRect(7.5,0,W-15,H-9.5);g.fillStyle='#2a160e';g.fillRect(10,0,3,6);g.fillRect(W-14,0,3,6);},{dark:0.2});FB.slopeRight(g,I,3.4,5.1,-2.4,1.4,2.8,2.1,3,10,tinFn('#8d959d'));
  /* windsock mast, water barrels, hay */
  const mp=I(4.5,3.0,0);FK.ln(g,mp,[mp[0],mp[1]-S*5.6],'#5a4030',S*0.14);for(let k=0;k<5;k++){const x0=mp[0]+S*0.15+k*S*0.5,y0=mp[1]-S*5.5+k*S*0.1,h=S*(0.5-k*0.07);FK.poly(g,[[x0,y0],[x0+S*0.5,y0+S*0.06],[x0+S*0.5,y0+S*0.06+h*0.8],[x0,y0+h]],k%2?'#f4efe4':'#e8531f');}
  [[-3.7,3.0],[-3.1,3.5]].forEach(([X,Y],i)=>{const t=FB.cyl(g,I,S,X,Y,0.45,0.35,1.5,'#8a5a33','#a87848');g.strokeStyle='#3a3a42';g.lineWidth=S*0.08;[0.6,1.3].forEach(z=>{const c=I(X,Y,z+0.35);g.beginPath();g.ellipse(c[0],c[1],0.99*0.45*S,0.495*0.45*S,0,0,Math.PI);g.stroke();});});
  [[2.2,4.2]].forEach(([X,Y])=>{FK.box(g,I,X,X+1.0,Y,Y+0.7,0.35,1.0,'#e0c26a','#c0a04a','#a8863a');FK.box(g,I,X+0.8,X+1.8,Y,Y+0.7,0.35,1.0,'#e0c26a','#c0a04a','#a8863a');});
  /* hitching rail + wing-emblem sign over the doors */
  FK.ln(g,I(-3.0,4.9,0.9),I(-1.0,4.9,0.9),'#6a4a2a',S*0.14);[-3.0,-1.0].forEach(X=>FK.ln(g,I(X,4.9,0.35),I(X,4.9,0.95),'#5a3a1e',S*0.12));
  FK.faceY(g,I,S,-1.6,1.6,2.64,3.1,3.9,(g,W,H)=>{g.fillStyle='#e9dcb4';g.fillRect(0,0,W,H);g.strokeStyle='#5a3a1e';g.lineWidth=1.4;g.strokeRect(1,1,W-2,H-2);if(o.name)FK.txt(g,o.name,W/2,H/2,Math.min(8,H*0.55),'#7a2a1a',W*0.9);else{g.fillStyle='#8a2e1e';const cx=W/2,cy=H/2;g.beginPath();g.moveTo(cx,cy-1);g.quadraticCurveTo(cx-10,cy+6,cx-26,cy+1);g.quadraticCurveTo(cx-12,cy-2,cx,cy-4);g.closePath();g.fill();g.beginPath();g.moveTo(cx,cy-1);g.quadraticCurveTo(cx+10,cy+6,cx+26,cy+1);g.quadraticCurveTo(cx+12,cy-2,cx,cy-4);g.closePath();g.fill();g.beginPath();g.ellipse(cx,cy-1,2.4,5,0,0,7);g.fill();}},{dark:0});
};
/* ====================== 2. JUNGLE: Temple of the Winged Serpent (Puuc temple with a feathered-serpent roof comb) ====================== */
FT_SKIN.jungle=function(g,I,S,o){const r=mulberry(31),lime='#d2c9a4',limeD='#b8ae88',moss='#5d8a48',jade='#2fb59a',red='#b8482a';
  /* two platform tiers + a broad stair down the middle of the front */
  FK.box(g,I,-4.6,4.6,-4.0,3.6,0,0.55,'#c8bf9a',lime,limeD);FK.faceY(g,I,S,-4.6,4.6,3.6,0,0.55,(g,W,H)=>FT_TEX.stone(g,W,H,lime,3,5.5),{dark:0});FK.faceX(g,I,S,4.6,-4.0,3.6,0,0.55,(g,W,H)=>FT_TEX.stone(g,W,H,lime,4,5.5));
  FK.box(g,I,-4.1,4.1,-3.6,3.0,0.55,1.1,'#cfc6a2',lime,limeD);FK.faceY(g,I,S,-4.1,4.1,3.0,0.55,1.1,(g,W,H)=>FT_TEX.stone(g,W,H,lime,5,5.5),{dark:0});FK.faceX(g,I,S,4.1,-3.6,3.0,0.55,1.1,(g,W,H)=>FT_TEX.stone(g,W,H,lime,6,5.5));
  for(let k=0;k<6;k++){const y=3.0+0.6*(6-k)*0.42,z=0.0+k*0.18;FK.box(g,I,-1.8,1.8,y-0.3,y+0.3,z,z+0.2,'#d6cda8','#c4bb96','#a89f7c');}
  /* serpent heads at the foot of the stair */
  [-2.3,2.3].forEach((X,i)=>{const b=I(X,5.1,0.1);FK.poly(g,[[b[0]-S*0.55,b[1]],[b[0]-S*0.45,b[1]-S*0.9],[b[0]+S*0.1,b[1]-S*1.15],[b[0]+S*0.6,b[1]-S*0.7],[b[0]+S*0.55,b[1]]],lime,'rgba(0,0,0,.35)',S*0.05);FK.ell(g,[b[0]-S*0.05,b[1]-S*0.7],S*0.14,S*0.14,'#1c1c1c');FK.poly(g,[[b[0]+S*0.2,b[1]-S*0.45],[b[0]+S*0.62,b[1]-S*0.35],[b[0]+S*0.4,b[1]-S*0.2]],'#c83a2a');for(let k=0;k<4;k++)FK.poly(g,[[b[0]-S*0.4+k*S*0.2,b[1]-S*0.95-k*S*0.02],[b[0]-S*0.3+k*S*0.2,b[1]-S*1.35],[b[0]-S*0.2+k*S*0.2,b[1]-S*0.95]],i?jade:'#c8582e');});
  /* the temple hall */
  FK.box(g,I,-3.5,3.5,-3.2,2.5,1.1,5.0,'#d6cda8',lime,limeD);
  FK.faceY(g,I,S,-3.5,3.5,2.5,1.1,5.0,(g,W,H)=>{FT_TEX.stone(g,W,H,lime,8,6);const fz=H-30;g.fillStyle=limeD;g.fillRect(0,fz-3,W,3);g.fillStyle='#bfb58f';g.fillRect(0,fz,W,H-fz);
    /* Puuc mosaic frieze: stepped fret, with three carved mask panels */for(let x=2;x<W-6;x+=14){g.fillStyle='#a49a76';g.fillRect(x,fz+4,10,5);g.fillRect(x+3,fz+9,4,5);g.fillRect(x,fz+14,10,5);g.fillStyle='#8a8062';g.fillRect(x+3,fz+6,4,1.6);}
    [W*0.12,W*0.5,W*0.88].forEach(x=>{g.fillStyle='#8f855f';g.fillRect(x-10,fz+3,20,24);g.fillStyle='#c9bf99';g.fillRect(x-8,fz+5,16,20);g.fillStyle=jade;g.beginPath();g.arc(x-4,fz+12,2.3,0,7);g.arc(x+4,fz+12,2.3,0,7);g.fill();g.fillStyle='#8a8062';g.fillRect(x-1,fz+13,2,6);g.fillRect(x-5,fz+20,10,2);g.fillStyle=red;g.fillRect(x-8,fz+5,16,2);});
    g.fillStyle='rgba(110,150,80,.35)';for(let k=0;k<9;k++)g.fillRect(r()*W,r()*H*0.35,3+r()*6,2);
    /* doorway: corbelled, glowing turquoise, flanked by serpent columns */const dx=W/2-15,dw=30,dh=H-38;g.fillStyle='#2a2216';g.beginPath();g.moveTo(dx-4,0);g.lineTo(dx-4,dh);g.lineTo(dx+3,dh+8);g.lineTo(dx+dw-3,dh+8);g.lineTo(dx+dw+4,dh);g.lineTo(dx+dw+4,0);g.fill();const gr=g.createLinearGradient(0,0,0,dh+8);gr.addColorStop(0,'#9ff0dc');gr.addColorStop(1,'#1c8d86');g.fillStyle=gr;g.beginPath();g.moveTo(dx,0);g.lineTo(dx,dh-1);g.lineTo(dx+5,dh+5);g.lineTo(dx+dw-5,dh+5);g.lineTo(dx+dw,dh-1);g.lineTo(dx+dw,0);g.fill();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(W/2,dh*0.45,dw*0.3,dh*0.3,0,0,7);g.fill();
    [dx-12,dx+dw+3].forEach((x,i)=>{g.fillStyle=limeD;g.fillRect(x,0,9,dh+6);g.fillStyle=lime;g.fillRect(x+1,0,7,dh+5);for(let yy=1;yy<dh+4;yy+=5)for(let k=0;k<2;k++){g.fillStyle=(yy/5+k)%2?'#8ea86a':'#c8582e';g.beginPath();g.arc(x+2.6+k*3.8,yy+2.4,1.8,Math.PI,0);g.fill();}});
    g.fillStyle=limeD;g.fillRect(dx-14,dh+5,dw+28,5);g.fillStyle=jade;for(let k=0;k<7;k++)g.fillRect(dx-12+k*(dw+24)/7,dh+6.3,3,2.4);});
  FK.faceX(g,I,S,3.5,-3.2,2.5,1.1,5.0,(g,W,H)=>{FT_TEX.stone(g,W,H,lime,9,6);const fz=H-30;g.fillStyle=limeD;g.fillRect(0,fz-3,W,3);g.fillStyle='#bfb58f';g.fillRect(0,fz,W,H-fz);for(let x=2;x<W-6;x+=14){g.fillStyle='#a49a76';g.fillRect(x,fz+4,10,5);g.fillRect(x+3,fz+9,4,5);g.fillRect(x,fz+14,10,5);}[W*0.3,W*0.7].forEach(x=>{g.fillStyle='#2a2216';g.fillRect(x-7,6,14,18);g.fillStyle='#bfb58f';g.beginPath();g.moveTo(x-7,24);g.lineTo(x,32);g.lineTo(x+7,24);g.fill();g.fillStyle=jade;g.fillRect(x-4,8,8,14);});});
  /* flat roof + the great perforated roof comb of interlaced feathered serpents */
  FK.poly(g,[I(-3.7,-3.4,5.0),I(3.7,-3.4,5.0),I(3.7,2.7,5.0),I(-3.7,2.7,5.0)],'#c8bf9a');FK.ln(g,I(-3.7,2.7,5.0),I(3.7,2.7,5.0),limeD,S*0.16);FK.ln(g,I(3.7,2.7,5.0),I(3.7,-3.4,5.0),'#a89f7c',S*0.16);
  const cy=0.6;FK.faceY(g,I,S,-3.4,3.4,cy,5.0,9.6,(g,W,H)=>{const m=W/2;g.fillStyle=lime;g.beginPath();g.moveTo(0,0);g.lineTo(0,20);g.lineTo(7,20);g.lineTo(7,28);g.lineTo(14,28);g.lineTo(14,36);g.lineTo(m-9,36);g.lineTo(m-9,H);g.lineTo(m+9,H);g.lineTo(m+9,36);g.lineTo(W-14,36);g.lineTo(W-14,28);g.lineTo(W-7,28);g.lineTo(W-7,20);g.lineTo(W,20);g.lineTo(W,0);g.closePath();g.fill();g.strokeStyle=limeD;g.lineWidth=1.6;g.stroke();
    g.fillStyle=limeD;g.fillRect(0,0,W,5);g.fillStyle='#bfb58f';for(let x=2;x<W-6;x+=9){g.fillRect(x,6,6,3);}
    /* sun disc with a jade ring, crowned with feathers */g.fillStyle='#8a8062';g.beginPath();g.arc(m,28,12.5,0,7);g.fill();g.fillStyle=jade;g.beginPath();g.arc(m,28,11,0,7);g.fill();g.fillStyle='#e8c85a';g.beginPath();g.arc(m,28,7.4,0,7);g.fill();g.fillStyle=red;g.beginPath();g.arc(m,28,3.6,0,7);g.fill();for(let k=0;k<16;k++){const a=k/16*6.283;g.strokeStyle=k%2?'#e8c85a':jade;g.lineWidth=1.6;g.beginPath();g.moveTo(m+Math.cos(a)*12,28+Math.sin(a)*12);g.lineTo(m+Math.cos(a)*16.5,28+Math.sin(a)*16.5);g.stroke();}
    /* two feathered serpents in relief, mirrored, flanking the disc */[1,-1].forEach(sg=>{g.strokeStyle=jade;g.lineWidth=4;g.lineCap='round';g.beginPath();for(let k=0;k<=30;k++){const t=k/30,x=m+sg*(16+t*(m-20)),y=18+Math.sin(t*9)*5+t*3;k?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();g.strokeStyle=red;g.lineWidth=1.4;g.beginPath();for(let k=0;k<=30;k++){const t=k/30,x=m+sg*(16+t*(m-20)),y=18+Math.sin(t*9)*5+t*3;k?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();for(let k=0;k<9;k++){const t=(k+0.5)/9,x=m+sg*(16+t*(m-20)),y=18+Math.sin(t*9)*5+t*3;g.fillStyle='#e8d878';g.beginPath();g.moveTo(x,y-4.4);g.lineTo(x+1.8,y-1);g.lineTo(x-1.8,y-1);g.fill();}g.fillStyle=jade;g.beginPath();g.arc(m+sg*(m-6),21,3.6,0,7);g.fill();g.fillStyle='#1c1c1c';g.beginPath();g.arc(m+sg*(m-6)+sg*0.6,20.4,1,0,7);g.fill();g.fillStyle=red;g.fillRect(m+sg*(m-4)-1.5,18.4,3,1.6);});
    g.fillStyle='#4a5a3e';[0.18,0.82].forEach(f=>g.fillRect(W*f-4,6,8,9));g.fillStyle='rgba(110,150,80,.35)';for(let k=0;k<8;k++)g.fillRect(r()*W,r()*H*0.5,3+r()*6,2);},{clip:[[-3.4,5.0],[3.4,5.0],[3.4,7.0],[2.0,7.8],[2.0,8.6],[0.9,8.6],[0.9,9.6],[-0.9,9.6],[-0.9,8.6],[-2.0,8.6],[-2.0,7.8],[-3.4,7.0]],dark:0});
  /* braziers at the door + vines + ferns */
  [[-2.0],[2.0]].forEach(([X],i)=>{const b=I(X,3.2,0.55);FK.poly(g,[[b[0]-S*0.3,b[1]],[b[0]+S*0.3,b[1]],[b[0]+S*0.4,b[1]-S*0.8],[b[0]-S*0.4,b[1]-S*0.8]],limeD);FB.glow(g,[b[0],b[1]-S*1.4],S*1.2,'rgba(255,170,70,.5)');FK.poly(g,[[b[0]-S*0.3,b[1]-S*0.8],[b[0]+S*0.3,b[1]-S*0.8],[b[0]+S*0.12,b[1]-S*1.5],[b[0],b[1]-S*1.9],[b[0]-S*0.14,b[1]-S*1.4]],'#f08a24');FK.poly(g,[[b[0]-S*0.14,b[1]-S*0.8],[b[0]+S*0.14,b[1]-S*0.8],[b[0],b[1]-S*1.4]],'#ffe27a');});
  [[-3.4,2.6],[3.2,2.6],[3.5,0.0],[3.5,-2.0]].forEach(([X,Y],i)=>{for(let k=0;k<2;k++){const a=I(X+k*0.35,Y,5.0),len=S*(1.8+r()*2.4);g.strokeStyle='#3f7a38';g.lineWidth=S*0.09;g.beginPath();g.moveTo(a[0],a[1]);g.bezierCurveTo(a[0]+S*0.5,a[1]+len*0.4,a[0]-S*0.4,a[1]+len*0.7,a[0]+S*0.1,a[1]+len);g.stroke();for(let q=0;q<5;q++)FK.ell(g,[a[0]+(r()-0.5)*S*0.6,a[1]+len*(0.2+q*0.16)],S*0.12,S*0.08,q%2?'#5f9a48':'#3f7a38');}});
  [[-4.2,3.4],[4.2,3.4],[4.4,0.8],[-4.3,-0.6]].forEach(([X,Y],i)=>{const b=I(X,Y,0.1);for(let k=0;k<7;k++){const a=-2.6+k*0.45;g.strokeStyle=k%2?'#3f7a38':'#4f8f42';g.lineWidth=S*0.18;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+Math.cos(a)*S*0.9,b[1]-S*0.9,b[0]+Math.cos(a)*S*1.4,b[1]-S*0.3+Math.sin(a)*S*0.2);g.stroke();}FK.ell(g,[b[0]+S*0.2,b[1]-S*0.5],S*0.14,S*0.12,['#e8503a','#f2c230','#e86aa8','#e8503a'][i]);});
  /* blank cartouche above the door for a name */
  if(o.name){const p=I(0,2.52,4.9);FK.txt(g,o.name,0,0,1,'#000',1);}
};

/* ====================== 3. FRONTIER: Great Northern Bush-Plane Lodge (log lodge, river-rock chimney, mounted floatplane) ====================== */
FT_SKIN.frontier=function(g,I,S,o){const r=mulberry(41),log='#9a6a3e',logD='#6a4426',stone='#8f9186',roof='#6e5a42';
  /* boardwalk apron + steps */
  FK.box(g,I,-4.0,4.0,-3.6,2.6,0,1.0,'#9a9c90',stone,'#6f7168');FK.faceY(g,I,S,-4.0,4.0,2.6,0,1.0,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,2,5.2);},{dark:0});FK.faceX(g,I,S,4.0,-3.6,2.6,0,1.0,(g,W,H)=>FT_TEX.stone(g,W,H,stone,3,5.2));
  /* log walls */
  FK.box(g,I,-3.8,3.8,-3.4,2.4,1.0,3.6,'#a87848',log,logD);
  FK.faceX(g,I,S,3.8,-3.4,2.4,1.0,3.6,(g,W,H)=>{FT_TEX.logs(g,W,H,log,7,5.6);[W*0.28,W*0.62].forEach(x=>{g.fillStyle='#2a1c10';g.fillRect(x-1.5,4,11,16);g.fillStyle='#ffd27a';g.fillRect(x,5.5,8,13);g.strokeStyle='#3a2a1a';g.lineWidth=1;g.beginPath();g.moveTo(x+4,5.5);g.lineTo(x+4,18.5);g.moveTo(x,12);g.lineTo(x+8,12);g.stroke();g.fillStyle='#6a4426';g.fillRect(x-2.5,2.5,13,2);});});
  /* the big A-frame gable, glazed and timber-trussed, on the front */
  const ze=3.6,zr=9.0;
  FB.slopeRight(g,I,0,4.5,-3.8,3.0,zr,ze-0.5,6,14,(i,j)=>({fill:FK.sh(roof,((i*7+j*3)%5-2)*0.035+(i%2?0.03:-0.02)+(r()-0.5)*0.05),stroke:'rgba(20,12,6,.3)',lw:0.5}));
  for(let k=0;k<5;k++){const q=I(0.4+k*0.9,-2.4+(k%3)*2.0,zr-0.35-k*0.95);FK.ell(g,q,S*0.35,S*0.12,'rgba(100,140,70,.35)');}
  FK.poly(g,[I(-3.8,2.42,ze),I(3.8,2.42,ze),I(0,2.42,zr-0.2)],'#e2b070');
  FK.faceY(g,I,S,-3.8,3.8,2.42,ze,zr,(g,W,H)=>{const m=W/2;g.fillStyle=log;g.fillRect(0,0,W,H);const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ffe0a0');gr.addColorStop(1,'#e8a850');g.fillStyle='#2a1c10';g.beginPath();g.moveTo(5,0);g.lineTo(m,H-4);g.lineTo(W-5,0);g.closePath();g.fill();g.fillStyle=gr;g.beginPath();g.moveTo(8,1);g.lineTo(m,H-10);g.lineTo(W-8,1);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(14,1);g.lineTo(m-10,H*0.52);g.lineTo(m-3,H*0.52);g.lineTo(m+4,1);g.closePath();g.fill();
    g.strokeStyle=logD;g.lineWidth=2.6;for(let k=1;k<4;k++){g.beginPath();g.moveTo(8+k*(W/2-8)/4*0.0,k*14);g.lineTo(W-8,k*14);g.stroke();}g.lineWidth=2.4;[0.25,0.5,0.75].forEach(f=>{g.beginPath();g.moveTo(m,0);g.lineTo(5+f*(W-10),0);g.stroke();});g.beginPath();g.moveTo(m,0);g.lineTo(m,H-6);g.stroke();g.beginPath();g.moveTo(5,0);g.lineTo(m,H-4);g.lineTo(W-5,0);g.stroke();
    g.fillStyle=log;g.fillRect(0,0,W,3);const dx=m-15,dw=30;g.fillStyle='#2a1c10';g.fillRect(dx-3,0,dw+6,30);g.fillStyle='#8a5a30';g.fillRect(dx,0,dw/2-0.6,28);g.fillRect(dx+dw/2+0.6,0,dw/2-0.6,28);g.strokeStyle='#3a2410';g.lineWidth=1;for(let k=0;k<6;k++){g.beginPath();g.moveTo(dx+k*5,0);g.lineTo(dx+k*5,28);g.stroke();}g.fillStyle='#3a3a40';g.fillRect(dx+1,10,dw-2,1.6);g.fillRect(dx+1,20,dw-2,1.6);
    /* eagle with spread wings carved at the peak */const ey=H-16;g.fillStyle='#4a2e18';g.beginPath();g.moveTo(m,ey+4);g.quadraticCurveTo(m-12,ey+10,m-22,ey-1);g.quadraticCurveTo(m-12,ey+2,m-4,ey-3);g.lineTo(m+4,ey-3);g.quadraticCurveTo(m+12,ey+2,m+22,ey-1);g.quadraticCurveTo(m+12,ey+10,m,ey+4);g.fill();g.fillStyle='#e8d8b8';g.beginPath();g.arc(m,ey+5,2.4,0,7);g.fill();g.fillStyle='#e8b830';g.beginPath();g.moveTo(m+2,ey+5);g.lineTo(m+5,ey+4);g.lineTo(m+2,ey+3);g.fill();},{clip:[[-3.8,ze],[3.8,ze],[0,zr-0.2]],dark:0});
  FK.ln(g,I(-4.4,3.0,ze-0.5),I(0,3.0,zr),'#4a2f1a',S*0.2);FK.ln(g,I(4.4,3.0,ze-0.5),I(0,3.0,zr),'#4a2f1a',S*0.2);for(let k=0;k<6;k++){const e=I(-4.2+k*0.25,3.04,ze-0.5+k*0.9);FK.ell(g,e,S*0.1,S*0.1,'#c9a066');}
  /* porch: log posts + a lean-to shingle roof over the doors */
  [-2.6,-0.9,0.9,2.6].forEach(X=>FK.ln(g,I(X,4.3,1.0),I(X,4.3,3.5),'#8a5a30',S*0.3));FK.poly(g,[I(-3.4,2.5,3.7),I(3.4,2.5,3.7),I(3.6,5.0,3.0),I(-3.6,5.0,3.0)],roof,'#3a2a1a',S*0.08);for(let k=1;k<5;k++)FK.ln(g,I(-3.4-0.05*k,2.5+0.62*k,3.7-0.17*k),I(3.4+0.05*k,2.5+0.62*k,3.7-0.17*k),'rgba(20,12,6,.35)',S*0.05);FK.box(g,I,-3.6,3.6,4.9,5.1,2.7,3.0,'#6a4426','#7a5030','#4a2f1a');
  /* river-rock chimney up the right side, through the roof */
  FK.box(g,I,3.9,5.0,-2.6,-1.2,0,9.6,'#a4a69a',stone,'#6a6c62');FK.faceX(g,I,S,5.0,-2.6,-1.2,0,9.6,(g,W,H)=>{const rr=mulberry(4);g.fillStyle='#6a6c62';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=5)for(let x=(y/5%2)*3;x<W;x+=6.5){g.fillStyle=FK.sh('#8f9186',(rr()-0.5)*0.3);g.beginPath();g.ellipse(x+3,y+2.6,3.1,2.4,0,0,7);g.fill();}g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,0,W,H);},{dark:0});FK.box(g,I,3.7,5.2,-2.8,-1.0,9.6,10.0,'#b4b6aa','#8a8c80','#6a6c62');
  [[0.2,'rgba(235,235,240,.5)'],[0.5,'rgba(235,235,240,.4)'],[0.8,'rgba(235,235,240,.3)']].forEach(([f,c],k)=>{const p=I(4.4,-1.9,10.0);g.fillStyle=c;g.beginPath();g.ellipse(p[0]+k*S*0.3,p[1]-S*(0.6+k*0.7),S*(0.45+k*0.15),S*0.3,0,0,7);g.fill();});
  /* the mounted bush plane on a leaning post, front-left of the lodge, floats and all */
  {const b=I(-4.4,4.7,0);FK.ln(g,b,[b[0]+S*0.3,b[1]-S*5.6],'#5a3a1e',S*0.3);FK.ln(g,[b[0]-S*0.5,b[1]],[b[0]+S*0.1,b[1]-S*1.2],'#4a2e18',S*0.16);const c=[b[0]+S*0.3,b[1]-S*6.0];g.save();g.translate(c[0],c[1]);g.rotate(-0.28);g.scale(1.3,1.3);FK.poly(g,[[-S*2.1,S*0.1],[-S*1.6,-S*0.4],[S*0.5,-S*0.5],[S*1.7,-S*0.25],[S*2.0,S*0.0],[S*1.6,S*0.35],[-S*0.4,S*0.5]],'#f2c230');FK.poly(g,[[-S*2.1,S*0.1],[-S*2.3,-S*0.9],[-S*1.7,-S*0.4]],'#d9342b');FK.poly(g,[[-S*0.4,-S*0.5],[S*1.0,-S*0.5],[S*1.2,-S*0.78],[-S*0.6,-S*0.78]],'#e8c84a');FK.ln(g,[-S*0.5,-S*0.7],[S*1.1,-S*0.7],'#a88a20',S*0.06);FK.poly(g,[[-S*0.5,-S*0.5],[S*1.0,-S*0.5],[S*1.2,-S*0.78],[-S*0.6,-S*0.78]],'rgba(255,255,255,.12)');FK.poly(g,[[S*0.5,-S*0.6],[S*1.0,-S*0.55],[S*0.9,-S*0.15],[S*0.55,-S*0.15]],'#9ad0f0');[S*-0.9,S*0.9].forEach(x=>{FK.ln(g,[x,S*0.45],[x*0.9,S*0.95],'#3a3a40',S*0.06);});FK.poly(g,[[-S*1.8,S*0.95],[S*1.8,S*0.95],[S*1.9,S*1.15],[-S*1.6,S*1.15]],'#d9342b');FK.ln(g,[S*2.0,-S*0.9],[S*2.0,S*0.9],'rgba(60,60,60,.5)',S*0.1);g.restore();}
  /* canoe, firewood, lanterns */
  for(let row=0;row<3;row++)for(let k=0;k<6;k++)FK.ell(g,I(4.0,2.6-k*0.38,1.0+0.3+row*0.3),S*0.13,S*0.12,k%2?'#c9a066':'#b98a55');
  [[-2.8],[2.8]].forEach(([X])=>{const p=I(X,4.8,2.2);FB.glow(g,p,S*1.5,'rgba(255,200,110,.5)');FK.poly(g,[[p[0]-S*0.2,p[1]-S*0.3],[p[0]+S*0.2,p[1]-S*0.3],[p[0]+S*0.16,p[1]+S*0.3],[p[0]-S*0.16,p[1]+S*0.3]],'#ffd88a','#3a2a1a',S*0.05);});
};
/* ====================== 4. MEDIEVAL: the Falconers' Mews (great hall with a griffon on the gable) ====================== */
FT_SKIN.medieval=function(g,I,S,o){const r=mulberry(51),stone='#b4ad9c',stoneD='#8f8878',slate='#5a6a82',gold='#e8b830',red='#a83030',blue='#2e4a8a';
  /* the great hall */
  FK.box(g,I,-3.4,3.4,-3.6,2.4,0,4.6,'#c0b9a8',stone,stoneD);
  FK.faceX(g,I,S,3.4,-3.6,2.4,0,4.6,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,4,6);[W*0.2,W*0.5,W*0.8].forEach(x=>{g.fillStyle=stoneD;g.fillRect(x-5,0,10,H*0.7);g.fillStyle='#2a3350';g.beginPath();g.moveTo(x-3,10);g.lineTo(x-3,26);g.quadraticCurveTo(x-3,34,x,38);g.quadraticCurveTo(x+3,34,x+3,26);g.lineTo(x+3,10);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.moveTo(x-1.8,11);g.lineTo(x-1.8,26);g.quadraticCurveTo(x-1.8,32,x,35);g.quadraticCurveTo(x+1.8,32,x+1.8,26);g.lineTo(x+1.8,11);g.fill();g.strokeStyle='#4a4030';g.lineWidth=0.8;g.beginPath();g.moveTo(x,11);g.lineTo(x,35);g.stroke();g.fillStyle=stoneD;g.fillRect(x-4,0,8,2);});g.fillStyle=stoneD;[W*0.06,W*0.35,W*0.65,W*0.94].forEach(x=>{g.fillRect(x-2.5,0,5,H);g.fillRect(x-4,H-3,8,3);});});
  /* slate roof */
  const ze=4.6,zr=9.2;FB.slopeRight(g,I,0,3.8,-4.0,2.9,zr,ze-0.3,8,16,(i,j)=>({fill:FK.sh(slate,((i*5+j*3)%7-3)*0.03+(j%2?0.02:-0.02)),stroke:'rgba(10,16,30,.3)',lw:0.5}));
  FK.ln(g,I(0,-4.0,zr),I(0,2.9,zr),'#3a4458',S*0.16);for(let k=0;k<7;k++){const q=I(0,-3.6+k,zr);FK.poly(g,[[q[0]-S*0.15,q[1]],[q[0],q[1]-S*0.45],[q[0]+S*0.15,q[1]]],'#3a4458');}
  /* gable end: stone, a great wheel window and three lancets, crowned by the griffon */
  FK.poly(g,[I(-3.4,2.42,ze),I(3.4,2.42,ze),I(0,2.42,zr)],stone);
  FK.faceY(g,I,S,-3.4,3.4,2.42,0,zr,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,6,6);const m=W/2,wy=H*0.7;
    g.fillStyle=stoneD;g.beginPath();g.arc(m,wy,15,0,7);g.fill();g.fillStyle='#2a3350';g.beginPath();g.arc(m,wy,12.2,0,7);g.fill();const gr=g.createRadialGradient(m,wy,0,m,wy,12);gr.addColorStop(0,'#ffe9a8');gr.addColorStop(1,'#e8a850');g.fillStyle=gr;g.beginPath();g.arc(m,wy,11.4,0,7);g.fill();g.strokeStyle=stoneD;g.lineWidth=1.4;for(let k=0;k<8;k++){const a=k/8*6.283;g.beginPath();g.moveTo(m,wy);g.lineTo(m+Math.cos(a)*11.4,wy+Math.sin(a)*11.4);g.stroke();g.beginPath();g.arc(m+Math.cos(a)*7,wy+Math.sin(a)*7,2.3,0,7);g.stroke();}g.fillStyle=gold;g.beginPath();g.arc(m,wy,2.4,0,7);g.fill();
    [m-17,m,m+17].forEach((x,i)=>{const h=i===1?26:20;g.fillStyle=stoneD;g.beginPath();g.moveTo(x-5.4,H*0.34);g.lineTo(x-5.4,H*0.34+h-8);g.quadraticCurveTo(x-5.4,H*0.34+h-1,x,H*0.34+h+4);g.quadraticCurveTo(x+5.4,H*0.34+h-1,x+5.4,H*0.34+h-8);g.lineTo(x+5.4,H*0.34);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.moveTo(x-3.4,H*0.34);g.lineTo(x-3.4,H*0.34+h-8);g.quadraticCurveTo(x-3.4,H*0.34+h-2,x,H*0.34+h+1.6);g.quadraticCurveTo(x+3.4,H*0.34+h-2,x+3.4,H*0.34+h-8);g.lineTo(x+3.4,H*0.34);g.fill();});
    g.fillStyle=stoneD;g.fillRect(0,H*0.3,W,2);g.fillStyle=stoneD;for(let k=0;k<5;k++){g.fillRect(m-W*0.4+k*W*0.2,H*0.3+2,1.6,7);}},{clip:[[-3.4,0],[3.4,0],[3.4,ze],[0,zr]],dark:0});
  /* corbel course + crenellated gatehouse porch */
  FK.box(g,I,-2.4,2.4,2.4,4.2,0,3.6,'#c8c0ae','#b8b1a0',stoneD);
  FK.faceY(g,I,S,-2.4,2.4,4.2,0,3.6,(g,W,H)=>{FT_TEX.stone(g,W,H,'#b8b1a0',8,5.6);const m=W/2;g.fillStyle='#2a1c10';g.beginPath();g.moveTo(m-14,0);g.lineTo(m-14,16);g.quadraticCurveTo(m-14,32,m,36);g.quadraticCurveTo(m+14,32,m+14,16);g.lineTo(m+14,0);g.fill();const gr=g.createLinearGradient(0,0,0,32);gr.addColorStop(0,'#ffcf7a');gr.addColorStop(1,'#c86a2a');g.fillStyle=gr;g.beginPath();g.moveTo(m-11,0);g.lineTo(m-11,16);g.quadraticCurveTo(m-11,29,m,33);g.quadraticCurveTo(m+11,29,m+11,16);g.lineTo(m+11,0);g.fill();g.fillStyle='#5a3a1e';g.fillRect(m-11,0,10.4,20);g.fillRect(m+0.6,0,10.4,20);g.strokeStyle='#3a2410';g.lineWidth=0.8;for(let k=0;k<5;k++){g.beginPath();g.moveTo(m-11+k*2.2,0);g.lineTo(m-11+k*2.2,20);g.moveTo(m+0.6+k*2.2,0);g.lineTo(m+0.6+k*2.2,20);g.stroke();}g.fillStyle='#3a3a42';g.fillRect(m-11,6,22,1.6);g.fillRect(m-11,14,22,1.6);for(let k=0;k<6;k++){g.beginPath();g.arc(m-9+k*3.6,10,0.9,0,7);g.fill();}g.fillStyle='#3a3a42';for(let k=0;k<7;k++){g.beginPath();g.moveTo(m-11+k*3.4,20);g.lineTo(m-9.3+k*3.4,15);g.lineTo(m-7.6+k*3.4,20);g.fill();}g.strokeStyle=stoneD;g.lineWidth=2.2;g.beginPath();g.moveTo(m-14,0);g.lineTo(m-14,16);g.quadraticCurveTo(m-14,32,m,36);g.quadraticCurveTo(m+14,32,m+14,16);g.lineTo(m+14,0);g.stroke();});
  FK.faceX(g,I,S,2.4,2.4,4.2,0,3.6,(g,W,H)=>FT_TEX.stone(g,W,H,stoneD,9,5.6));
  FK.poly(g,[I(-2.6,2.3,3.6),I(2.6,2.3,3.6),I(2.6,4.4,3.6),I(-2.6,4.4,3.6)],'#a8a190');for(let k=0;k<5;k++){FK.box(g,I,-2.6+k*1.08,-2.0+k*1.08,4.15,4.4,3.6,4.2,'#c4bcaa',stone,stoneD);}FK.box(g,I,2.2,2.6,2.8,3.3,3.6,4.2,'#c4bcaa',stone,stoneD);FK.box(g,I,2.2,2.6,3.5,4.0,3.6,4.2,'#c4bcaa',stone,stoneD);
  /* heraldic banners + torches at the gate */
  [[-2.9,red],[2.9,blue]].forEach(([X,c],i)=>{const t=I(X,4.5,3.4),b=I(X,4.5,0.9);FK.ln(g,[t[0],t[1]-S*0.2],[b[0],b[1]],'#5a4030',S*0.1);FK.poly(g,[[t[0]-S*0.5,t[1]],[t[0]+S*0.5,t[1]],[t[0]+S*0.5,t[1]+S*2.2],[t[0],t[1]+S*1.8],[t[0]-S*0.5,t[1]+S*2.2]],c,'rgba(0,0,0,.3)',S*0.04);FK.ell(g,[t[0],t[1]+S*0.9],S*0.22,S*0.3,gold);FK.poly(g,[[t[0]-S*0.3,t[1]+S*0.7],[t[0]+S*0.35,t[1]+S*0.5],[t[0]+S*0.1,t[1]+S*1.05]],gold);});
  [[-1.6],[1.6]].forEach(([X])=>{const p=I(X,4.3,1.8);FB.glow(g,[p[0],p[1]-S*0.6],S*1.4,'rgba(255,170,80,.5)');FK.ln(g,p,[p[0],p[1]-S*0.7],'#4a3020',S*0.1);FK.poly(g,[[p[0]-S*0.14,p[1]-S*0.7],[p[0]+S*0.14,p[1]-S*0.7],[p[0],p[1]-S*1.3]],'#f08a24');});
  /* the gilded griffon on the gable apex */
  {const p=I(0,2.5,zr+0.1);g.save();g.translate(p[0],p[1]);g.scale(1.55,1.55);FK.poly(g,[[-S*0.9,0],[-S*0.7,-S*0.5],[-S*0.2,-S*0.8],[S*0.4,-S*0.7],[S*0.9,-S*0.2],[S*0.8,0]],gold,'#8a6a10',S*0.05);FK.poly(g,[[-S*0.3,-S*0.8],[-S*0.9,-S*1.7],[-S*0.2,-S*1.3],[S*0.2,-S*1.9],[S*0.5,-S*0.9]],'#f4d060','#8a6a10',S*0.05);FK.poly(g,[[S*0.4,-S*0.7],[S*0.7,-S*1.1],[S*1.3,-S*1.2],[S*1.0,-S*0.8],[S*1.3,-S*0.6],[S*0.8,-S*0.5]],gold,'#8a6a10',S*0.05);FK.ell(g,[S*0.9,-S*1.0],S*0.06,S*0.06,'#222');FK.ln(g,[-S*0.8,-S*0.2],[-S*1.5,-S*0.9],gold,S*0.12);g.restore();}
};
/* ====================== 5. GOTHIC: the Gargoyle Aerie (dark nave, glowing rose window, pinnacled buttresses, bats) ====================== */
FT_SKIN.gothic=function(g,I,S,o){const r=mulberry(61),st='#5d5a6c',stD='#3f3d4e',stL='#78758a',slate='#2b2937',glowG='#9be37a',glowA='#ffbe5a',glowV='#9a62e0';
  /* side aisle with a lean-to roof, then the tall nave */
  FK.box(g,I,3.0,4.5,-3.6,1.6,0,2.8,'#6a6779',st,stD);FK.faceX(g,I,S,4.5,-3.6,1.6,0,2.8,(g,W,H)=>{FT_TEX.stone(g,W,H,st,3,6,'rgba(10,10,20,.4)');[W*0.16,W*0.42,W*0.68,W*0.9].forEach((x,i)=>{g.fillStyle=stD;g.fillRect(x-4,0,8,H*0.8);g.fillStyle='#1a1a28';g.beginPath();g.moveTo(x-2.6,6);g.lineTo(x-2.6,16);g.quadraticCurveTo(x-2.6,22,x,25);g.quadraticCurveTo(x+2.6,22,x+2.6,16);g.lineTo(x+2.6,6);g.fill();const gr=g.createLinearGradient(0,6,0,25);gr.addColorStop(0,i%2?glowG:glowA);gr.addColorStop(1,i%2?'#3a8a4a':'#c8602a');g.fillStyle=gr;g.beginPath();g.moveTo(x-1.6,7);g.lineTo(x-1.6,16);g.quadraticCurveTo(x-1.6,21,x,23.4);g.quadraticCurveTo(x+1.6,21,x+1.6,16);g.lineTo(x+1.6,7);g.fill();});});
  FK.faceY(g,I,S,3.0,4.5,1.6,0,2.8,(g,W,H)=>FT_TEX.stone(g,W,H,st,5,6,'rgba(10,10,20,.4)'),{dark:0});
  FK.poly(g,[I(3.0,-3.8,2.8),I(3.0,1.8,2.8),I(4.7,1.8,2.4),I(4.7,-3.8,2.4)],slate);for(let k=1;k<6;k++)FK.ln(g,I(3.0+0.3*k,-3.8,2.8-0.07*k),I(3.0+0.3*k,1.8,2.8-0.07*k),'rgba(0,0,0,.35)',S*0.05);
  FK.box(g,I,-3.0,3.0,-4.2,2.2,0,5.2,'#6a677c',st,stD);
  FK.faceX(g,I,S,3.0,-4.2,2.2,2.8,5.2,(g,W,H)=>{FT_TEX.stone(g,W,H,st,8,6,'rgba(10,10,20,.4)');[W*0.18,W*0.42,W*0.66,W*0.9].forEach((x,i)=>{g.fillStyle='#1a1a28';g.beginPath();g.moveTo(x-2.4,3);g.lineTo(x-2.4,12);g.quadraticCurveTo(x-2.4,17,x,20);g.quadraticCurveTo(x+2.4,17,x+2.4,12);g.lineTo(x+2.4,3);g.fill();g.fillStyle=i%2?glowA:glowG;g.beginPath();g.moveTo(x-1.5,4);g.lineTo(x-1.5,12);g.quadraticCurveTo(x-1.5,16,x,18);g.quadraticCurveTo(x+1.5,16,x+1.5,12);g.lineTo(x+1.5,4);g.fill();});},{dark:0.25});
  /* flying buttresses from the aisle wall up to the nave */
  [-2.6,-0.4,1.8].forEach(Y=>{FK.ln(g,I(4.5,Y,2.4),I(3.1,Y,4.4),stL,S*0.34);FK.box(g,I,4.4,4.8,Y-0.25,Y+0.25,0,2.9,'#7c7990',stL,stD);FK.poly(g,[I(4.4,Y-0.25,2.9),I(4.8,Y-0.25,2.9),I(4.6,Y,3.6)],stL);});
  /* the steep slate roof, ridge line with iron crest */
  const ze=5.2,zr=11.0;FB.slopeRight(g,I,0,3.5,-4.6,2.7,zr,ze-0.2,9,14,(i,j)=>({fill:FK.sh(slate,((i*3+j*5)%7-3)*0.03+(r()-0.5)*0.04),stroke:'rgba(0,0,0,.4)',lw:0.5}));
  FK.ln(g,I(0,-4.6,zr),I(0,2.7,zr),'#14131c',S*0.14);for(let k=0;k<9;k++){const q=I(0,-4.3+k*0.85,zr);FK.poly(g,[[q[0]-S*0.1,q[1]],[q[0],q[1]-S*0.55],[q[0]+S*0.1,q[1]]],'#14131c');}
  /* front gable with the great rose window and a lancet-arched portal */
  FK.poly(g,[I(-3.0,2.22,ze),I(3.0,2.22,ze),I(0,2.22,zr-0.1)],st);
  FK.faceY(g,I,S,-3.0,3.0,2.22,0,zr,(g,W,H)=>{FT_TEX.stone(g,W,H,st,12,6,'rgba(10,10,20,.4)');const m=W/2;
    const rwy=H-52;g.fillStyle=stD;g.beginPath();g.arc(m,rwy,14.5,0,7);g.fill();g.fillStyle='#14131c';g.beginPath();g.arc(m,rwy,12,0,7);g.fill();const gr=g.createRadialGradient(m,rwy,0,m,rwy,12);gr.addColorStop(0,'#f6ffd0');gr.addColorStop(0.5,glowG);gr.addColorStop(1,'#2a7a4a');g.fillStyle=gr;g.beginPath();g.arc(m,rwy,11.2,0,7);g.fill();g.strokeStyle='#14131c';g.lineWidth=1.3;for(let k=0;k<10;k++){const a=k/10*6.283;g.beginPath();g.moveTo(m,rwy);g.lineTo(m+Math.cos(a)*11.2,rwy+Math.sin(a)*11.2);g.stroke();g.beginPath();g.arc(m+Math.cos(a)*7.4,rwy+Math.sin(a)*7.4,2.4,0,7);g.stroke();}g.fillStyle='#14131c';g.beginPath();g.arc(m,rwy,2.6,0,7);g.fill();
    /* a pair of bat wings carved in the tympanum */g.fillStyle='#2a2838';g.beginPath();g.moveTo(m,rwy-20);g.quadraticCurveTo(m-12,rwy-26,m-18,rwy-18);g.quadraticCurveTo(m-12,rwy-20,m-9,rwy-16);g.quadraticCurveTo(m-5,rwy-19,m,rwy-14);g.quadraticCurveTo(m+5,rwy-19,m+9,rwy-16);g.quadraticCurveTo(m+12,rwy-20,m+18,rwy-18);g.quadraticCurveTo(m+12,rwy-26,m,rwy-20);g.fill();
    const pw=26,ph=H-76;g.fillStyle=stD;g.beginPath();g.moveTo(m-pw/2-5,0);g.lineTo(m-pw/2-5,ph-6);g.quadraticCurveTo(m-pw/2-5,ph+14,m,ph+22);g.quadraticCurveTo(m+pw/2+5,ph+14,m+pw/2+5,ph-6);g.lineTo(m+pw/2+5,0);g.fill();g.fillStyle='#161420';g.beginPath();g.moveTo(m-pw/2,0);g.lineTo(m-pw/2,ph-6);g.quadraticCurveTo(m-pw/2,ph+10,m,ph+16);g.quadraticCurveTo(m+pw/2,ph+10,m+pw/2,ph-6);g.lineTo(m+pw/2,0);g.fill();const gp=g.createLinearGradient(0,0,0,ph+16);gp.addColorStop(0,'#c49cff');gp.addColorStop(1,'#5a2aa0');g.fillStyle=gp;g.beginPath();g.moveTo(m-pw/2+2,0);g.lineTo(m-pw/2+2,ph-6);g.quadraticCurveTo(m-pw/2+2,ph+8,m,ph+13);g.quadraticCurveTo(m+pw/2-2,ph+8,m+pw/2-2,ph-6);g.lineTo(m+pw/2-2,0);g.fill();g.fillStyle='#2a2430';g.fillRect(m-pw/2+2,0,pw/2-2.4,ph-4);g.fillRect(m+0.4,0,pw/2-2.4,ph-4);g.strokeStyle='#14131c';g.lineWidth=1;for(let k=1;k<4;k++){g.beginPath();g.moveTo(m-pw/2+2,k*ph/4);g.lineTo(m+pw/2-2,k*ph/4);g.stroke();}g.fillStyle='#3a3a44';[0.2,0.6].forEach(f=>{g.fillRect(m-pw/2+2,f*ph,pw/2-2.4,1.6);g.fillRect(m+0.4,f*ph,pw/2-2.4,1.6);});for(let k=0;k<3;k++){g.strokeStyle='#5a5668';g.lineWidth=1.4;g.beginPath();g.moveTo(m-pw/2-3+k*0,ph-4);g.quadraticCurveTo(m-pw/2-3,ph+12+k*0,m,ph+19);g.stroke();break;}},{clip:[[-3.0,0],[3.0,0],[3.0,ze],[0,zr-0.1]],dark:0});
  /* corner buttress pinnacles with crockets and finials, and a perched gargoyle on each */
  [[-3.2,2.5],[3.2,2.5]].forEach(([X,Y],i)=>{FK.box(g,I,X-0.45,X+0.45,Y-0.4,Y+0.4,0,6.0,'#6a677c',st,stD);const t=I(X,Y,6.0);FK.poly(g,[[t[0]-S*0.7,t[1]],[t[0]+S*0.7,t[1]],[t[0],t[1]-S*1.7]],slate);FK.poly(g,[[t[0],t[1]],[t[0]+S*0.7,t[1]],[t[0],t[1]-S*1.7]],'#1a1824');FK.ln(g,[t[0],t[1]-S*1.7],[t[0],t[1]-S*2.2],'#14131c',S*0.08);for(let k=0;k<3;k++)FK.ell(g,[t[0]+S*(0.1+k*0.05),t[1]-S*(0.5+k*0.4)],S*0.1,S*0.1,stL);const gp=I(X+(i?0.3:-0.3),Y+0.3,3.5);g.save();g.translate(gp[0],gp[1]);FK.poly(g,[[-S*0.5,0],[-S*0.4,-S*0.7],[S*0.1,-S*0.9],[S*0.5,-S*0.6],[S*0.4,0]],'#4a4758','#2a2838',S*0.04);FK.poly(g,[[-S*0.3,-S*0.7],[-S*0.9,-S*1.2],[-S*0.2,-S*1.0]],'#3a3848');FK.poly(g,[[S*0.2,-S*0.8],[S*0.9,-S*1.2],[S*0.4,-S*0.6]],'#3a3848');FK.ell(g,[S*0.1,-S*0.8],S*0.07,S*0.07,glowA);g.restore();});
  /* glow, mist and bats */
  FB.glow(g,I(0,4.0,1.0),S*3.2,'rgba(170,110,255,.34)');
  for(let k=0;k<9;k++){const p=I(-3.8+k*1.0,4.4+(k%3)*0.4,0.2);g.fillStyle='rgba(200,215,210,.17)';g.beginPath();g.ellipse(p[0],p[1],S*(1.0+(k%3)*0.3),S*0.35,0,0,7);g.fill();}
  [[-4.0,6.0,0],[2.8,8.3,1],[4.6,5.6,2],[-1.2,12.0,3]].forEach(([X,Z,v])=>{const p=I(X,2.6,Z);g.save();g.translate(p[0],p[1]);g.scale(0.9+v*0.08,0.9+v*0.08);g.fillStyle='#10101a';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-S*0.5,-S*0.5,-S*1.1,-S*0.1);g.quadraticCurveTo(-S*0.8,-S*0.15,-S*0.6,S*0.2);g.quadraticCurveTo(-S*0.3,-S*0.1,0,S*0.25);g.quadraticCurveTo(S*0.3,-S*0.1,S*0.6,S*0.2);g.quadraticCurveTo(S*0.8,-S*0.15,S*1.1,-S*0.1);g.quadraticCurveTo(S*0.5,-S*0.5,0,0);g.fill();g.restore();});
  /* crooked iron fence + lanterns */
  [-3.6,-2.2,-0.8].forEach((X,i)=>{for(let k=0;k<2;k++){const a=I(X+k*0.55,5.0,0),h=S*(1.5+(i+k)%3*0.2);FK.ln(g,a,[a[0]+S*((k?0.1:-0.08)),a[1]-h],'#16151f',S*0.09);FK.poly(g,[[a[0]-S*0.12+S*0.05,a[1]-h+S*0.1],[a[0]+S*0.12,a[1]-h+S*0.1],[a[0]+S*0.05,a[1]-h-S*0.3]],'#16151f');}FK.ln(g,I(X,5.0,0.9),I(X+0.55,5.0,0.9),'#16151f',S*0.06);});
  [[1.0],[2.8]].forEach(([X])=>{const p=I(X,5.0,2.0);FK.ln(g,I(X,5.0,0),p,'#16151f',S*0.1);FB.glow(g,[p[0],p[1]-S*0.3],S*1.3,'rgba(150,240,130,.55)');FK.poly(g,[[p[0]-S*0.2,p[1]-S*0.5],[p[0]+S*0.2,p[1]-S*0.5],[p[0]+S*0.15,p[1]+S*0.1],[p[0]-S*0.15,p[1]+S*0.1]],'#c8ffb0','#16151f',S*0.05);});
};

FB.onion=function(g,p,w,h,c1,c2,n){g.save();g.beginPath();g.moveTo(p[0]-w*0.7,p[1]);g.bezierCurveTo(p[0]-w*1.5,p[1]-h*0.35,p[0]-w*0.45,p[1]-h*0.68,p[0],p[1]-h);g.bezierCurveTo(p[0]+w*0.45,p[1]-h*0.68,p[0]+w*1.5,p[1]-h*0.35,p[0]+w*0.7,p[1]);g.closePath();g.clip();n=n||8;for(let k=0;k<n;k++){g.fillStyle=k%2?c1:c2;g.fillRect(p[0]-w*1.5+k*w*3/n,p[1]-h,w*3/n+0.5,h+1);}const gr=g.createLinearGradient(p[0]-w,0,p[0]+w,0);gr.addColorStop(0,'rgba(255,255,255,.3)');gr.addColorStop(0.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(8,12,30,.45)');g.fillStyle=gr;g.fillRect(p[0]-w*1.5,p[1]-h,w*3,h+1);g.restore();FK.ell(g,[p[0],p[1]-h-w*0.18],w*0.18,w*0.18,'#e8c84a');FK.ln(g,[p[0],p[1]-h-w*0.3],[p[0],p[1]-h-w*0.9],'#e8c84a',w*0.08);};
/* ====================== 6. BAVARIAN: the Ballonhalle (half-timbered hall, painted hot-air-balloon mural, tile roof with a lozenge band) ====================== */
FT_SKIN.bavarian=function(g,I,S,o){const r=mulberry(71),cream='#f2e8cc',tim='#5a3a22',tile='#b8432c',blue='#2a5fa8',white='#f8f4ea';
  FK.box(g,I,-3.8,3.8,-3.8,2.4,0,5.0,'#f6eed6',cream,'#d8ccaa');
  const frame=(g,W,H,stories)=>{g.fillStyle=tim;const pw=2.4;for(let x=0;x<=W-1;x+=W/Math.max(2,Math.round(W/13))){g.fillRect(Math.min(x,W-pw),0,pw,H);}[0,H*0.5-1.2,H-2.4].forEach(y=>g.fillRect(0,y,W,2.4));};
  FK.faceX(g,I,S,3.8,-3.8,2.4,0,5.0,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,3);frame(g,W,H);const nx=Math.round(W/13);g.strokeStyle=tim;g.lineWidth=1.8;for(let k=0;k<nx;k++){const x0=k*W/nx+1.2,x1=(k+1)*W/nx-1.2;g.beginPath();g.moveTo(x0,H*0.5+1.2);g.lineTo(x1,H-2.4);g.stroke();}
    [[0.2],[0.5],[0.8]].forEach(([f],i)=>[8,H*0.5+6].forEach((y,j)=>{const x=W*f-5;g.fillStyle='#2a2018';g.fillRect(x-1,y-1,12,15);g.fillStyle='#ffe29a';g.fillRect(x,y,10,13);g.strokeStyle=tim;g.lineWidth=0.8;g.beginPath();g.moveTo(x+5,y);g.lineTo(x+5,y+13);g.moveTo(x,y+6);g.lineTo(x+10,y+6);g.stroke();[[x-5.4,'#2a5fa8'],[x+10.4,'#f8f4ea']].forEach(([sx,sc])=>{g.fillStyle=j?'#2a5fa8':'#f8f4ea';g.fillRect(sx,y,5,13);g.fillStyle='#d9342b';g.beginPath();g.arc(sx+2.5,y+4,1.4,0,7);g.fill();});g.fillStyle='#6a4a2a';g.fillRect(x-1,y-2,12,2.4);for(let q=0;q<5;q++){g.fillStyle=q%2?'#e8503a':'#f08aa0';g.beginPath();g.arc(x+q*2.4,y-3,1.5,0,7);g.fill();}}));});
  /* the tile roof: red tiles, with a blue-and-white lozenge band across the middle */
  const ze=4.0,zr=9.8;const Q=FB.slopeRight(g,I,0,4.6,-4.2,2.9,zr,ze,9,18,(i,j)=>{const band=i>=3&&i<=5,loz=band&&((i+j)%2===0);return{fill:loz?((i===4)?blue:white):FK.sh(tile,((i*7+j*3)%5-2)*0.03+(j%2?0.025:-0.015)),stroke:'rgba(40,10,6,.3)',lw:0.5};});
  /* two little dormers */[[0.28,0.36],[0.7,0.36]].forEach(([u,v])=>{const c=Q(u,v);FK.poly(g,[[c[0]-S*0.7,c[1]-S*0.1],[c[0]+S*0.7,c[1]-S*0.1],[c[0]+S*0.7,c[1]+S*0.9],[c[0]-S*0.7,c[1]+S*0.9]],cream,tim,S*0.07);FK.poly(g,[[c[0]-S*0.5,c[1]+S*0.1],[c[0]+S*0.5,c[1]+S*0.1],[c[0]+S*0.5,c[1]+S*0.75],[c[0]-S*0.5,c[1]+S*0.75]],'#ffe29a');FK.ln(g,[c[0],c[1]+S*0.1],[c[0],c[1]+S*0.75],tim,S*0.05);FK.poly(g,[[c[0]-S*0.95,c[1]-S*0.05],[c[0],c[1]-S*0.9],[c[0]+S*0.95,c[1]-S*0.05]],tile,'#5a1a10',S*0.06);});
  /* the gable end: timber framing, a painted hot-air balloon mural, carved bargeboards, flower boxes, double doors */
  FK.poly(g,[I(-3.8,2.42,ze+0.6),I(3.8,2.42,ze+0.6),I(0,2.42,zr)],cream);
  FK.faceY(g,I,S,-3.8,3.8,2.42,0,zr,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,9);const m=W/2;g.fillStyle=tim;[0,H*0.3,H*0.5-1.2].forEach(y=>g.fillRect(0,y,W,2.4));g.fillRect(0,0,2.6,H*0.5);g.fillRect(W-2.6,0,2.6,H*0.5);g.fillRect(m-1.2,0,2.4,H*0.3);
    /* door */g.fillStyle='#2a1a10';g.beginPath();g.moveTo(m-12,0);g.lineTo(m-12,20);g.arc(m,20,12,Math.PI,0);g.lineTo(m+12,0);g.fill();g.fillStyle='#2a5fa8';g.beginPath();g.moveTo(m-10,0);g.lineTo(m-10,20);g.arc(m,20,10,Math.PI,0);g.lineTo(m+10,0);g.fill();g.strokeStyle='#f8f4ea';g.lineWidth=1.2;g.beginPath();g.moveTo(m,0);g.lineTo(m,30);g.stroke();g.fillStyle='#f8f4ea';[m-5,m+5].forEach(x=>{g.beginPath();g.moveTo(x,12);g.bezierCurveTo(x-4,16,x-2,19,x,17);g.bezierCurveTo(x+2,19,x+4,16,x,12);g.fill();});g.fillStyle='#e8c84a';g.beginPath();g.arc(m-2.6,12,0.9,0,7);g.arc(m+2.6,12,0.9,0,7);g.fill();
    /* ground-floor windows with heart shutters */[W*0.17,W*0.83].forEach((x,i)=>{g.fillStyle='#2a2018';g.fillRect(x-7,9,14,18);g.fillStyle='#ffe29a';g.fillRect(x-6,10,12,16);g.strokeStyle=tim;g.lineWidth=0.9;g.beginPath();g.moveTo(x,10);g.lineTo(x,26);g.moveTo(x-6,18);g.lineTo(x+6,18);g.stroke();[x-12,x+6.5].forEach(sx=>{g.fillStyle=i?'#f8f4ea':'#2a5fa8';g.fillRect(sx,9,5.5,18);g.fillStyle='#d9342b';g.beginPath();g.moveTo(sx+2.7,17);g.bezierCurveTo(sx-0.6,21,sx+1,23.5,sx+2.7,22);g.bezierCurveTo(sx+4.5,23.5,sx+6,21,sx+2.7,17);g.fill();});g.fillStyle='#6a4a2a';g.fillRect(x-8,5.4,16,3.2);for(let q=0;q<6;q++){g.fillStyle=q%2?'#e8503a':'#f08aa0';g.beginPath();g.arc(x-7+q*2.8,9.4,1.8,0,7);g.fill();}});
    /* upper windows */[W*0.17,W*0.83].forEach((x,i)=>{g.fillStyle='#2a2018';g.fillRect(x-6,H*0.3+6,12,14);g.fillStyle='#ffe29a';g.fillRect(x-5,H*0.3+7,10,12);g.strokeStyle=tim;g.lineWidth=0.9;g.beginPath();g.moveTo(x,H*0.3+7);g.lineTo(x,H*0.3+19);g.stroke();[x-10.5,x+5.5].forEach(sx=>{g.fillStyle=i?'#2a5fa8':'#f8f4ea';g.fillRect(sx,H*0.3+6,5,14);});});
    /* the balloon mural: a blue-and-white lozenge envelope, basket, ropes, two clouds */const bx=m-9,by=H*0.69,br=8.6;g.fillStyle='#8ec8f0';g.beginPath();g.arc(bx,by-1,14,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';[[bx-10,by+7],[bx+7,by-7]].forEach(([cx,cy])=>{for(let k=0;k<3;k++){g.beginPath();g.arc(cx+k*3.4,cy-(k===1?1.4:0),2.8,0,7);g.fill();}});
    g.save();g.beginPath();g.ellipse(bx,by+2,br*0.92,br*1.05,0,0,7);g.clip();for(let k=-6;k<7;k++)for(let q=-4;q<5;q++){g.fillStyle=(k+q)%2?'#f8f4ea':'#2a5fa8';g.beginPath();g.moveTo(bx+k*3.4,by+q*3.4+2-3.4);g.lineTo(bx+k*3.4+3.4,by+q*3.4+2);g.lineTo(bx+k*3.4,by+q*3.4+2+3.4);g.lineTo(bx+k*3.4-3.4,by+q*3.4+2);g.closePath();g.fill();}g.restore();g.strokeStyle='#14305a';g.lineWidth=0.9;g.beginPath();g.ellipse(bx,by+2,br*0.92,br*1.05,0,0,7);g.stroke();g.strokeStyle='#5a3a22';g.lineWidth=0.7;[[-5,0],[5,0]].forEach(([dx])=>{g.beginPath();g.moveTo(bx+dx,by-9);g.lineTo(bx+dx*0.5,by-13);g.stroke();});g.fillStyle='#8a5a2a';g.fillRect(bx-2.6,by-13.4,5.2,3);g.strokeStyle='#d9342b';g.lineWidth=0.9;g.beginPath();g.moveTo(bx-2.6,by-12);g.lineTo(bx+2.6,by-12);g.stroke();
    /* carved bargeboards along both rake edges */g.fillStyle=tim;g.beginPath();g.moveTo(-2,H*0.5-2);g.lineTo(m,H+1);g.lineTo(m,H-4.5);g.lineTo(5,H*0.5-6);g.closePath();g.fill();g.beginPath();g.moveTo(W+2,H*0.5-2);g.lineTo(m,H+1);g.lineTo(m,H-4.5);g.lineTo(W-5,H*0.5-6);g.closePath();g.fill();g.fillStyle='#f8f4ea';for(let k=0;k<9;k++){const t=(k+0.5)/9;g.beginPath();g.arc(2+t*(m-2),H*0.5-4+t*(H*0.5+2)-2,1.2,0,7);g.arc(W-2-t*(m-2),H*0.5-4+t*(H*0.5+2)-2,1.2,0,7);g.fill();}},{clip:[[-3.8,0],[3.8,0],[3.8,ze+0.6],[0,zr],[-3.8,ze+0.6]],dark:0});
  FK.ln(g,I(-4.3,2.9,ze-0.1),I(0,2.9,zr+0.1),tim,S*0.16);FK.ln(g,I(4.3,2.9,ze-0.1),I(0,2.9,zr+0.1),tim,S*0.16);
  /* wooden balcony across the front of the upper floor */
  FK.box(g,I,-2.8,2.8,2.4,3.5,2.5,2.7,'#9a6a3e','#7a4a28','#5a3418');for(let k=0;k<=10;k++){const X=-2.7+k*0.54;FK.ln(g,I(X,3.45,2.7),I(X,3.45,3.5),tim,S*0.08);}FK.ln(g,I(-2.8,3.5,3.5),I(2.8,3.5,3.5),tim,S*0.12);FK.faceY(g,I,S,-2.7,2.7,3.5,2.8,3.5,(g,W,H)=>{for(let k=0;k<9;k++){const x=3+k*6;g.fillStyle='#d9342b';g.beginPath();g.moveTo(x+3,H*0.34);g.bezierCurveTo(x-0.6,H*0.66,x+1.4,H*0.9,x+3,H*0.74);g.bezierCurveTo(x+4.6,H*0.9,x+6.6,H*0.66,x+3,H*0.34);g.fill();}for(let k=0;k<20;k++){g.fillStyle=k%3?'#e8503a':'#f08aa0';g.beginPath();g.arc(3+k*2.7,H+1,1.7,0,7);g.fill();}},{dark:0});
  [-2.6,2.6].forEach(X=>FK.ln(g,I(X,3.4,0.2),I(X,3.4,2.5),tim,S*0.2));
  /* one small onion cupola on the ridge, blue and white, with a balloon vane */
  FK.box(g,I,-0.5,0.5,-1.8,-0.8,zr-0.1,zr+0.7,'#f4ead0',cream,'#d8ccaa');{const p=I(0,-1.3,zr+0.7);FB.onion(g,p,S*0.8,S*1.7,'#2a5fa8','#f8f4ea',10);const t=[p[0],p[1]-S*2.4];FK.ln(g,t,[t[0],t[1]-S*0.5],'#e8c84a',S*0.06);FK.ell(g,[t[0],t[1]-S*0.8],S*0.22,S*0.27,'#d9342b');}
  /* blue-and-white bunting over the doors */
  {const a=I(-3.4,3.6,3.4),b=I(3.4,3.6,3.4);for(let k=0;k<=14;k++){const t=k/14,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t+Math.sin(t*Math.PI)*S*0.8;if(k<14)FK.poly(g,[[x,y],[x+S*0.3,y+S*0.04],[x+S*0.15,y+S*0.45]],k%2?'#f8f4ea':'#2a5fa8','rgba(0,0,0,.25)',S*0.03);}}
};
/* ====================== 7. FIESTA: Palacio de los Alebrijes (baroque retablo facade, Talavera dome, a giant alebrije mural) ====================== */
FT_SKIN.fiesta=function(g,I,S,o){const r=mulberry(81),pink='#d8527a',ochre='#e9a23c',cream='#f6e3b8',terra='#c4572e',blue='#2f6fb8',yel='#f2c230',teal='#2aa8a0',org='#f0802a';
  /* hall */
  FK.box(g,I,-3.6,3.6,-3.4,2.2,0,4.4,'#f0b04a',ochre,'#c8802a');
  FK.faceX(g,I,S,3.6,-3.4,2.2,0,4.4,(g,W,H)=>{FT_TEX.stucco(g,W,H,ochre,4);g.fillStyle=pink;g.fillRect(0,0,W,4);g.fillStyle=teal;g.fillRect(0,4,W,1.6);
    /* the alebrije: a winged, patterned fantastic beast painted on a deep-blue panel */g.fillStyle='#1d2f6a';g.fillRect(4,8,W-8,H-13);g.strokeStyle=yel;g.lineWidth=1.2;g.strokeRect(4.6,8.6,W-9.2,H-14.2);g.fillStyle='rgba(255,255,255,.7)';for(let k=0;k<10;k++){g.beginPath();g.arc(8+r()*(W-16),11+r()*(H-20),0.6,0,7);g.fill();}
    const cx=W/2,cy=H*0.5;[1,-1].forEach(sg=>{const wing=(col,s)=>{g.fillStyle=col;g.beginPath();g.moveTo(cx+sg*3,cy+2);g.bezierCurveTo(cx+sg*(10*s),cy-24*s,cx+sg*(28*s),cy-20*s,cx+sg*(26*s),cy-4*s);g.bezierCurveTo(cx+sg*(24*s),cy+6*s,cx+sg*(12*s),cy+10*s,cx+sg*3,cy+2);g.fill();};wing(org,1);wing(pink,0.78);wing(yel,0.56);wing(teal,0.34);g.fillStyle='#1d2f6a';for(let k=0;k<6;k++){g.beginPath();g.arc(cx+sg*(14+k*2.6),cy-8+Math.sin(k)*4,1,0,7);g.fill();}});
    g.fillStyle=teal;g.beginPath();g.ellipse(cx,cy+3,4.4,9,0,0,7);g.fill();g.fillStyle=yel;for(let k=0;k<5;k++){g.beginPath();g.arc(cx,cy-3+k*3.2,1.2,0,7);g.fill();}g.fillStyle=pink;g.beginPath();g.arc(cx,cy-9,5,0,7);g.fill();g.fillStyle=org;g.beginPath();g.moveTo(cx-4,cy-12);g.lineTo(cx-7,cy-19);g.lineTo(cx-1,cy-13);g.moveTo(cx+4,cy-12);g.lineTo(cx+7,cy-19);g.lineTo(cx+1,cy-13);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx-2,cy-9.5,1.3,0,7);g.arc(cx+2,cy-9.5,1.3,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(cx-2,cy-9.5,0.6,0,7);g.arc(cx+2,cy-9.5,0.6,0,7);g.fill();g.strokeStyle=yel;g.lineWidth=1;g.beginPath();g.moveTo(cx+1,cy+11);g.bezierCurveTo(cx+8,cy+18,cx+14,cy+12,cx+12,cy+7);g.stroke();});
  FK.poly(g,[I(-3.8,-3.6,4.4),I(3.8,-3.6,4.4),I(3.8,2.4,4.4),I(-3.8,2.4,4.4)],cream);FK.ln(g,I(-3.8,2.4,4.4),I(3.8,2.4,4.4),pink,S*0.16);FK.ln(g,I(3.8,2.4,4.4),I(3.8,-3.6,4.4),'#a83a5a',S*0.16);
  /* the Talavera-tile dome and lantern */
  const ap=FB.dome(g,I,S,0.2,-0.9,2.9,4.4,3.0,k=>['#2f6fb8','#f6efe0','#f2c230','#2f6fb8','#f6efe0','#2aa8a0'][k%6],12,'#1c4a86');{const c=I(0.2,-0.9,4.4);[[0.3,'#f2c230'],[0.58,'#d8527a']].forEach(([f,col])=>{g.strokeStyle=col;g.lineWidth=S*0.12;g.beginPath();const rr=0.99*2.9*S*Math.sqrt(1-f*f);g.ellipse(c[0],c[1]-3.0*S*f,rr,rr*0.48,0,0,Math.PI);g.stroke();});}
  FK.poly(g,[[ap[0]-S*0.55,ap[1]+S*0.1],[ap[0]+S*0.55,ap[1]+S*0.1],[ap[0]+S*0.5,ap[1]-S*0.9],[ap[0]-S*0.5,ap[1]-S*0.9]],cream,'#8a4a2c',S*0.05);for(let k=0;k<3;k++)FK.poly(g,[[ap[0]-S*0.34+k*S*0.24,ap[1]-S*0.1],[ap[0]-S*0.14+k*S*0.24,ap[1]-S*0.1],[ap[0]-S*0.14+k*S*0.24,ap[1]-S*0.72],[ap[0]-S*0.34+k*S*0.24,ap[1]-S*0.72]],'#ffd27a');FB.onion(g,[ap[0],ap[1]-S*0.9],S*0.6,S*1.2,yel,terra,6);
  /* side arcades with terracotta tile roofs */
  [[-3.6,-2.3],[2.3,3.6]].forEach(([x0,x1],i)=>{FK.box(g,I,x0,x1,2.2,3.4,0,2.9,'#f0b04a',cream,'#c8802a');FK.faceY(g,I,S,x0,x1,3.4,0,2.9,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,5+i);const n=1,aw=W/n;for(let k=0;k<n;k++){const x=k*aw+3;g.fillStyle='#4a2a1a';g.beginPath();g.moveTo(x,0);g.lineTo(x,12);g.arc(x+(aw-6)/2,12,(aw-6)/2,Math.PI,0);g.lineTo(x+aw-6,0);g.fill();g.fillStyle=[pink,teal][(k+i)%2];g.beginPath();g.moveTo(x+1.5,0);g.lineTo(x+1.5,12);g.arc(x+(aw-6)/2,12,(aw-6)/2-1.5,Math.PI,0);g.lineTo(x+aw-7.5,0);g.fill();g.fillStyle='#4a2a1a';g.fillRect(x+(aw-6)/2-0.5,0,1,18);}g.fillStyle=terra;g.fillRect(0,H-3,W,3);},{dark:0});FK.poly(g,[I(x0-0.1,2.2,3.0),I(x1+0.1,2.2,3.0),I(x1+0.1,3.7,2.5),I(x0-0.1,3.7,2.5)],terra,'#7a3418',S*0.06);for(let k=1;k<9;k++){const X=x0+(x1-x0)*k/9;FK.ln(g,I(X,2.2,3.0),I(X,3.7,2.5),'rgba(60,20,8,.4)',S*0.05);}});
  /* the retablo facade: pink, with a scalloped baroque crown, an arched portal with spiral columns and a calavera in the niche */
  const crown=[[-2.3,0]];for(let i=0;i<=26;i++){const x=-2.3+4.6*i/26,ax=Math.abs(x)/2.3,z=5.4+2.6*(1-Math.pow(ax,1.7))+0.2*Math.sin(Math.abs(x)*13);crown.push([x,z]);}crown.push([2.3,0]);
  FK.box(g,I,-2.3,2.3,2.2,3.0,0,5.4,'#e8688a',pink,'#a83a5a');FK.faceX(g,I,S,2.3,2.2,3.0,0,5.4,(g,W,H)=>FT_TEX.stucco(g,W,H,pink,3));
  FK.faceY(g,I,S,-2.3,2.3,3.02,0,8.2,(g,W,H)=>{FT_TEX.stucco(g,W,H,pink,6);const m=W/2;g.fillStyle=cream;g.fillRect(0,0,W,4);for(let k=0;k<6;k++){g.fillStyle='#e8a0b4';g.fillRect(3+k*8,6,4,6);}
    /* portal */const pw=21,ph=34;g.fillStyle=cream;g.beginPath();g.moveTo(m-pw/2-4,0);g.lineTo(m-pw/2-4,ph-2);g.arc(m,ph-2,pw/2+4,Math.PI,0);g.lineTo(m+pw/2+4,0);g.fill();g.fillStyle='#3a1a14';g.beginPath();g.moveTo(m-pw/2,0);g.lineTo(m-pw/2,ph-2);g.arc(m,ph-2,pw/2,Math.PI,0);g.lineTo(m+pw/2,0);g.fill();const gr=g.createLinearGradient(0,0,0,ph+8);gr.addColorStop(0,'#ffe08a');gr.addColorStop(1,'#e8602a');g.fillStyle=gr;g.beginPath();g.moveTo(m-pw/2+1.8,0);g.lineTo(m-pw/2+1.8,ph-2);g.arc(m,ph-2,pw/2-1.8,Math.PI,0);g.lineTo(m+pw/2-1.8,0);g.fill();g.fillStyle='rgba(60,20,10,.7)';g.fillRect(m-0.6,0,1.2,ph+4);
    [m-pw/2-8,m+pw/2+3].forEach(x=>{g.fillStyle='#b83a5a';g.fillRect(x,0,5,ph+2);for(let y=0;y<ph;y+=4){g.strokeStyle=cream;g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+5,y+3);g.stroke();}g.fillStyle=cream;g.fillRect(x-1,ph+2,7,2.4);g.fillRect(x-1,0,7,2.4);});
    /* niche with a haloed calavera, ringed in marigolds */const ny=ph+16,nr=8.6;g.fillStyle=cream;g.beginPath();g.arc(m,ny,nr+2.4,0,7);g.fill();g.fillStyle='#4a2a5a';g.beginPath();g.arc(m,ny,nr,0,7);g.fill();g.strokeStyle=yel;g.lineWidth=1.4;g.beginPath();g.arc(m,ny,nr-1.6,0,7);g.stroke();g.fillStyle='#fbf6ea';g.beginPath();g.ellipse(m,ny-1,4,4.6,0,0,7);g.fill();g.fillStyle='#d8a0c0';g.fillRect(m-2.4,ny+3,4.8,3);g.fillStyle='#2a1a2a';g.beginPath();g.arc(m-1.7,ny-1.6,1.1,0,7);g.arc(m+1.7,ny-1.6,1.1,0,7);g.fill();g.beginPath();g.moveTo(m,ny+0.2);g.lineTo(m-0.7,ny+1.2);g.lineTo(m+0.7,ny+1.2);g.fill();for(let k=0;k<12;k++){const a=k/12*6.283;g.fillStyle=k%2?org:yel;g.beginPath();g.arc(m+Math.cos(a)*(nr+0.4),ny+Math.sin(a)*(nr+0.4),1.8,0,7);g.fill();}
    g.fillStyle=cream;for(let k=0;k<7;k++){g.beginPath();g.arc(8+k*(W-16)/6,H-6,2.2,0,7);g.fill();}g.fillStyle='#e8a0b4';for(let k=0;k<3;k++){g.beginPath();g.arc(m-14+k*14,H-12,1.4,0,7);g.fill();}},{clip:crown,dark:0});
  FK.ln(g,I(-2.3,3.0,0),I(-2.3,3.0,5.4),cream,S*0.1);
  /* marigold garlands and papel picado across the front */
  {const a=I(-3.5,3.6,3.2),b=I(3.5,3.6,3.2);for(let k=0;k<=16;k++){const t=k/16,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t+Math.sin(t*Math.PI)*S*1.0;FK.ell(g,[x,y],S*0.24,S*0.2,k%2?org:yel);}}
  {const a=I(-3.9,4.4,4.6),b=I(3.9,4.4,4.6);FK.ln(g,a,b,'#6a4a2a',S*0.04);[-3.9,3.9].forEach(X=>FK.ln(g,I(X,4.4,0),I(X,4.4,4.7),'#6a4a2a',S*0.14));for(let k=0;k<14;k++){const t=(k+0.5)/14,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t+Math.sin(t*Math.PI)*S*0.25;const col=[pink,yel,teal,org,blue,'#8a4ab8'][k%6];FK.poly(g,[[x-S*0.22,y],[x+S*0.22,y],[x+S*0.22,y+S*0.62],[x-S*0.22,y+S*0.62]],col);g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(x,y+S*0.22,S*0.08,0,7);g.arc(x,y+S*0.44,S*0.06,0,7);g.fill();g.beginPath();g.moveTo(x-S*0.22,y+S*0.62);g.lineTo(x-S*0.11,y+S*0.52);g.lineTo(x,y+S*0.62);g.lineTo(x+S*0.11,y+S*0.52);g.lineTo(x+S*0.22,y+S*0.62);g.fill();}}
  [[-3.3,4.6],[3.3,4.6]].forEach(([X,Y],i)=>{const b=I(X,Y,0);FK.poly(g,[[b[0]-S*0.45,b[1]],[b[0]+S*0.45,b[1]],[b[0]+S*0.6,b[1]-S*0.8],[b[0]-S*0.6,b[1]-S*0.8]],terra,'#7a3418',S*0.05);for(let k=0;k<9;k++)FK.ell(g,[b[0]+(k%3-1)*S*0.32,b[1]-S*(0.9+Math.floor(k/3)*0.25)],S*0.2,S*0.17,k%2?org:yel);});
};
/* ====================== 8. SPACE: the Orbital Holodome (geodesic dome, docking drum, solar wings, airlock) ====================== */
FT_SKIN.space=function(g,I,S,o){const r=mulberry(91),hull='#dfe6f0',hullD='#aab6c8',navy='#26324a',cy='#38bdf8',cyL='#9fe8ff';
  /* solar wings on trussed arms, behind the drum */
  [[-1,'#2a5aa8'],[1,'#2a5aa8']].forEach(([sg,col])=>{const X=sg*0.2,Y0=-2.8;FK.ln(g,I(X,Y0,2.6),I(sg*4.1,Y0-0.4,3.2),'#8c98ac',S*0.18);for(let p=0;p<2;p++){const x0=sg*(1.6+p*1.6),x1=x0+sg*1.4,pts=[I(x0,Y0-0.4,4.5),I(x1,Y0-0.4,4.5),I(x1,Y0-0.4,1.6),I(x0,Y0-0.4,1.6)];FK.poly(g,pts,col,'#c8d2e2',S*0.08);for(let k=1;k<4;k++)FK.ln(g,I(x0+(x1-x0)*k/4,Y0-0.4,4.5),I(x0+(x1-x0)*k/4,Y0-0.4,1.6),'rgba(200,225,255,.45)',S*0.05);for(let k=1;k<4;k++)FK.ln(g,I(x0,Y0-0.4,1.6+k*0.72),I(x1,Y0-0.4,1.6+k*0.72),'rgba(200,225,255,.45)',S*0.05);FK.poly(g,[I(x0,Y0-0.4,4.5),I(x1,Y0-0.4,4.5),I(x1,Y0-0.4,3.4)],'rgba(255,255,255,.18)');}});
  /* the drum: a ring of lit portholes */
  const dr=3.7;FB.cyl(g,I,S,0.2,-0.4,dr,0,1.5,'#c9d2e0','#e6ecf4');FB.cyl(g,I,S,0.2,-0.4,dr*0.97,1.5,2.4,'#b4bfd2','#dfe6f0');{const c=I(0.2,-0.4,1.95),rx=0.99*dr*S,ry=0.495*dr*S;for(let k=0;k<22;k++){const a=Math.PI*(k+0.5)/22,x=c[0]-Math.cos(a)*rx*0.995,y=c[1]+Math.sin(a)*ry*0.995;FK.ell(g,[x,y],S*0.18,S*0.13,k%5===2?'#ffe9a0':cyL);}g.strokeStyle=cy;g.lineWidth=S*0.1;g.beginPath();g.ellipse(c[0],c[1]+S*0.5,rx*0.995,ry*0.995,0,0,Math.PI);g.stroke();}
  /* geodesic dome */
  const apx=FB.dome(g,I,S,0.2,-0.4,3.4,2.4,3.7,k=>(k%2?'#eef3fa':'#dbe4f0'),14,null);{const c=I(0.2,-0.4,2.4),rx=0.99*3.4*S,ryb=0.495*3.4*S,hh=3.7*S,n=14,B=(t,s)=>{const b=[c[0]+rx*t,c[1]+ryb*Math.sqrt(Math.max(0,1-t*t))],ct=[c[0]+rx*t*1.12,c[1]-hh*0.42],a=[c[0],c[1]-hh];return[(1-s)*(1-s)*b[0]+2*(1-s)*s*ct[0]+s*s*a[0],(1-s)*(1-s)*b[1]+2*(1-s)*s*ct[1]+s*s*a[1]];};g.save();g.beginPath();g.moveTo(c[0]-rx,c[1]);g.quadraticCurveTo(c[0]-rx*1.12,c[1]-hh*0.42,c[0],c[1]-hh);g.quadraticCurveTo(c[0]+rx*1.12,c[1]-hh*0.42,c[0]+rx,c[1]);g.ellipse(c[0],c[1],rx,ryb,0,0,Math.PI);g.closePath();g.clip();const ss=[0,0.28,0.55,0.8];g.strokeStyle='rgba(70,100,150,.65)';g.lineWidth=S*0.07;for(let j=0;j<ss.length;j++){g.beginPath();for(let k=0;k<=n;k++){const p=B(-1+2*k/n,ss[j]);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);}g.stroke();if(j<ss.length-1){for(let k=0;k<n;k++){const p0=B(-1+2*k/n,ss[j]),p1=B(-1+2*(k+((j%2)?0:1))/n,ss[j+1]),p2=B(-1+2*(k+((j%2)?1:0))/n,ss[j+1]);g.beginPath();g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke();}}}for(let k=0;k<n;k++){const p0=B(-1+2*k/n,0.55),p1=B(-1+2*(k+1)/n,0.8),q=B(-1+2*(k+0.5)/n,0.4);g.fillStyle=(k%3===0)?'rgba(56,189,248,.55)':'rgba(255,255,255,.0)';g.beginPath();g.moveTo(q[0],q[1]);const a=B(-1+2*k/n,0.28),b2=B(-1+2*(k+1)/n,0.28),c2=B(-1+2*(k+0.5)/n,0.55);g.lineTo(a[0],a[1]);g.lineTo(b2[0],b2[1]);g.closePath();if(k%3===0)g.fill();}g.restore();}
  FK.ell(g,apx,S*0.28,S*0.14,'#8c98ac');FK.ln(g,apx,[apx[0],apx[1]-S*1.4],'#6a7588',S*0.08);FK.ell(g,[apx[0],apx[1]-S*1.4],S*0.14,S*0.14,'#ff5a5a');
  /* a holographic ring floating over the dome */
  {const c=I(0.2,-0.4,8.6);const rx=0.99*2.4*S,ry=0.495*2.4*S;g.strokeStyle='rgba(56,189,248,.85)';g.lineWidth=S*0.14;g.beginPath();g.ellipse(c[0],c[1],rx,ry,0,0,7);g.stroke();g.strokeStyle='rgba(170,235,255,.5)';g.lineWidth=S*0.06;g.beginPath();g.ellipse(c[0],c[1],rx*0.78,ry*0.78,0,0,7);g.stroke();for(let k=0;k<6;k++){const a=k/6*6.283;const px=c[0]+Math.cos(a)*rx,py=c[1]+Math.sin(a)*ry;const gr=g.createLinearGradient(px,py,px,py+S*2.2);gr.addColorStop(0,'rgba(56,189,248,.5)');gr.addColorStop(1,'rgba(56,189,248,0)');g.fillStyle=gr;g.fillRect(px-S*0.05,py,S*0.1,S*2.2);}for(let k=0;k<5;k++)FK.ell(g,[c[0]+Math.cos(k*1.3)*rx*0.5,c[1]+Math.sin(k*1.3)*ry*0.5],S*0.09,S*0.09,cyL);}
  /* the airlock tube: a lit docking collar out the front, with hazard stripes */
  {const X0=-0.8,X1=1.2;FK.box(g,I,X0,X1,2.4,4.4,0,2.3,'#e6ecf4','#cfd8e6','#a9b5c8');FK.faceY(g,I,S,X0,X1,4.4,0,2.3,(g,W,H)=>{g.fillStyle='#cfd8e6';g.fillRect(0,0,W,H);const m=W/2;g.fillStyle='#10192a';g.beginPath();g.moveTo(m-7.5,0);g.lineTo(m-7.5,H-9);g.arc(m,H-9,7.5,Math.PI,0);g.lineTo(m+7.5,0);g.fill();const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#bff2ff');gr.addColorStop(1,'#1c90d0');g.fillStyle=gr;g.beginPath();g.moveTo(m-6,0);g.lineTo(m-6,H-9);g.arc(m,H-9,6,Math.PI,0);g.lineTo(m+6,0);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(m,H-12,3,5,0,0,7);g.fill();for(let k=0;k<6;k++){g.fillStyle=k%2?'#e8c33a':'#1a2030';g.fillRect(0+k*W/6,H-4,W/6,4);}g.fillStyle='#8c98ac';g.fillRect(0,H-6,W,1.2);},{dark:0});FK.faceX(g,I,S,X1,2.4,4.4,0,2.3,(g,W,H)=>{g.fillStyle='#a9b5c8';g.fillRect(0,0,W,H);for(let k=0;k<4;k++){g.fillStyle='#10192a';g.beginPath();g.arc(5+k*4.6,H*0.55,1.5,0,7);g.fill();g.fillStyle=cyL;g.beginPath();g.arc(5+k*4.6,H*0.55,1.0,0,7);g.fill();}});FK.poly(g,[I(X0-0.2,2.3,2.3),I(X1+0.2,2.3,2.3),I(X1+0.2,4.6,2.3),I(X0-0.2,4.6,2.3)],'#f2f6fb','#8c98ac',S*0.05);FK.ln(g,I(X0-0.2,4.6,2.3),I(X1+0.2,4.6,2.3),cy,S*0.1);}
  /* the sign: a glowing emblem plate on a mast, antenna dish, landing struts, floodlights */
  {const m0=I(2.8,4.4,0),m1=I(2.8,4.4,3.2);FK.ln(g,m0,m1,'#8c98ac',S*0.12);FK.poly(g,[[m1[0]-S*0.9,m1[1]-S*0.9],[m1[0]+S*0.9,m1[1]-S*0.5],[m1[0]+S*0.9,m1[1]+S*0.3],[m1[0]-S*0.9,m1[1]-S*0.1]],'#0e1626',cy,S*0.07);if(o.name)FK.txt(g,o.name,m1[0],-m1[1]+S*0.2,S*0.5,'#d0f4ff',S*1.5);else{g.strokeStyle=cyL;g.lineWidth=S*0.09;g.beginPath();g.ellipse(m1[0],m1[1]-S*0.3,S*0.5,S*0.2,-0.2,0,7);g.stroke();FK.ell(g,[m1[0],m1[1]-S*0.3],S*0.16,S*0.16,cyL);}FB.glow(g,m1,S*1.8,'rgba(56,189,248,.35)');}
  {const d=I(-3.0,-1.6,2.5);FK.ln(g,I(-3.0,-1.6,2.4),I(-3.0,-1.6,3.6),'#8c98ac',S*0.12);g.save();g.translate(d[0],d[1]-S*1.7);g.rotate(-0.5);FK.poly(g,[[-S*0.9,0],[S*0.9,0],[S*0.55,S*0.5],[-S*0.55,S*0.5]],'#e6ecf4','#8c98ac',S*0.05);g.strokeStyle='#8c98ac';g.lineWidth=S*0.06;g.beginPath();g.moveTo(0,0);g.lineTo(0,-S*0.8);g.stroke();FK.ell(g,[0,-S*0.8],S*0.1,S*0.1,'#ff5a5a');g.restore();}
  [[-3.6,3.4],[3.8,2.8],[-3.9,-3.0]].forEach(([X,Y],i)=>{const b=I(X,Y,0),t=I(X,Y,1.3);FK.ln(g,b,t,'#8c98ac',S*0.1);FK.ell(g,t,S*0.25,S*0.15,cyL);FB.glow(g,t,S*1.1,'rgba(160,235,255,.4)');});
};

FB.dragon=function(g,p,s,dir,col,eye){g.save();g.translate(p[0],p[1]);g.scale(dir*s,s);g.fillStyle=col;g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=0.06;g.beginPath();g.moveTo(-0.15,0);g.bezierCurveTo(0.05,-0.7,0.25,-1.1,0.7,-1.3);g.bezierCurveTo(1.0,-1.45,1.45,-1.45,1.6,-1.2);g.lineTo(1.35,-1.1);g.lineTo(1.6,-0.95);g.lineTo(1.2,-0.9);g.bezierCurveTo(1.0,-0.8,0.8,-0.85,0.6,-0.7);g.bezierCurveTo(0.45,-0.45,0.35,-0.2,0.3,0);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(0.75,-1.3);g.lineTo(0.7,-1.75);g.lineTo(0.98,-1.4);g.closePath();g.fill();g.fillStyle=eye||'#e8c84a';g.beginPath();g.arc(1.05,-1.2,0.06,0,7);g.fill();g.restore();};
FB.biplane=function(g,x,y,s,c1,c2,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);const P=(pts,f,st)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=f;g.fill();if(st){g.strokeStyle=st;g.lineWidth=0.05;g.stroke();}};
  P([[-2.2,0.1],[-1.9,-0.3],[1.2,-0.4],[2.0,-0.15],[2.1,0.1],[1.6,0.3],[-1.0,0.35]],c1,'rgba(0,0,0,.4)');P([[-2.2,0.1],[-2.5,-0.8],[-1.9,-0.3]],c2,'rgba(0,0,0,.4)');P([[-2.0,0.05],[-2.7,0.2],[-2.2,0.35]],c2);P([[1.9,-0.35],[2.3,-0.3],[2.3,0.2],[1.9,0.15]],'#c8c8d0');
  P([[-0.7,-1.35],[1.3,-1.35],[1.6,-1.15],[-0.4,-1.15]],c2,'rgba(0,0,0,.4)');P([[-0.9,0.6],[1.1,0.6],[1.4,0.8],[-0.6,0.8]],c2,'rgba(0,0,0,.4)');g.strokeStyle='#3a3a40';g.lineWidth=0.07;[[-0.3,-1.2,-0.3,0.65],[0.9,-1.2,0.9,0.65],[-0.3,-0.4,0.9,0.7]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();});
  P([[0.0,-0.55],[0.7,-0.5],[0.7,-0.35],[0.0,-0.4]],'#222');g.fillStyle='#e8c88a';g.beginPath();g.arc(0.3,-0.5,0.17,0,7);g.fill();g.strokeStyle='#3a3a40';g.lineWidth=0.06;g.beginPath();g.moveTo(0.1,0.35);g.lineTo(0.0,0.95);g.moveTo(0.9,0.3);g.lineTo(1.0,0.95);g.stroke();[[0.0,1.0],[1.0,1.0]].forEach(([a,b])=>{g.fillStyle='#222';g.beginPath();g.arc(a,b,0.22,0,7);g.fill();});g.fillStyle='rgba(60,60,60,.35)';g.beginPath();g.ellipse(2.25,-0.05,0.08,0.7,0,0,7);g.fill();g.restore();};
/* ====================== 9. NORDIC: the Stave Hall of the Ravens (tiered stave roofs, dragon-head finials, carved portal, shield gallery) ====================== */
FT_SKIN.nordic=function(g,I,S,o){const r=mulberry(101),tar='#4f3a2a',plank='#80603f',shg='#4c3b2f',tip='#94765a',red='#a83a2a',gold='#d8a830',stoneC='#8a8c82';
  FK.box(g,I,-4.0,4.0,-3.6,2.8,0,0.8,'#9a9c92',stoneC,'#6a6c62');FK.faceY(g,I,S,-4.0,4.0,2.8,0,0.8,(g,W,H)=>FT_TEX.stone(g,W,H,stoneC,3,4.4),{dark:0});FK.faceX(g,I,S,4.0,-3.6,2.8,0,0.8,(g,W,H)=>FT_TEX.stone(g,W,H,stoneC,4,4.4));
  /* the aisle: tarred stave walls with a row of shields */
  FK.box(g,I,-3.6,3.6,-3.2,2.4,0.8,3.1,'#8a6a4c',plank,tar);
  const staves=(g,W,H)=>{FT_TEX.planks(g,W,H,'#6c4e36',2,3.4,'rgba(10,6,4,.6)');g.fillStyle='#8a6a48';g.fillRect(0,H-5,W,1.4);g.fillStyle=red;g.fillRect(0,H-3.4,W,3.4);g.strokeStyle='#e8d8b8';g.lineWidth=0.8;for(let x=2;x<W;x+=5){g.beginPath();g.moveTo(x,H-3);g.lineTo(x+1.2,H-0.6);g.lineTo(x+2.4,H-3);g.stroke();}};
  FK.faceX(g,I,S,3.6,-3.2,2.4,0.8,3.1,(g,W,H)=>{staves(g,W,H);const sc=[red,gold,'#2a5a9a','#e8e0d0'];for(let k=0;k<9;k++){const x=5+k*6.2,y=10;g.fillStyle=sc[k%4];g.beginPath();g.arc(x,y,2.7,0,7);g.fill();g.strokeStyle='#2a2a30';g.lineWidth=0.7;g.stroke();g.fillStyle=sc[(k+2)%4];g.beginPath();g.arc(x,y,1.1,0,7);g.fill();g.fillStyle='#c8c8d0';g.beginPath();g.arc(x,y,0.5,0,7);g.fill();}[W*0.2,W*0.5,W*0.8].forEach(x=>{g.fillStyle='#10100c';g.beginPath();g.moveTo(x-3,H-9);g.lineTo(x-3,H-18);g.arc(x,H-18,3,Math.PI,0);g.lineTo(x+3,H-9);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.moveTo(x-1.9,H-9.5);g.lineTo(x-1.9,H-18);g.arc(x,H-18,1.9,Math.PI,0);g.lineTo(x+1.9,H-9.5);g.fill();});});
  FK.faceY(g,I,S,-3.6,3.6,2.4,0.8,3.1,(g,W,H)=>{staves(g,W,H);const sc=[red,gold,'#2a5a9a','#e8e0d0'];for(let k=0;k<10;k++){const x=5+k*6.8,y=10;g.fillStyle=sc[(k+1)%4];g.beginPath();g.arc(x,y,2.7,0,7);g.fill();g.strokeStyle='#2a2a30';g.lineWidth=0.7;g.stroke();g.fillStyle=sc[(k+3)%4];g.beginPath();g.arc(x,y,1.1,0,7);g.fill();}},{dark:0});
  /* lowest roof: the gallery shed roof, shingled with scalloped tips */
  const shingle=(base,t)=>(i,j)=>({fill:(i%2?FK.sh(t,-0.05):base),stroke:'rgba(0,0,0,.45)',lw:0.5});
  FB.slopeRight(g,I,2.6,4.9,-3.8,3.0,3.9,2.3,4,16,shingle(shg,tip));FK.poly(g,[I(-2.6,1.7,3.9),I(2.6,1.7,3.9),I(4.9,3.0,2.3),I(-4.9,3.0,2.3)],FK.sh(shg,0.06),'rgba(0,0,0,.4)',S*0.06);for(let k=1;k<4;k++)FK.ln(g,I(-2.6-2.3*k/4,1.7+1.3*k/4,3.9-1.6*k/4),I(2.6+2.3*k/4,1.7+1.3*k/4,3.9-1.6*k/4),'rgba(0,0,0,.45)',S*0.05);
  /* the nave */
  FK.box(g,I,-2.6,2.6,-3.0,1.7,3.0,5.0,'#8a6a4c',plank,tar);FK.faceX(g,I,S,2.6,-3.0,1.7,3.0,5.0,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6c4e36',3,3.4,'rgba(10,6,4,.6)');g.fillStyle=red;g.fillRect(0,0,W,2.4);g.fillStyle='#e8d8b8';for(let x=1;x<W;x+=4)g.fillRect(x,6,1,4+(x%3));for(let k=0;k<4;k++){const x=6+k*10;g.fillStyle='#10100c';g.beginPath();g.moveTo(x-2.4,10);g.lineTo(x-2.4,16);g.arc(x,16,2.4,Math.PI,0);g.lineTo(x+2.4,10);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.moveTo(x-1.4,11);g.lineTo(x-1.4,16);g.arc(x,16,1.4,Math.PI,0);g.lineTo(x+1.4,11);g.fill();}});
  const ze=5.0,zr=8.0;FB.slopeRight(g,I,0,3.6,-3.6,2.2,zr,ze,7,16,shingle(shg,tip));FK.ln(g,I(0,-3.6,zr),I(0,2.2,zr),tar,S*0.16);
  FK.poly(g,[I(-2.6,1.72,5.0),I(2.6,1.72,5.0),I(0,1.72,zr-0.15)],plank);
  FK.faceY(g,I,S,-2.6,2.6,1.72,5.0,zr,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6c4e36',5,3.4,'rgba(10,6,4,.6)');const m=W/2;g.fillStyle='#16100c';g.beginPath();g.arc(m,12,9.4,0,7);g.fill();g.fillStyle='#8a6a48';g.beginPath();g.arc(m,12,8,0,7);g.fill();g.fillStyle='#2a1a10';g.beginPath();g.arc(m,12,6.6,0,7);g.fill();
    /* two ravens facing a rune ring */[1,-1].forEach(sg=>{g.fillStyle='#e8d8b8';g.beginPath();g.moveTo(m+sg*1.2,12);g.quadraticCurveTo(m+sg*3,15.6,m+sg*5.4,12.6);g.quadraticCurveTo(m+sg*3.6,12.2,m+sg*5.2,9.6);g.quadraticCurveTo(m+sg*2.4,9.6,m+sg*1.2,12);g.fill();g.fillStyle='#2a1a10';g.beginPath();g.arc(m+sg*4.7,13.2,0.5,0,7);g.fill();});g.fillStyle='#e8c84a';g.beginPath();g.arc(m,12,1.4,0,7);g.fill();
    g.fillStyle=red;g.fillRect(0,H*0.5,W,2.6);g.strokeStyle='#e8d8b8';g.lineWidth=0.8;for(let x=2;x<W;x+=4){g.beginPath();g.moveTo(x,H*0.5+0.4);g.lineTo(x+1.4,H*0.5+2.2);g.lineTo(x+2.8,H*0.5+0.4);g.stroke();}},{clip:[[-2.6,5.0],[2.6,5.0],[0,zr-0.15]],dark:0});
  /* the little top turret and its steep roof */
  FK.box(g,I,-0.9,0.9,-1.6,0.2,zr-0.1,zr+0.9,'#8a6a4c',plank,tar);FK.faceY(g,I,S,-0.9,0.9,0.2,zr-0.1,zr+0.9,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6c4e36',6,3,'rgba(10,6,4,.6)');g.fillStyle='#10100c';g.fillRect(W/2-2.4,4,4.8,8);g.fillStyle='#ffd27a';g.fillRect(W/2-1.4,5,2.8,6);},{dark:0});
  FB.slopeRight(g,I,0,1.5,-1.9,0.5,zr+2.2,zr+0.8,4,8,shingle(shg,tip));FK.poly(g,[I(-0.9,0.22,zr+0.9),I(0.9,0.22,zr+0.9),I(0,0.22,zr+2.1)],plank);
  /* the carved portal porch */
  FK.box(g,I,-1.5,1.5,2.4,3.9,0.8,2.7,'#8a6a4c',plank,tar);FK.faceY(g,I,S,-1.5,1.5,3.9,0.8,2.7,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6c4e36',7,3,'rgba(10,6,4,.6)');const m=W/2;g.fillStyle='#1a0e08';g.beginPath();g.moveTo(m-8,0);g.lineTo(m-8,H-12);g.arc(m,H-12,8,Math.PI,0);g.lineTo(m+8,0);g.fill();const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ffd27a');gr.addColorStop(1,'#d8782a');g.fillStyle=gr;g.beginPath();g.moveTo(m-6,0);g.lineTo(m-6,H-12);g.arc(m,H-12,6,Math.PI,0);g.lineTo(m+6,0);g.fill();g.fillStyle='#3a2a1c';g.fillRect(m-6,0,5.7,H-8);g.fillRect(m+0.3,0,5.7,H-8);g.strokeStyle=gold;g.lineWidth=0.8;for(let k=0;k<4;k++){g.beginPath();g.moveTo(m-5.4,3+k*3.6);g.bezierCurveTo(m-3,5+k*3.6,m-3,1+k*3.6,m-0.6,3+k*3.6);g.stroke();g.beginPath();g.moveTo(m+0.6,3+k*3.6);g.bezierCurveTo(m+3,5+k*3.6,m+3,1+k*3.6,m+5.4,3+k*3.6);g.stroke();}[m-10.4,m+8.6].forEach(x=>{g.fillStyle='#7a5a38';g.fillRect(x,0,2.4,H-3);g.strokeStyle='#d8a830';g.lineWidth=0.7;for(let y=1;y<H-4;y+=3.4){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+1.2,y+1.8,x+2.4,y);g.stroke();}});g.fillStyle=gold;g.beginPath();g.arc(m+4,8,0.9,0,7);g.fill();},{dark:0});
  FB.slopeRight(g,I,0,1.9,-0.2,4.3,4.6,2.7,3,8,shingle(shg,tip));FK.poly(g,[I(-1.5,3.92,2.7),I(1.5,3.92,2.7),I(0,3.92,4.2)],FK.sh(plank,0.1),'rgba(0,0,0,.4)',S*0.05);FK.faceY(g,I,S,-1.2,1.2,3.95,2.8,4.1,(g,W,H)=>{g.fillStyle='#e8d8b8';g.beginPath();g.arc(W/2,3,2.2,0,7);g.fill();},{clip:[[-1.5,2.7],[1.5,2.7],[0,4.2]],dark:0});
  /* dragon-head finials on every ridge end, with the raven vane on top */
  {const a=I(0,1.9,zr),b=I(0,-3.4,zr);FB.dragon(g,[a[0],a[1]+S*0.1],S*1.3,1,tar,gold);FB.dragon(g,[b[0],b[1]+S*0.1],S*1.2,-1,tar,gold);const c=I(0,0.7,zr+2.2);FB.dragon(g,[c[0],c[1]+S*0.1],S*0.8,1,tar,gold);const d=I(0,4.3,4.6);FB.dragon(g,[d[0],d[1]+S*0.1],S*0.9,1,tar,gold);[[-4.7,3.0],[4.7,3.0]].forEach(([X,Y],i)=>{const q=I(X,Y,2.5);FB.dragon(g,[q[0],q[1]],S*0.7,i?1:-1,tar,gold);});const top=I(0,-0.4,zr+2.2);FK.ln(g,top,[top[0],top[1]-S*0.7],'#2a2a30',S*0.06);g.fillStyle='#111';g.beginPath();g.ellipse(top[0]+S*0.15,top[1]-S*0.8,S*0.32,S*0.16,-0.2,0,7);g.fill();FK.poly(g,[[top[0]+S*0.42,top[1]-S*0.8],[top[0]+S*0.7,top[1]-S*0.72],[top[0]+S*0.42,top[1]-S*0.68]],'#e8c84a');}
  [[-2.4,4.8],[2.4,4.8]].forEach(([X,Y])=>{const b=I(X,Y,0),t=I(X,Y,1.7);FK.ln(g,b,t,'#6c4e36',S*0.12);FB.glow(g,[t[0],t[1]-S*0.3],S*1.3,'rgba(255,190,100,.5)');FK.poly(g,[[t[0]-S*0.3,t[1]],[t[0]+S*0.3,t[1]],[t[0]+S*0.22,t[1]-S*0.7],[t[0]-S*0.22,t[1]-S*0.7]],'#ffd88a','#2a2a30',S*0.04);});
};
/* ====================== 10. ALPINE: the Gliderport Lodge (broad snow-laden roof, carved balcony, paraglider wing mounted on the gable) ====================== */
FT_SKIN.alpine=function(g,I,S,o){const r=mulberry(111),wood='#7a4e2a',woodD='#4a2f1a',plaster='#efe6d4',snow='#f6f9fc',snowD='#d2e0ec',stone='#8d8f96';
  /* stone footing, plastered ground floor, timber upper floor */
  FK.box(g,I,-3.9,3.9,-3.6,2.6,0,0.6,'#a2a4aa',stone,'#6a6c72');FK.faceY(g,I,S,-3.9,3.9,2.6,0,0.6,(g,W,H)=>FT_TEX.stone(g,W,H,stone,2,4.6),{dark:0});FK.faceX(g,I,S,3.9,-3.6,2.6,0,0.6,(g,W,H)=>FT_TEX.stone(g,W,H,stone,3,4.6));
  FK.box(g,I,-3.7,3.7,-3.4,2.4,0.6,2.8,'#f6eedd',plaster,'#d0c6ae');FK.box(g,I,-3.8,3.8,-3.5,2.5,2.8,5.0,'#a8764a',wood,woodD);
  const shut=(g,x,y,i)=>{g.fillStyle='#2a1c10';g.fillRect(x-1,y-1,10,13);g.fillStyle='#ffe29a';g.fillRect(x,y,8,11);g.strokeStyle=woodD;g.lineWidth=0.8;g.beginPath();g.moveTo(x+4,y);g.lineTo(x+4,y+11);g.moveTo(x,y+5);g.lineTo(x+8,y+5);g.stroke();[x-4.6,x+8.4].forEach((sx,k)=>{g.fillStyle='#b5362b';g.fillRect(sx,y,4.2,11);g.fillStyle='#f8f4ea';for(let q=0;q<3;q++)g.fillRect(sx,y+1.4+q*3.6,4.2,1.4);});g.fillStyle='#6a4a2a';g.fillRect(x-1.4,y-2.6,11,2.6);for(let q=0;q<5;q++){g.fillStyle=q%2?'#e03a2a':'#f08aa0';g.beginPath();g.arc(x+q*2,y-3.2,1.3,0,7);g.fill();}};
  FK.faceX(g,I,S,3.7,-3.4,2.4,0.6,2.8,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,3);[W*0.18,W*0.5,W*0.82].forEach(x=>shut(g,x-4,8,0));g.fillStyle='rgba(120,100,70,.4)';g.fillRect(0,0,W,2);});
  FK.faceX(g,I,S,3.8,-3.5,2.5,2.8,5.0,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,5,4.2,'rgba(20,10,4,.5)');[W*0.2,W*0.5,W*0.8].forEach(x=>shut(g,x-4,6,1));g.fillStyle=woodD;g.fillRect(0,H-3,W,3);});
  FK.faceY(g,I,S,-3.7,3.7,2.4,0.6,2.8,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,5);const m=W/2;g.fillStyle='#2a1c10';g.beginPath();g.moveTo(m-11,0);g.lineTo(m-11,16);g.arc(m,16,11,Math.PI,0);g.lineTo(m+11,0);g.fill();const gr=g.createLinearGradient(0,0,0,30);gr.addColorStop(0,'#ffe0a0');gr.addColorStop(1,'#e8a850');g.fillStyle=gr;g.beginPath();g.moveTo(m-9,0);g.lineTo(m-9,16);g.arc(m,16,9,Math.PI,0);g.lineTo(m+9,0);g.fill();g.fillStyle='#6a4a2a';g.fillRect(m-0.6,0,1.2,26);g.fillRect(m-9,10,18,1.2);g.strokeStyle='#b5362b';g.lineWidth=2;g.beginPath();g.moveTo(m-12,0);g.lineTo(m-12,16);g.arc(m,16,12,Math.PI,0);g.lineTo(m+12,0);g.stroke();[W*0.14,W*0.86].forEach(x=>shut(g,x-4,8,0));},{dark:0});
  /* the carved balcony across the front of the upper floor */
  FK.box(g,I,-3.8,3.8,2.5,3.7,2.7,2.9,'#a8764a','#8a5a30','#6a4020');for(let k=0;k<=14;k++){const X=-3.6+k*0.514;FK.ln(g,I(X,3.65,2.9),I(X,3.65,3.8),woodD,S*0.07);}FK.ln(g,I(-3.8,3.7,3.8),I(3.8,3.7,3.8),woodD,S*0.12);FK.faceY(g,I,S,-3.7,3.7,3.7,2.9,3.8,(g,W,H)=>{for(let k=0;k<14;k++){const x=2+k*5.2;g.fillStyle='#e03a2a';g.beginPath();g.moveTo(x+2.6,H*0.3);g.bezierCurveTo(x-0.4,H*0.62,x+1.2,H*0.9,x+2.6,H*0.72);g.bezierCurveTo(x+4,H*0.9,x+5.6,H*0.62,x+2.6,H*0.3);g.fill();}for(let k=0;k<30;k++){g.fillStyle=k%3?'#e8503a':'#f08aa0';g.beginPath();g.arc(2+k*2.5,H+1,1.6,0,7);g.fill();}},{dark:0});[-3.6,3.6].forEach(X=>FK.ln(g,I(X,3.6,0.6),I(X,3.6,2.7),woodD,S*0.2));
  /* the broad low roof under thick snow, weighed down with stones, with icicles */
  const ze=4.7,zr=8.2;const Q=FB.slopeRight(g,I,0,5.0,-4.2,3.4,zr,ze-0.3,7,16,(i,j)=>({fill:i<4?snow:FK.sh('#5a4332',((i*3+j)%5-2)*0.03),stroke:i<4?'rgba(150,180,210,.5)':'rgba(10,6,2,.3)',lw:0.5}));
  {const sn=[];for(let k=0;k<=16;k++){const u=k/16,t=0.55+0.06*Math.sin(k*1.7);sn.push(Q(u,t));}g.beginPath();const a=Q(0,0);g.moveTo(a[0],a[1]);for(let k=0;k<=16;k++){const q=Q(k/16,0);g.lineTo(q[0],q[1]);}for(let k=16;k>=0;k--)g.lineTo(sn[k][0],sn[k][1]);g.closePath();g.fillStyle=snow;g.fill();for(let k=0;k<16;k++){const q=Q((k+0.5)/16,0.55+0.06*Math.sin((k+0.5)*1.7));g.fillStyle=snow;g.beginPath();g.ellipse(q[0],q[1],S*0.26,S*0.2,0,0,7);g.fill();if(k%3===0){FK.poly(g,[[q[0]-S*0.08,q[1]+S*0.1],[q[0]+S*0.08,q[1]+S*0.1],[q[0],q[1]+S*(0.5+(k%2)*0.3)]],'#cfe6f6');}}for(let k=0;k<7;k++){const q=Q(0.1+k*0.13,0.7+0.12*(k%2));FB.dragon&&0;g.fillStyle='#8a8e96';g.beginPath();g.ellipse(q[0],q[1],S*0.28,S*0.16,0,0,7);g.fill();g.fillStyle=snow;g.beginPath();g.ellipse(q[0],q[1]-S*0.07,S*0.24,S*0.09,0,0,7);g.fill();}}
  /* stone chimney with a snow cap */
  FK.box(g,I,2.0,3.0,-2.4,-1.4,6.6,8.8,'#a2a4aa',stone,'#6a6c72');FK.faceY(g,I,S,2.0,3.0,-1.4,6.6,8.8,(g,W,H)=>FT_TEX.stone(g,W,H,stone,6,4.2),{dark:0});FK.faceX(g,I,S,3.0,-2.4,-1.4,6.6,8.8,(g,W,H)=>FT_TEX.stone(g,W,H,stone,7,4.2));FK.poly(g,[I(1.9,-2.5,8.8),I(3.1,-2.5,8.8),I(3.1,-1.3,8.8),I(1.9,-1.3,8.8)],snow);{const p=I(2.5,-1.9,8.8);g.fillStyle='rgba(235,240,246,.55)';for(let k=0;k<3;k++){g.beginPath();g.ellipse(p[0]+k*S*0.3,p[1]-S*(0.6+k*0.7),S*(0.4+k*0.14),S*0.28,0,0,7);g.fill();}}
  /* gable end: carved boards, a sunburst, and the paraglider wing mounted on it */
  FK.poly(g,[I(-3.8,2.52,ze+0.4),I(3.8,2.52,ze+0.4),I(0,2.52,zr)],wood);
  FK.faceY(g,I,S,-3.8,3.8,2.52,4.6,zr,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,7,4.2,'rgba(20,10,4,.5)');const m=W/2;
    const wx=m-13,wy=H*0.5;g.fillStyle='#8ec8f0';g.beginPath();g.ellipse(wx,wy,17,12,0,0,7);g.fill();/* paraglider: a banana-shaped striped wing, lines to a pilot */const cols=['#d9342b','#f8f4ea','#2a5fa8','#f2c230'];for(let k=0;k<10;k++){const a0=Math.PI*(0.12+0.76*k/10),a1=Math.PI*(0.12+0.76*(k+1)/10);g.fillStyle=cols[k%4];g.beginPath();g.moveTo(wx+Math.cos(a0)*15,wy-3-Math.sin(a0)*8);g.lineTo(wx+Math.cos(a1)*15,wy-3-Math.sin(a1)*8);g.lineTo(wx+Math.cos(a1)*12,wy-3-Math.sin(a1)*5.4);g.lineTo(wx+Math.cos(a0)*12,wy-3-Math.sin(a0)*5.4);g.closePath();g.fill();}g.strokeStyle='#2a2a30';g.lineWidth=0.35;for(let k=0;k<=5;k++){const a=Math.PI*(0.14+0.72*k/5);g.beginPath();g.moveTo(wx+Math.cos(a)*13.5,wy-3-Math.sin(a)*6.7);g.lineTo(wx,wy+7);g.stroke();}g.fillStyle='#2a2a30';g.beginPath();g.ellipse(wx,wy+9,1.5,2.4,0,0,7);g.fill();g.fillStyle='#e8c88a';g.beginPath();g.arc(wx,wy+6.4,1,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.85)';[[wx-17,wy+8],[wx+15,wy+2]].forEach(([cx,cy])=>{for(let k=0;k<3;k++){g.beginPath();g.arc(cx+k*2.8,cy-(k===1?1.2:0),2.3,0,7);g.fill();}});
    g.strokeStyle=woodD;g.lineWidth=2;g.strokeRect(wx-18,wy-14,36,28);},{clip:[[-3.8,4.6],[3.8,4.6],[3.8,ze+0.4],[0,zr],[-3.8,ze+0.4]],dark:0});
  FK.ln(g,I(-4.9,3.5,ze-0.4),I(0,3.5,zr),woodD,S*0.16);FK.ln(g,I(4.9,3.5,ze-0.4),I(0,3.5,zr),woodD,S*0.16);
  /* crossed skis over the door, firewood, snow piles, lantern */
  {const a=I(0,3.75,3.7);FK.ln(g,[a[0]-S*0.8,a[1]+S*0.2],[a[0]+S*0.8,a[1]-S*1.0],'#c0392b',S*0.12);FK.ln(g,[a[0]-S*0.8,a[1]-S*1.0],[a[0]+S*0.8,a[1]+S*0.2],'#2a5fa8',S*0.12);}
  for(let row=0;row<3;row++)for(let k=0;k<7;k++)FK.ell(g,I(4.0,2.2-k*0.36,0.6+0.3+row*0.3),S*0.13,S*0.12,k%2?'#c9a066':'#b98a55');FK.poly(g,[I(3.95,-0.4,0.6),I(3.95,2.4,0.6),I(3.95,2.4,1.9),I(3.95,-0.4,1.9)].slice(0,0),snow);
  [[-4.2,3.8,1.3],[4.0,4.4,1.0],[-1.6,5.0,0.8],[2.6,5.1,0.9]].forEach(([X,Y,s])=>{const p=I(X,Y,0);g.fillStyle=snow;g.beginPath();g.ellipse(p[0],p[1],S*s*1.3,S*s*0.55,0,Math.PI,0);g.fill();g.fillStyle=snowD;g.beginPath();g.ellipse(p[0],p[1],S*s*1.3,S*s*0.28,0,0,Math.PI);g.fill();});
  {const p=I(-3.4,4.2,2.0);FK.ln(g,I(-3.4,4.2,0),p,'#4a2f1a',S*0.1);FB.glow(g,[p[0],p[1]-S*0.3],S*1.3,'rgba(255,200,110,.5)');FK.poly(g,[[p[0]-S*0.2,p[1]-S*0.5],[p[0]+S*0.2,p[1]-S*0.5],[p[0]+S*0.15,p[1]+S*0.1],[p[0]-S*0.15,p[1]+S*0.1]],'#ffe29a','#2a1c10',S*0.05);}
};
/* ====================== 11. CLASSIC: the Aeroplane Pavilion (county-fair exposition hall: painted false front, scalloped awning, bulbs, a biplane on the roof) ====================== */
FT_SKIN.classic=function(g,I,S,o){const r=mulberry(121),white='#f6f1e4',red='#d8342b',blue='#2a5aa8',yel='#f2c230',teal='#2aa8a0';
  /* the hall: white clapboard, red trim, striped window awnings */
  FK.box(g,I,-3.8,3.8,-3.6,2.4,0,3.6,'#fbf7ec',white,'#d6cfbc');
  FK.faceX(g,I,S,3.8,-3.6,2.4,0,3.6,(g,W,H)=>{g.fillStyle=white;g.fillRect(0,0,W,H);g.strokeStyle='rgba(120,110,90,.35)';g.lineWidth=0.7;for(let y=0;y<H;y+=3.6){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}g.fillStyle=red;g.fillRect(0,0,W,2.6);g.fillRect(0,H-2.6,W,2.6);[W*0.17,W*0.5,W*0.83].forEach((x,i)=>{g.fillStyle='#2a3a52';g.fillRect(x-5.5,8,11,15);g.fillStyle='#bfe4f6';g.fillRect(x-4.5,9,9,13);g.strokeStyle='#f8f4ea';g.lineWidth=0.8;g.beginPath();g.moveTo(x,9);g.lineTo(x,22);g.moveTo(x-4.5,15.5);g.lineTo(x+4.5,15.5);g.stroke();for(let k=0;k<6;k++){g.fillStyle=k%2?white:[red,blue,teal][i%3];g.beginPath();g.moveTo(x-7+k*2.34,23);g.lineTo(x-7+(k+1)*2.34,23);g.lineTo(x-7+(k+1)*2.34,28.5);g.arc(x-7+(k+0.5)*2.34,28.5,1.17,0,Math.PI);g.closePath();g.fill();}g.fillStyle=k=>0;});});
  /* striped canvas roof */
  const ze=3.6,zr=6.0;FB.slopeRight(g,I,0,4.5,-4.0,2.9,zr,ze-0.3,5,18,(i,j)=>({fill:j%2?red:white,stroke:'rgba(80,20,14,.18)',lw:0.5}));for(let k=0;k<18;k++){const a=I(4.5,2.9-6.9*(k+0.5)/18,ze-0.3);g.fillStyle=k%2?white:red;g.beginPath();g.ellipse(a[0],a[1]+S*0.1,S*0.3,S*0.2,0,0,Math.PI);g.fill();}
  /* the tall false front, painted like a fairground poster, with a scalloped crown and a bulb-lined arch */
  const FZ=8.3,crown=[[-3.8,0],[-3.8,5.8]];for(let i=0;i<=24;i++){const x=-3.8+7.6*i/24,ax=Math.abs(x)/3.8,z=6.6+1.4*(1-ax*ax)+0.28*Math.abs(Math.sin(i*0.95+0.3));crown.push([x,z]);}crown.push([3.8,5.8],[3.8,0]);
  FK.box(g,I,-3.8,3.8,2.4,2.8,0,5.8,'#fbf7ec',white,'#d6cfbc');
  FK.faceY(g,I,S,-3.8,3.8,2.82,0,FZ,(g,W,H)=>{g.fillStyle=white;g.fillRect(0,0,W,H);const m=W/2;
    /* poster: sky, clouds, a red biplane trailing a banner, two balloons */const py=30,ph=H-py-6;const gr=g.createLinearGradient(0,py,0,py+ph);gr.addColorStop(0,'#5ab4ee');gr.addColorStop(1,'#bfe6fa');g.fillStyle=gr;g.fillRect(5,py,W-10,ph);g.strokeStyle=red;g.lineWidth=2.4;g.strokeRect(5,py,W-10,ph);g.strokeStyle=yel;g.lineWidth=1;g.strokeRect(7.4,py+2.4,W-14.8,ph-4.8);
    g.fillStyle='rgba(255,255,255,.95)';[[18,py+ph*0.28,1],[W-22,py+ph*0.5,1.2],[m+6,py+ph*0.18,0.8]].forEach(([cx,cy,s])=>{for(let k=0;k<4;k++){g.beginPath();g.arc(cx+k*5*s,cy-(k===1||k===2?2.4*s:0),4.2*s,0,7);g.fill();}});
    [[W-14,py+ph*0.72,red],[17,py+ph*0.66,blue]].forEach(([bx,by,col],i)=>{g.fillStyle=col;g.beginPath();g.ellipse(bx,by,5.4,6.4,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(bx-1.6,by-2,1.5,2.4,0,0,7);g.fill();g.strokeStyle='#5a3a22';g.lineWidth=0.5;g.beginPath();g.moveTo(bx-3,by+5);g.lineTo(bx-1.4,by+9);g.moveTo(bx+3,by+5);g.lineTo(bx+1.4,by+9);g.stroke();g.fillStyle='#8a5a2a';g.fillRect(bx-1.8,by+9,3.6,2.4);});
    g.save();g.translate(m+4,py+ph*0.5);g.scale(5.2,5.2);g.rotate(-0.12);g.fillStyle='#d9342b';g.beginPath();g.moveTo(-2.2,0.1);g.lineTo(-1.9,-0.3);g.lineTo(1.2,-0.4);g.lineTo(2.0,-0.15);g.lineTo(2.1,0.1);g.lineTo(1.6,0.3);g.lineTo(-1.0,0.35);g.closePath();g.fill();g.fillStyle='#f8f4ea';g.fillRect(-0.7,-1.35,2.0,0.2);g.fillRect(-0.9,0.6,2.0,0.2);g.fillStyle='#2a5aa8';g.fillRect(-0.7,-1.35,2.3,0.2);g.fillRect(-0.9,0.6,2.3,0.2);g.strokeStyle='#3a3a40';g.lineWidth=0.07;g.beginPath();g.moveTo(-0.3,-1.2);g.lineTo(-0.3,0.65);g.moveTo(0.9,-1.2);g.lineTo(0.9,0.65);g.stroke();g.fillStyle='#d9342b';g.beginPath();g.moveTo(-2.2,0.1);g.lineTo(-2.5,-0.8);g.lineTo(-1.9,-0.3);g.fill();g.restore();g.fillStyle='#f2c230';g.beginPath();g.moveTo(m-8,py+ph*0.5+3);g.bezierCurveTo(m-18,py+ph*0.5+10,m-24,py+ph*0.5-2,m-34,py+ph*0.5+6);g.lineTo(m-34,py+ph*0.5+13);g.bezierCurveTo(m-24,py+ph*0.5+5,m-18,py+ph*0.5+17,m-8,py+ph*0.5+9);g.closePath();g.fill();g.strokeStyle='#b8901a';g.lineWidth=0.6;g.stroke();
    /* the arched entrance with a scalloped awning */g.fillStyle='#1a1410';g.beginPath();g.moveTo(m-13,0);g.lineTo(m-13,16);g.arc(m,16,13,Math.PI,0);g.lineTo(m+13,0);g.fill();const gd=g.createLinearGradient(0,0,0,30);gd.addColorStop(0,'#ffe9a8');gd.addColorStop(1,'#f0902a');g.fillStyle=gd;g.beginPath();g.moveTo(m-11,0);g.lineTo(m-11,16);g.arc(m,16,11,Math.PI,0);g.lineTo(m+11,0);g.fill();g.fillStyle='rgba(60,30,10,.7)';g.fillRect(m-0.5,0,1,28);for(let k=0;k<17;k++){const a=Math.PI*k/16;g.fillStyle=k%2?'#fff3b0':'#ffd27a';g.beginPath();g.arc(m-Math.cos(a)*14.4,16+Math.sin(a)*14.4,1.1,0,7);g.fill();}
    for(let k=0;k<10;k++){g.fillStyle=k%2?white:red;g.beginPath();g.moveTo(m-20+k*4,29.5);g.lineTo(m-16+k*4,29.5);g.lineTo(m-16+k*4,26);g.arc(m-18+k*4,26,2,0,Math.PI);g.closePath();g.fill();}g.fillStyle=red;g.fillRect(m-20,29.5,40,2.4);
    /* ticket window */g.fillStyle='#2a2a30';g.fillRect(8,6,14,14);g.fillStyle='#ffe29a';g.fillRect(9,7,12,12);g.fillStyle=white;g.fillRect(8,19,14,1.6);g.fillStyle='#f2c230';g.fillRect(11,12,8,5);g.strokeStyle='#8a6a10';g.lineWidth=0.6;g.strokeRect(11,12,8,5);for(let k=0;k<5;k++){g.fillStyle=k%2?white:red;g.beginPath();g.moveTo(5+k*4.6,24);g.lineTo(9.6+k*4.6,24);g.lineTo(9.6+k*4.6,20.4);g.lineTo(5+k*4.6,20.4);g.closePath();g.fill();}
    g.fillStyle=red;g.fillRect(0,H-12,W,0);g.fillStyle=blue;g.fillRect(0,py-9,W,5);for(let k=0;k<W/3;k++){g.fillStyle=k%2?yel:white;g.beginPath();g.arc(2+k*3,py-6.5,0.9,0,7);g.fill();}g.fillStyle=white;g.fillRect(m-26,py-6.5+0,0,0);},{clip:crown,dark:0});
  /* bulbs and a scalloped red crown rail along the top of the false front, flags */
  for(let i=0;i<=24;i++){const x=-3.8+7.6*i/24,ax=Math.abs(x)/3.8,z=6.6+1.4*(1-ax*ax)+0.28*Math.abs(Math.sin(i*0.95+0.3));const p=I(x,2.86,z);FK.ell(g,p,S*0.11,S*0.11,i%2?'#fff3b0':'#ffd27a');}
  [[-3.6],[3.6]].forEach(([X],i)=>{const p=I(X,2.86,7.0);FK.ln(g,p,[p[0],p[1]-S*1.7],'#8a6a4a',S*0.08);FK.poly(g,[[p[0],p[1]-S*1.7],[p[0]+S*0.95,p[1]-S*1.5],[p[0]+S*0.7,p[1]-S*1.2],[p[0]+S*0.95,p[1]-S*0.9],[p[0],p[1]-S*1.0]],i?blue:red);});
  /* the vintage biplane on a pylon above the entrance */
  {const b=I(0.4,2.8,8.3),t=I(0.4,2.8,9.2);FK.ln(g,b,t,'#8a6a4a',S*0.16);FB.biplane(g,t[0]+S*0.2,t[1]-S*1.2,S*0.95,red,'#e8c84a',-0.16);}
  /* hay bales, balloon bunch, bunting poles */
  [[-3.6,4.4],[3.2,4.7]].forEach(([X,Y],i)=>{FK.box(g,I,X,X+1.0,Y,Y+0.7,0,0.8,'#e8cc70','#c0a24a','#a88a38');FK.box(g,I,X+0.6,X+1.6,Y,Y+0.7,0,0.8,'#e8cc70','#c0a24a','#a88a38');});
  {const b=I(-1.8,4.8,0),t=[b[0],b[1]-S*1.6];FK.ln(g,b,t,'#5a3a22',S*0.1);[[-0.55,-1.4],[0.5,-1.5],[-0.2,-2.3],[0.35,-2.5],[-0.7,-2.4],[0.8,-2.1]].forEach(([dx,dy],i)=>{FK.ln(g,t,[t[0]+dx*S,t[1]+dy*S+S*0.4],'#d8d4c8',S*0.025);const c=[t[0]+dx*S,t[1]+dy*S],col=[red,blue,yel,teal,'#f06aa0','#f08a24'][i];g.fillStyle=col;g.beginPath();g.ellipse(c[0],c[1],S*0.34,S*0.4,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(c[0]-S*0.1,c[1]-S*0.14,S*0.1,S*0.15,0,0,7);g.fill();});}
};

/* ====================== 14. TIKI: the Hale of the Frigatebird (thatched Polynesian long-hall, carved tiki posts, bird gable, torches, palms) ====================== */
FB.palm=function(g,I,S,X,Y,h,lean,seed){const r=mulberry(seed||5),b=I(X,Y,0),t=[b[0]+lean*S,b[1]-h*S];
  const gr=g.createLinearGradient(b[0]-S*0.3,0,b[0]+S*0.3,0);gr.addColorStop(0,'#a87a48');gr.addColorStop(1,'#6a4424');g.beginPath();g.moveTo(b[0]-S*0.2,b[1]);g.quadraticCurveTo(b[0]+lean*S*0.15-S*0.2,b[1]-h*S*0.55,t[0]-S*0.1,t[1]);g.lineTo(t[0]+S*0.1,t[1]);g.quadraticCurveTo(b[0]+lean*S*0.15+S*0.2,b[1]-h*S*0.55,b[0]+S*0.2,b[1]);g.closePath();g.fillStyle=gr;g.fill();
  g.strokeStyle='rgba(40,24,10,.35)';g.lineWidth=S*0.05;for(let k=1;k<9;k++){const f=k/9,x=b[0]+(t[0]-b[0])*f+lean*S*0.15*Math.sin(f*3.14)*0,y=b[1]-h*S*f;g.beginPath();g.moveTo(x-S*0.2*(1-f*0.4),y);g.lineTo(x+S*0.2*(1-f*0.4),y+S*0.05);g.stroke();}
  for(let k=0;k<10;k++){const a=-Math.PI*0.95+Math.PI*0.9*k/9+(r()-0.5)*0.2,L=S*(2.2+r()*0.7),dx=Math.cos(a),dy=Math.sin(a),ex=t[0]+dx*L,ey=t[1]+dy*L*0.55+L*0.42,cx=t[0]+dx*L*0.55,cy=t[1]+dy*L*0.9-L*0.12;const col=['#3f8a3a','#4e9c40','#2f7a34','#5aa84a'][k%4];g.beginPath();g.moveTo(t[0],t[1]);g.quadraticCurveTo(cx,cy-S*0.35,ex,ey);g.quadraticCurveTo(cx,cy+S*0.3,t[0],t[1]+S*0.1);g.fillStyle=col;g.fill();g.strokeStyle='rgba(20,60,20,.45)';g.lineWidth=S*0.04;g.beginPath();g.moveTo(t[0],t[1]);g.quadraticCurveTo(cx,cy,ex,ey);g.stroke();}
  FK.ell(g,[t[0],t[1]+S*0.1],S*0.22,S*0.2,'#5a3a1a');FK.ell(g,[t[0]-S*0.18,t[1]+S*0.3],S*0.16,S*0.15,'#6a4a22');};
FB.torch=function(g,I,S,X,Y,h){const b=I(X,Y,0),t=I(X,Y,h);FK.ln(g,b,t,'#7a5a30',S*0.14);for(let k=1;k<4;k++){const p=I(X,Y,h*k/4.3);FK.ln(g,[p[0]-S*0.1,p[1]],[p[0]+S*0.1,p[1]],'#4a3016',S*0.05);}FK.ell(g,[t[0],t[1]],S*0.26,S*0.14,'#3a2a1a');FB.glow(g,[t[0],t[1]-S*0.5],S*1.5,'rgba(255,160,60,.5)');g.beginPath();g.moveTo(t[0]-S*0.2,t[1]);g.quadraticCurveTo(t[0]-S*0.3,t[1]-S*0.6,t[0],t[1]-S*1.15);g.quadraticCurveTo(t[0]+S*0.32,t[1]-S*0.6,t[0]+S*0.2,t[1]);g.closePath();g.fillStyle='#ff8a22';g.fill();g.beginPath();g.moveTo(t[0]-S*0.1,t[1]);g.quadraticCurveTo(t[0]-S*0.14,t[1]-S*0.4,t[0],t[1]-S*0.7);g.quadraticCurveTo(t[0]+S*0.16,t[1]-S*0.4,t[0]+S*0.1,t[1]);g.closePath();g.fillStyle='#ffe27a';g.fill();};
/* a carved tiki face painter, local y up; cx,cy centre, w width */
FT_TEX.tikiFace=function(g,cx,cy,w,wood,dark,tone){const h=w*0.95;g.fillStyle=wood;g.beginPath();g.moveTo(cx-w/2,cy-h/2);g.lineTo(cx-w/2,cy+h/2-1);g.lineTo(cx+w/2,cy+h/2-1);g.lineTo(cx+w/2,cy-h/2);g.closePath();g.fill();
  g.fillStyle=dark;g.fillRect(cx-w/2,cy+h*0.22,w,h*0.13);g.fillStyle=FK.sh(wood,0.18);g.fillRect(cx-w/2,cy+h*0.35,w,h*0.07);
  [[-1],[1]].forEach(([sg])=>{g.fillStyle='#f4ecd6';g.beginPath();g.ellipse(cx+sg*w*0.22,cy+h*0.06,w*0.15,w*0.13,0,0,7);g.fill();g.fillStyle=dark;g.beginPath();g.arc(cx+sg*w*0.22,cy+h*0.06,w*0.07,0,7);g.fill();});
  g.fillStyle=dark;g.beginPath();g.moveTo(cx-w*0.07,cy-h*0.06);g.lineTo(cx+w*0.07,cy-h*0.06);g.lineTo(cx+w*0.1,cy-h*0.2);g.lineTo(cx-w*0.1,cy-h*0.2);g.closePath();g.fill();
  g.fillStyle='#2a1208';g.fillRect(cx-w*0.32,cy-h*0.44,w*0.64,h*0.2);g.fillStyle='#f4ecd6';for(let k=0;k<5;k++)g.fillRect(cx-w*0.29+k*w*0.12,cy-h*0.44,w*0.08,h*0.08);g.fillStyle=tone||'#c8442a';g.fillRect(cx-w*0.1,cy-h*0.5,w*0.2,h*0.1);};
FT_SKIN.tiki=function(g,I,S,o){const r=mulberry(151),rock='#4a4642',rockL='#6a655e',bamb='#c8a64e',bambD='#8a6a26',wood='#8a5230',woodD='#4a2a14',red='#c8442a';
  /* back palms, lava rocks */
  FB.palm(g,I,S,-4.4,-2.6,6.2,-0.6,3);FB.palm(g,I,S,4.5,-3.2,5.8,0.9,8);
  [[-4.6,0.6,0.7],[4.7,0.2,0.8],[4.4,3.2,0.6],[-4.5,-1.2,0.6]].forEach(([X,Y,s])=>{const p=I(X,Y,0);FK.ell(g,[p[0],p[1]],S*s*1.2,S*s*0.7,rock);FK.ell(g,[p[0]-S*0.2,p[1]-S*0.15],S*s*0.7,S*s*0.4,rockL);});
  /* lava-rock plinth + bamboo walls */
  FK.box(g,I,-3.8,3.8,-4.2,2.5,0,0.8,rockL,rock,'#38342f');FK.faceY(g,I,S,-3.8,3.8,2.5,0,0.8,(g,W,H)=>FT_TEX.stone(g,W,H,rock,31,3.2,'rgba(10,8,6,.5)'),{dark:0});FK.faceX(g,I,S,3.8,-4.2,2.5,0,0.8,(g,W,H)=>FT_TEX.stone(g,W,H,rock,33,3.2,'rgba(10,8,6,.5)'));
  FK.box(g,I,-3.8,3.8,-4.0,2.4,0.8,2.4,'#d4b560',bamb,bambD);
  const poles=(g,W,H)=>{g.fillStyle=bambD;g.fillRect(0,0,W,H);for(let x=0;x<W;x+=2.6){const gr=g.createLinearGradient(x,0,x+2.4,0);gr.addColorStop(0,'#e0c068');gr.addColorStop(0.5,bamb);gr.addColorStop(1,'#8a6a26');g.fillStyle=gr;g.fillRect(x+0.1,0,2.3,H);}g.strokeStyle='rgba(60,40,10,.55)';g.lineWidth=0.6;for(let y=5;y<H;y+=11){g.beginPath();g.moveTo(0,y+Math.sin(y)*1);g.lineTo(W,y+Math.sin(y)*1);g.stroke();}g.fillStyle='#5a3a1a';g.fillRect(0,H*0.5-0.5,W,1.6);g.fillRect(0,H-1.6,W,1.6);};
  FK.faceX(g,I,S,3.8,-4.0,2.4,0.8,2.4,(g,W,H)=>{poles(g,W,H);for(let k=0;k<3;k++){const x=W*(0.2+k*0.3);g.fillStyle='#3a2410';g.fillRect(x-3.6,H*0.36,7.2,H*0.4);g.fillStyle='#ffd27a';g.fillRect(x-3,H*0.4,6,H*0.3);g.strokeStyle='#5a3a1a';g.lineWidth=0.7;g.beginPath();g.moveTo(x,H*0.4);g.lineTo(x,H*0.7);g.moveTo(x-3,H*0.55);g.lineTo(x+3,H*0.55);g.stroke();}});
  /* ---- thatched roof: steep A-frame, right slope + a thick thatch rake across the front ---- */
  const ZR=7.1,ZE=1.8,XE=4.3,YB=-4.5,YF=3.2;
  const thatch=['#d0ae60','#bd9650','#aa8240','#dcc074','#99702f'];
  /* front facade (bamboo, door, carved bird gable) sits behind the thatch rake */
  {const FY=2.5,x0=-3.4,x1=3.4,z0=0.8;const zr=x=>ZE+(XE-Math.abs(x))*(ZR-ZE)/XE;
   FK.faceY(g,I,S,-3.8,3.8,FY,z0,ZR,(g,W,H)=>{const ox=0;g.fillStyle=bambD;g.fillRect(0,0,W,H);for(let x=0;x<W;x+=2.6){const gr=g.createLinearGradient(x,0,x+2.4,0);gr.addColorStop(0,'#e0c068');gr.addColorStop(0.5,bamb);gr.addColorStop(1,'#8a6a26');g.fillStyle=gr;g.fillRect(x+0.1,0,2.3,H);}g.strokeStyle='rgba(60,40,10,.55)';g.lineWidth=0.6;for(let y=6;y<H;y+=11){g.beginPath();g.moveTo(0,y+Math.sin(y)*1);g.lineTo(W,y+Math.sin(y)*1);g.stroke();}
     const m=W/2;
     /* door: lintel board, dark opening with firelight */g.fillStyle='#2a1208';g.fillRect(m-16,0,32,30);const dg=g.createLinearGradient(0,0,0,30);dg.addColorStop(0,'#3a1c0c');dg.addColorStop(1,'#a8541c');g.fillStyle=dg;g.fillRect(m-14.5,0,29,28.5);for(let k=0;k<6;k++){g.fillStyle='rgba(255,170,70,.35)';g.beginPath();g.ellipse(m-10+k*4,6+(k%2)*3,1.4,3.6,0,0,7);g.fill();}g.fillStyle=woodD;g.fillRect(m-18,28.5,36,3.4);g.fillStyle=wood;g.fillRect(m-18,29,36,2);[-12,-4,4,12].forEach((dx,i)=>{g.fillStyle='#f4ecd6';g.beginPath();g.arc(m+dx,30,0.9,0,7);g.fill();});g.fillStyle=woodD;g.fillRect(m-18,0,3.4,32);g.fillRect(m+14.6,0,3.4,32);
     /* carved gable: the frigatebird */g.save();g.translate(m,36);g.scale(0.55,0.55);{const m=0,by=0;g.fillStyle='#4a2a14';g.beginPath();g.moveTo(m,by+11);g.quadraticCurveTo(m-4,by+4,m-4,by-2);g.lineTo(m-3,by-10);g.lineTo(m,by-14);g.lineTo(m+3,by-10);g.lineTo(m+4,by-2);g.quadraticCurveTo(m+4,by+4,m,by+11);g.fill();
     [-1,1].forEach(sg=>{g.fillStyle='#2a1208';g.beginPath();g.moveTo(m+sg*3,by+6);g.quadraticCurveTo(m+sg*16,by+13,m+sg*30,by+7);g.lineTo(m+sg*27,by+3);g.lineTo(m+sg*29,by+1);g.lineTo(m+sg*24,by-1);g.lineTo(m+sg*25,by-4);g.lineTo(m+sg*18,by-3);g.lineTo(m+sg*17,by-6);g.lineTo(m+sg*10,by-4);g.quadraticCurveTo(m+sg*6,by-1,m+sg*3,by-2);g.closePath();g.fill();g.strokeStyle='#8a5a2a';g.lineWidth=0.7;for(let k=0;k<5;k++){g.beginPath();g.moveTo(m+sg*(6+k*4.4),by+3-k*0.9);g.lineTo(m+sg*(8+k*4.4),by-3-k*0.5);g.stroke();}});
     g.fillStyle='#2a1208';g.beginPath();g.moveTo(m-2.4,by-11);g.lineTo(m-3,by-17);g.lineTo(m,by-15);g.lineTo(m+3,by-17);g.lineTo(m+2.4,by-11);g.fill();g.fillStyle=red;g.beginPath();g.ellipse(m,by-8,2.2,3,0,0,7);g.fill();g.fillStyle='#f4ecd6';g.beginPath();g.arc(m-1.4,by-12.4,0.9,0,7);g.fill();g.fillStyle='#2a1208';g.beginPath();g.arc(m-1.4,by-12.4,0.4,0,7);g.fill();g.fillStyle='#2a1208';g.beginPath();g.moveTo(m,by-14);g.quadraticCurveTo(m-1,by-18,m-4,by-18.4);g.lineTo(m-3,by-16);g.closePath();g.fill();
     g.fillStyle='#2a1208';g.beginPath();g.moveTo(m-3,by+8);g.lineTo(m-6,by+18);g.lineTo(m,by+13);g.lineTo(m+6,by+18);g.lineTo(m+3,by+8);g.fill();}g.restore();
     /* round carved shields beside the door */[-1,1].forEach(sg=>{const sx=m+sg*27;g.fillStyle=woodD;g.beginPath();g.arc(sx,18,6.5,0,7);g.fill();g.fillStyle='#e8d2a0';g.beginPath();g.arc(sx,18,5.2,0,7);g.fill();g.fillStyle=red;g.beginPath();g.arc(sx,18,3.2,0,7);g.fill();g.fillStyle=woodD;g.beginPath();g.arc(sx,18,1.4,0,7);g.fill();for(let k=0;k<8;k++){g.fillStyle=woodD;const a=k/8*6.28;g.beginPath();g.arc(sx+Math.cos(a)*4.3,18+Math.sin(a)*4.3,0.5,0,7);g.fill();}});},{dark:0,clip:[[-3.8,0.8],[3.8,0.8],[3.8,zr(3.8)],[0,ZR],[-3.8,zr(-3.8)]]});}
  FB.slopeRight(g,I,0,XE,YB,YF,ZR,ZE,11,30,(i,j,rows,cols)=>({fill:FK.sh(thatch[(i*3+j*7+Math.floor(r()*3))%5],(r()-0.5)*0.1+0.04*(rows-i)/rows),stroke:'rgba(70,44,14,.28)',lw:0.5}));
  /* shaggy eave fringe along the right eave */
  for(let k=0;k<64;k++){const y=YB+(YF-YB)*k/63,p=I(XE,y,ZE),L=S*(0.3+r()*0.35);FK.poly(g,[[p[0]-S*0.2,p[1]],[p[0]+S*0.2,p[1]],[p[0]+S*(r()-0.5)*0.1,p[1]+L]],k%3?'#a37b3a':'#8a6428');}
  /* thick thatch rake around the gable (frame) */
  {const out=[I(-XE,YF,ZE),I(XE,YF,ZE),I(0,YF,ZR)],inn=[I(-3.55,YF,ZE),I(3.55,YF,ZE),I(0,YF,ZR-1.15)];g.beginPath();out.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();inn.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle='#b8914c';g.fill('evenodd');g.save();g.clip('evenodd');g.strokeStyle='rgba(70,44,14,.5)';g.lineWidth=S*0.06;for(let k=0;k<70;k++){const a=I(-XE+8.6*k/70,YF,ZE),b=I(-XE+8.6*k/70,YF,ZR);g.strokeStyle=k%3?'rgba(70,44,14,.38)':'rgba(240,210,130,.3)';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[0]+S*0.0,b[1]);g.stroke();}g.restore();
   for(let k=0;k<40;k++){const f=k/39,p=I(-XE+XE*f,YF,ZE+(ZR-ZE)*f);FK.poly(g,[[p[0]-S*0.16,p[1]],[p[0]+S*0.16,p[1]],[p[0]-S*0.05,p[1]+S*(0.26+r()*0.2)]],k%2?'#8a6428':'#a37b3a');}
   for(let k=0;k<26;k++){const f=k/25,p=I(-XE,YF,ZE);FK.poly(g,[[p[0]-S*0.2,p[1]+f*0],[p[0]+S*0.2,p[1]],[p[0],p[1]+S*(0.26+r()*0.2)]],'#a37b3a');break;}}
  /* crossed gable horns and the ridge beam */
  {const a=I(0,YF,ZR-0.2),h=(dx,dz)=>I(dx,YF+0.25,ZR-0.2+dz);FK.ln(g,I(0,YB,ZR),I(0,YF,ZR),'#4a2a14',S*0.2);[[-1],[1]].forEach(([sg])=>{const p=h(sg*0.1,-0.7),q=h(-sg*1.25,1.5);g.beginPath();g.moveTo(p[0]-S*0.12,p[1]);g.quadraticCurveTo((p[0]+q[0])/2-sg*S*0.2,(p[1]+q[1])/2,q[0],q[1]);g.quadraticCurveTo((p[0]+q[0])/2-sg*S*0.2+S*0.3,(p[1]+q[1])/2,p[0]+S*0.12,p[1]);g.closePath();g.fillStyle='#5a3418';g.fill();g.strokeStyle='#8a5a2a';g.lineWidth=S*0.04;g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo((p[0]+q[0])/2-sg*S*0.2+S*0.15,(p[1]+q[1])/2,q[0],q[1]);g.stroke();FK.ell(g,[q[0],q[1]-S*0.05],S*0.16,S*0.16,'#f4ecd6');});FK.ell(g,[a[0],a[1]-S*0.1],S*0.26,S*0.26,red);}
  /* deck and carved posts */
  FK.box(g,I,-2.8,2.8,2.4,4.6,0,0.45,'#c89a5c','#a87a40','#7a5430');FK.faceY(g,I,S,-2.8,2.8,4.6,0,0.45,(g,W,H)=>FT_TEX.planks(g,W,H,'#a87a40',4,5),{dark:0});FK.ground(g,I,S,-2.8,2.8,2.4,4.6,(g,W,H)=>{FT_TEX.planks(g,H,W,'#c8a064',9,4.2);},[I(-2.8,2.4,0.45),I(2.8,2.4,0.45),I(2.8,4.6,0.45),I(-2.8,4.6,0.45)]);
  [[-3.4],[2.7]].forEach(([X])=>{const Y=4.0,w=0.7,z1=3.5;FK.box(g,I,X,X+w,Y,Y+w,0.45,z1,wood,wood,woodD);FK.faceY(g,I,S,X,X+w,Y+w,0.45,z1,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#8a5230');gr.addColorStop(1,'#5a3418');g.fillStyle=gr;g.fillRect(0,0,W,H);FT_TEX.tikiFace(g,W/2,H*0.82,W*0.92,'#8a5230','#2a1208','#c8442a');FT_TEX.tikiFace(g,W/2,H*0.52,W*0.92,'#7a4528','#2a1208','#2a8a82');FT_TEX.tikiFace(g,W/2,H*0.22,W*0.92,'#8a5230','#2a1208','#e0a02a');g.fillStyle='#2a1208';g.fillRect(0,H*0.67-0.5,W,1);g.fillRect(0,H*0.37-0.5,W,1);},{dark:0,clip:[[X-0.9,0.45],[X+w+0.9,0.45],[X+w+0.9,z1+1.2],[X-0.9,z1+1.2]]});FK.faceX(g,I,S,X+w,Y,Y+w,0.45,z1,(g,W,H)=>{g.fillStyle='#5a3418';g.fillRect(0,0,W,H);g.strokeStyle='rgba(20,8,2,.5)';g.lineWidth=0.7;for(let k=0;k<7;k++){g.beginPath();g.moveTo(1,k*7+3);g.lineTo(W-1,k*7+5);g.stroke();}});
    /* a fan of crest feathers on each post */const t=I(X+w/2,Y+w/2,z1);for(let k=-3;k<=3;k++){const a=-Math.PI/2+k*0.3,L=S*(1.2-Math.abs(k)*0.08);g.save();g.translate(t[0],t[1]);g.rotate(a+Math.PI/2);g.beginPath();g.moveTo(-S*0.12,0);g.quadraticCurveTo(-S*0.2,-L*0.6,0,-L);g.quadraticCurveTo(S*0.2,-L*0.6,S*0.12,0);g.closePath();g.fillStyle=['#c8442a','#e0a02a','#2a8a82','#f4ecd6','#2a8a82','#e0a02a','#c8442a'][k+3];g.fill();g.restore();}});
  FB.torch(g,I,S,-3.5,4.8,2.6);FB.torch(g,I,S,3.5,4.8,2.6);FB.torch(g,I,S,-3.0,2.3,2.4);
  /* outrigger canoe and flowers */
  {const p0=I(-4.7,5.2,0.5),p1=I(-2.3,5.2,0.5),mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2;g.beginPath();g.moveTo(p0[0]-S*0.25,p0[1]-S*0.35);g.quadraticCurveTo(mx,my+S*1.05,p1[0]+S*0.25,p1[1]-S*0.4);g.quadraticCurveTo(mx,my-S*0.35,p0[0]-S*0.25,p0[1]-S*0.35);g.closePath();g.fillStyle='#9a5a2a';g.fill();g.strokeStyle='#e8c070';g.lineWidth=S*0.1;g.stroke();g.beginPath();g.moveTo(p0[0]-S*0.1,p0[1]-S*0.3);g.quadraticCurveTo(mx,my+S*0.45,p1[0]+S*0.1,p1[1]-S*0.35);g.quadraticCurveTo(mx,my-S*0.1,p0[0]-S*0.1,p0[1]-S*0.3);g.fillStyle='#4a2a14';g.fill();const f0=I(-4.3,6.3,0.3),f1=I(-2.7,6.3,0.3);FK.ln(g,[p0[0]+S*0.9,p0[1]+S*0.1],[f0[0]+S*0.3,f0[1]],'#7a4a22',S*0.1);FK.ln(g,[p1[0]-S*0.9,p1[1]+S*0.1],[f1[0]-S*0.3,f1[1]],'#7a4a22',S*0.1);FK.ln(g,f0,f1,'#b8743a',S*0.42);FK.ln(g,[f0[0],f0[1]-S*0.08],[f1[0],f1[1]-S*0.08],'#d8944a',S*0.18);}
  [[-3.2,3.0],[3.4,3.2],[-1.3,5.4],[1.6,5.6],[3.9,4.7]].forEach(([X,Y],i)=>{const p=I(X,Y,0);FK.ell(g,[p[0],p[1]-S*0.3],S*0.55,S*0.4,'#3f8a3a');FK.ell(g,[p[0]-S*0.2,p[1]-S*0.4],S*0.4,S*0.3,'#4e9c40');for(let k=0;k<4;k++)FK.ell(g,[p[0]+(k-1.5)*S*0.25,p[1]-S*0.45-(k%2)*S*0.15],S*0.1,S*0.1,['#e8402e','#ff8a22','#f06aa0','#ffd23a'][(k+i)%4]);});
  FB.palm(g,I,S,4.9,2.4,4.4,0.5,17);
};

/* ====================== 12. AMERICANA: the Airfield Hangar No. 1 (1930s barrel-vault hangar, art-deco office, beacon, biplane) ====================== */
FT_SKIN.americana=function(g,I,S,o){const r=mulberry(131),red='#c8362d',cream='#f3ead2',navy='#243f7a',brick='#a2523b',brickD='#7e3d2b',tin='#c9d0d8',tinD='#8f99a6',yel='#f2c230';
  /* ---- art-deco office annex (front-left): stepped parapet, glass-block tower strip, speed lines ---- */
  {const ax0=-4.9,ax1=-3.62,ay0=-2.6,ay1=3.0,az=2.5;FK.box(g,I,ax0,ax1,ay0,ay1,0,az,'#faf5e6',cream,'#cfc6aa');
   FK.faceY(g,I,S,ax0,ax1,ay1,0,az,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);g.fillStyle=red;g.fillRect(0,H-2.2,W,2.2);g.fillStyle=navy;g.fillRect(0,H-4.6,W,1.2);for(let k=0;k<3;k++){g.fillStyle='rgba(120,110,90,.35)';g.fillRect(0,10+k*2.2,W,0.8);}g.fillStyle='#2a3340';g.fillRect(W*0.5-3.6,3,7.2,15);g.fillStyle='#b8e0f0';for(let k=0;k<3;k++)for(let q=0;q<5;q++){g.fillStyle=(k+q)%2?'#d4f0fa':'#a8d8ec';g.fillRect(W*0.5-3.2+k*2.2,3.4+q*2.9,2,2.6);}g.fillStyle='#e9d9a0';g.fillRect(W*0.5-3.6,18.2,7.2,1);},{dark:0});
   FK.faceX(g,I,S,ax1,ay0,ay1,0,az,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);g.fillStyle=red;g.fillRect(0,H-2.2,W,2.2);g.fillStyle=navy;g.fillRect(0,H-4.6,W,1.2);for(let k=0;k<2;k++){const x=6+k*13;g.fillStyle='#2a3340';g.fillRect(x,6,9,12);g.fillStyle='#bfe4f4';g.fillRect(x+0.8,6.8,7.4,10.4);g.strokeStyle=cream;g.lineWidth=0.7;g.beginPath();g.moveTo(x+4.5,6.8);g.lineTo(x+4.5,17.2);g.stroke();}});
   /* stepped deco parapet */FK.box(g,I,ax0,ax1,ay0,ay1,az,az+0.25,'#f2ead2',cream,'#cfc6aa');FK.box(g,I,ax0+0.2,ax1-0.2,ay1-1.1,ay1-0.1,az+0.25,az+0.7,'#f2ead2',cream,'#cfc6aa');FK.box(g,I,ax0+0.4,ax1-0.4,ay1-0.8,ay1-0.3,az+0.7,az+1.05,'#f2ead2',cream,'#cfc6aa');
   /* beacon mast: a lattice tripod with a rotating beacon lamp */
   const bx=-4.2,by=0.2,bz=az+0.25;const base=[[-0.5,-0.5],[0.5,-0.5],[0.5,0.5],[-0.5,0.5]].map(([a,b])=>I(bx+a,by+b,bz)),top=I(bx,by,bz+3.7);[base[0],base[1],base[2],base[3]].forEach(p=>FK.ln(g,p,top,'#4a5260',S*0.1));for(let k=1;k<5;k++){const f=k/5;const ring=base.map(p=>[p[0]+(top[0]-p[0])*f,p[1]+(top[1]-p[1])*f]);FK.curve(g,ring,'#4a5260',S*0.05,true);}
   FK.ell(g,[top[0],top[1]-S*0.1],S*0.34,S*0.2,'#e8e2cc','#6a7280',S*0.05);FB.glow(g,[top[0],top[1]-S*0.3],S*2.6,'rgba(255,240,170,.55)');FK.ell(g,[top[0],top[1]-S*0.3],S*0.24,S*0.24,'#fff6c0');FK.poly(g,[[top[0],top[1]-S*0.3],[top[0]+S*2.8,top[1]-S*0.9],[top[0]+S*2.8,top[1]+S*0.3]],'rgba(255,244,180,.34)');}
  /* ---- barrel-vault hangar body: brick walls, steel-sash windows ---- */
  const X0=-3.6,X1=3.6,Yb=-4.0,Yf=2.4,ZW=3.2,ZH=2.6;
  FK.box(g,I,X0,X1,Yb,Yf,0,ZW,'#c9c2b0',brick,brickD);
  FK.faceX(g,I,S,X1,Yb,Yf,0,ZW,(g,W,H)=>{FT_TEX.stone(g,W,H,brickD,13,2.4,'rgba(30,14,8,.35)');g.fillStyle=cream;g.fillRect(0,H-2.2,W,2.2);g.fillRect(0,0,W,2.4);for(let x=0;x<=W;x+=W/6){g.fillStyle=cream;g.fillRect(x-1,2.4,2,H-4.6);}for(let k=0;k<5;k++){const x=W*(k+0.5)/6-4,y=12;g.fillStyle='#2a3340';g.fillRect(x-0.6,y-0.6,9.2,13.2);g.fillStyle='#a8d4e8';g.fillRect(x,y,8,12);g.strokeStyle='#f4f0e6';g.lineWidth=0.7;g.beginPath();g.moveTo(x+4,y);g.lineTo(x+4,y+12);for(let q=1;q<4;q++){g.moveTo(x,y+q*3);g.lineTo(x+8,y+q*3);}g.stroke();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+0.6,y+0.6,2,4);g.fillStyle=cream;g.fillRect(x-1,y-1.4,10,1.4);}});
  /* ---- the barrel vault: corrugated sheet over bow-trusses (strips from the left spring over the crown to the right spring) ---- */
  const ARC=(t)=>{const th=Math.PI*(1-t);return[3.6*Math.cos(th),ZW+ZH*Math.sin(th)];};
  const N=26,YR0=Yb-0.1,YR1=Yf+0.3;
  for(let k=0;k<N;k++){const a=ARC(k/N),b=ARC((k+1)/N),nx=Math.cos(Math.PI*(1-(k+0.5)/N)),nz=Math.sin(Math.PI*(1-(k+0.5)/N)),lit=0.5*(nx*0.55+nz*0.85)+0.05;
    const fill=FK.sh(tin,Math.max(-0.38,Math.min(0.28,(lit-0.35)*0.9)));FK.poly(g,[I(a[0],YR0,a[1]),I(a[0],YR1,a[1]),I(b[0],YR1,b[1]),I(b[0],YR0,b[1])],fill);
    for(let q=0;q<2;q++){const f0=0.0,u0=I(a[0]+(b[0]-a[0])*(0.5+q*0.5),YR0,a[1]+(b[1]-a[1])*(0.5+q*0.5)),u1=I(a[0]+(b[0]-a[0])*(0.5+q*0.5),YR1,a[1]+(b[1]-a[1])*(0.5+q*0.5));FK.ln(g,u0,u1,'rgba(40,50,64,.18)',S*0.035);}}
  for(let y=Yb+0.8;y<YR1;y+=1.55){const pts=[];for(let k=0;k<=N;k++){const a=ARC(k/N);pts.push(I(a[0],y,a[1]));}FK.curve(g,pts,'rgba(50,60,72,.26)',S*0.05);}
  /* skylight monitor on the crown */
  {const x0=-0.9,x1=0.9,y0=-3.2,y1=-0.4,z0=ZW+ZH-0.12,z1=z0+0.7;FK.box(g,I,x0,x1,y0,y1,z0,z1,'#aeb6c0','#8e98a6','#6c7684');FK.faceY(g,I,S,x0,x1,y1,z0,z1,(g,W,H)=>{g.fillStyle='#6c7684';g.fillRect(0,0,W,H);for(let k=0;k<4;k++){g.fillStyle='#bfe4f4';g.fillRect(1+k*4.3,1.2,3.4,H-2.6);}});FK.faceX(g,I,S,x1,y0,y1,z0,z1,(g,W,H)=>{g.fillStyle='#4e5866';g.fillRect(0,0,W,H);for(let k=0;k<6;k++){g.fillStyle='#9fd0e6';g.fillRect(1+k*4.4,1.2,3.4,H-2.6);}});}
  /* ---- the front: arched gable end with the great hangar doors ---- */
  const clip=[[X0,0],[X1,0],[X1,ZW]];for(let k=1;k<=N;k++){const a=ARC(1-k/N);clip.push([a[0],a[1]]);}clip.push([X0,ZW]);
  FK.faceY(g,I,S,X0,X1,Yf,0,ZW+ZH,(g,W,H)=>{g.fillStyle=tin;g.fillRect(0,0,W,H);for(let x=0;x<W;x+=2.4){g.fillStyle=(x/2.4)%2?'rgba(255,255,255,.18)':'rgba(40,50,64,.16)';g.fillRect(x,0,1.2,H);}
    g.fillStyle=brickD;g.fillRect(0,0,W,3.2);g.fillStyle=cream;g.fillRect(0,3.2,W,1.4);
    const dx=11,dw=50,dh=31;g.fillStyle='#10161f';g.fillRect(dx-2,4.6,dw+4,dh+3);
    const gr=g.createLinearGradient(0,4.6,0,4.6+dh);gr.addColorStop(0,'#5a6a86');gr.addColorStop(0.55,'#3a4660');gr.addColorStop(1,'#d9a85a');g.fillStyle=gr;g.fillRect(dx,4.6,dw,dh);
    /* a silver monoplane nose-on inside */{const m=dx+dw/2;g.fillStyle='#e4e9ef';g.beginPath();g.ellipse(m,17,4.2,5.4,0,0,7);g.fill();g.fillRect(m-20,15.6,40,3.6);g.fillStyle='#b9c2cd';g.fillRect(m-20,15.6,40,1.1);g.fillStyle='#2a3342';g.beginPath();g.arc(m,17.2,6.2,0,7);g.globalAlpha=0.25;g.fill();g.globalAlpha=1;g.fillStyle='#cfd6de';g.fillRect(m-1,22,2,5);g.fillStyle='#2a2a30';g.beginPath();g.arc(m-9,8,2.4,0,7);g.arc(m+9,8,2.4,0,7);g.fill();g.strokeStyle='rgba(60,66,76,.8)';g.lineWidth=1;g.beginPath();g.moveTo(m-9,10);g.lineTo(m-6,17);g.moveTo(m+9,10);g.lineTo(m+6,17);g.stroke();}
    for(let k=0;k<5;k++){g.fillStyle='rgba(255,230,160,.5)';g.beginPath();g.arc(dx+6+k*9.5,dh+1.4,0.9,0,7);g.fill();}
    /* the two sliding leaves: corrugated steel, X-braced, riveted */
    [[dx-1,13],[dx+dw-12,13]].forEach(([x,w],i)=>{g.fillStyle=tinD;g.fillRect(x,4.6,w,dh);for(let q=0;q<w;q+=2){g.fillStyle=(q/2)%2?'rgba(255,255,255,.2)':'rgba(30,38,50,.2)';g.fillRect(x+q,4.6,1,dh);}g.strokeStyle=navy;g.lineWidth=1.5;g.strokeRect(x+0.8,5.4,w-1.6,dh-1.6);g.beginPath();g.moveTo(x+0.8,5.4);g.lineTo(x+w-0.8,4.6+dh-0.8);g.moveTo(x+w-0.8,5.4);g.lineTo(x+0.8,4.6+dh-0.8);g.stroke();g.fillStyle='#d8dee6';for(let q=0;q<5;q++){g.beginPath();g.arc(x+2,8+q*6,0.5,0,7);g.arc(x+w-2,8+q*6,0.5,0,7);g.fill();}});
    g.fillStyle='#3a4250';g.fillRect(dx-6,4.6+dh+2.4,dw+12,2.4);for(let k=0;k<9;k++){g.fillStyle='#8a94a2';g.beginPath();g.arc(dx-3+k*7,4.6+dh+3.6,1.2,0,7);g.fill();}
    /* stripes and the roundel over the doors */g.fillStyle=red;g.fillRect(0,43,W,2.4);g.fillStyle=navy;g.fillRect(0,46.4,W,2.4);g.fillStyle=cream;g.fillRect(0,45.4,W,1);g.fillRect(0,48.8,W,0.9);
    const cx=W/2,cy=54;g.fillStyle=navy;g.beginPath();g.arc(cx,cy,5.6,0,7);g.fill();g.fillStyle=cream;g.beginPath();g.arc(cx,cy,4.2,0,7);g.fill();g.fillStyle=red;g.beginPath();g.arc(cx,cy,2.6,0,7);g.fill();g.fillStyle=navy;g.beginPath();g.arc(cx,cy,1.0,0,7);g.fill();
    g.strokeStyle='rgba(60,70,84,.5)';g.lineWidth=0.7;g.beginPath();g.arc(cx,cy,7.4,0,7);g.stroke();},{clip,dark:0});
  /* cream coping around the arch */
  {const pts=[];for(let k=0;k<=N;k++){const a=ARC(k/N);pts.push(I(a[0],Yf+0.05,a[1]));}FK.curve(g,pts,cream,S*0.16);FK.curve(g,pts.map(p=>[p[0],p[1]+S*0.12]),'rgba(40,40,50,.3)',S*0.05);}
  /* ---- windsock mast, fuel pump, drums, wheel chocks, the biplane ---- */
  {const b=I(3.9,3.7,0),t=I(3.9,3.7,3.8);FK.ln(g,b,t,'#d8d4c8',S*0.1);const sx=t[0],sy=t[1];FK.poly(g,[[sx,sy-S*0.28],[sx+S*1.9,sy-S*0.1],[sx+S*1.9,sy+S*0.5],[sx,sy+S*0.3]],red);for(let k=0;k<3;k++)FK.poly(g,[[sx+S*(0.35+k*0.55),sy-S*0.24+k*0.04],[sx+S*(0.6+k*0.55),sy-S*0.2+k*0.04],[sx+S*(0.6+k*0.55),sy+S*0.3+k*0.02],[sx+S*(0.35+k*0.55),sy+S*0.28]],k%2?red:cream);FK.ell(g,[sx,sy],S*0.16,S*0.3,'#3a3a40');}
  {const X=3.2,Y=3.2;FK.box(g,I,X,X+0.6,Y,Y+0.6,0,1.5,'#d8483a','#c03a2e','#982c22');FK.box(g,I,X-0.05,X+0.65,Y-0.05,Y+0.65,1.5,1.7,'#f2ead2','#e0d8c0','#bcb49c');FK.ell(g,I(X+0.3,Y+0.65,1.0),S*0.17,S*0.2,'#f6f0e0');FK.ln(g,I(X+0.65,Y+0.3,1.1),I(X+1.0,Y+0.3,0.2),'#2a2a30',S*0.05);}
  [[-3.9,3.9,'#2a4f8f'],[-3.2,4.3,'#c8362d'],[-4.2,4.5,'#f2c230']].forEach(([X,Y,c])=>{FB.cyl(g,I,S,X,Y,0.42,0,0.95,c,FK.sh(c,0.25));g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=S*0.05;[0.3,0.65].forEach(z=>{const p=I(X,Y,z);g.beginPath();g.ellipse(p[0],p[1],0.42*0.99*S,0.42*0.495*S,0,0,Math.PI);g.stroke();});});
  {const p=I(0.9,5.0,0.95);g.save();g.translate(0,0);FB.biplane(g,p[0],p[1],S*0.7,'#d9dee5','#c8362d',0);g.restore();FK.ell(g,[p[0]+S*0.4,p[1]+S*1.0],S*1.6,S*0.35,'rgba(0,0,0,.18)');}
};

/* ====================== CARIBBEAN: the Shipwright's Workshop (pastel clapboard two-storey, big arched doors, hoist beam, hull ribs, glider sail) ====================== */
FT_SKIN.caribbean=function(g,I,S,o){const r=mulberry(141),teal='#3fb7b0',tealD='#2a8c88',pink='#ee7f9a',yel='#f5c84a',cream='#f6ecd2',terra='#c8643a',terraD='#8a3c1e',wood='#9a6c42',woodD='#6a4528',coral='#e9d9b8',coralD='#b9a57e';
  const X0=-3.6,X1=3.6,Yb=-3.8,Yf=2.6,ZW=3.7;
  /* body: coral-stone ground course + clapboard */
  FK.box(g,I,X0,X1,Yb,Yf,0,ZW,'#f3e6c0',teal,tealD);
  FK.faceX(g,I,S,X1,Yb,Yf,0,ZW,(g,W,H)=>{FT_TEX.planks(g,W,H,teal,H/3.2,5.2);g.fillStyle=coral;g.fillRect(0,0,W,4);g.fillStyle=pink;g.fillRect(0,H*0.5-1,W,1.6);g.fillStyle=cream;g.fillRect(0,H-1.6,W,1.6);
    for(let k=0;k<3;k++){const x=W*(k+0.5)/3-5;g.fillStyle='#17333a';g.fillRect(x,H*0.5+3,10,11);g.fillStyle='#ffd98a';g.fillRect(x+0.8,H*0.5+3.8,8.4,9.4);g.fillStyle=pink;g.fillRect(x-3.2,H*0.5+3,3,11);g.fillRect(x+10.2,H*0.5+3,3,11);g.fillStyle='rgba(0,0,0,.2)';for(let q=0;q<5;q++)g.fillRect(x-3.2,H*0.5+4.4+q*2,3,0.6),g.fillRect(x+10.2,H*0.5+4.4+q*2,3,0.6);}
    for(let k=0;k<2;k++){const x=W*(k+0.33)/2.1-1;g.fillStyle='#17333a';g.fillRect(x+6,5,9,13);g.fillStyle='#ffd98a';g.fillRect(x+6.8,5.8,7.4,11.4);g.fillStyle=cream;g.fillRect(x+10,5.8,0.8,11.4);}});
  /* front gable wall (planks) with big arched workshop doors below, loft door + hoist above */
  const zr=7.0,ze=ZW;
  FK.faceY(g,I,S,X0,X1,Yf,0,zr,(g,W,H)=>{FT_TEX.planks(g,W,H,teal,H/3.2,5.2);g.fillStyle=coral;g.fillRect(0,0,W,4.2);g.fillStyle=pink;g.fillRect(0,ZW*10-1,W,1.8);
    const m=W/2,dw=40,dh=30,yb=4.2,cy=yb+dh-dw/2;
    const arch=(inset)=>{g.beginPath();g.moveTo(m-dw/2+inset,yb);g.lineTo(m-dw/2+inset,cy);g.arc(m,cy,dw/2-inset,Math.PI,0,true);g.lineTo(m+dw/2-inset,yb);};
    g.fillStyle='#17110c';g.save();g.translate(0,0);
    /* canvas y is up in this face: draw with flipped arcs */
    g.beginPath();g.moveTo(m-dw/2,yb);g.lineTo(m-dw/2,cy);g.arc(m,cy,dw/2,Math.PI,0,true);g.lineTo(m+dw/2,yb);g.fill();
    const gr=g.createLinearGradient(0,yb+dh,0,yb);gr.addColorStop(0,'#40506a');gr.addColorStop(1,'#d9a85a');g.fillStyle=gr;g.beginPath();g.moveTo(m-dw/2+2,yb);g.lineTo(m-dw/2+2,cy);g.arc(m,cy,dw/2-2,Math.PI,0,true);g.lineTo(m+dw/2-2,yb);g.fill();
    g.strokeStyle='#f4ead0';g.lineWidth=1.2;g.beginPath();g.moveTo(m-14,yb+8);g.quadraticCurveTo(m,yb+20,m+14,yb+8);g.moveTo(m-14,yb+8);g.lineTo(m+14,yb+8);for(let k=-2;k<=2;k++){g.moveTo(m+k*5,yb+8);g.lineTo(m+k*5,yb+8+(1-Math.abs(k)/3.5)*9);}g.stroke();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(m-14,yb+8);g.quadraticCurveTo(m,yb+20,m+14,yb+8);g.fill();
    g.strokeStyle=yel;g.lineWidth=2.4;g.beginPath();g.moveTo(m-dw/2,yb);g.lineTo(m-dw/2,cy);g.arc(m,cy,dw/2,Math.PI,0,true);g.lineTo(m+dw/2,yb);g.stroke();g.restore();
    g.fillStyle=pink;g.fillRect(m-dw/2-4,yb,4,cy-yb+2);g.fillRect(m+dw/2,yb,4,cy-yb+2);
    const ly=ZW*10+6;g.fillStyle='#17110c';g.fillRect(m-6,ly,12,14);g.fillStyle='#ffd98a';g.fillRect(m-5,ly+1,10,12);g.fillStyle=pink;g.fillRect(m-11,ly,5,14);g.fillRect(m+6,ly,5,14);g.fillStyle='rgba(0,0,0,.2)';for(let q=0;q<6;q++){g.fillRect(m-11,ly+1.4+q*2,5,0.6);g.fillRect(m+6,ly+1.4+q*2,5,0.6);}g.fillStyle=cream;g.fillRect(m-12,ly-1.6,24,1.6);},{clip:[[X0,0],[X1,0],[X1,ze],[0,zr],[X0,ze]],dark:0});
  /* barrel-tile roof, right slope */
  FB.slopeRight(g,I,0,4.2,Yb-0.4,Yf+0.5,zr+0.15,ze-0.45,7,22,(i,j)=>({fill:FK.sh(terra,((i*5+j*3)%7-3)*0.03+(j%2?0.04:-0.03)+(r()-0.5)*0.04),stroke:'rgba(70,24,8,.35)',lw:0.5}));
  /* white rake trim */FK.ln(g,I(0,Yf+0.5,zr+0.15),I(4.2,Yf+0.5,ze-0.45),cream,S*0.14);FK.ln(g,I(0,Yf+0.5,zr+0.15),I(-4.2,Yf+0.5,ze-0.45),cream,S*0.14);
  /* hoist beam out of the gable peak with pulley, rope and a swinging barrel */
  {const bp=I(0,Yf+0.2,zr-0.9),be=I(0,Yf+2.1,zr-0.9),bm=I(0,Yf+0.2,zr-2.4);FK.ln(g,bp,be,woodD,S*0.2);FK.ln(g,bm,I(0,Yf+1.6,zr-0.95),wood,S*0.12);FK.ell(g,[be[0],be[1]],S*0.2,S*0.2,'#3a2a1c');
   const bt=I(0,Yf+2.1,zr-1.9);FK.ln(g,be,bt,'#d8c8a0',S*0.04);FK.curve(g,[[bt[0]-S*0.12,bt[1]],[bt[0],bt[1]+S*0.22],[bt[0]+S*0.12,bt[1]]],'#9aa4ae',S*0.05);}
  /* balcony over doors */
  FK.box(g,I,-1.6,1.6,Yf,Yf+0.8,ZW-0.12,ZW+0.0,wood,wood,woodD);
  /* porch awning-less deck + steps */
  FK.box(g,I,-2.4,2.4,Yf,Yf+1.4,0,0.28,'#c8a26a','#a98050','#80603a');FK.ground(g,I,S,-2.4,2.4,Yf,Yf+1.4,(g,W,H)=>{FT_TEX.planks(g,H,W,'#c8a26a',3,5);},[I(-2.4,Yf,0.28),I(2.4,Yf,0.28),I(2.4,Yf+1.4,0.28),I(-2.4,Yf+1.4,0.28)]);
  /* front-left lean-to shed: sail storage, tarp */
  /* hull ribs of a boat under construction on the right-front apron */
  {const Y0=3.0,Y1=5.2,Xc=3.4;for(let k=0;k<7;k++){const y=Y0+(Y1-Y0)*k/6,w=0.9*Math.sin(Math.PI*(0.12+0.76*k/6))+0.15;const a=I(Xc-w,y,0.15),b=I(Xc,y,-0.05),c=I(Xc+w,y,0.15),top=I(Xc,y,0.85);FK.curve(g,[I(Xc-w*1.3,y,0.95),I(Xc-w,y,0.4),b,I(Xc+w,y,0.4),I(Xc+w*1.3,y,0.95)],'#c88a50',S*0.09);}
   FK.ln(g,I(Xc,Y0-0.1,0.0),I(Xc,Y1+0.1,0.0),woodD,S*0.12);FK.ln(g,I(Xc-1.1,Y0,0.9),I(Xc-1.1,Y1,0.9),'#d8a468',S*0.06);FK.ln(g,I(Xc+1.1,Y0,0.9),I(Xc+1.1,Y1,0.9),'#d8a468',S*0.06);}
  /* props: barrels, crates, rope coil, anchor, lanterns */
  FB.cyl(g,I,S,-3.7,3.6,0.5,0,1.1,'#a8764a','#c8925c');FB.cyl(g,I,S,-3.0,4.2,0.5,0,1.1,'#946238','#b8824c');FB.cyl(g,I,S,-4.0,4.6,0.5,0,1.1,'#a8764a','#c8925c');
  FK.box(g,I,-2.5,-1.7,3.8,4.6,0,0.8,'#d6a868','#b98648','#8e6430');
  FK.ell(g,I(1.6,4.3,0.15),S*0.5,S*0.25,'#e3d2a4','#8e7a4a',S*0.06);FK.ell(g,I(1.6,4.3,0.2),S*0.26,S*0.13,'#bda870');
  for(const lx of[-3.1,3.1]){const p=I(lx,Yf+1.2,0),t=I(lx,Yf+1.2,2.2);FK.ln(g,p,t,woodD,S*0.1);FB.glow(g,[t[0],t[1]],S*1.4,'rgba(255,220,130,.5)');FK.ell(g,[t[0],t[1]],S*0.18,S*0.22,'#ffe08a','#8a5a1a',S*0.04);}
  /* palms + bougainvillea */
  FB.palm(g,I,S,4.5,-3.4,4.6,0.5,15);FB.palm(g,I,S,-4.6,5.0,3.6,0.5,13);
  for(const[bx,by,c]of[[-2.9,3.9,pink],[2.9,3.9,'#f08a3a'],[-3.8,2.9,pink]])for(let k=0;k<7;k++){const p=I(bx+(r()-0.5)*0.9,by+(r()-0.5)*0.5,0.3+r()*0.4);FK.ell(g,p,S*0.2,S*0.17,k%3?c:'#4aa046');}
};

/* ====================== 13. RETRO-FUTURE: the Orbit Rotunda (tiered white saucer drums, glass bands, fin ring, atomic spire with a rocket) ====================== */
FT_SKIN.retro_future=function(g,I,S,o){const r=mulberry(141),wh='#f2f6fb',whD='#c9d3e2',bl='#2f9bf0',blL='#8fd4ff',tl='#4fb8d4',gl='#35b6cf',sil='#aab6c8';
  /* circular paved plaza with concentric rings and radial seams */
  const ringV=(X,Y,rad,z0,z1,n,a0,a1,col,w)=>{const b=I(X,Y,z0),t=I(X,Y,z1),rx=0.99*rad*S,ry=0.495*rad*S;for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n,dx=-Math.cos(a)*rx,dy=Math.sin(a)*ry;FK.ln(g,[b[0]+dx,b[1]+dy],[t[0]+dx,t[1]+dy],col,w);}};
  const fin=(ang,rad,h,front)=>{const X=Math.cos(ang)*rad,Y=Math.sin(ang)*rad,b=I(X,Y,0),t=I(X,Y,h);const w0=S*0.34,w1=S*0.1;FK.poly(g,[[b[0]-w0,b[1]],[b[0]+w0,b[1]],[t[0]+w1,t[1]],[t[0]-w1,t[1]]],'#eef2f8');FK.poly(g,[[b[0]+w0*0.1,b[1]],[b[0]+w0,b[1]],[t[0]+w1,t[1]],[t[0]+w1*0.1,t[1]]],'#b9c5d8');FK.ln(g,[t[0],t[1]],[t[0],t[1]+S*(h*0.55)],bl,S*0.07);FK.ell(g,[t[0],t[1]-S*0.22],S*0.2,S*0.2,blL);FB.glow(g,[t[0],t[1]-S*0.22],S*0.9,'rgba(110,200,255,.5)');};
  /* back half of the fin ring */
  const fins=[];for(let k=0;k<14;k++){const ang=k/14*6.283+0.2;if(Math.abs(Math.cos(ang-Math.PI/4*2+0.0)+0)<0)continue;fins.push(ang);}
  fins.forEach(a=>{const X=Math.cos(a)*4.9,Y=Math.sin(a)*4.9;if(X+Y<0.3&&!(Y>2.6&&Math.abs(X)<2.4))fin(a,4.9,4.6,false);});
  /* lower drum: a continuous curtain-wall of glass */
  FB.cyl(g,I,S,0,0,3.7,0,1.8,gl,null);ringV(0,0,3.7,0,1.8,30,0.05,Math.PI-0.05,'rgba(235,250,255,.75)',S*0.06);
  {const b=I(0,0,0.9),rx=0.99*3.7*S,ry=0.495*3.7*S;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=S*0.07;g.beginPath();g.ellipse(b[0],b[1],rx,ry,0,0,Math.PI);g.stroke();for(let k=0;k<22;k++){const a=0.08+(Math.PI-0.16)*k/21,px=b[0]-Math.cos(a)*rx*0.99,py=b[1]+Math.sin(a)*ry*0.99;g.fillStyle=(k%4===1)?'rgba(255,240,190,.7)':'rgba(255,255,255,.18)';g.fillRect(px-S*0.1,py-S*0.62,S*0.2,S*0.46);}}
  /* first cantilevered saucer disc */
  FB.cyl(g,I,S,0,0,4.5,1.8,2.25,wh,'#ffffff');{const c=I(0,0,1.8),rx=0.99*4.5*S,ry=0.495*4.5*S;g.strokeStyle=bl;g.lineWidth=S*0.1;g.beginPath();g.ellipse(c[0],c[1]+S*0.05,rx,ry,0,0,Math.PI);g.stroke();g.strokeStyle='rgba(60,90,150,.25)';g.lineWidth=S*0.05;g.beginPath();g.ellipse(c[0],c[1]-S*0.38,rx,ry,0,0,Math.PI);g.stroke();}
  /* upper drum: white fluted panels with lit blue slits */
  FB.cyl(g,I,S,0,0,3.2,2.25,4.1,'#f6f9fd',null);ringV(0,0,3.2,2.25,4.1,34,0.04,Math.PI-0.04,'rgba(120,140,175,.34)',S*0.05);
  {const b=I(0,0,3.3),rx=0.99*3.2*S,ry=0.495*3.2*S;for(let k=1;k<17;k++){const a=Math.PI*k/17,px=b[0]-Math.cos(a)*rx,py=b[1]+Math.sin(a)*ry;g.fillStyle=bl;g.fillRect(px-S*0.1,py-S*0.62,S*0.2,S*1.0);g.fillStyle='rgba(180,230,255,.8)';g.fillRect(px-S*0.04,py-S*0.62,S*0.08,S*1.0);}}
  /* second disc and the dome saucer */
  FB.cyl(g,I,S,0,0,3.7,4.1,4.45,wh,'#ffffff');{const c=I(0,0,4.1),rx=0.99*3.7*S,ry=0.495*3.7*S;g.strokeStyle=bl;g.lineWidth=S*0.09;g.beginPath();g.ellipse(c[0],c[1]+S*0.04,rx,ry,0,0,Math.PI);g.stroke();}
  const apx=FB.dome(g,I,S,0,0,2.7,4.45,1.5,k=>(k%2?'#f6f9fd':'#dfe7f2'),16,'rgba(100,130,170,.35)');
  {const c=I(0,0,4.45),rx=0.99*2.7*S,ry=0.495*2.7*S;g.strokeStyle='rgba(140,200,255,.9)';g.lineWidth=S*0.08;g.beginPath();g.ellipse(c[0],c[1]-S*0.7,rx*0.93,ry*0.93,0,0,Math.PI);g.stroke();}
  /* atomic orbit rings and the rocket; back arcs, then spire, then front arcs */
  const sc=[apx[0],apx[1]-S*0.0],top=[apx[0],apx[1]-S*3.4],rc=[apx[0],apx[1]-S*2.6];
  const rings=[[0,2.3,0.82,0],[1.0,2.3,0.78,0],[-1.0,2.3,0.78,0]];
  const arc=(ring,t0,t1,col,w)=>{const [rot,rx,ry]=ring;g.save();g.translate(rc[0],rc[1]);g.rotate(rot);g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(0,0,rx*S,ry*S,0,t0,t1);g.stroke();g.restore();};
  rings.forEach(R2=>arc(R2,Math.PI,Math.PI*2,'rgba(120,175,230,.8)',S*0.1));
  FK.poly(g,[[apx[0]-S*0.2,apx[1]],[apx[0]+S*0.2,apx[1]],[top[0]+S*0.05,top[1]-S*1.6],[top[0]-S*0.05,top[1]-S*1.6]],'#e6ecf5');FK.poly(g,[[apx[0],apx[1]],[apx[0]+S*0.2,apx[1]],[top[0]+S*0.05,top[1]-S*1.6],[top[0],top[1]-S*1.6]],'#b4c0d4');FK.ell(g,[top[0],top[1]-S*1.7],S*0.24,S*0.24,blL);FB.glow(g,[top[0],top[1]-S*1.7],S*1.5,'rgba(120,205,255,.55)');
  rings.forEach(R2=>{arc(R2,0,Math.PI,'#bfe0ff',S*0.13);arc(R2,0,Math.PI,'#ffffff',S*0.045);});
  [[0,0.3],[1.0,2.0],[-1.0,1.2]].forEach(([rot,t],i)=>{const rx=2.3*S,ry=(i?0.78:0.82)*S,x=Math.cos(t)*rx,y=Math.sin(t)*ry,cr=Math.cos(rot),sr=Math.sin(rot);const p=[rc[0]+x*cr-y*sr,rc[1]+x*sr+y*cr];FK.ell(g,p,S*0.3,S*0.3,['#ff8a3a','#8fd4ff','#f7e08a'][i]);FK.ell(g,[p[0]-S*0.08,p[1]-S*0.08],S*0.1,S*0.1,'rgba(255,255,255,.7)');});
  {const t=2.45,rx=2.3*S,ry=0.82*S,x=Math.cos(t)*rx,y=Math.sin(t)*ry,p=[rc[0]+x,rc[1]+y],ang=Math.atan2(Math.cos(t)*ry,-Math.sin(t)*rx);g.save();g.translate(p[0],p[1]);g.rotate(ang);FB.glow(g,[-S*0.9,0],S*0.8,'rgba(255,170,80,.6)');FK.poly(g,[[-S*0.6,-S*0.14],[S*0.4,-S*0.17],[S*0.85,0],[S*0.4,S*0.17],[-S*0.6,S*0.14]],'#f4f6fa');FK.poly(g,[[S*0.4,-S*0.17],[S*0.85,0],[S*0.4,S*0.17]],'#e8402e');FK.poly(g,[[-S*0.6,-S*0.14],[-S*0.9,-S*0.4],[-S*0.2,-S*0.15]],'#e8402e');FK.poly(g,[[-S*0.6,S*0.14],[-S*0.9,S*0.4],[-S*0.2,S*0.15]],'#c9341f');FK.ell(g,[S*0.1,-S*0.02],S*0.07,S*0.07,'#6ec8f0');g.restore();}
  /* entrance: glass lobby with a cantilevered canopy and a lit ramp */
  {const x0=-1.7,x1=1.7,y0=2.6,y1=4.5;FK.box(g,I,x0,x1,y0,y1,0,1.6,'#e6eef8',tl,'#2c8aa6');
   FK.faceY(g,I,S,x0,x1,y1,0,1.6,(g,W,H)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a8aa8');gr.addColorStop(1,'#5fd0e4');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.65)';for(let x=0;x<=W;x+=W/8)g.fillRect(x-0.3,0,0.6,H);g.fillStyle='#0f2a3a';const m=W/2;g.beginPath();g.moveTo(m-6,0);g.lineTo(m-6,8.5);g.arc(m,8.5,6,Math.PI,0);g.lineTo(m+6,0);g.fill();g.fillStyle='rgba(120,210,235,.55)';g.beginPath();g.moveTo(m-5,0);g.lineTo(m-5,8.5);g.arc(m,8.5,5,Math.PI,0);g.lineTo(m+5,0);g.fill();g.fillStyle='#0f2a3a';g.fillRect(m-0.4,0,0.8,13.5);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,H-1.2,W,0.6);},{dark:0});
   FK.faceX(g,I,S,x1,y0,y1,0,1.6,(g,W,H)=>{g.fillStyle='#2c8aa6';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.5)';for(let x=0;x<=W;x+=W/4)g.fillRect(x-0.3,0,0.6,H);});
   /* swooping canopy */FK.box(g,I,x0-0.5,x1+0.5,y0,y1+1.3,1.6,1.95,'#ffffff','#f2f6fb','#b9c5d8');FK.poly(g,[I(x0-0.5,y1+1.3,1.6),I(x1+0.5,y1+1.3,1.6),I(x1+0.5,y1+1.3,1.75),I(x0-0.5,y1+1.3,1.75)],bl);
   [[x0-0.2],[x1+0.2]].forEach(([X])=>{const b=I(X,y1+1.0,0),t=I(X,y1+1.0,1.6);FK.ln(g,b,t,'#dfe6f0',S*0.2);});
   /* blue-lit ramp */FK.ground(g,I,S,-1.2,1.2,y1,y1+2.4,(g,W,H)=>{g.fillStyle='#e9eff7';g.fillRect(0,0,W,H);g.fillStyle='#bfe3ff';for(let k=0;k<5;k++){g.beginPath();g.moveTo(W*0.1,H-k*5.5);g.lineTo(W*0.5,H-k*5.5-4);g.lineTo(W*0.9,H-k*5.5);g.lineTo(W*0.9,H-k*5.5-1.5);g.lineTo(W*0.5,H-k*5.5-5.5);g.lineTo(W*0.1,H-k*5.5-1.5);g.fill();}g.fillStyle=bl;g.fillRect(0,0,1.2,H);g.fillRect(W-1.2,0,1.2,H);});}
  /* front half of the fin ring */
  fins.forEach(a=>{const X=Math.cos(a)*4.9,Y=Math.sin(a)*4.9;if(X+Y>=0.3&&!(Y>2.6&&Math.abs(X)<2.4))fin(a,4.9,4.6,true);});
  /* two rocket lamp-posts and planters at the plaza edge */
  [[-3.2,5.4],[3.2,5.4]].forEach(([X,Y])=>{const b=I(X,Y,0),t=I(X,Y,3.0);FK.ln(g,b,t,'#d8e0ec',S*0.2);FK.poly(g,[[t[0]-S*0.2,t[1]],[t[0]+S*0.2,t[1]],[t[0],t[1]-S*0.9]],'#e8402e');FK.ell(g,[t[0],t[1]+S*0.1],S*0.28,S*0.28,blL);FB.glow(g,[t[0],t[1]+S*0.1],S*1.2,'rgba(120,205,255,.5)');});
  [[-3.8,4.2],[3.8,4.2]].forEach(([X,Y])=>{FB.cyl(g,I,S,X,Y,0.7,0,0.7,'#f4f7fb','#7a9a6a');FK.ell(g,I(X,Y,0.9),S*0.5,S*0.35,'#4f9a52');FK.ell(g,I(X-0.1,Y,1.3),S*0.35,S*0.3,'#5fb062');});
};


/* ====================== EGYPT: the Hypostyle Hall of Karnak (pylon gateway, flag masts, obelisk, papyrus colonnade, clerestory hall, sphinxes) ====================== */
FT_SKIN.egypt=function(g,I,S,o){const r=mulberry(161),sd='#dcbc82',sdL='#ecd29c',sdD='#a98648',red='#c0452e',blu='#2c6fb0',gold='#e6b53a',turq='#3aa7a0';
  const band=(g,W,y,h)=>{const n=Math.floor(W/3);for(let k=0;k<n;k++){g.fillStyle=[red,blu,gold,turq][k%4];g.fillRect(k*3+0.3,y,2.4,h);}};
  const glyphs=(g,W,H,y0,y1,seed)=>{const rr=mulberry(seed);g.fillStyle='rgba(110,78,36,.42)';for(let y=y0;y<y1;y+=3.4)for(let x=2;x<W-2;x+=3.4)if(rr()>0.35)g.fillRect(x,y,1.3+rr()*0.9,1.6+rr()*0.8);};
  const papyrus=(x,y,z1)=>{FK.box(g,I,x-0.4,x+0.4,y-0.4,y+0.4,0,0.2,sdL,sd,sdD);FB.cyl(g,I,S,x,y,0.3,0.2,z1-0.55,sd,null);const bz=I(x,y,z1-0.55),rx=0.99*0.3*S;for(let k=0;k<3;k++){const p=I(x,y,0.7+k*0.5);g.strokeStyle='rgba(80,56,24,.25)';g.lineWidth=S*0.04;g.beginPath();g.ellipse(p[0],p[1],rx,rx*0.5,0,0,Math.PI);g.stroke();}
    const c=I(x,y,z1-0.3);FK.ell(g,[c[0],c[1]],S*0.46,S*0.5,sdL,sdD,S*0.05);for(const q of[-1,0,1])FK.ln(g,[c[0]+q*S*0.2,c[1]-S*0.45],[c[0]+q*S*0.2,c[1]+S*0.35],'rgba(90,64,28,.35)',S*0.04);FK.ell(g,[c[0],c[1]-S*0.52],S*0.2,S*0.14,sd);};
  /* ---- hypostyle hall at the back: walls, painted frieze, raised nave with clerestory grilles ---- */
  FK.box(g,I,-3.8,3.8,-4.2,-0.6,0,3.0,sdL,sd,sdD);
  FK.faceY(g,I,S,-3.8,3.8,-0.6,0,3.0,(g,W,H)=>{FT_TEX.stone(g,W,H,sd,7,6.5,'rgba(90,64,28,.3)');glyphs(g,W,H,3,H-8,3);band(g,W,H-5,3);const m=W/2;g.fillStyle='#2a1c10';g.fillRect(m-6,0,12,20);g.fillStyle=gold;g.fillRect(m-6,20,12,1.8);},{dark:0});
  FK.faceX(g,I,S,3.8,-4.2,-0.6,0,3.0,(g,W,H)=>{FT_TEX.stone(g,W,H,sd,8,6.5,'rgba(90,64,28,.3)');glyphs(g,W,H,3,H-8,4);band(g,W,H-5,3);});
  FK.box(g,I,-3.95,3.95,-4.35,-0.45,3.0,3.3,sdL,sd,sdD);
  FK.box(g,I,-1.9,1.9,-4.0,-0.9,3.3,4.6,sdL,sd,sdD);
  FK.faceY(g,I,S,-1.9,1.9,-0.9,3.3,4.6,(g,W,H)=>{FT_TEX.stone(g,W,H,sd,9,6.5,'rgba(90,64,28,.3)');for(let k=0;k<7;k++){g.fillStyle='#2a1c10';g.fillRect(2+k*5.1,3,3.4,H-6);g.fillStyle='rgba(255,200,110,.45)';g.fillRect(2.6+k*5.1,4,1.6,H-8);}band(g,W,H-2.6,2.2);},{dark:0});
  FK.faceX(g,I,S,1.9,-4.0,-0.9,3.3,4.6,(g,W,H)=>{FT_TEX.stone(g,W,H,sd,10,6.5,'rgba(90,64,28,.3)');for(let k=0;k<5;k++){g.fillStyle='#2a1c10';g.fillRect(3+k*5.6,3,3.6,H-6);g.fillStyle='rgba(255,200,110,.4)';g.fillRect(3.6+k*5.6,4,1.8,H-8);}band(g,W,H-2.6,2.2);});
  FK.box(g,I,-2.05,2.05,-4.15,-0.75,4.6,4.8,sdL,sd,sdD);
  /* ---- side colonnades around the open forecourt ---- */
  const colonnade=(x,sgn)=>{FK.box(g,I,x-0.55,x+0.55,-0.5,2.45,3.0,3.4,sdL,sd,sdD);FK.faceX(g,I,S,x+0.55,-0.5,2.45,3.0,3.4,(g,W,H)=>{g.fillStyle=sd;g.fillRect(0,0,W,H);band(g,W,H*0.45,H*0.4);},{dark:sgn>0?0.22:0.3});for(let k=0;k<4;k++)papyrus(x,0.0+k*0.78,3.0);};
  colonnade(-3.3,-1);colonnade(3.3,1);
  /* ---- the great pylon: two towers, lintel with winged sun, cavetto cornice, flag-mast recesses ---- */
  const tower=(x0,x1,seed,faceXat)=>{const y0=2.4,y1=3.9,zt=5.3;FK.box(g,I,x0,x1,y0,y1,0,zt,sdL,sd,sdD);
    FK.faceY(g,I,S,x0,x1,y1,0,zt,(g,W,H)=>{FT_TEX.stone(g,W,H,sd,seed,7,'rgba(90,64,28,.28)');glyphs(g,W,H,3,H-10,seed);const rr=mulberry(seed);g.fillStyle='rgba(90,56,24,.5)';g.fillRect(W*0.5-9,H*0.26,18,H*0.4);g.fillStyle='rgba(235,205,140,.85)';g.fillRect(W*0.5-8,H*0.28,16,H*0.36);g.fillStyle='rgba(120,70,30,.7)';g.beginPath();g.arc(W*0.5,H*0.55,2.6,0,7);g.fill();g.fillRect(W*0.5-2,H*0.42,4,H*0.1);g.fillRect(W*0.5-6,H*0.5,12,1.4);
      for(const q of[0.12,0.88]){g.fillStyle='#5a3c1c';g.fillRect(W*q-1.5,0,3,H-8);g.fillStyle='#2c1c0c';g.fillRect(W*q-0.8,0,1.6,H-8);}
      g.fillStyle=sdD;g.fillRect(0,H-3.4,W,3.4);band(g,W,H-6.8,3);},{dark:0});
    FK.faceX(g,I,S,faceXat,y0,y1,0,zt,(g,W,H)=>{FT_TEX.stone(g,W,H,sd,seed+1,7,'rgba(90,64,28,.28)');glyphs(g,W,H,3,H-10,seed+2);g.fillStyle=sdD;g.fillRect(0,H-3.4,W,3.4);band(g,W,H-6.8,3);});
    FK.box(g,I,x0-0.16,x1+0.16,y0-0.1,y1+0.18,zt,zt+0.3,sdL,sd,sdD);
    const t0=I(x0-0.16,y1+0.18,zt),t1=I(x1+0.16,y1+0.18,zt);FK.poly(g,[I(x0-0.16,y1+0.18,zt+0.3),I(x1+0.16,y1+0.18,zt+0.3),I(x1,y1,zt-0.05),I(x0,y1,zt-0.05)],'#8e6a34');};
  tower(-4.2,-0.9,21,-0.9);
  FK.box(g,I,-0.9,0.9,2.4,3.9,3.4,5.3,sdL,sd,sdD);
  FK.faceY(g,I,S,-0.9,0.9,3.9,0,5.3,(g,W,H)=>{FT_TEX.stone(g,W,H,sd,23,7,'rgba(90,64,28,.28)');const m=W/2;const gr=g.createLinearGradient(0,0,0,34);gr.addColorStop(0,'#241608');gr.addColorStop(1,'#f0b860');g.fillStyle=gr;g.fillRect(m-8,0,16,34);g.fillStyle=gold;g.fillRect(m-9.4,0,1.4,34);g.fillRect(m+8,0,1.4,34);g.fillStyle=gold;g.fillRect(m-9.4,34,18.8,1.6);
    const sy=44;g.fillStyle=gold;g.beginPath();g.arc(m,sy,3.6,0,7);g.fill();g.fillStyle=red;g.beginPath();g.arc(m,sy,2.1,0,7);g.fill();for(const s of[-1,1]){g.fillStyle=blu;g.beginPath();g.moveTo(m+s*3.6,sy);g.lineTo(m+s*15,sy+3);g.lineTo(m+s*14,sy-1.4);g.lineTo(m+s*3.6,sy-1.2);g.fill();g.fillStyle=gold;g.beginPath();g.moveTo(m+s*3.6,sy-1.2);g.lineTo(m+s*13,sy-2.4);g.lineTo(m+s*14,sy-1.4);g.fill();g.fillStyle=red;g.beginPath();g.moveTo(m+s*3.8,sy+0.4);g.lineTo(m+s*12,sy+2.4);g.lineTo(m+s*12,sy+1.2);g.fill();}
    g.fillStyle=sdD;g.fillRect(0,H-3.4,W,3.4);band(g,W,H-6.8,3);},{dark:0});
  tower(0.9,4.2,31,4.2);
  /* ---- obelisk with gilded tip, flag masts, ram-headed sphinxes ---- */
  {const bx=-3.4,by=5.0;FK.box(g,I,bx-0.55,bx+0.55,by-0.55,by+0.55,0,0.4,sdL,sd,sdD);const b0=[[-0.4,-0.4],[0.4,-0.4],[0.4,0.4],[-0.4,0.4]],t0=[[-0.2,-0.2],[0.2,-0.2],[0.2,0.2],[-0.2,0.2]];
   const P=(a,z)=>I(bx+a[0],by+a[1],z);const zb=0.4,zt=5.6,zp=6.2;
   FK.poly(g,[P(b0[3],zb),P(b0[2],zb),P(t0[2],zt),P(t0[3],zt)],'#d8c4b4','#7a5a44',S*0.03);FK.poly(g,[P(b0[2],zb),P(b0[1],zb),P(t0[1],zt),P(t0[2],zt)],'#b89a86','#7a5a44',S*0.03);
   for(let k=0;k<9;k++){const z=zb+0.35+k*0.55,f=(z-zb)/(zt-zb),w=0.4-0.2*f;FK.ln(g,I(bx-w,by+w,z),I(bx+w,by+w,z),'rgba(120,70,60,.4)',S*0.03);}
   FK.poly(g,[P(t0[3],zt),P(t0[2],zt),I(bx,by,zp)],'#f3c850','#9a7420',S*0.03);FK.poly(g,[P(t0[2],zt),P(t0[1],zt),I(bx,by,zp)],'#c8962a','#9a7420',S*0.03);FB.glow(g,I(bx,by,zp-0.2),S*1.2,'rgba(255,225,130,.45)');}
  for(const mx of[-3.7,-1.5,1.5,3.7]){const b=I(mx,4.0,3.0),t=I(mx,4.0,7.5);FK.ln(g,b,t,'#6a4a28',S*0.1);const fl=[t[0],t[1]+S*0.1];FK.poly(g,[fl,[fl[0]+S*0.9,fl[1]+S*0.15],[fl[0]+S*0.8,fl[1]+S*0.7],[fl[0],fl[1]+S*0.55]],mx>0?red:blu);FK.ln(g,t,[t[0],t[1]-S*0.15],gold,S*0.12);}
  const sphinx=(x,y)=>{const k=1.35;const B=(x0,x1,y0,y1,z0,z1,c1,c2,c3)=>FK.box(g,I,x+x0*k,x+x1*k,y+y0*k,y+y1*k,z0*k,z1*k,c1,c2,c3);B(-0.5,0.5,-0.4,0.9,0,0.28,sdL,sd,sdD);B(-0.32,0.32,-0.3,0.55,0.28,0.85,sdL,sd,sdD);B(-0.24,0.24,0.5,0.95,0.28,0.55,sdL,sd,sdD);B(-0.24,0.24,0.62,1.04,0.6,1.12,sdL,sd,sdD);B(-0.3,0.3,0.55,0.78,0.95,1.2,'#2c6fb0','#25588c','#1c4570');B(-0.3,0.3,0.55,0.62,0.6,0.95,'#2c6fb0','#25588c','#1c4570');};
  sphinx(1.9,4.5);sphinx(3.5,4.5);
};

/* ====================== BABYLON: the Ishtar Gate and the stepped ziggurat of Marduk (blue glazed brick, gold bull & dragon reliefs, crenellations, summit shrine) ====================== */
FT_SKIN.babylon=function(g,I,S,o){const r=mulberry(171),mud='#c99a5e',mudL='#e0b87c',mudD='#8e6234',blue='#1f56a8',blueD='#173f80',cream='#f1e4b8',gold='#e2a93a',lap='#2a6ac4';
  const glaze=(g,W,H,seed,x0,x1)=>{const rr=mulberry(seed);g.fillStyle=blue;g.fillRect(0,0,W,H);g.strokeStyle='rgba(10,30,70,.35)';g.lineWidth=0.5;for(let y=0;y<H;y+=3){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();for(let x=(y/3%2)*2;x<W;x+=4){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+3);g.stroke();}}
    for(let k=0;k<60;k++){g.fillStyle='rgba(120,190,255,.10)';g.fillRect(rr()*W,rr()*H,3,2);}
    const rosettes=(y)=>{g.fillStyle=cream;g.fillRect(0,y-0.4,W,0.8);g.fillRect(0,y+4.2,W,0.8);for(let x=2.4;x<W;x+=4.6){g.fillStyle=gold;g.beginPath();g.arc(x,y+2.4,1.5,0,7);g.fill();g.fillStyle=cream;g.beginPath();g.arc(x,y+2.4,0.7,0,7);g.fill();}};
    rosettes(H-6.2);rosettes(H*0.38);
    const bull=(x,y)=>{g.fillStyle=cream;g.beginPath();g.ellipse(x,y+3,3.2,1.5,0,0,7);g.fill();g.beginPath();g.arc(x+3.4,y+4.1,1.15,0,7);g.fill();g.fillRect(x-2.6,y,0.7,2);g.fillRect(x-1,y,0.7,2);g.fillRect(x+0.8,y,0.7,2);g.fillRect(x+2.1,y,0.7,2);g.strokeStyle=gold;g.lineWidth=0.7;g.beginPath();g.moveTo(x+3.6,y+5);g.lineTo(x+4.6,y+6.2);g.stroke();g.fillStyle=gold;g.fillRect(x-1.5,y+3.6,4,0.6);};
    const drag=(x,y)=>{g.fillStyle=cream;g.beginPath();g.ellipse(x,y+2.4,3,1.2,0,0,7);g.fill();g.strokeStyle=cream;g.lineWidth=1.1;g.beginPath();g.moveTo(x+2.2,y+2.8);g.quadraticCurveTo(x+4,y+4.5,x+3.2,y+7);g.stroke();g.fillRect(x+2.6,y+6.4,2.4,1);g.fillRect(x-2,y,0.7,1.6);g.fillRect(x+0.6,y,0.7,1.6);g.strokeStyle=gold;g.lineWidth=0.6;g.beginPath();g.moveTo(x-3,y+2.4);g.quadraticCurveTo(x-5,y+3,x-4.5,y+0.4);g.stroke();g.fillStyle=gold;g.fillRect(x+3.4,y+7.4,0.4,1.4);};
    const rowY=[[H-6.2+5.4+0.6,H*0.38-0.6-0.1]];const ya=H*0.38+5.2,yb=H*0.38+5.2+ (H-6.2-H*0.38-5.2)*0.0;
    const lo=H*0.38+6.2,hi=H-6.2-1;const n=Math.max(1,Math.floor((hi-lo)/8.5));for(let q=0;q<n;q++){const y=lo+q*(hi-lo)/n+0.6;let c=0;for(let x=4;x<W-4;x+=9.2,c++)((c+q)%2?bull:drag)(x,y);}
    const top=H*0.38+6.2;};
  const merl=(x0,x1,y0,y1,z,n)=>{for(let k=0;k<n;k++){const a=x0+(x1-x0)*(k+0.15)/n,b=x0+(x1-x0)*(k+0.8)/n;FK.box(g,I,a,b,y0,y1,z,z+0.5,'#2c6ad0',blue,blueD);}};
  /* ---- stepped ziggurat, mud-brick tiers with buttress ribs and a central stair ---- */
  const tiers=[[-3.3,3.3,-4.4,0.8,0,1.7],[-2.5,2.5,-3.6,0.0,1.7,3.1],[-1.7,1.7,-2.8,-0.8,3.1,4.3]];
  tiers.forEach(([x0,x1,y0,y1,z0,z1],i)=>{FK.box(g,I,x0,x1,y0,y1,z0,z1,mudL,mud,mudD);
    FK.faceY(g,I,S,x0,x1,y1,z0,z1,(g,W,H)=>{FT_TEX.stone(g,W,H,mud,41+i,5,'rgba(70,40,16,.3)');g.fillStyle='rgba(60,34,12,.28)';for(let x=3;x<W;x+=6)g.fillRect(x,0,1.4,H);const m=W/2;g.fillStyle=mudL;g.fillRect(m-6,0,12,H);g.strokeStyle='rgba(70,40,16,.55)';g.lineWidth=0.7;for(let y=1.5;y<H;y+=2.2){g.beginPath();g.moveTo(m-6,y);g.lineTo(m+6,y);g.stroke();}g.fillStyle=mudD;g.fillRect(m-6.6,0,0.7,H);g.fillRect(m+5.9,0,0.7,H);},{dark:0});
    FK.faceX(g,I,S,x1,y0,y1,z0,z1,(g,W,H)=>{FT_TEX.stone(g,W,H,mud,51+i,5,'rgba(70,40,16,.3)');g.fillStyle='rgba(60,34,12,.28)';for(let x=3;x<W;x+=6)g.fillRect(x,0,1.4,H);});
    FK.ground(g,I,S,x0,x1,y0,y1,(g,W,H)=>{g.fillStyle='#d9b27a';g.fillRect(0,0,W,H);g.fillStyle='rgba(80,50,20,.18)';for(let k=0;k<30;k++)g.fillRect(r()*W,r()*H,3,1);},[I(x0,y0,z1),I(x1,y0,z1),I(x1,y1,z1),I(x0,y1,z1)]);});
  /* summit shrine of Marduk: blue glazed with a gold roof and horns */
  FK.box(g,I,-0.95,0.95,-2.35,-1.25,4.3,5.5,'#2c6ad0',blue,blueD);
  FK.faceY(g,I,S,-0.95,0.95,-1.25,4.3,5.5,(g,W,H)=>{glaze(g,W,H,61);const m=W/2;g.fillStyle='#10161f';g.beginPath();g.moveTo(m-3.4,0);g.lineTo(m-3.4,6);g.arc(m,6,3.4,Math.PI,0,true);g.lineTo(m+3.4,0);g.fill();g.fillStyle=gold;g.fillRect(m-3.4,0,0.7,6);g.fillRect(m+2.7,0,0.7,6);},{dark:0});
  FK.faceX(g,I,S,0.95,-2.35,-1.25,4.3,5.5,(g,W,H)=>{glaze(g,W,H,62);});
  FK.box(g,I,-1.1,1.1,-2.5,-1.1,5.5,5.75,gold,'#e8b64c','#a8741c');FK.box(g,I,-0.7,0.7,-2.15,-1.45,5.75,6.2,gold,'#d9a132','#a8741c');
  for(const x of[-0.9,0.9]){const p=I(x,-1.2,5.75);FK.poly(g,[[p[0]-S*0.1,p[1]],[p[0]+S*0.1,p[1]],[p[0]+S*0.05,p[1]-S*0.55],[p[0]-S*0.05,p[1]-S*0.55]],'#f3c850');}
  FB.glow(g,I(0,-1.2,6.4),S*1.0,'rgba(255,225,130,.4)');
  /* ---- the Ishtar Gate: tall towers around a lower arch passage, all in glazed blue brick ---- */
  const GY0=2.5,GY1=3.9;
  FK.box(g,I,-3.7,3.7,GY0,GY1,0,3.9,'#2c6ad0',blue,blueD);
  FK.faceY(g,I,S,-3.7,3.7,GY1,0,5.0,(g,W,H)=>{glaze(g,W,H,71);const m=W/2,aw=24,ah=29;g.fillStyle='#0c121c';g.beginPath();g.moveTo(m-aw/2,0);g.lineTo(m-aw/2,ah-aw/2);g.arc(m,ah-aw/2,aw/2,Math.PI,0,true);g.lineTo(m+aw/2,0);g.fill();
    const gr=g.createLinearGradient(0,ah,0,0);gr.addColorStop(0,'#2a1c10');gr.addColorStop(1,'#d9a85a');g.fillStyle=gr;g.beginPath();g.moveTo(m-aw/2+1.6,0);g.lineTo(m-aw/2+1.6,ah-aw/2);g.arc(m,ah-aw/2,aw/2-1.6,Math.PI,0,true);g.lineTo(m+aw/2-1.6,0);g.fill();
    g.strokeStyle=gold;g.lineWidth=1.3;g.beginPath();g.moveTo(m-aw/2,0);g.lineTo(m-aw/2,ah-aw/2);g.arc(m,ah-aw/2,aw/2,Math.PI,0,true);g.lineTo(m+aw/2,0);g.stroke();
    g.fillStyle=cream;g.fillRect(0,0,W,1.2);g.fillStyle=gold;g.fillRect(0,1.2,W,0.8);},{dark:0,clip:[[-3.7,0],[3.7,0],[3.7,5.0],[1.5,5.0],[1.5,3.9],[-1.5,3.9],[-1.5,5.0],[-3.7,5.0]]});
  FK.faceX(g,I,S,3.7,GY0,GY1,0,5.0,(g,W,H)=>{glaze(g,W,H,72);g.fillStyle=cream;g.fillRect(0,0,W,1.2);g.fillStyle=gold;g.fillRect(0,1.2,W,0.8);});
  FK.box(g,I,-3.7,-1.5,GY0,GY1,3.9,5.0,'#2c6ad0',blue,blueD);FK.box(g,I,1.5,3.7,GY0,GY1,3.9,5.0,'#2c6ad0',blue,blueD);
  FK.faceX(g,I,S,-1.5,GY0,GY1,3.9,5.0,(g,W,H)=>{glaze(g,W,H,73);});
  FK.box(g,I,-3.8,-1.4,GY0-0.05,GY1+0.1,5.0,5.1,cream,'#e6d6a4','#b9a672');FK.box(g,I,1.4,3.8,GY0-0.05,GY1+0.1,5.0,5.1,cream,'#e6d6a4','#b9a672');FK.box(g,I,-1.6,1.6,GY0-0.05,GY1+0.1,3.9,3.98,cream,'#e6d6a4','#b9a672');
  merl(-3.7,-1.5,GY1-0.3,GY1,5.1,5);merl(1.5,3.7,GY1-0.3,GY1,5.1,5);merl(-1.5,1.5,GY1-0.3,GY1,3.98,6);
  /* palms flanking the approach */
  FB.palm(g,I,S,-4.4,5.0,3.8,-0.5,19);FB.palm(g,I,S,4.7,1.0,3.6,0.6,23);
};

/* ====================== GREEK: the Minoan palace hall of Knossos (red tapering columns, black capitals, ochre walls, dolphin frescoes, horns of consecration, stepped storeys) ====================== */
FT_SKIN.greek=function(g,I,S,o){const r=mulberry(181),och='#e2b565',ochL='#f0cf8c',ochD='#a8782f',cream='#f4e8c8',red='#b6301f',redD='#7e1c10',blu='#2a6cb0',blk='#27211d';
  const spiral=(g,W,y,h,col)=>{g.strokeStyle=col;g.lineWidth=0.7;for(let x=h/2+0.5;x<W;x+=h*1.5){g.beginPath();g.arc(x,y+h/2,h*0.32,0,Math.PI*1.7);g.stroke();}};
  const dolphins=(g,W,y,h)=>{g.fillStyle=blu;g.fillRect(0,y,W,h);g.fillStyle=cream;g.fillRect(0,y-0.5,W,0.7);g.fillRect(0,y+h-0.2,W,0.7);for(let x=3;x<W-4;x+=9.5){g.beginPath();g.moveTo(x,y+h*0.62);g.quadraticCurveTo(x+3,y+h*0.1,x+7,y+h*0.58);g.quadraticCurveTo(x+3,y+h*0.45,x,y+h*0.62);g.fill();g.fillRect(x+6.6,y+h*0.52,1.6,0.6);g.beginPath();g.moveTo(x+3,y+h*0.32);g.lineTo(x+3.8,y+h*0.9);g.lineTo(x+4.3,y+h*0.34);g.fill();}};
  const beams=(g,W,y,rad)=>{g.fillStyle=cream;g.fillRect(0,y-rad-0.4,W,rad*2+0.8);for(let x=rad+0.6;x<W;x+=rad*2.8){g.fillStyle=blk;g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.fillStyle=ochD;g.beginPath();g.arc(x,y,rad*0.45,0,7);g.fill();}};
  const column=(x,y,z0,z1)=>{const b=I(x,y,z0),t=I(x,y,z1),rb=0.99*0.2*S,rt=0.99*0.34*S;FK.ell(g,[b[0],b[1]],rb*1.25,rb*0.6,blk);
    const gr=g.createLinearGradient(t[0]-rt,0,t[0]+rt,0);gr.addColorStop(0,FK.sh(red,0.2));gr.addColorStop(0.45,red);gr.addColorStop(1,FK.sh(red,-0.4));g.beginPath();g.moveTo(b[0]-rb,b[1]);g.lineTo(t[0]-rt,t[1]);g.lineTo(t[0]+rt,t[1]);g.lineTo(b[0]+rb,b[1]);g.ellipse(b[0],b[1],rb,rb*0.5,0,0,Math.PI);g.closePath();g.fillStyle=gr;g.fill();
    FK.ell(g,[t[0],t[1]],rt,rt*0.5,FK.sh(red,0.1));FK.ell(g,[t[0],t[1]-S*0.05],rt*1.25,rt*0.62,blk);FK.box(g,I,x-0.46,x+0.46,y-0.46,y+0.46,z1+0.12,z1+0.32,'#3a322c',blk,'#14100e');};
  const horns=(x,y,z)=>{FK.box(g,I,x-0.8,x+0.8,y-0.25,y+0.25,z,z+0.4,cream,'#e6d6ae',ochD);for(const s of[-1,1]){const pts=[I(x+s*0.75,y+0.26,z+0.4),I(x+s*0.15,y+0.26,z+0.4),I(x+s*0.05,y+0.26,z+1.3),I(x+s*0.45,y+0.26,z+1.9),I(x+s*0.95,y+0.26,z+1.55),I(x+s*0.7,y+0.26,z+1.0)];FK.poly(g,pts,'#f8eed2',red,S*0.06);}};
  /* ---- main hall ---- */
  FK.box(g,I,-3.8,3.8,-3.6,2.0,0,3.4,ochL,och,ochD);
  FK.faceY(g,I,S,-3.8,3.8,2.0,0,3.4,(g,W,H)=>{FT_TEX.stucco(g,W,H,och,5);dolphins(g,W,H-9,5.4);spiral(g,W,3,4,redD);g.fillStyle=cream;g.fillRect(0,H-3.4,W,1);const m=W/2;g.fillStyle=blk;g.fillRect(m-6,0,12,22);g.fillStyle='#d49a3c';g.fillRect(m-5,0,10,20);g.fillStyle=red;g.fillRect(m-7,22,14,2);},{dark:0});
  FK.faceX(g,I,S,3.8,-3.6,2.0,0,3.4,(g,W,H)=>{FT_TEX.stucco(g,W,H,och,6);dolphins(g,W,H-9,5.4);spiral(g,W,3,4,redD);for(let k=0;k<3;k++){const x=W*(k+0.5)/3-4.5;g.fillStyle=red;g.fillRect(x-1,9,11,15);g.fillStyle=blk;g.fillRect(x,10,9,13);g.fillStyle='#e7c068';g.fillRect(x+0.6,10.6,7.8,11.8);g.fillStyle=red;g.fillRect(x+4,10.6,0.8,11.8);}});
  /* front portico slab with beam ends */
  FK.box(g,I,-3.95,3.95,1.9,3.7,3.1,3.45,cream,'#e6d6ae',ochD);
  FK.faceY(g,I,S,-3.95,3.95,3.7,3.1,3.45,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);beams(g,W,H/2,1.1);},{dark:0});
  FK.faceX(g,I,S,3.95,1.9,3.7,3.1,3.45,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);beams(g,W,H/2,1.1);});
  /* ---- upper storey, set back, with its own light porch ---- */
  FK.box(g,I,-2.7,2.7,-3.2,0.2,3.45,5.7,ochL,och,ochD);
  FK.faceY(g,I,S,-2.7,2.7,0.2,3.45,5.7,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,7);g.fillStyle=red;g.fillRect(0,H-2.8,W,2.8);spiral(g,W,H-2.4,2,cream);dolphins(g,W,2.4,5);const m=W/2;g.fillStyle=blk;g.fillRect(m-8,9,16,13);g.fillStyle='#e9c46a';g.fillRect(m-7,9,14,11.6);},{dark:0});
  FK.faceX(g,I,S,2.7,-3.2,0.2,3.45,5.7,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,8);g.fillStyle=red;g.fillRect(0,H-2.8,W,2.8);spiral(g,W,H-2.4,2,cream);dolphins(g,W,2.4,5);for(let k=0;k<3;k++){const x=W*(k+0.5)/3-3.5;g.fillStyle=red;g.fillRect(x-0.8,9,8.6,10);g.fillStyle=blk;g.fillRect(x,9.8,7,8.4);g.fillStyle='#e7c068';g.fillRect(x+0.5,10.3,6,7.4);}});
  FK.box(g,I,-2.9,2.9,-3.4,1.3,5.7,5.95,cream,'#e6d6ae',ochD);
  FK.faceY(g,I,S,-2.9,2.9,1.3,5.7,5.95,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);beams(g,W,H/2,0.9);},{dark:0});
  FK.faceX(g,I,S,2.9,-3.4,1.3,5.7,5.95,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);beams(g,W,H/2,0.9);});
  /* upper porch columns standing on the terrace in front of the upper door */
  [-1.8,0,1.8].forEach(x=>column(x,0.9,3.45,5.3));
  FK.box(g,I,-2.4,2.4,0.55,1.45,5.3,5.55,cream,'#e6d6ae',ochD);
  /* horns of consecration */
  /* ground-floor red columns */
  [-3.3,-1.65,0,1.65,3.3].forEach(x=>column(x,3.2,0.1,3.1));
  /* olive trees */
  for(const[x,y,h]of[[-4.5,4.4,2.8],[4.7,3.0,2.5]]){const b=I(x,y,0),t=I(x,y,h);FK.ln(g,b,t,'#5a4430',S*0.28);FK.ln(g,I(x,y,h*0.55),I(x-0.4,y,h*0.9),'#5a4430',S*0.14);for(let k=0;k<9;k++){const p=I(x+(r()-0.5)*1.6,y+(r()-0.5)*0.8,h+0.1+(r()-0.3)*0.9);FK.ell(g,p,S*0.52,S*0.36,k%2?'#7d9660':'#6a8450');}}
};

/* ====================== ROME: the Pantheon (granite portico, pediment, rotunda, coffered dome with oculus) ====================== */
FT_SKIN.rome=function(g,I,S,o){const r=mulberry(151),mar='#efe8d6',marD='#cfc6ae',brk='#c79a76',brkD='#a47652',gran='#8f8d89',lead='#aeb0b0';
  const RX=0,RY=-1.0,RR=3.4;
  /* rotunda drum */
  FB.cyl(g,I,S,RX,RY,RR,0,3.3,brk,null);
  {const c0=I(RX,RY,0),rx=0.99*RR*S,ry=0.495*RR*S;[0.9,1.9,2.9].forEach((z,i)=>{const c=I(RX,RY,z);g.strokeStyle=i===2?'rgba(240,225,200,.7)':'rgba(70,36,18,.38)';g.lineWidth=S*(i===2?0.09:0.05);g.beginPath();g.ellipse(c[0],c[1],rx,ry,0,0,Math.PI);g.stroke();});
   for(let k=0;k<=18;k++){const a=Math.PI*k/18,dx=-Math.cos(a)*rx,dy=Math.sin(a)*ry;if(k%3===0){const b=[c0[0]+dx,c0[1]+dy],t=[b[0],b[1]-3.3*S];g.strokeStyle='rgba(70,36,18,.16)';g.lineWidth=S*0.04;g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(t[0],t[1]);g.stroke();}}
   /* relieving arches on the drum face */
   for(let k=1;k<=5;k++){const a=Math.PI*k/6,dx=-Math.cos(a)*rx*0.995,dy=Math.sin(a)*ry*0.995,b=[c0[0]+dx,c0[1]+dy+0],w=S*0.34*Math.sin(a)*0.9+S*0.08;g.fillStyle='rgba(60,30,16,.5)';g.beginPath();g.moveTo(b[0]-w,b[1]-S*0.95);g.lineTo(b[0]-w,b[1]-S*2.2);g.arc(b[0],b[1]-S*2.2,w,Math.PI,0);g.lineTo(b[0]+w,b[1]-S*0.95);g.closePath();g.fill();}}
  /* stepped attic ring and the great dome */
  FB.cyl(g,I,S,RX,RY,RR,3.3,4.1,'#b8a58e',null);FB.cyl(g,I,S,RX,RY,RR*0.97,4.1,4.5,'#b2b0ac',null);
  const ap=FB.dome(g,I,S,RX,RY,RR*0.96,4.5,2.9,k=>k%2?'#b4b6b6':'#a4a7a8',18,'rgba(60,66,72,.35)');
  {const c=I(RX,RY,4.5),rx=0.99*RR*0.96*S,ry=0.495*RR*0.96*S;[0.4,0.7].forEach(f=>{g.strokeStyle='rgba(60,66,72,.28)';g.lineWidth=S*0.05;g.beginPath();g.ellipse(c[0],c[1]-3.3*S*(f<0.5?0.55:0.85)*0.78,rx*Math.sqrt(1-Math.pow(f<0.5?0.55:0.85,2))*0.98,ry*Math.sqrt(1-Math.pow(f<0.5?0.55:0.85,2))*0.98,0,0,Math.PI);g.stroke();});}
  if(ap){FB.glow(g,[ap[0],ap[1]-S*0.3],S*1.6,'rgba(255,248,220,.6)');FK.ell(g,[ap[0],ap[1]+S*0.05],S*0.62,S*0.3,'#8a6a3a');FK.ell(g,[ap[0],ap[1]+S*0.05],S*0.46,S*0.22,'#fff7d8');}
  /* portico: cella wall with bronze door, gabled roof, pediment */
  FK.box(g,I,-3.0,3.0,0.9,3.2,0,3.7,mar,mar,marD);
  FK.faceX(g,I,S,3.0,0.9,3.2,0,3.7,(g,W,H)=>{FT_TEX.stone(g,W,H,mar,6,6.5,'rgba(120,108,84,.35)');for(const f of[0.05,0.95]){g.fillStyle='#e4dcc4';g.fillRect(W*f-1.6,0,3.2,H);g.fillStyle='rgba(120,108,84,.35)';g.fillRect(W*f+1.6,0,0.6,H);}g.fillStyle=marD;g.fillRect(0,H-2,W,2);});
  FK.faceY(g,I,S,-3.0,3.0,3.2,0,3.7,(g,W,H)=>{FT_TEX.stone(g,W,H,mar,5,6.5,'rgba(120,108,84,.35)');const m=W/2;g.fillStyle='#4a3418';g.fillRect(m-9,0,18,27);g.fillStyle='#b88a3c';g.fillRect(m-7.6,0,15.2,25.6);g.fillStyle='#8a6428';g.fillRect(m-0.6,0,1.2,25.6);g.fillStyle='rgba(255,230,150,.5)';g.fillRect(m-6.6,2,5,22);g.fillStyle=marD;g.fillRect(m-11,27,22,2);},{dark:0.1});
  FK.box(g,I,-3.25,3.25,0.9,4.7,3.7,4.3,'#f4eeda','#ebe3cc',marD);
  FK.faceX(g,I,S,3.25,0.9,4.7,3.7,4.3,(g,W,H)=>{g.fillStyle='#ebe3cc';g.fillRect(0,0,W,H);g.fillStyle=marD;g.fillRect(0,H-1.6,W,1.6);g.fillStyle='#d8cfb4';g.fillRect(0,H*0.3,W,H*0.35);g.fillStyle='rgba(120,108,84,.4)';for(let x=1;x<W;x+=3)g.fillRect(x,H-3.6,1,1.6);});
  FB.slopeRight(g,I,0,-3.3,0.8,4.66,5.8,4.25,5,12,(i,j)=>({fill:FK.sh(lead,-0.12+((i*3+j*5)%7-3)*0.022+(j%2?0.02:-0.02)),stroke:'rgba(40,46,52,.3)',lw:0.5}));
  FB.slopeRight(g,I,0,3.3,0.8,4.66,5.8,4.25,5,12,(i,j)=>({fill:FK.sh(lead,((i*3+j*5)%7-3)*0.022+(j%2?0.02:-0.02)),stroke:'rgba(40,46,52,.3)',lw:0.5}));
  FK.faceY(g,I,S,-3.25,3.25,4.7,3.7,5.8,(g,W,H)=>{g.fillStyle='#f1ead6';g.fillRect(0,0,W,H);g.fillStyle=marD;g.fillRect(0,0,W,2.2);g.fillStyle='#e0d6bc';g.fillRect(0,2.2,W,3.8);g.fillStyle='rgba(120,108,84,.4)';for(let x=1;x<W;x+=3)g.fillRect(x,3,1,2.4);},{clip:[[-3.25,3.7],[3.25,3.7],[3.25,4.3],[0,5.8],[-3.25,4.3]],dark:0});
  FK.faceY(g,I,S,-3.0,3.0,4.72,4.3,5.5,(g,W,H)=>{g.fillStyle='#d6cdb4';g.fillRect(0,0,W,H);g.fillStyle='#b8ac8c';const m=W/2;for(let k=-6;k<=6;k++){g.beginPath();g.arc(m+k*4.2,5+Math.abs(k)*0.2,1.4,0,7);g.fill();}g.fillStyle='#8a7e60';g.fillRect(m-6,2,12,1.6);},{clip:[[-2.6,4.35],[2.6,4.35],[0,5.45]],dark:0});
  FK.ln(g,I(-3.3,4.78,4.22),I(0,4.78,5.86),'#f6f0de',S*0.2);FK.ln(g,I(0,4.78,5.86),I(3.3,4.78,4.22),'#f6f0de',S*0.2);FK.ln(g,I(-3.3,4.78,4.12),I(0,4.78,5.76),'#c8bea4',S*0.05);FK.ln(g,I(0,4.78,5.76),I(3.3,4.78,4.12),'#c8bea4',S*0.05);
  /* granite columns with Corinthian capitals: back row first, then the front row */
  const col=(x,y)=>{FK.box(g,I,x-0.34,x+0.34,y-0.34,y+0.34,0,0.2,'#f2ecda',mar,marD);FB.cyl(g,I,S,x,y,0.27,0.2,3.3,gran,null);FK.box(g,I,x-0.3,x+0.3,y-0.3,y+0.3,3.3,3.66,'#f6f0de','#e8e0c8',marD);};
  [-2.8,-2.0,2.0,2.8].forEach(x=>col(x,3.65));
  for(let k=0;k<8;k++)col(-2.8+k*0.8,4.35);
};


FT_SKIN.bavarian=function(g,I,S,o){const r=mulberry(71),cream='#f2e8cc',tim='#5a3a22',tile='#b8432c',blue='#2a5fa8',white='#f8f4ea';
  FK.box(g,I,-3.8,3.8,-3.8,2.4,0,4.6,'#f6eed6',cream,'#d8ccaa');
  const frame=(g,W,H,stories)=>{g.fillStyle=tim;const pw=2.4;for(let x=0;x<=W-1;x+=W/Math.max(2,Math.round(W/13))){g.fillRect(Math.min(x,W-pw),0,pw,H);}[0,H*0.5-1.2,H-2.4].forEach(y=>g.fillRect(0,y,W,2.4));};
  FK.faceX(g,I,S,3.8,-3.8,2.4,0,4.6,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,3);frame(g,W,H);const nx=Math.round(W/13);g.strokeStyle=tim;g.lineWidth=1.8;for(let k=0;k<nx;k++){const x0=k*W/nx+1.2,x1=(k+1)*W/nx-1.2;g.beginPath();g.moveTo(x0,H*0.5+1.2);g.lineTo(x1,H-2.4);g.stroke();}
    [[0.2],[0.5],[0.8]].forEach(([f],i)=>[8,H*0.5+6].forEach((y,j)=>{const x=W*f-5;g.fillStyle='#2a2018';g.fillRect(x-1,y-1,12,15);g.fillStyle='#ffe29a';g.fillRect(x,y,10,13);g.strokeStyle=tim;g.lineWidth=0.8;g.beginPath();g.moveTo(x+5,y);g.lineTo(x+5,y+13);g.moveTo(x,y+6);g.lineTo(x+10,y+6);g.stroke();[[x-5.4,'#2a5fa8'],[x+10.4,'#f8f4ea']].forEach(([sx,sc])=>{g.fillStyle=j?'#2a5fa8':'#f8f4ea';g.fillRect(sx,y,5,13);g.fillStyle='#d9342b';g.beginPath();g.arc(sx+2.5,y+4,1.4,0,7);g.fill();});g.fillStyle='#6a4a2a';g.fillRect(x-1,y-2,12,2.4);for(let q=0;q<5;q++){g.fillStyle=q%2?'#e8503a':'#f08aa0';g.beginPath();g.arc(x+q*2.4,y-3,1.5,0,7);g.fill();}}));});
  /* ---- roof: both slopes in red tile with a blue-and-white lozenge band; flush at the gable so the facade stays clean ---- */
  const ze=4.6,zr=9.0,SL=(zr-ze)/3.8,zs=X=>zr-SL*Math.abs(X),zEave=zs(4.6);
  const tileFn=band=>(i,j)=>{const loz=band&&i>=3&&i<=5&&((i+j)%2===0);return{fill:loz?((i===4)?blue:white):FK.sh(tile,((i*7+j*3)%5-2)*0.03+(j%2?0.025:-0.015)+(band?0:-0.12)),stroke:'rgba(40,10,6,.3)',lw:0.5};};
  FB.slopeRight(g,I,0,-4.6,-4.2,2.46,zr,zEave,9,18,tileFn(false));
  FB.slopeRight(g,I,0,4.6,-4.2,2.46,zr,zEave,9,18,tileFn(true));
  FK.ln(g,I(0,-4.2,zr+0.02),I(0,2.46,zr+0.02),'#8a2c1a',S*0.16);
  /* ---- two real dormers on the right slope: front wall, gable, cheek and little roof ---- */
  const dormer=(yc)=>{const xf=2.3,zb=zs(xf),hw=0.62,wh=1.15,gh=0.6,xb=xf-(wh+gh)/SL,xb2=xf-wh/SL;
    FK.faceX(g,I,S,xf,yc-hw,yc+hw,zb,zb+wh+gh,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,12);g.fillStyle=tim;g.fillRect(0,0,1.6,H);g.fillRect(W-1.6,0,1.6,H);g.fillRect(0,0,W,1.6);g.fillRect(0,wh*10-0.6,W,1.6);const m=W/2;g.fillStyle='#2a2018';g.fillRect(m-4.2,2.4,8.4,wh*10-4);g.fillStyle='#ffe29a';g.fillRect(m-3.4,3.2,6.8,wh*10-5.6);g.fillStyle=tim;g.fillRect(m-0.4,3.2,0.8,wh*10-5.6);g.fillRect(m-3.4,wh*10*0.5,6.8,0.7);g.fillStyle=blue;g.fillRect(0.9,2.4,2.2,wh*10-4);g.fillStyle=white;g.fillRect(W-3.1,2.4,2.2,wh*10-4);},{clip:[[yc-hw,zb],[yc+hw,zb],[yc+hw,zb+wh],[yc,zb+wh+gh],[yc-hw,zb+wh]],dark:0.1});
    /* cheek wall (visible side) */FK.faceY(g,I,S,xb2,xf,yc+hw,zb,zb+wh,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);g.fillStyle=tim;g.fillRect(0,H-1.4,W,1.4);g.fillRect(W-1.6,0,1.6,H);},{clip:[[xf,zb],[xf,zb+wh],[xb2,zb+wh],[xb2,zs(xb2)]],dark:0.05});
    /* little tile roof: ridge along X, slope toward +Y */FK.poly(g,[I(xf+0.14,yc,zb+wh+gh+0.08),I(xb,yc,zb+wh+gh),I(xb2,yc+hw+0.2,zb+wh),I(xf+0.14,yc+hw+0.2,zb+wh-0.1)],FK.sh(tile,0.04),'#5a1a10',S*0.05);
    FK.poly(g,[I(xf+0.14,yc,zb+wh+gh+0.08),I(xb,yc,zb+wh+gh),I(xb2,yc-hw-0.2,zb+wh),I(xf+0.14,yc-hw-0.2,zb+wh-0.1)],FK.sh(tile,-0.14),'#5a1a10',S*0.05);
    FK.ln(g,I(xf+0.14,yc,zb+wh+gh+0.08),I(xb,yc,zb+wh+gh),'#8a2c1a',S*0.08);};
  dormer(-0.4);dormer(-2.7);
  /* ---- the gable end: a clean facade — timber frame, arched double door, shuttered windows, balloon mural, carved bargeboards ---- */
  FK.faceY(g,I,S,-3.8,3.8,2.42,0,zr,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,9);const m=W/2,f1=ze*10*0.5,f2=ze*10;g.fillStyle=tim;[0,f1-1.2,f2-1.2].forEach(y=>g.fillRect(0,y,W,2.4));g.fillRect(0,0,2.8,f2);g.fillRect(W-2.8,0,2.8,f2);g.fillRect(m-1.2,0,2.4,f2);[W*0.3,W*0.7].forEach(x=>g.fillRect(x-1,f1,2,f2-f1));
    /* gable timbering: central post, two diagonal braces, collar beam */g.fillRect(m-1.2,f2,2.4,H-f2-4);g.strokeStyle=tim;g.lineWidth=2;g.beginPath();g.moveTo(8,f2);g.lineTo(m-8,f2+(H-f2)*0.55);g.moveTo(W-8,f2);g.lineTo(m+8,f2+(H-f2)*0.55);g.stroke();g.fillRect(m-14,f2+(H-f2)*0.55-1,28,2);
    /* arched double door, blue with white hearts */g.fillStyle='#2a1a10';g.beginPath();g.moveTo(m-11,0);g.lineTo(m-11,16);g.arc(m,16,11,Math.PI,0);g.lineTo(m+11,0);g.fill();g.fillStyle=blue;g.beginPath();g.moveTo(m-9.4,0);g.lineTo(m-9.4,16);g.arc(m,16,9.4,Math.PI,0);g.lineTo(m+9.4,0);g.fill();g.strokeStyle=white;g.lineWidth=1.1;g.beginPath();g.moveTo(m,0);g.lineTo(m,25);g.stroke();g.fillStyle=white;[m-4.8,m+4.8].forEach(x=>{g.beginPath();g.moveTo(x,9);g.bezierCurveTo(x-3.6,12.6,x-1.8,15.6,x,13.8);g.bezierCurveTo(x+1.8,15.6,x+3.6,12.6,x,9);g.fill();});
    /* ground-floor windows */[W*0.15,W*0.85].forEach((x,i)=>{g.fillStyle='#2a2018';g.fillRect(x-6,8,12,16);g.fillStyle='#ffe29a';g.fillRect(x-5,9,10,14);g.strokeStyle=tim;g.lineWidth=0.9;g.beginPath();g.moveTo(x,9);g.lineTo(x,23);g.moveTo(x-5,16);g.lineTo(x+5,16);g.stroke();[x-10.6,x+5.4].forEach((sx,k)=>{g.fillStyle=(i+k)%2?white:blue;g.fillRect(sx,8,5.2,16);g.fillStyle='#d9342b';g.beginPath();g.moveTo(sx+2.6,15);g.bezierCurveTo(sx-0.4,18.4,sx+1,20.6,sx+2.6,19.2);g.bezierCurveTo(sx+4.2,20.6,sx+5.6,18.4,sx+2.6,15);g.fill();});g.fillStyle='#6a4a2a';g.fillRect(x-7,5,14,2.8);for(let q=0;q<6;q++){g.fillStyle=q%2?'#e8503a':'#f08aa0';g.beginPath();g.arc(x-6+q*2.4,8.4,1.5,0,7);g.fill();}});
    /* upper windows (outer pair) and a glazed balcony door in the centre */[W*0.15,W*0.85].forEach((x,i)=>{g.fillStyle='#2a2018';g.fillRect(x-6,f1+5,12,14);g.fillStyle='#ffe29a';g.fillRect(x-5,f1+6,10,12);g.strokeStyle=tim;g.lineWidth=0.9;g.beginPath();g.moveTo(x,f1+6);g.lineTo(x,f1+18);g.moveTo(x-5,f1+12);g.lineTo(x+5,f1+12);g.stroke();[x-10.6,x+5.4].forEach((sx,k)=>{g.fillStyle=(i+k)%2?blue:white;g.fillRect(sx,f1+5,5.2,14);});});
    g.fillStyle='#2a2018';g.fillRect(m-6,f1+2,12,18);g.fillStyle='#ffe29a';g.fillRect(m-5,f1+3,10,16);g.strokeStyle=tim;g.lineWidth=0.9;g.beginPath();g.moveTo(m,f1+3);g.lineTo(m,f1+19);g.moveTo(m-5,f1+11);g.lineTo(m+5,f1+11);g.stroke();
    /* balloon mural in the gable, framed by a round blue wreath */const by=f2+(H-f2)*0.33,br=9.5;g.fillStyle='#8ec8f0';g.beginPath();g.arc(m,by,13.5,0,7);g.fill();g.strokeStyle=tim;g.lineWidth=1.4;g.beginPath();g.arc(m,by,13.5,0,7);g.stroke();g.fillStyle='rgba(255,255,255,.9)';[[m-8,by-7],[m+7,by-9]].forEach(([cx,cy])=>{for(let k=0;k<3;k++){g.beginPath();g.arc(cx+k*2.6,cy-(k===1?1:0),2,0,7);g.fill();}});
    g.save();g.beginPath();g.ellipse(m,by+1.5,br*0.8,br*0.92,0,0,7);g.clip();for(let k=-5;k<6;k++)for(let q=-4;q<5;q++){g.fillStyle=(k+q)%2?white:blue;g.beginPath();g.moveTo(m+k*3.2,by+q*3.2+1.5-3.2);g.lineTo(m+k*3.2+3.2,by+q*3.2+1.5);g.lineTo(m+k*3.2,by+q*3.2+1.5+3.2);g.lineTo(m+k*3.2-3.2,by+q*3.2+1.5);g.closePath();g.fill();}g.restore();g.strokeStyle='#14305a';g.lineWidth=0.9;g.beginPath();g.ellipse(m,by+1.5,br*0.8,br*0.92,0,0,7);g.stroke();g.strokeStyle=tim;g.lineWidth=0.7;g.beginPath();g.moveTo(m-4,by-6);g.lineTo(m-1.6,by-10.4);g.moveTo(m+4,by-6);g.lineTo(m+1.6,by-10.4);g.stroke();g.fillStyle='#8a5a2a';g.fillRect(m-2.4,by-12.8,4.8,2.6);},{clip:[[-3.8,0],[3.8,0],[3.8,ze],[0,zr],[-3.8,ze]],dark:0});
  /* carved bargeboards along both rakes, with white scallop dots */
  for(const sx of[-1,1]){const p0=I(sx*4.0,2.55,zs(4.0)),p1=I(0,2.55,zr+0.12);FK.ln(g,p0,p1,tim,S*0.2);for(let k=0;k<11;k++){const t=(k+0.5)/11;FK.ell(g,[p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t+S*0.02],S*0.06,S*0.06,white);}}
  /* wooden balcony across the front of the upper floor */
  FK.box(g,I,-2.6,2.6,2.4,3.3,2.35,2.5,'#9a6a3e','#7a4a28','#5a3418');for(let k=0;k<=10;k++){const X=-2.5+k*0.5;FK.ln(g,I(X,3.25,2.5),I(X,3.25,3.05),tim,S*0.07);}FK.ln(g,I(-2.6,3.3,3.05),I(2.6,3.3,3.05),tim,S*0.11);FK.ln(g,I(2.6,2.4,3.05),I(2.6,3.3,3.05),tim,S*0.11);
  FK.faceY(g,I,S,-2.5,2.5,3.3,2.5,3.0,(g,W,H)=>{for(let k=0;k<8;k++){const x=3+k*6;g.fillStyle='#d9342b';g.beginPath();g.moveTo(x+3,H*0.3);g.bezierCurveTo(x-0.6,H*0.62,x+1.4,H*0.88,x+3,H*0.72);g.bezierCurveTo(x+4.6,H*0.88,x+6.6,H*0.62,x+3,H*0.3);g.fill();}for(let k=0;k<18;k++){g.fillStyle=k%3?'#e8503a':'#f08aa0';g.beginPath();g.arc(3+k*2.7,H+0.6,1.6,0,7);g.fill();}},{dark:0});
  [-2.5,2.5].forEach(X=>FK.ln(g,I(X,3.25,0.1),I(X,3.25,2.4),tim,S*0.17));
  /* one small onion cupola on the ridge, blue and white, with a balloon vane */
  FK.box(g,I,-0.5,0.5,-1.8,-0.8,zr-0.1,zr+0.7,'#f4ead0',cream,'#d8ccaa');{const p=I(0,-1.3,zr+0.7);FB.onion(g,p,S*0.8,S*1.7,'#2a5fa8','#f8f4ea',10);const t=[p[0],p[1]-S*2.4];FK.ln(g,t,[t[0],t[1]-S*0.5],'#e8c84a',S*0.06);FK.ell(g,[t[0],t[1]-S*0.8],S*0.22,S*0.27,'#d9342b');}
};

FT_SKIN.medieval=function(g,I,S,o){const r=mulberry(51),stone='#b4ad9c',stoneD='#8f8878',slate='#5a6a82',gold='#e8b830',red='#a83030',blue='#2e4a8a';
  /* the great hall */
  FK.box(g,I,-3.4,3.4,-3.6,2.4,0,4.6,'#c0b9a8',stone,stoneD);
  FK.faceX(g,I,S,3.4,-3.6,2.4,0,4.6,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,4,6);[W*0.2,W*0.5,W*0.8].forEach(x=>{g.fillStyle=stoneD;g.fillRect(x-5,0,10,H*0.7);g.fillStyle='#2a3350';g.beginPath();g.moveTo(x-3,10);g.lineTo(x-3,26);g.quadraticCurveTo(x-3,34,x,38);g.quadraticCurveTo(x+3,34,x+3,26);g.lineTo(x+3,10);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.moveTo(x-1.8,11);g.lineTo(x-1.8,26);g.quadraticCurveTo(x-1.8,32,x,35);g.quadraticCurveTo(x+1.8,32,x+1.8,26);g.lineTo(x+1.8,11);g.fill();g.strokeStyle='#4a4030';g.lineWidth=0.8;g.beginPath();g.moveTo(x,11);g.lineTo(x,35);g.stroke();g.fillStyle=stoneD;g.fillRect(x-4,0,8,2);});g.fillStyle=stoneD;[W*0.06,W*0.35,W*0.65,W*0.94].forEach(x=>{g.fillRect(x-2.5,0,5,H);g.fillRect(x-4,H-3,8,3);});});
  /* slate roof, both slopes, flush with the gable so the facade stays clean */
  const ze=4.6,zr=9.2,SL=(zr-ze)/3.4;const zEave=zr-SL*3.8;
  const slateFn=d=>(i,j)=>({fill:FK.sh(slate,((i*5+j*3)%7-3)*0.03+(j%2?0.02:-0.02)+d),stroke:'rgba(10,16,30,.3)',lw:0.5});
  FB.slopeRight(g,I,0,-3.8,-4.0,2.46,zr,zEave,8,16,slateFn(-0.12));
  FB.slopeRight(g,I,0,3.8,-4.0,2.46,zr,zEave,8,16,slateFn(0));
  FK.ln(g,I(0,-4.0,zr+0.02),I(0,2.46,zr+0.02),'#3a4458',S*0.16);for(let k=0;k<7;k++){const q=I(0,-3.6+k,zr);FK.poly(g,[[q[0]-S*0.15,q[1]],[q[0],q[1]-S*0.45],[q[0]+S*0.15,q[1]]],'#3a4458');}
  /* gable end: stone, a great wheel window, three lancets, two heraldic banners */
  FK.faceY(g,I,S,-3.4,3.4,2.42,0,zr,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,6,6);const m=W/2,wy=70,wr=12.2;
    g.fillStyle=stoneD;g.beginPath();g.arc(m,wy,wr+2.6,0,7);g.fill();g.fillStyle='#2a3350';g.beginPath();g.arc(m,wy,wr,0,7);g.fill();const gr=g.createRadialGradient(m,wy,0,m,wy,wr);gr.addColorStop(0,'#ffe9a8');gr.addColorStop(1,'#e8a850');g.fillStyle=gr;g.beginPath();g.arc(m,wy,wr-0.8,0,7);g.fill();g.strokeStyle=stoneD;g.lineWidth=1.3;for(let k=0;k<8;k++){const a=k/8*6.283;g.beginPath();g.moveTo(m,wy);g.lineTo(m+Math.cos(a)*(wr-0.8),wy+Math.sin(a)*(wr-0.8));g.stroke();g.beginPath();g.arc(m+Math.cos(a)*7.4,wy+Math.sin(a)*7.4,2.1,0,7);g.stroke();}g.fillStyle=gold;g.beginPath();g.arc(m,wy,2.2,0,7);g.fill();
    [m-12,m,m+12].forEach((x,i)=>{const y0=44,h=i===1?13:11;g.fillStyle=stoneD;g.beginPath();g.moveTo(x-4.2,y0);g.lineTo(x-4.2,y0+h);g.quadraticCurveTo(x-4.2,y0+h+3.4,x,y0+h+6.2);g.quadraticCurveTo(x+4.2,y0+h+3.4,x+4.2,y0+h);g.lineTo(x+4.2,y0);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.moveTo(x-2.6,y0);g.lineTo(x-2.6,y0+h);g.quadraticCurveTo(x-2.6,y0+h+2.4,x,y0+h+4.2);g.quadraticCurveTo(x+2.6,y0+h+2.4,x+2.6,y0+h);g.lineTo(x+2.6,y0);g.fill();g.strokeStyle='#4a4030';g.lineWidth=0.7;g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0+h+4);g.stroke();});
    g.fillStyle=stoneD;g.fillRect(0,40,W,2.2);for(let k=0;k<12;k++)g.fillRect(2+k*5.6,36.6,2.6,3.4);
    /* banners on poles flanking the gatehouse */[[m-26,red],[m+26,blue]].forEach(([x,c])=>{g.fillStyle='#5a4030';g.fillRect(x-0.5,10,1,32);g.fillStyle=c;g.beginPath();g.moveTo(x-5,40);g.lineTo(x+5,40);g.lineTo(x+5,16);g.lineTo(x,11);g.lineTo(x-5,16);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=0.7;g.stroke();g.fillStyle=gold;g.fillRect(x-0.9,19,1.8,16);g.fillRect(x-4,29,8,1.8);g.beginPath();g.arc(x,38,1.2,0,7);g.fill();});},{clip:[[-3.4,0],[3.4,0],[3.4,ze],[0,zr],[-3.4,ze]],dark:0});
  /* stone rake coping and a small pennant finial on the apex */
  for(const sx of[-1,1])FK.ln(g,I(sx*3.55,2.52,ze-0.05),I(0,2.52,zr+0.1),'#a39c8a',S*0.2);
  {const t=I(0,2.5,zr+0.1);FK.ln(g,t,[t[0],t[1]-S*1.5],'#5a4030',S*0.07);FK.poly(g,[[t[0],t[1]-S*1.5],[t[0]+S*1.0,t[1]-S*1.25],[t[0],t[1]-S*0.95]],red);FK.ell(g,[t[0],t[1]-S*1.55],S*0.1,S*0.1,gold);}
  /* crenellated gatehouse tower with corbels and a portcullis gate */
  FK.box(g,I,-1.7,1.7,2.42,4.0,0,3.5,'#c8c0ae','#b8b1a0',stoneD);
  FK.faceY(g,I,S,-1.7,1.7,4.0,0,3.5,(g,W,H)=>{FT_TEX.stone(g,W,H,'#b8b1a0',8,5.6);const m=W/2;g.fillStyle='#2a1c10';g.beginPath();g.moveTo(m-9.6,0);g.lineTo(m-9.6,14);g.quadraticCurveTo(m-9.6,26,m,29.5);g.quadraticCurveTo(m+9.6,26,m+9.6,14);g.lineTo(m+9.6,0);g.fill();const gr=g.createLinearGradient(0,0,0,28);gr.addColorStop(0,'#ffcf7a');gr.addColorStop(1,'#c86a2a');g.fillStyle=gr;g.beginPath();g.moveTo(m-7.8,0);g.lineTo(m-7.8,14);g.quadraticCurveTo(m-7.8,23,m,26.5);g.quadraticCurveTo(m+7.8,23,m+7.8,14);g.lineTo(m+7.8,0);g.fill();
    g.fillStyle='#4a3a2a';for(let k=0;k<5;k++)g.fillRect(m-7+k*3.6,0,1.2,26);g.fillRect(m-7.8,6,15.6,1.2);g.fillRect(m-7.8,13,15.6,1.2);g.fillRect(m-7.8,20,15.6,1.2);g.fillStyle='#3a3a42';for(let k=0;k<6;k++){g.beginPath();g.moveTo(m-7.2+k*2.6,18);g.lineTo(m-5.9+k*2.6,13);g.lineTo(m-4.6+k*2.6,18);g.fill();}
    g.strokeStyle=stoneD;g.lineWidth=2;g.beginPath();g.moveTo(m-9.6,0);g.lineTo(m-9.6,14);g.quadraticCurveTo(m-9.6,26,m,29.5);g.quadraticCurveTo(m+9.6,26,m+9.6,14);g.lineTo(m+9.6,0);g.stroke();
    /* arrow slit above the gate and two torch sconces */g.fillStyle='#14161e';g.fillRect(m-0.8,H-6,1.6,4.6);[m-15,m+15].forEach(x=>{g.fillStyle='#4a3020';g.fillRect(x-0.5,13,1,5);g.fillStyle='#f08a24';g.beginPath();g.moveTo(x-1.4,18);g.lineTo(x,22.5);g.lineTo(x+1.4,18);g.fill();});},{dark:0});
  FK.faceX(g,I,S,1.7,2.42,4.0,0,3.5,(g,W,H)=>{FT_TEX.stone(g,W,H,stoneD,9,5.6);g.fillStyle='#14161e';g.fillRect(W*0.5-0.8,H*0.5,1.6,6);});
  FK.box(g,I,-1.9,1.9,2.42,4.2,3.5,3.9,'#c4bcaa',stone,stoneD);
  const mer=(x0,x1,y0,y1,n)=>{for(let k=0;k<n;k++){const a=x0+(x1-x0)*(k+0.1)/n,b=x0+(x1-x0)*(k+0.62)/n;FK.box(g,I,a,b,y0,y1,3.9,4.5,'#c4bcaa',stone,stoneD);}};
  const merY=(x0,x1,y0,y1,n)=>{for(let k=0;k<n;k++){const a=y0+(y1-y0)*(k+0.1)/n,b=y0+(y1-y0)*(k+0.62)/n;FK.box(g,I,x0,x1,a,b,3.9,4.5,'#c4bcaa',stone,stoneD);}};
  merY(-1.9,-1.62,2.6,4.2,4);mer(-1.9,1.9,3.92,4.2,5);merY(1.62,1.9,2.6,4.2,4);
  /* torch glows at the gate */
  [-1.0,1.0].forEach(X=>{const p=I(X,4.15,1.2);FB.glow(g,[p[0],p[1]],S*1.0,'rgba(255,170,80,.35)');});
};

/* ====================== SPACE: the Starport Rotunda (recolor of the rotunda: gunmetal hull, violet glass) ====================== */
FT_SKIN.space=function(g,I,S,o){const r=mulberry(141),wh='#a5a6c3',whD='#dcc9e2',bl='#bd2ff0',blL='#e08fff',tl='#ab4fd4',gl='#9e35cf',sil='#8688ae';
  /* circular paved plaza with concentric rings and radial seams */
  const ringV=(X,Y,rad,z0,z1,n,a0,a1,col,w)=>{const b=I(X,Y,z0),t=I(X,Y,z1),rx=0.99*rad*S,ry=0.495*rad*S;for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n,dx=-Math.cos(a)*rx,dy=Math.sin(a)*ry;FK.ln(g,[b[0]+dx,b[1]+dy],[t[0]+dx,t[1]+dy],col,w);}};
  const fin=(ang,rad,h,front)=>{const X=Math.cos(ang)*rad,Y=Math.sin(ang)*rad,b=I(X,Y,0),t=I(X,Y,h);const w0=S*0.34,w1=S*0.1;FK.poly(g,[[b[0]-w0,b[1]],[b[0]+w0,b[1]],[t[0]+w1,t[1]],[t[0]-w1,t[1]]],'#a3a4c2');FK.poly(g,[[b[0]+w0*0.1,b[1]],[b[0]+w0,b[1]],[t[0]+w1,t[1]],[t[0]+w1*0.1,t[1]]],'#8e8fb4');FK.ln(g,[t[0],t[1]],[t[0],t[1]+S*(h*0.55)],bl,S*0.07);FK.ell(g,[t[0],t[1]-S*0.22],S*0.2,S*0.2,blL);FB.glow(g,[t[0],t[1]-S*0.22],S*0.9,'rgba(204,115,255,.5)');};
  /* back half of the fin ring */
  const fins=[];for(let k=0;k<14;k++){const ang=k/14*6.283+0.2;if(Math.abs(Math.cos(ang-Math.PI/4*2+0.0)+0)<0)continue;fins.push(ang);}
  fins.forEach(a=>{const X=Math.cos(a)*4.9,Y=Math.sin(a)*4.9;if(X+Y<0.3&&!(Y>2.6&&Math.abs(X)<2.4))fin(a,4.9,4.6,false);});
  /* lower drum: a continuous curtain-wall of glass */
  FB.cyl(g,I,S,0,0,3.7,0,1.8,gl,null);ringV(0,0,3.7,0,1.8,30,0.05,Math.PI-0.05,'rgba(235,250,255,.75)',S*0.06);
  {const b=I(0,0,0.9),rx=0.99*3.7*S,ry=0.495*3.7*S;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=S*0.07;g.beginPath();g.ellipse(b[0],b[1],rx,ry,0,0,Math.PI);g.stroke();for(let k=0;k<22;k++){const a=0.08+(Math.PI-0.16)*k/21,px=b[0]-Math.cos(a)*rx*0.99,py=b[1]+Math.sin(a)*ry*0.99;g.fillStyle=(k%4===1)?'rgba(255,240,190,.7)':'rgba(255,255,255,.18)';g.fillRect(px-S*0.1,py-S*0.62,S*0.2,S*0.46);}}
  /* first cantilevered saucer disc */
  FB.cyl(g,I,S,0,0,4.5,1.8,2.25,wh,'#a9aac6');{const c=I(0,0,1.8),rx=0.99*4.5*S,ry=0.495*4.5*S;g.strokeStyle=bl;g.lineWidth=S*0.1;g.beginPath();g.ellipse(c[0],c[1]+S*0.05,rx,ry,0,0,Math.PI);g.stroke();g.strokeStyle='rgba(120,90,150,.25)';g.lineWidth=S*0.05;g.beginPath();g.ellipse(c[0],c[1]-S*0.38,rx,ry,0,0,Math.PI);g.stroke();}
  /* upper drum: white fluted panels with lit blue slits */
  FB.cyl(g,I,S,0,0,3.2,2.25,4.1,'#a7a8c4',null);ringV(0,0,3.2,2.25,4.1,34,0.04,Math.PI-0.04,'rgba(140,120,175,.34)',S*0.05);
  {const b=I(0,0,3.3),rx=0.99*3.2*S,ry=0.495*3.2*S;for(let k=1;k<17;k++){const a=Math.PI*k/17,px=b[0]-Math.cos(a)*rx,py=b[1]+Math.sin(a)*ry;g.fillStyle=bl;g.fillRect(px-S*0.1,py-S*0.62,S*0.2,S*1.0);g.fillStyle='rgba(204,150,255,.8)';g.fillRect(px-S*0.04,py-S*0.62,S*0.08,S*1.0);}}
  /* second disc and the dome saucer */
  FB.cyl(g,I,S,0,0,3.7,4.1,4.45,wh,'#a9aac6');{const c=I(0,0,4.1),rx=0.99*3.7*S,ry=0.495*3.7*S;g.strokeStyle=bl;g.lineWidth=S*0.09;g.beginPath();g.ellipse(c[0],c[1]+S*0.04,rx,ry,0,0,Math.PI);g.stroke();}
  const apx=FB.dome(g,I,S,0,0,2.7,4.45,1.5,k=>(k%2?'#a7a8c4':'#9e9fbe'),16,'rgba(136,110,170,.35)');
  {const c=I(0,0,4.45),rx=0.99*2.7*S,ry=0.495*2.7*S;g.strokeStyle='rgba(204,130,255,.9)';g.lineWidth=S*0.08;g.beginPath();g.ellipse(c[0],c[1]-S*0.7,rx*0.93,ry*0.93,0,0,Math.PI);g.stroke();}
  /* atomic orbit rings and the rocket; back arcs, then spire, then front arcs */
  const sc=[apx[0],apx[1]-S*0.0],top=[apx[0],apx[1]-S*3.4],rc=[apx[0],apx[1]-S*2.6];
  const rings=[[0,2.3,0.82,0],[1.0,2.3,0.78,0],[-1.0,2.3,0.78,0]];
  const arc=(ring,t0,t1,col,w)=>{const [rot,rx,ry]=ring;g.save();g.translate(rc[0],rc[1]);g.rotate(rot);g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(0,0,rx*S,ry*S,0,t0,t1);g.stroke();g.restore();};
  rings.forEach(R2=>arc(R2,Math.PI,Math.PI*2,'rgba(184,120,230,.8)',S*0.1));
  FK.poly(g,[[apx[0]-S*0.2,apx[1]],[apx[0]+S*0.2,apx[1]],[top[0]+S*0.05,top[1]-S*1.6],[top[0]-S*0.05,top[1]-S*1.6]],'#a0a2c0');FK.poly(g,[[apx[0],apx[1]],[apx[0]+S*0.2,apx[1]],[top[0]+S*0.05,top[1]-S*1.6],[top[0],top[1]-S*1.6]],'#8c8db2');FK.ell(g,[top[0],top[1]-S*1.7],S*0.24,S*0.24,blL);FB.glow(g,[top[0],top[1]-S*1.7],S*1.5,'rgba(204,120,255,.55)');
  rings.forEach(R2=>{arc(R2,0,Math.PI,'#efbfff',S*0.13);arc(R2,0,Math.PI,'#a9aac6',S*0.045);});
  [[0,0.3],[1.0,2.0],[-1.0,1.2]].forEach(([rot,t],i)=>{const rx=2.3*S,ry=(i?0.78:0.82)*S,x=Math.cos(t)*rx,y=Math.sin(t)*ry,cr=Math.cos(rot),sr=Math.sin(rot);const p=[rc[0]+x*cr-y*sr,rc[1]+x*sr+y*cr];FK.ell(g,p,S*0.3,S*0.3,['#ff963a','#e08fff','#f7e08a'][i]);FK.ell(g,[p[0]-S*0.08,p[1]-S*0.08],S*0.1,S*0.1,'rgba(255,255,255,.7)');});
  {const t=2.45,rx=2.3*S,ry=0.82*S,x=Math.cos(t)*rx,y=Math.sin(t)*ry,p=[rc[0]+x,rc[1]+y],ang=Math.atan2(Math.cos(t)*ry,-Math.sin(t)*rx);g.save();g.translate(p[0],p[1]);g.rotate(ang);FB.glow(g,[-S*0.9,0],S*0.8,'rgba(255,170,80,.6)');FK.poly(g,[[-S*0.6,-S*0.14],[S*0.4,-S*0.17],[S*0.85,0],[S*0.4,S*0.17],[-S*0.6,S*0.14]],'#a5a6c3');FK.poly(g,[[S*0.4,-S*0.17],[S*0.85,0],[S*0.4,S*0.17]],'#e8852e');FK.poly(g,[[-S*0.6,-S*0.14],[-S*0.9,-S*0.4],[-S*0.2,-S*0.15]],'#e8852e');FK.poly(g,[[-S*0.6,S*0.14],[-S*0.9,S*0.4],[-S*0.2,S*0.15]],'#c96e1f');FK.ell(g,[S*0.1,-S*0.02],S*0.07,S*0.07,'#cb6ef0');g.restore();}
  /* entrance: glass lobby with a cantilevered canopy and a lit ramp */
  {const x0=-1.7,x1=1.7,y0=2.6,y1=4.5;FK.box(g,I,x0,x1,y0,y1,0,1.6,'#a1a3c1',tl,'#812ca6');
   FK.faceY(g,I,S,x0,x1,y1,0,1.6,(g,W,H)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#822aa8');gr.addColorStop(1,'#b95fe4');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.65)';for(let x=0;x<=W;x+=W/8)g.fillRect(x-0.3,0,0.6,H);g.fillStyle='#71258e';const m=W/2;g.beginPath();g.moveTo(m-6,0);g.lineTo(m-6,8.5);g.arc(m,8.5,6,Math.PI,0);g.lineTo(m+6,0);g.fill();g.fillStyle='rgba(188,120,235,.55)';g.beginPath();g.moveTo(m-5,0);g.lineTo(m-5,8.5);g.arc(m,8.5,5,Math.PI,0);g.lineTo(m+5,0);g.fill();g.fillStyle='#71258e';g.fillRect(m-0.4,0,0.8,13.5);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,H-1.2,W,0.6);},{dark:0});
   FK.faceX(g,I,S,x1,y0,y1,0,1.6,(g,W,H)=>{g.fillStyle='#812ca6';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.5)';for(let x=0;x<=W;x+=W/4)g.fillRect(x-0.3,0,0.6,H);});
   /* swooping canopy */FK.box(g,I,x0-0.5,x1+0.5,y0,y1+1.3,1.6,1.95,'#a9aac6','#a5a6c3','#8e8fb4');FK.poly(g,[I(x0-0.5,y1+1.3,1.6),I(x1+0.5,y1+1.3,1.6),I(x1+0.5,y1+1.3,1.75),I(x0-0.5,y1+1.3,1.75)],bl);
   [[x0-0.2],[x1+0.2]].forEach(([X])=>{const b=I(X,y1+1.0,0),t=I(X,y1+1.0,1.6);FK.ln(g,b,t,'#9d9fbe',S*0.2);});
   /* blue-lit ramp */FK.ground(g,I,S,-1.2,1.2,y1,y1+2.4,(g,W,H)=>{g.fillStyle='#a2a3c1';g.fillRect(0,0,W,H);g.fillStyle='#eebfff';for(let k=0;k<5;k++){g.beginPath();g.moveTo(W*0.1,H-k*5.5);g.lineTo(W*0.5,H-k*5.5-4);g.lineTo(W*0.9,H-k*5.5);g.lineTo(W*0.9,H-k*5.5-1.5);g.lineTo(W*0.5,H-k*5.5-5.5);g.lineTo(W*0.1,H-k*5.5-1.5);g.fill();}g.fillStyle=bl;g.fillRect(0,0,1.2,H);g.fillRect(W-1.2,0,1.2,H);});}
  /* front half of the fin ring */
  fins.forEach(a=>{const X=Math.cos(a)*4.9,Y=Math.sin(a)*4.9;if(X+Y>=0.3&&!(Y>2.6&&Math.abs(X)<2.4))fin(a,4.9,4.6,true);});
  /* two rocket lamp-posts and planters at the plaza edge */
  [[-3.2,5.4],[3.2,5.4]].forEach(([X,Y])=>{const b=I(X,Y,0),t=I(X,Y,3.0);FK.ln(g,b,t,'#9b9cbc',S*0.2);FK.poly(g,[[t[0]-S*0.2,t[1]],[t[0]+S*0.2,t[1]],[t[0],t[1]-S*0.9]],'#e8852e');FK.ell(g,[t[0],t[1]+S*0.1],S*0.28,S*0.28,blL);FB.glow(g,[t[0],t[1]+S*0.1],S*1.2,'rgba(204,120,255,.5)');});
  [[-3.8,4.2],[3.8,4.2]].forEach(([X,Y])=>{FB.cyl(g,I,S,X,Y,0.7,0,0.7,'#a6a7c3','#6a6c9c');FK.ell(g,I(X,Y,0.9),S*0.5,S*0.35,'#4f9a8b');FK.ell(g,I(X-0.1,Y,1.3),S*0.35,S*0.3,'#5fb0a0');});
};

/* ====================== NORDIC: the Hall of the Allfather (Viking longhall: shingled steep roof, carved gable portal, dragon-head crown, shield row, two heroic statues out front) ====================== */
FT_SKIN.nordic=function(g,I,S,o){const r=mulberry(101),tar='#4a3626',plank='#7a5a3c',plankD='#5a4029',shg='#4c3b2f',tip='#94765a',red='#a83a2a',gold='#d8a830',blu='#2a5a9a',cream='#e8dcc0',stone='#9a9ca2',stoneD='#6e7078';
  const sc=[red,gold,blu,cream];
  /* ---- the longhall: tarred plank walls with a carved frieze and a row of round shields ---- */
  const X0=-3.2,X1=3.2,Yb=-4.2,Yf=2.0,ZW=1.9;
  FK.box(g,I,X0,X1,Yb,Yf,0,ZW,'#8a6a4c',plank,tar);
  const wall=(g,W,H,seed)=>{FT_TEX.planks(g,W,H,'#6c4e36',seed,3.2,'rgba(10,6,4,.6)');g.fillStyle=red;g.fillRect(0,H-3.2,W,3.2);g.strokeStyle=cream;g.lineWidth=0.7;for(let x=1.4;x<W;x+=3.6){g.beginPath();g.moveTo(x,H-3);g.lineTo(x+1.2,H-0.8);g.lineTo(x+2.4,H-3);g.stroke();}g.fillStyle='#2c1f14';for(let x=0;x<=W;x+=Math.max(8,W/Math.round(W/9))){g.fillRect(Math.min(x,W-1.6),0,1.6,H-3.2);}};
  FK.faceX(g,I,S,X1,Yb,Yf,0,ZW,(g,W,H)=>{wall(g,W,H,3);for(let k=0;k<11;k++){const x=3+k*(W-6)/10,y=H*0.5-0.5;g.fillStyle=sc[k%4];g.beginPath();g.arc(x,y,2.9,0,7);g.fill();g.strokeStyle='#2a2a30';g.lineWidth=0.7;g.stroke();g.fillStyle=sc[(k+2)%4];g.beginPath();g.arc(x,y,1.2,0,7);g.fill();g.fillStyle='#c8c8d0';g.beginPath();g.arc(x,y,0.5,0,7);g.fill();}});
  /* ---- steep shingled roof, both slopes, with broad eaves; flush at the gable ---- */
  const ze=ZW,zr=5.7,SL=(zr-ze)/3.2,zE=zr-SL*3.75;
  const shFn=d=>(i,j)=>({fill:FK.sh(shg,d+(i%2?0.09:0)+((j*3+i)%5-2)*0.018),stroke:'rgba(0,0,0,.45)',lw:0.5});
  FB.slopeRight(g,I,0,-3.75,Yb-0.3,Yf+0.04,zr,zE,9,22,shFn(-0.14));
  FB.slopeRight(g,I,0,3.75,Yb-0.3,Yf+0.04,zr,zE,9,22,shFn(0));
  FK.ln(g,I(0,Yb-0.3,zr+0.03),I(0,Yf+0.04,zr+0.03),tar,S*0.17);
  FK.ln(g,I(3.75,Yb-0.3,zE),I(3.75,Yf+0.04,zE),'#2c1f14',S*0.09);
  /* smoke louver on the ridge */
  {const lx0=-0.5,lx1=0.5,ly0=-2.2,ly1=-0.8,lz0=zr-0.05,lz1=zr+0.6;FK.box(g,I,lx0,lx1,ly0,ly1,lz0,lz1,'#6a5240','#5a4230',tar);FK.faceX(g,I,S,lx1,ly0,ly1,lz0,lz1,(g,W,H)=>{g.fillStyle='#2c1f14';g.fillRect(0,0,W,H);for(let k=0;k<5;k++){g.fillStyle='#8a6a48';g.fillRect(1+k*2.6,1.2,1.4,H-2.4);}});FK.faceY(g,I,S,lx0,lx1,ly1,lz0,lz1,(g,W,H)=>{g.fillStyle='#2c1f14';g.fillRect(0,0,W,H);for(let k=0;k<3;k++){g.fillStyle='#8a6a48';g.fillRect(1.2+k*2.6,1.2,1.4,H-2.4);}},{dark:0});FK.box(g,I,lx0-0.18,lx1+0.18,ly0-0.18,ly1+0.18,lz1,lz1+0.16,shg,tip,tar);
   const p=I(0,-1.5,lz1+0.3);g.save();g.globalAlpha=0.3;[[0,0,0.5],[S*0.25,-S*0.7,0.65],[S*0.6,-S*1.5,0.8]].forEach(([dx,dy,rr])=>FK.ell(g,[p[0]+dx,p[1]+dy],S*rr,S*rr*0.7,'#d8d8dc'));g.restore();}
  /* ---- gable end: carved plank wall, shield, rune-carved portal ---- */
  FK.faceY(g,I,S,X0,X1,Yf+0.02,0,zr,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6c4e36',5,3.2,'rgba(10,6,4,.6)');const m=W/2,ch=ZW*10;
    g.fillStyle='#2c1f14';g.fillRect(0,0,2.4,ch);g.fillRect(W-2.4,0,2.4,ch);g.fillStyle=red;g.fillRect(0,ch-3.2,W,3.2);g.strokeStyle=cream;g.lineWidth=0.7;for(let x=1.4;x<W;x+=3.6){g.beginPath();g.moveTo(x,ch-3);g.lineTo(x+1.2,ch-0.8);g.lineTo(x+2.4,ch-3);g.stroke();}
    /* the portal: tall carved double door in a knotwork frame */const dw=19,dh=17;g.fillStyle='#1c120a';g.fillRect(m-dw/2-3.4,0,dw+6.8,dh+4.6);g.fillStyle='#a83a2a';g.fillRect(m-dw/2-2.4,0,2.4,dh+3.6);g.fillRect(m+dw/2,0,2.4,dh+3.6);g.fillRect(m-dw/2-2.4,dh,dw+4.8,3.6);
    g.strokeStyle=gold;g.lineWidth=0.7;for(const sx of[m-dw/2-1.2,m+dw/2+1.2]){g.beginPath();for(let y=1;y<dh+3;y+=0.5){const x=sx+Math.sin(y*1.1)*0.7;if(y<1.5)g.moveTo(x,y);else g.lineTo(x,y);}g.stroke();}g.beginPath();for(let x=m-dw/2-2;x<m+dw/2+2;x+=0.5){const y=dh+1.8+Math.sin(x*1.1)*0.8;if(x<m-dw/2-1.5)g.moveTo(x,y);else g.lineTo(x,y);}g.stroke();
    g.fillStyle='#4a3020';g.fillRect(m-dw/2,0,dw,dh);g.fillStyle='#6a4a2c';g.fillRect(m-dw/2+0.6,0,dw/2-0.9,dh-0.6);g.fillRect(m+0.3,0,dw/2-0.9,dh-0.6);g.strokeStyle='#2a1a10';g.lineWidth=0.5;for(let k=1;k<6;k++){g.beginPath();g.moveTo(m-dw/2+k*1.2,0);g.lineTo(m-dw/2+k*1.2,dh-0.6);g.moveTo(m+0.3+k*1.2,0);g.lineTo(m+0.3+k*1.2,dh-0.6);g.stroke();}g.fillStyle='#2a2a30';g.fillRect(m-dw/2+0.6,4,dw-1.2,0.9);g.fillRect(m-dw/2+0.6,10,dw-1.2,0.9);g.fillStyle=gold;g.beginPath();g.arc(m-1.4,7,0.7,0,7);g.arc(m+1.4,7,0.7,0,7);g.fill();
    /* round shield with a cross-boss above the portal */const sy=ch+11,sr=7;g.fillStyle='#1c120a';g.beginPath();g.arc(m,sy,sr+1.2,0,7);g.fill();for(let k=0;k<8;k++){g.fillStyle=k%2?red:cream;g.beginPath();g.moveTo(m,sy);g.arc(m,sy,sr,k*Math.PI/4,(k+1)*Math.PI/4);g.closePath();g.fill();}g.fillStyle=gold;g.beginPath();g.arc(m,sy,1.8,0,7);g.fill();g.strokeStyle='#2a2a30';g.lineWidth=0.6;g.beginPath();g.arc(m,sy,sr,0,7);g.stroke();
    /* carved cross-timbers in the gable */g.strokeStyle='#2c1f14';g.lineWidth=1.2;g.beginPath();g.moveTo(8,ch+1);g.lineTo(m-12,ch+16);g.moveTo(W-8,ch+1);g.lineTo(m+12,ch+16);g.stroke();},{clip:[[X0,0],[X1,0],[X1,ze],[0,zr],[X0,ze]],dark:0});
  /* carved rake boards and the crossed dragon-head crown */
  for(const sx of[-1,1]){const p0=I(sx*3.45,Yf+0.12,zr-SL*3.45),p1=I(0,Yf+0.12,zr+0.12);FK.ln(g,p0,p1,'#2c1f14',S*0.2);for(let k=0;k<12;k++){const t=(k+0.5)/12;FK.ell(g,[p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t],S*0.05,S*0.05,gold);}}
  {const p=I(0,Yf+0.18,zr+0.1);FB.dragon(g,[p[0]-S*0.1,p[1]+S*0.1],S*1.5,-1,'#3a2a1c','#e8c84a');FB.dragon(g,[p[0]+S*0.1,p[1]+S*0.1],S*1.5,1,'#3a2a1c','#e8c84a');}
  /* braziers beside the portal */
  [-1.7,1.7].forEach(X=>{const b=I(X,Yf+0.7,0),t=I(X,Yf+0.7,0.9);FK.ln(g,b,t,'#2a2a30',S*0.14);FK.ell(g,[t[0],t[1]],S*0.3,S*0.15,'#3a3a40');FB.glow(g,[t[0],t[1]-S*0.3],S*1.1,'rgba(255,170,80,.45)');FK.poly(g,[[t[0]-S*0.2,t[1]],[t[0]+S*0.2,t[1]],[t[0],t[1]-S*0.75]],'#f08a24');FK.poly(g,[[t[0]-S*0.1,t[1]],[t[0]+S*0.1,t[1]],[t[0],t[1]-S*0.45]],'#ffd870');});
  /* ---- two heroic statues on stone plinths flanking the approach ---- */
  const statue=(X,Y,kind)=>{FK.box(g,I,X-0.62,X+0.62,Y-0.62,Y+0.62,0,1.0,'#b2b4b8',stone,stoneD);FK.box(g,I,X-0.72,X+0.72,Y-0.72,Y+0.72,0,0.22,'#b8babe','#a2a4a8',stoneD);
    const b=I(X,Y,1.0),u=S,P=(x,y)=>[b[0]+x*u,b[1]-y*u];const stn=stone,sd=FK.sh(stone,-0.3),sl=FK.sh(stone,0.2),cl=kind?FK.sh(blu,-0.15):FK.sh(red,-0.15);
    const poly=(pts,c,st)=>FK.poly(g,pts.map(([x,y])=>P(x,y)),c,st||'rgba(0,0,0,.35)',u*0.03);
    /* cloak behind */poly([[-0.62,2.35],[0.62,2.35],[0.95,0.1],[-0.95,0.1]],cl);
    /* legs/tunic */poly([[-0.5,1.35],[0.5,1.35],[0.48,0],[0.04,0],[0,0.6],[-0.04,0],[-0.48,0]],sd);
    /* torso */poly([[-0.52,1.3],[0.52,1.3],[0.74,2.4],[-0.74,2.4]],stn);poly([[0.05,1.3],[0.52,1.3],[0.74,2.4],[0.05,2.4]],sd,'rgba(0,0,0,0)');
    FK.ln(g,P(-0.52,1.35),P(0.52,1.35),gold,u*0.1);
    /* head, helm, beard */const hc=P(0,2.85);FK.ell(g,hc,u*0.34,u*0.36,sl,'rgba(0,0,0,.3)',u*0.03);poly([[-0.2,2.7],[0.2,2.7],[0.27,2.15],[0,1.95],[-0.27,2.15]],FK.sh(stone,-0.08));
    g.save();g.beginPath();g.arc(hc[0],hc[1]-u*0.04,u*0.38,Math.PI,0);g.closePath();g.fillStyle=kind?'#6a5a3a':'#4a4a52';g.fill();g.restore();FK.ln(g,P(0,3.2),P(0,2.75),'#3a3a42',u*0.08);FK.ln(g,P(-0.38,2.95),P(0.38,2.95),gold,u*0.07);
    /* arms + props */
    if(!kind){/* Thor: round shield on the left arm, hammer raised on the right */FK.ln(g,P(0.66,2.3),P(1.1,3.0),sd,u*0.28);FK.ln(g,P(1.1,3.0),P(1.0,3.7),'#6a4a2a',u*0.1);poly([[0.72,3.6],[1.32,3.6],[1.32,4.1],[0.72,4.1]],'#5a5c64');FK.ln(g,P(-0.62,2.2),P(-0.9,1.7),sd,u*0.26);}
    else{/* Odin: long spear in the right hand, shield left, a raven on the shoulder */FK.ln(g,P(0.66,2.3),P(1.0,1.8),sd,u*0.28);FK.ln(g,P(1.05,0.0),P(1.05,4.6),'#6a4a2a',u*0.1);poly([[0.85,4.6],[1.05,5.1],[1.25,4.6],[1.05,4.35]],'#5a5c64');FK.ln(g,P(-0.62,2.2),P(-0.9,1.7),sd,u*0.26);FK.ell(g,P(-0.55,2.75),u*0.22,u*0.12,'#1a1a20');poly([[-0.72,2.76],[-0.92,2.7],[-0.72,2.68]],gold);}
    const sh=P(-0.95,1.55);FK.ell(g,sh,u*0.58,u*0.58,kind?cream:gold,'rgba(0,0,0,.4)',u*0.04);FK.ell(g,sh,u*0.46,u*0.46,kind?red:blu);FK.ell(g,sh,u*0.16,u*0.16,stone);};
  statue(-2.7,3.4,0);statue(4.5,2.5,1);
};

FT_SKIN.alpine=function(g,I,S,o){const r=mulberry(111),wood='#7a4e2a',woodD='#4a2f1a',plaster='#efe6d4',snow='#f6f9fc',snowD='#d2e0ec',stone='#8d8f96';
  /* stone footing, plastered ground floor, timber upper floor */
  FK.box(g,I,-3.9,3.9,-3.6,2.6,0,0.6,'#a2a4aa',stone,'#6a6c72');FK.faceY(g,I,S,-3.9,3.9,2.6,0,0.6,(g,W,H)=>FT_TEX.stone(g,W,H,stone,2,4.6),{dark:0});FK.faceX(g,I,S,3.9,-3.6,2.6,0,0.6,(g,W,H)=>FT_TEX.stone(g,W,H,stone,3,4.6));
  FK.box(g,I,-3.7,3.7,-3.4,2.4,0.6,2.8,'#f6eedd',plaster,'#d0c6ae');FK.box(g,I,-3.8,3.8,-3.5,2.5,2.8,5.0,'#a8764a',wood,woodD);
  const shut=(g,x,y,i)=>{g.fillStyle='#2a1c10';g.fillRect(x-1,y-1,10,13);g.fillStyle='#ffe29a';g.fillRect(x,y,8,11);g.strokeStyle=woodD;g.lineWidth=0.8;g.beginPath();g.moveTo(x+4,y);g.lineTo(x+4,y+11);g.moveTo(x,y+5);g.lineTo(x+8,y+5);g.stroke();[x-4.6,x+8.4].forEach((sx,k)=>{g.fillStyle='#b5362b';g.fillRect(sx,y,4.2,11);g.fillStyle='#f8f4ea';for(let q=0;q<3;q++)g.fillRect(sx,y+1.4+q*3.6,4.2,1.4);});g.fillStyle='#6a4a2a';g.fillRect(x-1.4,y-2.6,11,2.6);for(let q=0;q<5;q++){g.fillStyle=q%2?'#e03a2a':'#f08aa0';g.beginPath();g.arc(x+q*2,y-3.2,1.3,0,7);g.fill();}};
  FK.faceX(g,I,S,3.7,-3.4,2.4,0.6,2.8,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,3);[W*0.18,W*0.5,W*0.82].forEach(x=>shut(g,x-4,8,0));g.fillStyle='rgba(120,100,70,.4)';g.fillRect(0,0,W,2);});
  FK.faceX(g,I,S,3.8,-3.5,2.5,2.8,5.0,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,5,4.2,'rgba(20,10,4,.5)');[W*0.2,W*0.5,W*0.8].forEach(x=>shut(g,x-4,6,1));g.fillStyle=woodD;g.fillRect(0,H-3,W,3);});
  FK.faceY(g,I,S,-3.7,3.7,2.4,0.6,2.8,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,5);const m=W/2;g.fillStyle='#2a1c10';g.beginPath();g.moveTo(m-11,0);g.lineTo(m-11,16);g.arc(m,16,11,Math.PI,0);g.lineTo(m+11,0);g.fill();const gr=g.createLinearGradient(0,0,0,30);gr.addColorStop(0,'#ffe0a0');gr.addColorStop(1,'#e8a850');g.fillStyle=gr;g.beginPath();g.moveTo(m-9,0);g.lineTo(m-9,16);g.arc(m,16,9,Math.PI,0);g.lineTo(m+9,0);g.fill();g.fillStyle='#6a4a2a';g.fillRect(m-0.6,0,1.2,26);g.fillRect(m-9,10,18,1.2);g.strokeStyle='#b5362b';g.lineWidth=2;g.beginPath();g.moveTo(m-12,0);g.lineTo(m-12,16);g.arc(m,16,12,Math.PI,0);g.lineTo(m+12,0);g.stroke();[W*0.14,W*0.86].forEach(x=>shut(g,x-4,8,0));},{dark:0});
  /* the carved balcony across the front of the upper floor */
  FK.box(g,I,-3.8,3.8,2.5,3.7,2.7,2.9,'#a8764a','#8a5a30','#6a4020');for(let k=0;k<=14;k++){const X=-3.6+k*0.514;FK.ln(g,I(X,3.65,2.9),I(X,3.65,3.8),woodD,S*0.07);}FK.ln(g,I(-3.8,3.7,3.8),I(3.8,3.7,3.8),woodD,S*0.12);FK.faceY(g,I,S,-3.7,3.7,3.7,2.9,3.8,(g,W,H)=>{for(let k=0;k<14;k++){const x=2+k*5.2;g.fillStyle='#e03a2a';g.beginPath();g.moveTo(x+2.6,H*0.3);g.bezierCurveTo(x-0.4,H*0.62,x+1.2,H*0.9,x+2.6,H*0.72);g.bezierCurveTo(x+4,H*0.9,x+5.6,H*0.62,x+2.6,H*0.3);g.fill();}for(let k=0;k<30;k++){g.fillStyle=k%3?'#e8503a':'#f08aa0';g.beginPath();g.arc(2+k*2.5,H+1,1.6,0,7);g.fill();}},{dark:0});[-3.6,3.6].forEach(X=>FK.ln(g,I(X,3.6,0.6),I(X,3.6,2.7),woodD,S*0.2));
  /* ---- the broad low roof, rebuilt: dark shingles under a thick scalloped snow blanket, weighted with stones, icicles on the eaves, flush at the gable ---- */
  const ze=5.0,zr=8.2,SL=(zr-ze)/3.8,zs=X=>zr-SL*Math.abs(X),zEave=zs(4.7);
  const shingle=(i,j)=>({fill:FK.sh('#5a4332',((i*3+j*2)%5-2)*0.03+(i%2?0.04:-0.02)),stroke:'rgba(10,6,2,.32)',lw:0.5});
  const QL=FB.slopeRight(g,I,0,-4.7,-4.2,2.58,zr,zEave,8,20,shingle);
  const QR=FB.slopeRight(g,I,0,4.7,-4.2,2.58,zr,zEave,8,20,shingle);
  const blanket=(Q,shade)=>{const edge=u=>0.66+0.05*Math.sin(u*23)+0.04*Math.sin(u*9+1);const pts=[];for(let k=0;k<=40;k++)pts.push(Q(k/40,0));for(let k=40;k>=0;k--){const u=k/40;pts.push(Q(u,edge(u)));}
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=FK.sh(snow,shade);g.fill();g.strokeStyle='rgba(150,180,210,.6)';g.lineWidth=S*0.05;g.stroke();
    /* shaded underside of the drift edge */g.beginPath();for(let k=0;k<=40;k++){const u=k/40,q=Q(u,edge(u));k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);}for(let k=40;k>=0;k--){const u=k/40,q=Q(u,edge(u)+0.035);g.lineTo(q[0],q[1]);}g.closePath();g.fillStyle='rgba(176,204,226,.9)';g.fill();
    /* weighting stones */for(let row=0;row<2;row++)for(let k=0;k<9;k++){const u=(k+0.5+(row?0.5:0))/9.5,v=0.22+row*0.2,q=Q(Math.min(0.98,u),v);FK.ell(g,q,S*0.2,S*0.14,'#9a9ca2','#5e6068',S*0.03);FK.ell(g,[q[0]-S*0.04,q[1]-S*0.04],S*0.1,S*0.06,'#b8bac0');}
    /* icicles under the eave */for(let k=0;k<26;k++){const u=(k+0.5)/26,q=Q(u,1.0),len=S*(0.22+((k*7)%5)*0.1);FK.poly(g,[[q[0]-S*0.07,q[1]],[q[0]+S*0.07,q[1]],[q[0],q[1]+len]],'rgba(214,236,250,.95)','rgba(120,160,190,.5)',S*0.02);}};
  blanket(QL,-0.07);blanket(QR,0);
  FK.ln(g,I(0,-4.2,zr+0.03),I(0,2.58,zr+0.03),snow,S*0.2);
  /* stone chimney sitting properly on the right slope, with a snow cap and a curl of smoke */
  {const cx0=1.8,cx1=2.8,cy0=-2.6,cy1=-1.6,top=9.2;FK.faceY(g,I,S,cx0,cx1,cy1,zs(cx1),top,(g,W,H)=>FT_TEX.stone(g,W,H,stone,6,4.2),{dark:0,clip:[[cx0,zs(cx0)],[cx1,zs(cx1)],[cx1,top],[cx0,top]]});FK.faceX(g,I,S,cx1,cy0,cy1,zs(cx1),top,(g,W,H)=>FT_TEX.stone(g,W,H,stone,7,4.2));
   FK.box(g,I,cx0-0.12,cx1+0.12,cy0-0.12,cy1+0.12,top,top+0.22,snow,snowD,'#b6c6d6');const p=I((cx0+cx1)/2,(cy0+cy1)/2,top+0.4);g.save();g.globalAlpha=0.3;[[0,0,0.45],[S*0.3,-S*0.7,0.6],[S*0.7,-S*1.5,0.78]].forEach(([dx,dy,rr])=>FK.ell(g,[p[0]+dx,p[1]+dy],S*rr,S*rr*0.7,'#dfe6ee'));g.restore();}
  /* gable end: carved boards, a sunburst, and the paraglider wing mounted on it */
  FK.poly(g,[I(-3.8,2.52,ze+0.4),I(3.8,2.52,ze+0.4),I(0,2.52,zr)],wood);
  FK.faceY(g,I,S,-3.8,3.8,2.52,4.6,zr,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,7,4.2,'rgba(20,10,4,.5)');const m=W/2;
    const wx=m-13,wy=H*0.5;g.fillStyle='#8ec8f0';g.beginPath();g.ellipse(wx,wy,17,12,0,0,7);g.fill();/* paraglider: a banana-shaped striped wing, lines to a pilot */const cols=['#d9342b','#f8f4ea','#2a5fa8','#f2c230'];for(let k=0;k<10;k++){const a0=Math.PI*(0.12+0.76*k/10),a1=Math.PI*(0.12+0.76*(k+1)/10);g.fillStyle=cols[k%4];g.beginPath();g.moveTo(wx+Math.cos(a0)*15,wy-3-Math.sin(a0)*8);g.lineTo(wx+Math.cos(a1)*15,wy-3-Math.sin(a1)*8);g.lineTo(wx+Math.cos(a1)*12,wy-3-Math.sin(a1)*5.4);g.lineTo(wx+Math.cos(a0)*12,wy-3-Math.sin(a0)*5.4);g.closePath();g.fill();}g.strokeStyle='#2a2a30';g.lineWidth=0.35;for(let k=0;k<=5;k++){const a=Math.PI*(0.14+0.72*k/5);g.beginPath();g.moveTo(wx+Math.cos(a)*13.5,wy-3-Math.sin(a)*6.7);g.lineTo(wx,wy+7);g.stroke();}g.fillStyle='#2a2a30';g.beginPath();g.ellipse(wx,wy+9,1.5,2.4,0,0,7);g.fill();g.fillStyle='#e8c88a';g.beginPath();g.arc(wx,wy+6.4,1,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.85)';[[wx-17,wy+8],[wx+15,wy+2]].forEach(([cx,cy])=>{for(let k=0;k<3;k++){g.beginPath();g.arc(cx+k*2.8,cy-(k===1?1.2:0),2.3,0,7);g.fill();}});
    g.strokeStyle=woodD;g.lineWidth=2;g.strokeRect(wx-18,wy-14,36,28);},{clip:[[-3.8,4.6],[3.8,4.6],[3.8,ze+0.4],[0,zr],[-3.8,ze+0.4]],dark:0});
  for(const sx of[-1,1]){const p0=I(sx*4.0,2.68,zs(4.0)),p1=I(0,2.68,zr+0.08);FK.ln(g,p0,p1,woodD,S*0.2);FK.ln(g,[p0[0],p0[1]-S*0.14],[p1[0],p1[1]-S*0.14],snow,S*0.1);}
  /* crossed skis over the door, firewood, snow piles, lantern */
  {const a=I(0,3.75,3.7);FK.ln(g,[a[0]-S*0.8,a[1]+S*0.2],[a[0]+S*0.8,a[1]-S*1.0],'#c0392b',S*0.12);FK.ln(g,[a[0]-S*0.8,a[1]-S*1.0],[a[0]+S*0.8,a[1]+S*0.2],'#2a5fa8',S*0.12);}
  for(let row=0;row<3;row++)for(let k=0;k<7;k++)FK.ell(g,I(4.0,2.2-k*0.36,0.6+0.3+row*0.3),S*0.13,S*0.12,k%2?'#c9a066':'#b98a55');FK.poly(g,[I(3.95,-0.4,0.6),I(3.95,2.4,0.6),I(3.95,2.4,1.9),I(3.95,-0.4,1.9)].slice(0,0),snow);
  [[-4.2,3.8,1.3],[4.0,4.4,1.0],[-1.6,5.0,0.8],[2.6,5.1,0.9]].forEach(([X,Y,s])=>{const p=I(X,Y,0);g.fillStyle=snow;g.beginPath();g.ellipse(p[0],p[1],S*s*1.3,S*s*0.55,0,Math.PI,0);g.fill();g.fillStyle=snowD;g.beginPath();g.ellipse(p[0],p[1],S*s*1.3,S*s*0.28,0,0,Math.PI);g.fill();});
  {const p=I(-3.4,4.2,2.0);FK.ln(g,I(-3.4,4.2,0),p,'#4a2f1a',S*0.1);FB.glow(g,[p[0],p[1]-S*0.3],S*1.3,'rgba(255,200,110,.5)');FK.poly(g,[[p[0]-S*0.2,p[1]-S*0.5],[p[0]+S*0.2,p[1]-S*0.5],[p[0]+S*0.15,p[1]+S*0.1],[p[0]-S*0.15,p[1]+S*0.1]],'#ffe29a','#2a1c10',S*0.05);}
};
/* ====================== 11. CLASSIC: the Aeroplane Pavilion (county-fair exposition hall: painted false front, scalloped awning, bulbs, a biplane on the roof) ====================== */
/* ====================== ROME: the Pantheon (granite portico, pediment, rotunda, coffered dome with oculus) ====================== */
FT_SKIN.rome=function(g,I,S,o){const r=mulberry(151),mar='#efe8d6',marD='#cfc6ae',brk='#c79a76',brkD='#a47652',gran='#8f8d89',lead='#aeb0b0';
  const RX=0,RY=-1.0,RR=3.4;
  /* rotunda drum */
  FB.cyl(g,I,S,RX,RY,RR,0,3.3,brk,null);
  {const c0=I(RX,RY,0),rx=0.99*RR*S,ry=0.495*RR*S;[0.9,1.9,2.9].forEach((z,i)=>{const c=I(RX,RY,z);g.strokeStyle=i===2?'rgba(240,225,200,.7)':'rgba(70,36,18,.38)';g.lineWidth=S*(i===2?0.09:0.05);g.beginPath();g.ellipse(c[0],c[1],rx,ry,0,0,Math.PI);g.stroke();});
   for(let k=0;k<=18;k++){const a=Math.PI*k/18,dx=-Math.cos(a)*rx,dy=Math.sin(a)*ry;if(k%3===0){const b=[c0[0]+dx,c0[1]+dy],t=[b[0],b[1]-3.3*S];g.strokeStyle='rgba(70,36,18,.16)';g.lineWidth=S*0.04;g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(t[0],t[1]);g.stroke();}}
   /* relieving arches on the drum face */
   for(let k=1;k<=5;k++){const a=Math.PI*k/6,dx=-Math.cos(a)*rx*0.995,dy=Math.sin(a)*ry*0.995,b=[c0[0]+dx,c0[1]+dy+0],w=S*0.34*Math.sin(a)*0.9+S*0.08;g.fillStyle='rgba(60,30,16,.5)';g.beginPath();g.moveTo(b[0]-w,b[1]-S*0.95);g.lineTo(b[0]-w,b[1]-S*2.2);g.arc(b[0],b[1]-S*2.2,w,Math.PI,0);g.lineTo(b[0]+w,b[1]-S*0.95);g.closePath();g.fill();}}
  /* stepped attic ring and the great dome */
  FB.cyl(g,I,S,RX,RY,RR,3.3,4.1,'#b8a58e',null);FB.cyl(g,I,S,RX,RY,RR*0.97,4.1,4.5,'#b2b0ac',null);
  const ap=FB.dome(g,I,S,RX,RY,RR*0.96,4.5,2.9,k=>k%2?'#b4b6b6':'#a4a7a8',18,'rgba(60,66,72,.35)');
  {const c=I(RX,RY,4.5),rx=0.99*RR*0.96*S,ry=0.495*RR*0.96*S;[0.4,0.7].forEach(f=>{g.strokeStyle='rgba(60,66,72,.28)';g.lineWidth=S*0.05;g.beginPath();g.ellipse(c[0],c[1]-3.3*S*(f<0.5?0.55:0.85)*0.78,rx*Math.sqrt(1-Math.pow(f<0.5?0.55:0.85,2))*0.98,ry*Math.sqrt(1-Math.pow(f<0.5?0.55:0.85,2))*0.98,0,0,Math.PI);g.stroke();});}
  if(ap){FB.glow(g,[ap[0],ap[1]-S*0.3],S*1.6,'rgba(255,248,220,.6)');FK.ell(g,[ap[0],ap[1]+S*0.05],S*0.62,S*0.3,'#8a6a3a');FK.ell(g,[ap[0],ap[1]+S*0.05],S*0.46,S*0.22,'#fff7d8');}
  /* portico: cella wall with bronze door, gabled roof, pediment */
  FK.box(g,I,-3.0,3.0,0.9,3.2,0,3.7,mar,mar,marD);
  FK.faceX(g,I,S,3.0,0.9,3.2,0,3.7,(g,W,H)=>{FT_TEX.stone(g,W,H,mar,6,6.5,'rgba(120,108,84,.35)');for(const f of[0.05,0.95]){g.fillStyle='#e4dcc4';g.fillRect(W*f-1.6,0,3.2,H);g.fillStyle='rgba(120,108,84,.35)';g.fillRect(W*f+1.6,0,0.6,H);}g.fillStyle=marD;g.fillRect(0,H-2,W,2);});
  FK.faceY(g,I,S,-3.0,3.0,3.2,0,3.7,(g,W,H)=>{FT_TEX.stone(g,W,H,mar,5,6.5,'rgba(120,108,84,.35)');const m=W/2;g.fillStyle='#4a3418';g.fillRect(m-9,0,18,27);g.fillStyle='#b88a3c';g.fillRect(m-7.6,0,15.2,25.6);g.fillStyle='#8a6428';g.fillRect(m-0.6,0,1.2,25.6);g.fillStyle='rgba(255,230,150,.5)';g.fillRect(m-6.6,2,5,22);g.fillStyle=marD;g.fillRect(m-11,27,22,2);},{dark:0.1});
  /* granite columns with Corinthian capitals: back row first, then the front row */
  const col=(x,y)=>{FK.box(g,I,x-0.34,x+0.34,y-0.34,y+0.34,0,0.2,'#f2ecda',mar,marD);FB.cyl(g,I,S,x,y,0.27,0.2,3.3,gran,null);FK.box(g,I,x-0.3,x+0.3,y-0.3,y+0.3,3.3,3.66,'#f6f0de','#e8e0c8',marD);  FK.box(g,I,-3.25,3.25,0.9,4.7,3.7,4.3,'#f4eeda','#ebe3cc',marD);
  FK.faceX(g,I,S,3.25,0.9,4.7,3.7,4.3,(g,W,H)=>{g.fillStyle='#ebe3cc';g.fillRect(0,0,W,H);g.fillStyle=marD;g.fillRect(0,H-1.6,W,1.6);g.fillStyle='#d8cfb4';g.fillRect(0,H*0.3,W,H*0.35);g.fillStyle='rgba(120,108,84,.4)';for(let x=1;x<W;x+=3)g.fillRect(x,H-3.6,1,1.6);});
  FB.slopeRight(g,I,0,-3.3,0.8,4.66,5.8,4.25,5,12,(i,j)=>({fill:FK.sh(lead,-0.12+((i*3+j*5)%7-3)*0.022+(j%2?0.02:-0.02)),stroke:'rgba(40,46,52,.3)',lw:0.5}));
  FB.slopeRight(g,I,0,3.3,0.8,4.66,5.8,4.25,5,12,(i,j)=>({fill:FK.sh(lead,((i*3+j*5)%7-3)*0.022+(j%2?0.02:-0.02)),stroke:'rgba(40,46,52,.3)',lw:0.5}));
  FK.faceY(g,I,S,-3.25,3.25,4.7,3.7,5.8,(g,W,H)=>{g.fillStyle='#f1ead6';g.fillRect(0,0,W,H);g.fillStyle=marD;g.fillRect(0,0,W,2.2);g.fillStyle='#e0d6bc';g.fillRect(0,2.2,W,3.8);g.fillStyle='rgba(120,108,84,.4)';for(let x=1;x<W;x+=3)g.fillRect(x,3,1,2.4);},{clip:[[-3.25,3.7],[3.25,3.7],[3.25,4.3],[0,5.8],[-3.25,4.3]],dark:0});
  FK.faceY(g,I,S,-3.0,3.0,4.72,4.3,5.5,(g,W,H)=>{g.fillStyle='#d6cdb4';g.fillRect(0,0,W,H);g.fillStyle='#b8ac8c';const m=W/2;for(let k=-6;k<=6;k++){g.beginPath();g.arc(m+k*4.2,5+Math.abs(k)*0.2,1.4,0,7);g.fill();}g.fillStyle='#8a7e60';g.fillRect(m-6,2,12,1.6);},{clip:[[-2.6,4.35],[2.6,4.35],[0,5.45]],dark:0});
  FK.ln(g,I(-3.3,4.78,4.22),I(0,4.78,5.86),'#f6f0de',S*0.2);FK.ln(g,I(0,4.78,5.86),I(3.3,4.78,4.22),'#f6f0de',S*0.2);FK.ln(g,I(-3.3,4.78,4.12),I(0,4.78,5.76),'#c8bea4',S*0.05);FK.ln(g,I(0,4.78,5.76),I(3.3,4.78,4.12),'#c8bea4',S*0.05);
};
  [-2.8,-2.0,2.0,2.8].forEach(x=>col(x,3.65));
  for(let k=0;k<8;k++)col(-2.8+k*0.8,4.35);
};


FT_SKIN.alpine=function(g,I,S,o){const r=mulberry(111),wood='#7a4e2a',woodD='#4a2f1a',plaster='#efe6d4',snow='#f6f9fc',snowD='#d2e0ec',stone='#8d8f96';
  /* stone footing, plastered ground floor, timber upper floor */
  FK.box(g,I,-3.9,3.9,-3.6,2.6,0,0.6,'#a2a4aa',stone,'#6a6c72');FK.faceY(g,I,S,-3.9,3.9,2.6,0,0.6,(g,W,H)=>FT_TEX.stone(g,W,H,stone,2,4.6),{dark:0});FK.faceX(g,I,S,3.9,-3.6,2.6,0,0.6,(g,W,H)=>FT_TEX.stone(g,W,H,stone,3,4.6));
  FK.box(g,I,-3.7,3.7,-3.4,2.4,0.6,2.8,'#f6eedd',plaster,'#d0c6ae');FK.box(g,I,-3.8,3.8,-3.5,2.5,2.8,5.0,'#a8764a',wood,woodD);
  const shut=(g,x,y,i)=>{g.fillStyle='#2a1c10';g.fillRect(x-1,y-1,10,13);g.fillStyle='#ffe29a';g.fillRect(x,y,8,11);g.strokeStyle=woodD;g.lineWidth=0.8;g.beginPath();g.moveTo(x+4,y);g.lineTo(x+4,y+11);g.moveTo(x,y+5);g.lineTo(x+8,y+5);g.stroke();[x-4.6,x+8.4].forEach((sx,k)=>{g.fillStyle='#b5362b';g.fillRect(sx,y,4.2,11);g.fillStyle='#f8f4ea';for(let q=0;q<3;q++)g.fillRect(sx,y+1.4+q*3.6,4.2,1.4);});g.fillStyle='#6a4a2a';g.fillRect(x-1.4,y-2.6,11,2.6);for(let q=0;q<5;q++){g.fillStyle=q%2?'#e03a2a':'#f08aa0';g.beginPath();g.arc(x+q*2,y-3.2,1.3,0,7);g.fill();}};
  FK.faceX(g,I,S,3.7,-3.4,2.4,0.6,2.8,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,3);[W*0.18,W*0.5,W*0.82].forEach(x=>shut(g,x-4,8,0));g.fillStyle='rgba(120,100,70,.4)';g.fillRect(0,0,W,2);});
  FK.faceX(g,I,S,3.8,-3.5,2.5,2.8,5.0,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,5,4.2,'rgba(20,10,4,.5)');[W*0.2,W*0.5,W*0.8].forEach(x=>shut(g,x-4,6,1));g.fillStyle=woodD;g.fillRect(0,H-3,W,3);});
  FK.faceY(g,I,S,-3.7,3.7,2.4,0.6,2.8,(g,W,H)=>{FT_TEX.stucco(g,W,H,plaster,5);const m=W/2;g.fillStyle='#2a1c10';g.beginPath();g.moveTo(m-9,0);g.lineTo(m-9,8);g.arc(m,8,9,Math.PI,0,true);g.lineTo(m+9,0);g.fill();const gr=g.createLinearGradient(0,0,0,18);gr.addColorStop(0,'#e8a850');gr.addColorStop(1,'#ffe0a0');g.fillStyle=gr;g.beginPath();g.moveTo(m-7.4,0);g.lineTo(m-7.4,8);g.arc(m,8,7.4,Math.PI,0,true);g.lineTo(m+7.4,0);g.fill();g.fillStyle='#6a4a2a';g.fillRect(m-0.5,0,1,15.4);g.fillRect(m-7.4,6,14.8,1);g.strokeStyle='#b5362b';g.lineWidth=1.8;g.beginPath();g.moveTo(m-10,0);g.lineTo(m-10,8);g.arc(m,8,10,Math.PI,0,true);g.lineTo(m+10,0);g.stroke();[W*0.14,W*0.86].forEach(x=>shut(g,x-4,6,0));},{dark:0});
  /* ---- the broad low roof, rebuilt: dark shingles under a thick scalloped snow blanket, weighted with stones, icicles on the eaves, flush at the gable ---- */
  const ze=5.0,zr=8.2,SL=(zr-ze)/3.8,zs=X=>zr-SL*Math.abs(X),zEave=zs(4.7);
  const shingle=(i,j)=>({fill:FK.sh('#5a4332',((i*3+j*2)%5-2)*0.03+(i%2?0.04:-0.02)),stroke:'rgba(10,6,2,.32)',lw:0.5});
  const QL=FB.slopeRight(g,I,0,-4.7,-4.2,2.58,zr,zEave,8,20,shingle);
  const QR=FB.slopeRight(g,I,0,4.7,-4.2,2.58,zr,zEave,8,20,shingle);
  const blanket=(Q,shade)=>{const edge=u=>0.66+0.05*Math.sin(u*23)+0.04*Math.sin(u*9+1);const pts=[];for(let k=0;k<=40;k++)pts.push(Q(k/40,0));for(let k=40;k>=0;k--){const u=k/40;pts.push(Q(u,edge(u)));}
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=FK.sh(snow,shade);g.fill();g.strokeStyle='rgba(150,180,210,.6)';g.lineWidth=S*0.05;g.stroke();
    /* shaded underside of the drift edge */g.beginPath();for(let k=0;k<=40;k++){const u=k/40,q=Q(u,edge(u));k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);}for(let k=40;k>=0;k--){const u=k/40,q=Q(u,edge(u)+0.035);g.lineTo(q[0],q[1]);}g.closePath();g.fillStyle='rgba(176,204,226,.9)';g.fill();
    /* weighting stones */for(let row=0;row<2;row++)for(let k=0;k<9;k++){const u=(k+0.5+(row?0.5:0))/9.5,v=0.22+row*0.2,q=Q(Math.min(0.98,u),v);FK.ell(g,q,S*0.2,S*0.14,'#9a9ca2','#5e6068',S*0.03);FK.ell(g,[q[0]-S*0.04,q[1]-S*0.04],S*0.1,S*0.06,'#b8bac0');}
    /* icicles under the eave */for(let k=0;k<26;k++){const u=(k+0.5)/26,q=Q(u,1.0),len=S*(0.22+((k*7)%5)*0.1);FK.poly(g,[[q[0]-S*0.07,q[1]],[q[0]+S*0.07,q[1]],[q[0],q[1]+len]],'rgba(214,236,250,.95)','rgba(120,160,190,.5)',S*0.02);}};
  blanket(QL,-0.07);blanket(QR,0);
  FK.ln(g,I(0,-4.2,zr+0.03),I(0,2.58,zr+0.03),snow,S*0.2);
  /* stone chimney sitting properly on the right slope, with a snow cap and a curl of smoke */
  {const cx0=1.8,cx1=2.8,cy0=-2.6,cy1=-1.6,top=9.2;FK.faceY(g,I,S,cx0,cx1,cy1,zs(cx1),top,(g,W,H)=>FT_TEX.stone(g,W,H,stone,6,4.2),{dark:0,clip:[[cx0,zs(cx0)],[cx1,zs(cx1)],[cx1,top],[cx0,top]]});FK.faceX(g,I,S,cx1,cy0,cy1,zs(cx1),top,(g,W,H)=>FT_TEX.stone(g,W,H,stone,7,4.2));
   FK.box(g,I,cx0-0.12,cx1+0.12,cy0-0.12,cy1+0.12,top,top+0.22,snow,snowD,'#b6c6d6');const p=I((cx0+cx1)/2,(cy0+cy1)/2,top+0.4);g.save();g.globalAlpha=0.3;[[0,0,0.45],[S*0.3,-S*0.7,0.6],[S*0.7,-S*1.5,0.78]].forEach(([dx,dy,rr])=>FK.ell(g,[p[0]+dx,p[1]+dy],S*rr,S*rr*0.7,'#dfe6ee'));g.restore();}
  /* ---- the front: timber upper floor and the gable in ONE face, so nothing is left blank ---- */
  FK.faceY(g,I,S,-3.8,3.8,2.52,2.8,zr,(g,W,H)=>{FT_TEX.planks(g,W,H,wood,7,4.2,'rgba(20,10,4,.5)');const m=W/2,fl=(ze-2.8)*10;
    g.fillStyle=woodD;g.fillRect(0,0,W,2.4);g.fillRect(0,fl-2.2,W,2.2);g.fillRect(0,0,2.6,fl);g.fillRect(W-2.6,0,2.6,fl);g.fillRect(m-12,0,1.6,fl);g.fillRect(m+10.4,0,1.6,fl);
    [W*0.15,W*0.85].forEach(x=>shut(g,x-4,6,1));
    /* glazed balcony door in the centre */g.fillStyle='#2a1c10';g.fillRect(m-8.6,2.4,17.2,17);g.fillStyle='#ffe29a';g.fillRect(m-7.4,3.4,14.8,15);g.strokeStyle=woodD;g.lineWidth=0.9;g.beginPath();g.moveTo(m,3.4);g.lineTo(m,18.4);g.moveTo(m-7.4,10.9);g.lineTo(m+7.4,10.9);g.stroke();g.fillStyle='#b5362b';g.fillRect(m-11.8,3,3,16);g.fillRect(m+8.8,3,3,16);
    /* the gable roundel: a sky with a striped paraglider wing */const cy=33,cr=10.4;g.fillStyle=woodD;g.beginPath();g.arc(m,cy,cr+2,0,7);g.fill();g.fillStyle='#8ec8f0';g.beginPath();g.arc(m,cy,cr,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';[[m-6.6,cy-6],[m+5.4,cy-4.6]].forEach(([cx,cyy])=>{for(let k=0;k<3;k++){g.beginPath();g.arc(cx+k*2.2,cyy-(k===1?0.9:0),1.7,0,7);g.fill();}});
    const cols=['#d9342b','#f8f4ea','#2a5fa8','#f2c230'];g.lineCap='butt';for(let k=0;k<10;k++){g.strokeStyle=cols[k%4];g.lineWidth=3.2;g.beginPath();g.ellipse(m,cy+0.6,8.4,5.2,0,Math.PI*(0.1+0.08*k),Math.PI*(0.1+0.08*(k+1))+0.02);g.stroke();}
    g.strokeStyle='#33405a';g.lineWidth=0.5;[-7.6,-3.8,0,3.8,7.6].forEach(dx=>{g.beginPath();g.moveTo(m+dx*1.04,cy+0.6+5.2*Math.sqrt(Math.max(0,1-(dx/8.4)*(dx/8.4))));g.lineTo(m,cy-5.2);g.stroke();});g.fillStyle='#33405a';g.beginPath();g.arc(m,cy-5.8,0.9,0,7);g.fill();g.fillRect(m-0.5,cy-8.4,1,2.6);},{clip:[[-3.8,2.8],[3.8,2.8],[3.8,ze],[0,zr],[-3.8,ze]],dark:0});
  for(const sx of[-1,1]){const p0=I(sx*4.0,2.68,zs(4.0)),p1=I(0,2.68,zr+0.08);FK.ln(g,p0,p1,woodD,S*0.2);FK.ln(g,[p0[0],p0[1]-S*0.14],[p1[0],p1[1]-S*0.14],snow,S*0.1);}
  /* carved balcony in front of the upper floor (drawn after the face so it sits in front) */
  FK.box(g,I,-3.8,3.8,2.5,3.6,2.72,2.88,'#a8764a','#8a5a30','#6a4020');for(let k=0;k<=14;k++){const X=-3.6+k*0.514;FK.ln(g,I(X,3.55,2.88),I(X,3.55,3.5),woodD,S*0.07);}FK.ln(g,I(-3.8,3.6,3.5),I(3.8,3.6,3.5),woodD,S*0.12);FK.ln(g,I(3.8,2.5,3.5),I(3.8,3.6,3.5),woodD,S*0.12);
  FK.faceY(g,I,S,-3.7,3.7,3.6,2.9,3.5,(g,W,H)=>{for(let k=0;k<14;k++){const x=2+k*5.2;g.fillStyle='#e03a2a';g.beginPath();g.moveTo(x+2.6,H*0.3);g.bezierCurveTo(x-0.4,H*0.6,x+1.2,H*0.86,x+2.6,H*0.7);g.bezierCurveTo(x+4,H*0.86,x+5.6,H*0.6,x+2.6,H*0.3);g.fill();}},{dark:0});
  [-3.7,3.7].forEach(X=>FK.ln(g,I(X,3.55,0.6),I(X,3.55,2.72),woodD,S*0.18));
  /* crossed skis over the door, firewood, snow piles, lantern */
  for(let row=0;row<3;row++)for(let k=0;k<7;k++)FK.ell(g,I(4.0,2.2-k*0.36,0.6+0.3+row*0.3),S*0.13,S*0.12,k%2?'#c9a066':'#b98a55');FK.poly(g,[I(3.95,-0.4,0.6),I(3.95,2.4,0.6),I(3.95,2.4,1.9),I(3.95,-0.4,1.9)].slice(0,0),snow);
  [[-4.2,3.8,1.3],[4.0,4.4,1.0],[-1.6,5.0,0.8],[2.6,5.1,0.9]].forEach(([X,Y,s])=>{const p=I(X,Y,0);g.fillStyle=snow;g.beginPath();g.ellipse(p[0],p[1],S*s*1.3,S*s*0.55,0,Math.PI,0);g.fill();g.fillStyle=snowD;g.beginPath();g.ellipse(p[0],p[1],S*s*1.3,S*s*0.28,0,0,Math.PI);g.fill();});
  {const p=I(-3.4,4.2,2.0);FK.ln(g,I(-3.4,4.2,0),p,'#4a2f1a',S*0.1);FB.glow(g,[p[0],p[1]-S*0.3],S*1.3,'rgba(255,200,110,.5)');FK.poly(g,[[p[0]-S*0.2,p[1]-S*0.5],[p[0]+S*0.2,p[1]-S*0.5],[p[0]+S*0.15,p[1]+S*0.1],[p[0]-S*0.15,p[1]+S*0.1]],'#ffe29a','#2a1c10',S*0.05);}
};
/* ====================== 11. CLASSIC: the Aeroplane Pavilion (county-fair exposition hall: painted false front, scalloped awning, bulbs, a biplane on the roof) ====================== */
/* ====================== NORDIC: the Hall of the Allfather (Viking longhall: shingled steep roof, carved gable portal, dragon-head crown, shield row, two heroic statues out front) ====================== */
FT_SKIN.nordic=function(g,I,S,o){const r=mulberry(101),tar='#4a3626',plank='#7a5a3c',plankD='#5a4029',shg='#4c3b2f',tip='#94765a',red='#a83a2a',gold='#d8a830',blu='#2a5a9a',cream='#e8dcc0',stone='#9a9ca2',stoneD='#6e7078';
  const sc=[red,gold,blu,cream];
  /* ---- the longhall: tarred plank walls with a carved frieze and a row of round shields ---- */
  const X0=-3.2,X1=3.2,Yb=-4.2,Yf=2.0,ZW=1.9;
  FK.box(g,I,X0,X1,Yb,Yf,0,ZW,'#8a6a4c',plank,tar);
  const wall=(g,W,H,seed)=>{FT_TEX.planks(g,W,H,'#6c4e36',seed,3.2,'rgba(10,6,4,.6)');g.fillStyle=red;g.fillRect(0,H-3.2,W,3.2);g.strokeStyle=cream;g.lineWidth=0.7;for(let x=1.4;x<W;x+=3.6){g.beginPath();g.moveTo(x,H-3);g.lineTo(x+1.2,H-0.8);g.lineTo(x+2.4,H-3);g.stroke();}g.fillStyle='#2c1f14';for(let x=0;x<=W;x+=Math.max(8,W/Math.round(W/9))){g.fillRect(Math.min(x,W-1.6),0,1.6,H-3.2);}};
  FK.faceX(g,I,S,X1,Yb,Yf,0,ZW,(g,W,H)=>{wall(g,W,H,3);for(let k=0;k<11;k++){const x=3+k*(W-6)/10,y=H*0.5-0.5;g.fillStyle=sc[k%4];g.beginPath();g.arc(x,y,2.9,0,7);g.fill();g.strokeStyle='#2a2a30';g.lineWidth=0.7;g.stroke();g.fillStyle=sc[(k+2)%4];g.beginPath();g.arc(x,y,1.2,0,7);g.fill();g.fillStyle='#c8c8d0';g.beginPath();g.arc(x,y,0.5,0,7);g.fill();}});
  /* ---- steep shingled roof, both slopes, with broad eaves; flush at the gable ---- */
  const ze=ZW,zr=5.7,SL=(zr-ze)/3.2,zE=zr-SL*3.75;
  const shFn=d=>(i,j)=>({fill:FK.sh(shg,d+(i%2?0.09:0)+((j*3+i)%5-2)*0.018),stroke:'rgba(0,0,0,.45)',lw:0.5});
  FB.slopeRight(g,I,0,-3.75,Yb-0.3,Yf+0.04,zr,zE,9,22,shFn(-0.14));
  FB.slopeRight(g,I,0,3.75,Yb-0.3,Yf+0.04,zr,zE,9,22,shFn(0));
  FK.ln(g,I(0,Yb-0.3,zr+0.03),I(0,Yf+0.04,zr+0.03),tar,S*0.17);
  FK.ln(g,I(3.75,Yb-0.3,zE),I(3.75,Yf+0.04,zE),'#2c1f14',S*0.09);
  /* smoke louver on the ridge */
  {const lx0=-0.5,lx1=0.5,ly0=-2.2,ly1=-0.8,lz0=zr-0.05,lz1=zr+0.6;FK.box(g,I,lx0,lx1,ly0,ly1,lz0,lz1,'#6a5240','#5a4230',tar);FK.faceX(g,I,S,lx1,ly0,ly1,lz0,lz1,(g,W,H)=>{g.fillStyle='#2c1f14';g.fillRect(0,0,W,H);for(let k=0;k<5;k++){g.fillStyle='#8a6a48';g.fillRect(1+k*2.6,1.2,1.4,H-2.4);}});FK.faceY(g,I,S,lx0,lx1,ly1,lz0,lz1,(g,W,H)=>{g.fillStyle='#2c1f14';g.fillRect(0,0,W,H);for(let k=0;k<3;k++){g.fillStyle='#8a6a48';g.fillRect(1.2+k*2.6,1.2,1.4,H-2.4);}},{dark:0});FK.box(g,I,lx0-0.18,lx1+0.18,ly0-0.18,ly1+0.18,lz1,lz1+0.16,shg,tip,tar);
   const p=I(0,-1.5,lz1+0.3);g.save();g.globalAlpha=0.3;[[0,0,0.5],[S*0.25,-S*0.7,0.65],[S*0.6,-S*1.5,0.8]].forEach(([dx,dy,rr])=>FK.ell(g,[p[0]+dx,p[1]+dy],S*rr,S*rr*0.7,'#d8d8dc'));g.restore();}
  /* ---- gable end: carved plank wall, shield, rune-carved portal ---- */
  FK.faceY(g,I,S,X0,X1,Yf+0.02,0,zr,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6c4e36',5,3.2,'rgba(10,6,4,.6)');const m=W/2,ch=ZW*10;
    g.fillStyle='#2c1f14';g.fillRect(0,0,2.4,ch);g.fillRect(W-2.4,0,2.4,ch);g.fillStyle=red;g.fillRect(0,ch-3.2,W,3.2);g.strokeStyle=cream;g.lineWidth=0.7;for(let x=1.4;x<W;x+=3.6){g.beginPath();g.moveTo(x,ch-3);g.lineTo(x+1.2,ch-0.8);g.lineTo(x+2.4,ch-3);g.stroke();}
    /* the portal: tall carved double door in a knotwork frame */const dw=19,dh=17;g.fillStyle='#1c120a';g.fillRect(m-dw/2-3.4,0,dw+6.8,dh+4.6);g.fillStyle='#a83a2a';g.fillRect(m-dw/2-2.4,0,2.4,dh+3.6);g.fillRect(m+dw/2,0,2.4,dh+3.6);g.fillRect(m-dw/2-2.4,dh,dw+4.8,3.6);
    g.strokeStyle=gold;g.lineWidth=0.7;for(const sx of[m-dw/2-1.2,m+dw/2+1.2]){g.beginPath();for(let y=1;y<dh+3;y+=0.5){const x=sx+Math.sin(y*1.1)*0.7;if(y<1.5)g.moveTo(x,y);else g.lineTo(x,y);}g.stroke();}g.beginPath();for(let x=m-dw/2-2;x<m+dw/2+2;x+=0.5){const y=dh+1.8+Math.sin(x*1.1)*0.8;if(x<m-dw/2-1.5)g.moveTo(x,y);else g.lineTo(x,y);}g.stroke();
    g.fillStyle='#4a3020';g.fillRect(m-dw/2,0,dw,dh);g.fillStyle='#6a4a2c';g.fillRect(m-dw/2+0.6,0,dw/2-0.9,dh-0.6);g.fillRect(m+0.3,0,dw/2-0.9,dh-0.6);g.strokeStyle='#2a1a10';g.lineWidth=0.5;for(let k=1;k<6;k++){g.beginPath();g.moveTo(m-dw/2+k*1.2,0);g.lineTo(m-dw/2+k*1.2,dh-0.6);g.moveTo(m+0.3+k*1.2,0);g.lineTo(m+0.3+k*1.2,dh-0.6);g.stroke();}g.fillStyle='#2a2a30';g.fillRect(m-dw/2+0.6,4,dw-1.2,0.9);g.fillRect(m-dw/2+0.6,10,dw-1.2,0.9);g.fillStyle=gold;g.beginPath();g.arc(m-1.4,7,0.7,0,7);g.arc(m+1.4,7,0.7,0,7);g.fill();
    /* round shield with a cross-boss above the portal */const sy=ch+11,sr=7;g.fillStyle='#1c120a';g.beginPath();g.arc(m,sy,sr+1.2,0,7);g.fill();for(let k=0;k<8;k++){g.fillStyle=k%2?red:cream;g.beginPath();g.moveTo(m,sy);g.arc(m,sy,sr,k*Math.PI/4,(k+1)*Math.PI/4);g.closePath();g.fill();}g.fillStyle=gold;g.beginPath();g.arc(m,sy,1.8,0,7);g.fill();g.strokeStyle='#2a2a30';g.lineWidth=0.6;g.beginPath();g.arc(m,sy,sr,0,7);g.stroke();
    /* carved cross-timbers in the gable */g.strokeStyle='#2c1f14';g.lineWidth=1.2;g.beginPath();g.moveTo(8,ch+1);g.lineTo(m-12,ch+16);g.moveTo(W-8,ch+1);g.lineTo(m+12,ch+16);g.stroke();},{clip:[[X0,0],[X1,0],[X1,ze],[0,zr],[X0,ze]],dark:0});
  /* carved rake boards */
  for(const sx of[-1,1]){const p0=I(sx*3.45,Yf+0.12,zr-SL*3.45),p1=I(0,Yf+0.12,zr+0.12);FK.ln(g,p0,p1,'#2c1f14',S*0.2);for(let k=0;k<12;k++){const t=(k+0.5)/12;FK.ell(g,[p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t],S*0.05,S*0.05,gold);}}
  /* braziers beside the portal */
  [-1.7,1.7].forEach(X=>{const b=I(X,Yf+0.7,0),t=I(X,Yf+0.7,0.9);FK.ln(g,b,t,'#2a2a30',S*0.14);FK.ell(g,[t[0],t[1]],S*0.3,S*0.15,'#3a3a40');FB.glow(g,[t[0],t[1]-S*0.3],S*1.1,'rgba(255,170,80,.45)');FK.poly(g,[[t[0]-S*0.2,t[1]],[t[0]+S*0.2,t[1]],[t[0],t[1]-S*0.75]],'#f08a24');FK.poly(g,[[t[0]-S*0.1,t[1]],[t[0]+S*0.1,t[1]],[t[0],t[1]-S*0.45]],'#ffd870');});
  /* ---- two heroic statues on stone plinths flanking the approach ---- */
  const statue=(X,Y,kind)=>{FK.box(g,I,X-0.62,X+0.62,Y-0.62,Y+0.62,0,1.0,'#b2b4b8',stone,stoneD);FK.box(g,I,X-0.72,X+0.72,Y-0.72,Y+0.72,0,0.22,'#b8babe','#a2a4a8',stoneD);
    const b=I(X,Y,1.0),u=S,P=(x,y)=>[b[0]+x*u,b[1]-y*u];const stn=stone,sd=FK.sh(stone,-0.3),sl=FK.sh(stone,0.2),cl=kind?FK.sh(blu,-0.15):FK.sh(red,-0.15);
    const poly=(pts,c,st)=>FK.poly(g,pts.map(([x,y])=>P(x,y)),c,st||'rgba(0,0,0,.35)',u*0.03);
    /* cloak behind */poly([[-0.62,2.35],[0.62,2.35],[0.95,0.1],[-0.95,0.1]],cl);
    /* legs/tunic */poly([[-0.5,1.35],[0.5,1.35],[0.48,0],[0.04,0],[0,0.6],[-0.04,0],[-0.48,0]],sd);
    /* torso */poly([[-0.52,1.3],[0.52,1.3],[0.74,2.4],[-0.74,2.4]],stn);poly([[0.05,1.3],[0.52,1.3],[0.74,2.4],[0.05,2.4]],sd,'rgba(0,0,0,0)');
    FK.ln(g,P(-0.52,1.35),P(0.52,1.35),gold,u*0.1);
    /* head, helm, beard */const hc=P(0,2.85);FK.ell(g,hc,u*0.34,u*0.36,sl,'rgba(0,0,0,.3)',u*0.03);poly([[-0.2,2.7],[0.2,2.7],[0.27,2.15],[0,1.95],[-0.27,2.15]],FK.sh(stone,-0.08));
    g.save();g.beginPath();g.arc(hc[0],hc[1]-u*0.04,u*0.38,Math.PI,0);g.closePath();g.fillStyle=kind?'#6a5a3a':'#4a4a52';g.fill();g.restore();FK.ln(g,P(0,3.2),P(0,2.75),'#3a3a42',u*0.08);FK.ln(g,P(-0.38,2.95),P(0.38,2.95),gold,u*0.07);
    /* arms + props */
    if(!kind){/* Thor: round shield on the left arm, hammer raised on the right */FK.ln(g,P(0.66,2.3),P(1.1,3.0),sd,u*0.28);FK.ln(g,P(1.1,3.0),P(1.0,3.7),'#6a4a2a',u*0.1);poly([[0.72,3.6],[1.32,3.6],[1.32,4.1],[0.72,4.1]],'#5a5c64');FK.ln(g,P(-0.62,2.2),P(-0.9,1.7),sd,u*0.26);}
    else{/* Odin: long spear in the right hand, shield left, a raven on the shoulder */FK.ln(g,P(0.66,2.3),P(1.0,1.8),sd,u*0.28);FK.ln(g,P(1.05,0.0),P(1.05,4.6),'#6a4a2a',u*0.1);poly([[0.85,4.6],[1.05,5.1],[1.25,4.6],[1.05,4.35]],'#5a5c64');FK.ln(g,P(-0.62,2.2),P(-0.9,1.7),sd,u*0.26);FK.ell(g,P(-0.55,2.75),u*0.22,u*0.12,'#1a1a20');poly([[-0.72,2.76],[-0.92,2.7],[-0.72,2.68]],gold);}
    const sh=P(-0.95,1.55);FK.ell(g,sh,u*0.58,u*0.58,kind?cream:gold,'rgba(0,0,0,.4)',u*0.04);FK.ell(g,sh,u*0.46,u*0.46,kind?red:blu);FK.ell(g,sh,u*0.16,u*0.16,stone);};
  statue(-2.7,3.4,0);statue(4.5,2.5,1);
};


/* ---- API: bake once per (theme, R, accent, name, scale), blit afterwards ---- */
/* ---- shared helpers used by the four newest skins ---- */
if(!FK.prism)FK.prism=function(g,I,poly,z0,z1,cT,cL,cR,stroke,courses){const n=poly.length,cx=poly.reduce((a,p)=>a+p[0],0)/n,cy=poly.reduce((a,p)=>a+p[1],0)/n,E=[];
  for(let i=0;i<n;i++){const a=poly[i],b=poly[(i+1)%n];let nx=b[1]-a[1],ny=-(b[0]-a[0]);const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(nx*(mx-cx)+ny*(my-cy)<0){nx=-nx;ny=-ny;}const m=Math.hypot(nx,ny)||1;nx/=m;ny/=m;if(nx+ny>0.02)E.push({a,b,nx,ny,k:mx+my});}
  E.sort((p,q)=>p.k-q.k);E.forEach(e=>{const t=Math.max(0,Math.min(1,0.5+(e.ny-e.nx)*0.5)),col=FK.mix(cR,cL,t);FK.poly(g,[I(e.a[0],e.a[1],z0),I(e.b[0],e.b[1],z0),I(e.b[0],e.b[1],z1),I(e.a[0],e.a[1],z1)],col,stroke,0.8);
    if(courses){for(let k=1;k<courses;k++){const z=z0+(z1-z0)*k/courses;FK.ln(g,I(e.a[0],e.a[1],z),I(e.b[0],e.b[1],z),'rgba(30,20,10,.22)',0.7);}}});
  FK.poly(g,poly.map(p=>I(p[0],p[1],z1)),cT,stroke,0.8);};
if(!FB.hip)FB.hip=function(g,I,b,t,zb,zt,cT,cL,cR,fn){const [x0,x1,y0,y1]=b,[u0,u1,v0,v1]=t;
  const fy=[I(x0,y1,zb),I(x1,y1,zb),I(u1,v1,zt),I(u0,v1,zt)],fx=[I(x1,y1,zb),I(x1,y0,zb),I(u1,v0,zt),I(u1,v1,zt)];
  FK.poly(g,fy,cL);if(fn)fn(g,fy,0);FK.poly(g,fx,cR);if(fn)fn(g,fx,1);if(u1>u0&&v1>v0)FK.poly(g,[I(u0,v0,zt),I(u1,v0,zt),I(u1,v1,zt),I(u0,v1,zt)],cT);};
if(!FB.bulbs)FB.bulbs=function(g,a,b,n,S,col,glowCol){for(let k=0;k<n;k++){const f=(k+0.5)/n,p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];if(glowCol)FB.glow(g,p,S*0.45,glowCol);FK.ell(g,p,S*0.08,S*0.08,col||'#fff6c0');}};

/* ====================== JURASSIC ISLAND: the Pteranodon Aviary (steel-lattice dome over a cliff-and-fern habitat, stone-and-timber visitor gate) ====================== */
FT_SKIN.jurassic=function(g,I,S,o){const stone='#8e8a78',stoneD='#6a6656',tim='#6a4a2c',timD='#46301c',amber='#f2a824',steel='#e8eef0',grn='#3d7a3c',grnL='#5ea04a',grnD='#2a5a2c';
  const r=mulberry(515),items=[];
  const bush=(X,Y,Z,s,seed,cols)=>{const rr=mulberry(seed);for(let k=0;k<10;k++){const p=I(X+(rr()-0.5)*s,Y+(rr()-0.5)*s,Z+rr()*s*0.5);FK.ell(g,p,S*s*(0.3+rr()*0.25),S*s*(0.24+rr()*0.16),cols[k%cols.length]);}};
  const fern=(X,Y,Z,s,seed)=>{const rr=mulberry(seed),b=I(X,Y,Z);for(let k=0;k<9;k++){const a=k/9*Math.PI*2,L=S*s*(0.7+rr()*0.5);g.strokeStyle=k%2?grnL:grn;g.lineWidth=S*0.09;g.lineCap='round';g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(b[0]+Math.cos(a)*L*0.6,b[1]-S*s*0.9,b[0]+Math.cos(a)*L,b[1]-S*s*0.15+Math.sin(a)*L*0.3);g.stroke();}};
  const ptero=(p,s,flap,col,dark)=>{const w=S*s,f=flap;g.save();g.translate(p[0],p[1]);FK.poly(g,[[0,0],[-w*1.1,-w*(0.15+0.45*f)],[-w*2.0,w*(0.05-0.2*f)],[-w*1.15,w*0.12],[-w*0.4,w*0.18]],dark);FK.poly(g,[[0,0],[w*1.1,-w*(0.15+0.45*f)],[w*2.0,w*(0.05-0.2*f)],[w*1.15,w*0.12],[w*0.4,w*0.18]],col);FK.ell(g,[0,w*0.08],w*0.34,w*0.2,col);FK.poly(g,[[w*0.2,-w*0.02],[w*0.95,w*0.05],[w*0.2,w*0.2]],col);FK.poly(g,[[-w*0.1,-w*0.1],[-w*0.75,-w*0.34],[-w*0.2,w*0.05]],dark);FK.ell(g,[w*0.3,w*0.04],w*0.04,w*0.04,'#ffd040');g.restore();};
  /* back jungle */
  /* stone base ring of the dome */
  const DX=-0.3,DY=-0.8,DR=3.6;
  FB.cyl(g,I,S,DX,DY,DR+0.15,0,0.9,stone,'#a39f8c');{const c=I(DX,DY,0.9),rx=0.99*(DR+0.15)*S,ry=0.495*(DR+0.15)*S;g.strokeStyle='rgba(40,36,24,.35)';g.lineWidth=S*0.04;for(let k=0;k<26;k++){const a=0.05+(Math.PI-0.1)*k/25,x=c[0]-Math.cos(a)*rx,y=c[1]+Math.sin(a)*ry;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+S*0.9);g.stroke();}[0.3,0.6].forEach(f=>{g.beginPath();g.ellipse(c[0],c[1]+S*0.9*f,rx,ry,0,0,Math.PI);g.stroke();});}
  /* habitat inside: cliff with waterfall, ferns, perched pteranodons */
  {const c0=I(DX-0.9,DY-1.0,0.9);FK.poly(g,[[c0[0]-S*1.5,c0[1]],[c0[0]-S*1.0,c0[1]-S*2.4],[c0[0]-S*0.2,c0[1]-S*3.0],[c0[0]+S*0.7,c0[1]-S*2.2],[c0[0]+S*1.4,c0[1]]],'#7e7a6a');FK.poly(g,[[c0[0]+S*0.2,c0[1]],[c0[0]+S*0.7,c0[1]-S*2.2],[c0[0]+S*1.4,c0[1]]],'#625e50');FK.poly(g,[[c0[0]-S*0.25,c0[1]-S*2.9],[c0[0]-S*0.05,c0[1]-S*2.9],[c0[0]+S*0.05,c0[1]],[c0[0]-S*0.3,c0[1]]],'rgba(170,225,245,.85)');FB.glow(g,[c0[0]-S*0.1,c0[1]],S*0.7,'rgba(200,240,255,.5)');}
  /* lattice dome */
  const apx=FB.dome(g,I,S,DX,DY,DR,0.9,3.9,k=>'rgba(170,215,205,.22)',20,'rgba(236,244,244,.95)');
  {const c=I(DX,DY,0.9);for(let k=1;k<=4;k++){const ph=k/5*Math.PI/2,rr=DR*Math.cos(ph),z=0.9+3.9*Math.sin(ph),cc=I(DX,DY,z),rx=0.99*rr*S,ry=0.495*rr*S;g.strokeStyle='rgba(236,244,244,.9)';g.lineWidth=S*0.05;g.beginPath();g.ellipse(cc[0],cc[1]+S*0.0,rx,ry,0,0,Math.PI);g.stroke();}g.strokeStyle='rgba(236,244,244,.95)';g.lineWidth=S*0.09;g.beginPath();g.ellipse(c[0],c[1],0.99*DR*S,0.495*DR*S,0,0,Math.PI);g.stroke();}
  FK.ln(g,apx,[apx[0],apx[1]-S*0.8],steel,S*0.07);FK.ell(g,[apx[0],apx[1]-S*0.85],S*0.1,S*0.1,'#ff5a4a');
  /* visitor gate: stone pylons, timber wings, glowing amber arch */
  {const x0=-2.6,x1=2.6,y0=2.2,y1=4.1;
   FK.box(g,I,x0,x1,y0,y1,0,1.9,'#a39f8c',stone,stoneD);
   FK.faceY(g,I,S,x0,x1,y1,0,1.9,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,5,5.5,'rgba(36,30,20,.5)');g.fillStyle=tim;g.fillRect(0,H*0.62,W,H*0.1);g.fillStyle=timD;for(let x=2;x<W;x+=6)g.fillRect(x,H*0.72,1.2,H*0.28);const m=W/2;g.fillStyle='#2a1a0c';g.fillRect(m-9,0,18,H*0.72);g.fillStyle='rgba(60,40,20,.3)';
     const gr=g.createLinearGradient(0,0,0,H*0.7);gr.addColorStop(0,'#ffd870');gr.addColorStop(1,'#b86a14');g.fillStyle=gr;g.fillRect(m-7.4,0,14.8,H*0.66);g.fillStyle=tim;g.fillRect(m-0.5,0,1,H*0.66);g.fillRect(m-7.4,H*0.3,14.8,0.8);[-1,1].forEach(s=>{g.fillStyle='#caa860';for(let k=0;k<4;k++){g.beginPath();g.arc(m+s*3.6,3+k*4.4,0.5,0,7);g.fill();}});},{dark:0});
   FK.faceX(g,I,S,x1,y0,y1,0,1.9,(g,W,H)=>{FT_TEX.stone(g,W,H,stoneD,6,5.5,'rgba(36,30,20,.5)');g.fillStyle=tim;g.fillRect(0,H*0.62,W,H*0.1);},{});
   const tl=(g,q)=>{g.save();g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();for(let k=1;k<9;k++){const a=[q[0][0]+(q[3][0]-q[0][0])*k/9,q[0][1]+(q[3][1]-q[0][1])*k/9],b=[q[1][0]+(q[2][0]-q[1][0])*k/9,q[1][1]+(q[2][1]-q[1][1])*k/9];FK.ln(g,a,b,'rgba(20,12,4,.4)',S*0.05);}g.restore();};
   FB.hip(g,I,[x0-0.3,x1+0.3,y0-0.2,y1+0.3],[-1.3,1.3,y0+0.6,y1-1.0],1.9,3.2,'#5a4630','#6a5238','#4a3826',tl);
   FK.box(g,I,-1.5,1.5,y1-0.5,y1+0.35,1.9,3.3,'#a39f8c',stone,stoneD);
   FK.faceY(g,I,S,-1.5,1.5,y1+0.35,1.9,4.4,(g,W,H)=>{FT_TEX.stone(g,W,H,stone,8,5,'rgba(36,30,20,.5)');g.fillStyle=amber;const m=W/2;g.beginPath();g.arc(m,H*0.5,5,0,7);g.fill();g.fillStyle='#2a1a0c';g.beginPath();g.arc(m,H*0.5,4,0,7);g.fill();const gr=g.createRadialGradient(m,H*0.5,0,m,H*0.5,3.6);gr.addColorStop(0,'#fff0b0');gr.addColorStop(1,'#f0a020');g.fillStyle=gr;g.beginPath();g.ellipse(m,H*0.5,2.2,3.4,0,0,7);g.fill();g.fillStyle='rgba(70,40,10,.55)';[[-0.8,-1],[0.4,0.6],[0,-2.2]].forEach(([dx,dy])=>g.fillRect(m+dx-0.2,H*0.5+dy-0.4,0.5,0.8));g.fillStyle=tim;g.fillRect(2,H*0.12,W-4,2);},{clip:[[-1.5,1.9],[1.5,1.9],[1.5,3.4],[0.8,3.9],[0,4.4],[-0.8,3.9],[-1.5,3.4]],dark:0});
   FK.poly(g,[I(0,y1+0.4,4.4),I(1.55,y1+0.4,3.4),I(1.55,y1-0.9,3.4),I(0,y1-0.9,4.4)],'#5a4630','#3a2a18',S*0.03);FK.ln(g,I(0,y1+0.4,4.4),I(1.55,y1+0.4,3.4),'#3a2a18',S*0.12);FK.ln(g,I(0,y1+0.4,4.4),I(-1.55,y1+0.4,3.4),'#3a2a18',S*0.12);
   /* torches */
   [-1.0,1.0].forEach(s=>{const t=I(s*2.0,y1+0.4,0.2);FB.torch(g,I,S,s*2.0,y1+0.5,1.6);});}
  /* front ferns and lamps */
};
/* ====================== GALACTIC OUTPOST: a scavenger docking bay (rusted corrugated vault, glowing bay, scrap freighter, vaporator towers) ====================== */
FT_SKIN.galactic=function(g,I,S,o){const sand='#c7a874',rust='#9a5a36',rustD='#6e3c22',tin='#8e8a80',tinD='#5c5850',teal='#3fb0a8',orn='#e8822a',dk='#2e2822',items=[];
  const R=2.7,ZC=1.1,Y0=-3.0,Y1=2.4,shade=(a)=>{const t=Math.max(0,Math.min(1,0.5+0.5*Math.cos(a-0.9)));return FK.mix('#6a4a34','#c08a56',t);};
  const pt=(a,y)=>I(R*Math.cos(a),y,ZC+R*Math.sin(a));
  /* side wings: lean-to scrap sheds */
  items.push({k:-3,f:()=>{FK.box(g,I,-4.4,-2.5,-1.8,1.2,0,1.5,'#a8a090',tin,tinD);FK.faceY(g,I,S,-4.4,-2.5,1.2,0,1.5,(g,W,H)=>{g.fillStyle=tin;g.fillRect(0,0,W,H);for(let x=0;x<W;x+=2.2){g.fillStyle=(x/2.2)%2?'rgba(255,255,255,.14)':'rgba(0,0,0,.18)';g.fillRect(x,0,1.1,H);}g.fillStyle=rust;[0.2,0.7].forEach(f=>g.fillRect(W*f,H*0.1,6,H*0.5));g.fillStyle='#1c1812';g.fillRect(W*0.5,0,5,H*0.6);},{dark:0});FK.poly(g,[I(-4.6,1.4,1.5),I(-2.4,1.4,1.5),I(-2.4,-2.0,2.2),I(-4.6,-2.0,2.2)],'#7c776c');}});
  /* vault body */
  items.push({k:-1,f:()=>{
    FK.box(g,I,-R,R,Y0,Y1,0,ZC,sand,sand,'#a98c5c');
    FK.faceY(g,I,S,-R,R,Y1,0,ZC,(g,W,H)=>{FT_TEX.panels(g,W,H,'#b8996a',5,6,5,'rgba(60,40,20,.4)');},{dark:0});
    FK.faceX(g,I,S,R,Y0,Y1,0,ZC,(g,W,H)=>{FT_TEX.panels(g,W,H,'#9a7c52',6,6,5,'rgba(60,40,20,.4)');g.fillStyle='rgba(40,28,16,.4)';g.fillRect(0,H-2,W,2);g.fillStyle=teal;g.fillRect(0,0,W,1.4);},{dark:0.2});
    const n=22,ys=[];for(let k=0;k<=14;k++)ys.push(Y0+(Y1-Y0)*k/14);
    for(let k=0;k<n;k++){const a0=Math.PI*(k)/n,a1=Math.PI*(k+1)/n;/* paint left (far) to right (near) */const ka=n-1-k,b0=Math.PI*ka/n,b1=Math.PI*(ka+1)/n;FK.poly(g,[pt(b0,Y0),pt(b1,Y0),pt(b1,Y1),pt(b0,Y1)],ka%2?shade((b0+b1)/2):FK.sh(shade((b0+b1)/2),-0.1));}
    g.save();g.beginPath();const arc=[];for(let k=0;k<=22;k++)arc.push(pt(Math.PI*k/22,Y1));g.moveTo(arc[0][0],arc[0][1]);arc.forEach(p=>g.lineTo(p[0],p[1]));arc.slice().reverse().forEach(p=>g.lineTo(p[0],p[1]));g.restore();
    /* arch ribs */
    [Y0+0.2,-1.6,-0.1,1.3,Y1].forEach(y=>{g.beginPath();for(let k=0;k<=24;k++){const p=pt(2.45*k/24,y);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);}g.strokeStyle='rgba(50,30,16,.7)';g.lineWidth=S*0.14;g.stroke();g.strokeStyle='rgba(200,150,100,.5)';g.lineWidth=S*0.05;g.stroke();});
    /* rust and patches */
    g.save();const rr=mulberry(9);for(let k=0;k<30;k++){const a=rr()*Math.PI*0.9+0.1,y=Y0+rr()*(Y1-Y0),p=pt(a,y);g.fillStyle=rr()<0.5?'rgba(120,60,30,.35)':'rgba(60,150,150,.3)';g.beginPath();g.ellipse(p[0],p[1],S*(0.25+rr()*0.5),S*0.14,0,0,7);g.fill();}g.restore();
    /* open arched bay in the +y end */
    const bayClip=[];bayClip.push([-R+0.35,0]);for(let k=0;k<=18;k++){const a=Math.PI-Math.PI*k/18;bayClip.push([(R-0.35)*Math.cos(a),ZC+(R-0.35)*Math.sin(a)]);}bayClip.push([R-0.35,0]);
    FK.faceY(g,I,S,-R,R,Y1+0.02,0,ZC+R,(g,W,H)=>{const m=W/2;g.fillStyle='#0c0a08';g.fillRect(0,0,W,H);const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ffcf80');gr.addColorStop(0.35,'#c0642c');gr.addColorStop(1,'#2a1a14');g.fillStyle=gr;g.fillRect(0,0,W,H);
      g.fillStyle='rgba(255,230,180,.22)';for(let k=0;k<5;k++)g.fillRect(m-12+k*6,0,2,H*0.7);
      /* the freighter: a stubby scrap hauler nose-on */g.fillStyle='#8a8478';g.beginPath();g.ellipse(m,H*0.3,10,5.6,0,0,7);g.fill();g.fillStyle='#a8a296';g.beginPath();g.ellipse(m,H*0.3,8,4.2,0,0,7);g.fill();g.fillStyle='#38586a';g.beginPath();g.ellipse(m,H*0.34,4.4,2.2,0,0,Math.PI*2);g.fill();g.fillStyle='rgba(140,220,240,.55)';g.fillRect(m-3.4,H*0.3,2,1.1);
      g.fillStyle='#6a665c';g.fillRect(m-14,H*0.22,8,3.6);g.fillRect(m+6,H*0.22,8,3.6);g.fillStyle=teal;g.fillRect(m-14,H*0.22,8,0.8);g.fillRect(m+6,H*0.22,8,0.8);g.fillStyle='#ffe090';[-1,1].forEach(s=>{g.beginPath();g.arc(m+s*8,H*0.12,0.9,0,7);g.fill();});
      g.fillStyle=rustD;g.fillRect(0,0,W,2);},{clip:bayClip,dark:0});
    /* bay frame */
    g.save();g.beginPath();g.restore();const fr=[];for(let k=0;k<=24;k++){const a=Math.PI*k/24;fr.push(I((R-0.15)*Math.cos(a),Y1+0.05,ZC+(R-0.15)*Math.sin(a)));}g.beginPath();fr.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle='#4a2e1c';g.lineWidth=S*0.2;g.stroke();g.strokeStyle=teal;g.lineWidth=S*0.05;g.stroke();
    FK.ell(g,I(0,Y1+0.6,0.05),S*1.9,S*0.7,'rgba(255,190,100,.22)');}});
  /* vaporator-style moisture towers, antenna masts, drums */
  const tower=(X,Y,h,k)=>items.push({k:X+Y,f:()=>{FB.cyl(g,I,S,X,Y,0.22,0,h,'#aaa49a','#c8c2b8');[0.35,0.6,0.85].forEach(f=>{const a=I(X,Y,h*f);FK.ell(g,a,S*0.36,S*0.18,'#7a746a','#4a463e',S*0.03);});FK.ell(g,I(X,Y,h+0.05),S*0.12,S*0.06,teal);FB.glow(g,I(X,Y,h+0.05),S*0.5,'rgba(80,220,210,.45)');}});
  tower(3.5,-0.6,4.2,1);tower(3.9,0.7,3.4,2);tower(-3.6,2.6,3.0,3);
  items.push({k:1,f:()=>{const b=I(-2.8,-2.6,2.0),t=I(-2.8,-2.6,6.4);FK.ln(g,b,t,'#6a6458',S*0.1);FK.ln(g,I(-2.8,-2.6,5.2),I(-3.4,-2.2,5.2),'#6a6458',S*0.05);FK.ell(g,[t[0],t[1]-S*0.1],S*0.14,S*0.14,'#ff5a3a');FB.glow(g,t,S*0.7,'rgba(255,90,60,.5)');const d=I(-2.8,-2.6,5.6);FK.ell(g,[d[0]+S*0.3,d[1]],S*0.5,S*0.34,'#cfc8b8','#6a6458',S*0.04);FK.ln(g,[d[0]+S*0.3,d[1]],[d[0]+S*0.55,d[1]-S*0.5],'#6a6458',S*0.04);}});
  items.push({k:5.5,f:()=>{[[2.9,3.6,rust],[3.4,3.1,teal],[2.4,3.9,orn]].forEach(([x,y,c])=>{FB.cyl(g,I,S,x,y,0.34,0,0.9,c,'#d0cabe');const a=I(x,y,0.45);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=S*0.05;g.beginPath();g.ellipse(a[0],a[1],S*0.34,S*0.17,0,0,Math.PI);g.stroke();});FK.box(g,I,-3.6,-2.6,3.3,4.1,0,0.9,'#a8a090',tin,tinD);FK.box(g,I,-3.3,-2.5,3.9,4.5,0,0.65,'#b0a898',tin,tinD);}});
  /* string lights & pennants over the bay */
  items.push({k:6,f:()=>{const a=I(-2.4,Y1+0.2,2.8),b=I(2.4,Y1+0.2,2.8);g.strokeStyle='rgba(30,20,10,.6)';g.lineWidth=S*0.03;g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+S*0.9,b[0],b[1]);g.stroke();for(let k=1;k<12;k++){const f=k/12,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f+Math.sin(f*Math.PI)*S*0.45;FB.glow(g,[x,y],S*0.4,'rgba(255,220,130,.55)');FK.ell(g,[x,y],S*0.06,S*0.06,'#fff0b0');}[0.2,0.5,0.8].forEach((f,i)=>{const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f+Math.sin(f*Math.PI)*S*0.45;FK.poly(g,[[x-S*0.2,y],[x+S*0.2,y],[x,y+S*0.7]],[teal,orn,rust][i]);});}});
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
/* ====================== CHINA: the Hall of Supreme Harmony (white marble terraces, red hall, double-eaved golden roof, bronze cranes) ====================== */
FT_SKIN.china=function(g,I,S,o){const red='#b8322a',redD='#8a2018',gold='#e8b830',yel='#f2c230',yelD='#c8941a',mar='#eceae2',marD='#c8c6bc',blu='#2a7aa8',grn='#2a9a78',items=[];
  const tileFn=(g,q)=>{g.save();g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();const L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let k=0;k<34;k++){const t=k/34,a=L(q[0],q[1],t),b=L(q[3],q[2],t);FK.ln(g,a,b,k%2?'rgba(120,70,0,.28)':'rgba(255,240,170,.3)',S*0.05);}for(let k=1;k<5;k++){FK.ln(g,L(q[0],q[3],k/5),L(q[1],q[2],k/5),'rgba(120,70,0,.3)',S*0.04);}g.restore();};
  /* flying lanterns / dragon kite pennants on masts */
  [[-3.7,-2.7],[3.7,-2.7]].forEach(([x,y],i)=>{const b=I(x,y,1.5),t=I(x,y,6.3);FK.ln(g,b,t,'#5a3a20',S*0.1);FK.poly(g,[[t[0],t[1]],[t[0]+S*(i?-1.2:1.2),t[1]+S*0.2],[t[0]+S*(i?-0.9:0.9),t[1]+S*0.5],[t[0]+S*(i?-1.2:1.2),t[1]+S*0.8],[t[0],t[1]+S*0.7]],i?gold:red);FK.ell(g,[t[0],t[1]-S*0.1],S*0.12,S*0.12,gold);});
  /* three marble terraces with balustrades */
  [[4.1,3.2,0,0.5],[3.65,2.8,0.5,1.0],[3.2,2.4,1.0,1.5]].forEach(([hx,hy,z0,z1],i)=>{FK.box(g,I,-hx,hx,-hy,hy,z0,z1,'#f6f4ec',mar,marD);FK.faceY(g,I,S,-hx,hx,hy,z0,z1,(g,W,H)=>{g.fillStyle=mar;g.fillRect(0,0,W,H);g.fillStyle='rgba(120,116,100,.35)';g.fillRect(0,H-1.2,W,1.2);g.fillRect(0,0,W,0.8);},{dark:0});FK.faceX(g,I,S,hx,-hy,hy,z0,z1,(g,W,H)=>{g.fillStyle=marD;g.fillRect(0,0,W,H);g.fillStyle='rgba(120,116,100,.4)';g.fillRect(0,H-1.2,W,1.2);},{dark:0.1});
    for(let k=0;k<=14;k++){const x=-hx+0.1+k*(2*hx-0.2)/14;FK.ln(g,I(x,hy-0.1,z1),I(x,hy-0.1,z1+0.28),'#f6f4ec',S*0.1);FK.ell(g,I(x,hy-0.1,z1+0.3),S*0.07,S*0.05,'#fffef8');}
    for(let k=0;k<=10;k++){const y=-hy+0.1+k*(2*hy-0.2)/10;FK.ln(g,I(hx-0.1,y,z1),I(hx-0.1,y,z1+0.28),'#dedcd2',S*0.1);}
    FK.ln(g,I(-hx+0.1,hy-0.1,z1+0.26),I(hx-0.1,hy-0.1,z1+0.26),'#f6f4ec',S*0.07);FK.ln(g,I(hx-0.1,hy-0.1,z1+0.26),I(hx-0.1,-hy+0.1,z1+0.26),'#dedcd2',S*0.07);});
  /* centre ramp and stairs */
  FK.poly(g,[I(-0.8,3.9,0),I(0.8,3.9,0),I(0.8,2.4,1.5),I(-0.8,2.4,1.5)],'#d8d4c4');FK.grid(g,I(-0.8,3.9,0),I(0.8,3.9,0),I(0.8,2.4,1.5),I(-0.8,2.4,1.5),12,1,i=>({fill:i%2?'#e8e4d6':'#d6d2c2',stroke:'rgba(100,96,80,.3)',lw:0.5}));
  FK.poly(g,[I(-0.5,3.8,0.08),I(0.5,3.8,0.08),I(0.5,2.6,1.1),I(-0.5,2.6,1.1)],'rgba(160,60,40,.0)');
  FK.ln(g,I(-0.8,3.9,0.05),I(-0.8,2.4,1.55),mar,S*0.12);FK.ln(g,I(0.8,3.9,0.05),I(0.8,2.4,1.55),marD,S*0.12);
  /* hall body */
  const hx=2.5,hy=1.7,z0=1.5,z1=3.5;
  FK.box(g,I,-hx,hx,-hy,hy,z0,z1,red,red,redD);
  FK.faceY(g,I,S,-hx,hx,hy,z0,z1,(g,W,H)=>{g.fillStyle=redD;g.fillRect(0,0,W,H);const n=9,w=W/n;for(let k=0;k<n;k++){const x=k*w;g.fillStyle=red;g.fillRect(x+w*0.1,0,w*0.8,H);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x+w*0.1,0,0.8,H);g.fillStyle=redD;g.fillRect(x+w*0.12,H*0.5,w*0.76,0.6);if(k>0){g.fillStyle='#c8321e';g.fillRect(x-0.5,0,1.1,H);}}
    [2,4,6].forEach(k=>{const x=k*w+w*0.12,ww=w*0.76;g.fillStyle='#4a1810';g.fillRect(x,0,ww,H*0.8);g.fillStyle=red;g.fillRect(x+0.5,0.5,ww/2-0.8,H*0.8-1);g.fillRect(x+ww/2+0.3,0.5,ww/2-0.8,H*0.8-1);g.fillStyle=gold;for(let a=0;a<4;a++)for(let b=0;b<5;b++){g.beginPath();g.arc(x+ww*(0.12+a*0.25*(a<2?1:1)),H*(0.08+b*0.15),0.45,0,7);g.fill();}g.fillRect(x+ww/2-0.2,0,0.4,H*0.8);});
    g.fillStyle=gold;g.fillRect(0,H-1.6,W,1.0);g.fillStyle=blu;g.fillRect(0,H-2.8,W,1.2);},{dark:0});
  FK.faceX(g,I,S,hx,-hy,hy,z0,z1,(g,W,H)=>{g.fillStyle=redD;g.fillRect(0,0,W,H);const n=7,w=W/n;for(let k=0;k<n;k++){g.fillStyle='#b02a1e';g.fillRect(k*w+w*0.1,0,w*0.8,H);if(k%2===1){g.fillStyle='#3a1208';g.fillRect(k*w+w*0.18,H*0.25,w*0.64,H*0.5);g.fillStyle='#e8b830';g.fillRect(k*w+w*0.22,H*0.3,w*0.56,H*0.4);g.fillStyle='#5a2a14';g.fillRect(k*w+w*0.48,H*0.25,w*0.04,H*0.5);}}g.fillStyle=gold;g.fillRect(0,H-1.6,W,1.0);g.fillStyle=blu;g.fillRect(0,H-2.8,W,1.2);},{dark:0.22});
  /* red columns across the front */
  for(let k=0;k<=9;k++){const x=-hx+0.05+k*(2*hx-0.1)/9;FK.ln(g,I(x,hy+0.08,z0),I(x,hy+0.08,z1),'#c43a2a',S*0.16);FK.ln(g,I(x,hy+0.08,z0),I(x,hy+0.08,z1),'rgba(255,255,255,.12)',S*0.05);}
  /* lower eave: yellow glazed hip roof with dougong frieze */
  FK.faceY(g,I,S,-hx-0.6,hx+0.6,hy+0.6,3.35,3.7,(g,W,H)=>{g.fillStyle=blu;g.fillRect(0,0,W,H);g.fillStyle=grn;for(let x=0;x<W;x+=2.4){g.fillRect(x+0.2,0,1.0,H);}g.fillStyle=gold;g.fillRect(0,H-0.8,W,0.8);},{dark:0});
  FB.hip(g,I,[-hx-0.8,hx+0.8,-hy-0.8,hy+0.8],[-1.7,1.7,-0.9,0.9],3.65,4.6,yel,yel,yelD,tileFn);
  /* upper hall */
  FK.box(g,I,-1.7,1.7,-0.9,0.9,4.4,5.2,red,red,redD);
  FK.faceY(g,I,S,-1.7,1.7,0.9,4.4,5.2,(g,W,H)=>{g.fillStyle=red;g.fillRect(0,0,W,H);const n=7,w=W/n;for(let k=0;k<n;k++){g.fillStyle='#c43a2a';g.fillRect(k*w+w*0.4,0,1,H);if(k%2===0){g.fillStyle='#3a1208';g.fillRect(k*w+w*0.18,H*0.15,w*0.64,H*0.6);g.fillStyle=gold;g.fillRect(k*w+w*0.24,H*0.22,w*0.52,H*0.46);}}g.fillStyle=blu;g.fillRect(0,H-2,W,1.2);g.fillStyle=gold;g.fillRect(0,H-0.8,W,0.8);},{dark:0});
  FK.faceX(g,I,S,1.7,-0.9,0.9,4.4,5.2,(g,W,H)=>{g.fillStyle=redD;g.fillRect(0,0,W,H);g.fillStyle=blu;g.fillRect(0,H-2,W,1.2);},{dark:0.22});
  FB.hip(g,I,[-2.1,2.1,-1.3,1.3],[-0.5,0.5,0,0],5.15,6.5,yel,yel,yelD,tileFn);
  FK.ln(g,I(-0.5,0,6.5),I(0.5,0,6.5),gold,S*0.14);[-0.5,0.5].forEach(x=>{FK.ell(g,I(x,0,6.62),S*0.14,S*0.2,gold);});FK.ell(g,I(0,0,6.6),S*0.1,S*0.1,'#f6d870');
  /* upturned corner tips and beast ornaments on the lower roof */
  [[-hx-0.8,hy+0.8],[hx+0.8,hy+0.8],[hx+0.8,-hy-0.8]].forEach(([x,y])=>{const a=I(x,y,3.65),b=I(x+(x>0?0.28:-0.28),y+0.28,3.9);FK.poly(g,[[a[0]-S*0.1,a[1]],[a[0]+S*0.1,a[1]],[b[0],b[1]]],yelD);FK.ell(g,b,S*0.08,S*0.08,gold);});
  /* bronze cranes on the terrace and incense burners */
  const crane=(X,Y,z)=>items.push({k:X+Y,f:()=>{const b=I(X,Y,z);FK.ln(g,b,[b[0],b[1]-S*0.55],'#4a5a4a',S*0.07);FK.ln(g,[b[0],b[1]-S*0.55],[b[0]+S*0.02,b[1]-S*0.95],'#4a5a4a',S*0.07);FK.ell(g,[b[0],b[1]-S*0.38],S*0.22,S*0.14,'#7a8a6a');FK.poly(g,[[b[0]-S*0.1,b[1]-S*0.42],[b[0]-S*0.4,b[1]-S*0.6],[b[0]-S*0.1,b[1]-S*0.3]],'#5a6a4a');FK.poly(g,[[b[0]+S*0.02,b[1]-S*0.95],[b[0]+S*0.3,b[1]-S*0.9],[b[0]+S*0.02,b[1]-S*0.88]],'#caa040');FK.ell(g,b,S*0.2,S*0.08,'#8a8a78');}});
  crane(-1.6,3.1,1.5);crane(1.6,3.1,1.5);
  [[-3.3,3.4,0.5],[3.3,3.4,0.5]].forEach(([x,y,z])=>items.push({k:x+y+0.1,f:()=>{FB.cyl(g,I,S,x,y,0.34,z,z+0.45,'#8a6a2a','#a8842e');FK.ell(g,I(x,y,z+0.5),S*0.36,S*0.2,'#c4a040');FK.ln(g,I(x,y,z+0.5),I(x,y,z+0.9),'rgba(200,200,200,.5)',S*0.08);}}));
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
/* ====================== JAPAN: the Hinode Air Hangar (namako-wall hangar, big kawara irimoya roof, open doors on a vintage floatplane, torii, sakura) ====================== */
FT_SKIN.japan=function(g,I,S,o){const pl='#f0ece0',tim='#4a3a30',timD='#2e241e',tile='#4f5f72',tileD='#38465a',red='#c8302a',blk='#26262c',items=[];
  const x0=-3.6,x1=3.6,y0=-2.6,y1=1.8,zw=2.6;
  const tl=(g,q)=>{g.save();g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();const L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let k=0;k<40;k++){const t=k/40,a=L(q[0],q[1],t),b=L(q[3],q[2],t);FK.ln(g,a,b,k%2?'rgba(10,16,28,.4)':'rgba(180,200,225,.16)',S*0.05);}for(let k=1;k<8;k++){FK.ln(g,L(q[0],q[3],k/8),L(q[1],q[2],k/8),'rgba(10,16,28,.35)',S*0.04);}g.restore();};
  const wall=(g,W,H,namakoH)=>{g.fillStyle=pl;g.fillRect(0,0,W,H);g.fillStyle=blk;g.fillRect(0,0,W,namakoH);g.strokeStyle='#f4f0e6';g.lineWidth=0.7;for(let x=-namakoH;x<W+namakoH;x+=3.4){g.beginPath();g.moveTo(x,0);g.lineTo(x+namakoH,namakoH);g.stroke();g.beginPath();g.moveTo(x+namakoH,0);g.lineTo(x,namakoH);g.stroke();}g.fillStyle=timD;g.fillRect(0,namakoH,W,1.2);g.fillRect(0,H-1.4,W,1.4);};
  /* body */
  FK.box(g,I,x0,x1,y0,y1,0,zw,pl,pl,'#cfc9b8');
  FK.faceY(g,I,S,x0,x1,y1,0,zw,(g,W,H)=>{wall(g,W,H,7);const bx=W*0.1,bw=W*0.8,bh=H*0.9;g.fillStyle=timD;g.fillRect(bx-2,0,bw+4,bh+2);const gr=g.createLinearGradient(0,0,0,bh);gr.addColorStop(0,'#cfe4f0');gr.addColorStop(1,'#f8f2d8');g.fillStyle=gr;g.fillRect(bx,0,bw,bh);
    /* shoji doors slid aside */g.fillStyle='#f7f1de';g.fillRect(bx-bw*0.0,0,bw*0.14,bh);g.fillRect(bx+bw*0.86,0,bw*0.14,bh);g.strokeStyle=tim;g.lineWidth=0.5;for(let k=0;k<4;k++){g.strokeRect(bx,k*bh/4,bw*0.14,bh/4);g.strokeRect(bx+bw*0.86,k*bh/4,bw*0.14,bh/4);}
    /* floatplane nose-on */const m=bx+bw/2,py=bh*0.42;g.fillStyle='#d8dde4';g.fillRect(m-bw*0.42,py-1.2,bw*0.84,2.4);g.fillStyle='#b8bec8';g.fillRect(m-bw*0.42,py+1.2,bw*0.84,0.7);g.fillStyle='#f0f4f8';g.beginPath();g.ellipse(m,py,3.0,3.3,0,0,7);g.fill();g.fillStyle='#3a4a60';g.beginPath();g.ellipse(m,py,2.0,2.2,0,0,7);g.fill();g.fillStyle='#8a96a6';g.beginPath();g.ellipse(m,py,0.7,0.7,0,0,7);g.fill();g.strokeStyle='#2a2e38';g.lineWidth=0.8;for(let k=0;k<3;k++){const a=k*Math.PI*2/3+0.5;g.beginPath();g.moveTo(m,py);g.lineTo(m+Math.cos(a)*5.4,py+Math.sin(a)*5.4);g.stroke();}
    g.fillStyle='#c8d0d8';g.beginPath();g.ellipse(m,py+4.8,1.6,0.8,0,0,7);g.fill();g.fillStyle=red;[-1,1].forEach(s=>{g.beginPath();g.arc(m+s*bw*0.3,py+0.1,1.4,0,7);g.fill();});g.fillStyle='#e8eef4';[-1,1].forEach(s=>{g.fillRect(m+s*bw*0.3-3,py+2.2,6,0.7);});
    g.fillStyle='#8a96a6';[-1,1].forEach(s=>{g.fillRect(m+s*bw*0.18-0.8,py+3.5,1.6,bh*0.12);g.fillRect(m+s*bw*0.18-2.4,py+3.5+bh*0.12,4.8,0.9);});
    g.fillStyle=timD;g.fillRect(bx-2,bh+1,bw+4,0.8);},{dark:0});
  FK.faceX(g,I,S,x1,y0,y1,0,zw,(g,W,H)=>{wall(g,W,H,7);[0.2,0.5,0.8].forEach(f=>{const x=W*f;g.fillStyle='#fbf6e4';g.fillRect(x-4,H*0.3,8,9);g.strokeStyle=tim;g.lineWidth=0.7;g.strokeRect(x-4,H*0.3,8,9);g.beginPath();g.moveTo(x,H*0.3);g.lineTo(x,H*0.3+9);g.moveTo(x-4,H*0.3+4.5);g.lineTo(x+4,H*0.3+4.5);g.stroke();});},{dark:0.2});
  /* big irimoya roof with deep eaves */
  FB.hip(g,I,[x0-0.9,x1+0.9,y0-0.9,y1+0.45],[x0+2.3,x1-2.3,-1.3,0.3],zw-0.05,4.5,tile,tile,tileD,tl);
  FK.ln(g,I(x0+2.3,-0.5,4.5),I(x1-2.3,-0.5,4.5),'#5a6b80',S*0.16);
  /* upper gable (irimoya) with kigaku */
  FK.faceY(g,I,S,x0+2.3,x1-2.3,0.3,3.3,4.5,(g,W,H)=>{g.fillStyle=pl;g.fillRect(0,0,W,H);g.fillStyle=tim;g.fillRect(0,0,W,1.2);g.fillStyle=timD;for(let x=3;x<W;x+=6)g.fillRect(x,0,0.8,H);g.fillStyle=red;g.beginPath();g.arc(W/2,H*0.55,3.4,0,7);g.fill();g.fillStyle='#f6f0e0';g.beginPath();g.arc(W/2,H*0.55,2.2,0,7);g.fill();g.fillStyle=red;g.beginPath();g.arc(W/2,H*0.55,1.1,0,7);g.fill();},{clip:[[x0+2.3,3.3],[x1-2.3,3.3],[x1-2.3-1.1,4.0],[0,4.7],[x0+2.3+1.1,4.0]],dark:0});
  FB.hip(g,I,[x0+1.9,x1-1.9,-1.1,0.5],[-0.8,0.8,-0.5,-0.1],4.3,5.4,tile,tile,tileD,tl);
  /* shachihoko ridge finials */
  [-1,1].forEach(s=>{const b=I(s*0.85,-0.3,5.4),sx=s;FK.poly(g,[[b[0]-S*0.14*sx,b[1]],[b[0]+S*0.14*sx,b[1]],[b[0]+S*0.18*sx,b[1]-S*0.6],[b[0]-S*0.05*sx,b[1]-S*0.8],[b[0]-S*0.22*sx,b[1]-S*0.5]],'#2e3a4a');FK.ell(g,[b[0]-S*0.12*sx,b[1]-S*0.65],S*0.07,S*0.07,'#e8b830');});
  /* torii, lanterns, windsock, sakura */
  items.push({k:5,f:()=>{const x=4.1,ya=-0.1,yb=1.3;[ya,yb].forEach(y=>{FK.ln(g,I(x,y,0),I(x,y,2.5),red,S*0.2);FK.ell(g,I(x,y,0.02),S*0.2,S*0.1,'#2a2a30');});FK.ln(g,I(x,ya-0.35,2.15),I(x,yb+0.35,2.15),red,S*0.14);FK.ln(g,I(x,ya-0.55,2.55),I(x,yb+0.55,2.55),blk,S*0.2);FK.ln(g,I(x,ya-0.35,2.55),I(x,yb+0.35,2.55),red,S*0.07);}});
  [[-2.2,3.3],[2.2,3.3]].forEach(([x,y])=>items.push({k:x+y+0.3,f:()=>{FK.box(g,I,x-0.18,x+0.18,y-0.18,y+0.18,0,0.4,'#b8b4a8','#a29e92','#8a867a');FK.box(g,I,x-0.1,x+0.1,y-0.1,y+0.1,0.4,1.0,'#b8b4a8','#a29e92','#8a867a');FK.box(g,I,x-0.22,x+0.22,y-0.22,y+0.22,1.0,1.3,'#d0ccbe','#a29e92','#8a867a');FB.glow(g,I(x,y,1.15),S*0.5,'rgba(255,220,130,.5)');FK.poly(g,[I(x-0.32,y-0.32,1.3),I(x+0.32,y-0.32,1.3),I(x+0.32,y+0.32,1.3),I(x-0.32,y+0.32,1.3)],'#9c988c');FK.ell(g,I(x,y,1.55),S*0.1,S*0.1,'#a29e92');}}));
  const sakura=(X,Y,h,seed)=>items.push({k:X+Y,f:()=>{const rr=mulberry(seed),b=I(X,Y,0),t=I(X,Y,h);FK.ln(g,b,[t[0]+S*0.1,t[1]+S*0.3],'#5a4030',S*0.2);FK.ln(g,[b[0],b[1]-S*h*0.5],[b[0]-S*0.7,b[1]-S*h*0.75],'#5a4030',S*0.1);FK.ln(g,[b[0],b[1]-S*h*0.55],[b[0]+S*0.7,b[1]-S*h*0.8],'#5a4030',S*0.1);for(let k=0;k<22;k++){const p=[t[0]+(rr()-0.5)*S*2.4,t[1]+(rr()-0.3)*S*1.2];FK.ell(g,p,S*(0.35+rr()*0.3),S*(0.28+rr()*0.2),['#f6b8cc','#f8cad8','#ee9ab8','#fbd8e2'][k%4]);}}});
  items.push({k:6,f:()=>{const b=I(-3.2,3.9,0),t=I(-3.2,3.9,4.2);FK.ln(g,b,t,'#d8d4c8',S*0.09);FK.poly(g,[[t[0],t[1]-S*0.12],[t[0]+S*1.5,t[1]+S*0.06],[t[0]+S*1.5,t[1]+S*0.5],[t[0],t[1]+S*0.5]],'#f4f0e6');for(let k=0;k<3;k++)FK.poly(g,[[t[0]+k*S*0.5,t[1]-S*0.1+k*0.02],[t[0]+(k+1)*S*0.5,t[1]-S*0.05],[t[0]+(k+1)*S*0.5,t[1]+S*0.5],[t[0]+k*S*0.5,t[1]+S*0.5]],k%2?'#f4f0e6':red);}});
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};

const FT_ALIAS={jurassicworld:'jurassic',aviary:'jurassic',dinosaur:'jurassic',batuu:'galactic',outpost:'galactic',forbidden_city:'china',chinese:'china',japanese:'japan',wildwest:'western',alps:'alpine',german:'bavarian',unthemed:'standard',midway:'classic',moon:'space',minoan:'greek',knossos:'greek',pantheon:'rome',roman:'rome',karnak:'egypt',egyptian:'egypt',ishtar:'babylon',retro:'retro_future',retrofuture:'retro_future',tomorrowland:'retro_future'};
const FT_ORDER=['standard','jurassic','galactic','china','japan','western','jungle','frontier','medieval','gothic','bavarian','fiesta','space','nordic','alpine','classic','tiki','americana','caribbean','retro_future','egypt','babylon','greek','rome'];
const FT_INFO={
  jurassic:{land:'Jurassic Island',title:'The Aviary',desc:'Jurassic-aviary style: a steel-lattice glass dome on a stone ring over a cliff-and-waterfall habitat, and a stone-and-timber visitor gate with a glowing amber arch and torches.',ground:'#4f8a4a'},
  galactic:{land:'Galactic Outpost',title:'Scavenger Docking Bay',desc:'Frontier-outpost docking bay: a rusted corrugated vault with arch ribs, a glowing open bay holding a stubby scrap freighter, patched lean-to sheds, moisture-vaporator towers, a sensor mast with a dish, fuel drums and string lights.',ground:'#b8986a'},
  china:{land:'China',title:'The Hall of Supreme Harmony',desc:'Forbidden-City hall: three white marble terraces with balustrades and a carved central ramp, a red nine-bay hall with gold-studded doors, a double-eaved golden-tile roof with a blue-and-green bracket frieze and ridge finials, bronze cranes, incense burners and two banner masts behind.',ground:'#c9b48a'},
  japan:{land:'Japan',title:'The Hinode Air Hangar',desc:'Japanese air hangar: namako-wall hall with a deep blue-grey kawara irimoya roof and shachihoko finials, wide shoji doors slid open on a vintage floatplane, a red torii, stone lanterns and a windsock.',ground:'#9fb88a'},
  egypt:{land:'Egypt',title:'The Hypostyle Hall of Karnak',desc:'Karnak-style temple: a pylon gateway with a winged sun disc over the door, flag masts, an obelisk, papyrus-bud colonnades, a clerestory hall behind, painted frieze bands and a pair of sphinxes.',ground:'#d8b878'},
  babylon:{land:'Babylon',title:'Temple of Marduk at the Ishtar Gate',desc:'Babylonian stepped ziggurat temple with a lapis-blue glazed Ishtar Gate: gold bull and dragon reliefs on blue brick, crenellated towers, a three-tier mud-brick ziggurat behind with a blue-and-gold summit shrine, and date palms.',ground:'#b79a6a'},
  greek:{land:'Greek',title:'The Palace Hall of Knossos',desc:'Minoan-style palace temple: red downward-tapering columns with black capitals, ochre and white walls, dolphin frieze, beam-end cornices, a stepped upper storey and olive trees.',ground:'#d9c6a0'},
  rome:{land:'Rome',title:'The Pantheon',desc:'Pantheon-style temple: a deep portico of granite Corinthian columns under a pediment, a brick rotunda behind it and a ribbed lead dome with a glowing oculus.',ground:'#c9c1b0'},
  tiki:{land:'Tiki',title:'The Hale of the Frigatebird',desc:'Polynesian long-hall: steep thatched A-frame with crossed gable horns, a lashed-bamboo front carved with a frigatebird, tiki posts, torches and palms.',ground:'#4e8a58'},
  americana:{land:'Americana',title:'Airfield Hangar No. 1',desc:'1930s barrel-vault hangar: brick walls, corrugated vault with a skylight, great steel sliding doors framing a monoplane, roundel and stripes over the doors, art-deco office annex with a beacon mast, windsock, fuel pump and a biplane out front.',ground:'#b9a58a'},
  caribbean:{land:'Caribbean',title:'The Shipwrights’ Flying Works',desc:'Pastel clapboard workshop: arched workshop doors open on a half-built flying machine, a shuttered upper floor with a balcony, terracotta barrel-tile roof, hoist beam over the gable, a half-built glider wing inside the doors, a hull under construction on the deck.',ground:'#e8d3a0'},
  retro_future:{land:'Retro-Future',title:'The Orbit Rotunda',desc:'Round Tomorrowland-style rotunda: tiered white saucer drums with glass bands, a ring of slender fins, a canopy entrance and a needle spire carrying atomic orbit rings and a little rocket.',ground:'#8fa8c6'},
  standard:{land:'Unthemed (tiers 0–2)',title:'Flight Hall',desc:'Precast flight-simulation hall: ribbed panels banded in the land colour, a white sphere-screen dome, a glass lobby wing with a canopy, rooftop plant.',ground:'#9aa6b8'},
  western:{land:'Wild West',title:'Barnstormers’ Sky Barn',desc:'Weathered red barn: gambrel tin roof, sliding doors open on a biplane, hayloft hoist, cupola with a biplane vane, windsock mast, loading deck.',ground:'#e5d2a3'},
  jungle:{land:'Jungle',title:'Temple of the Winged Serpent',desc:'Puuc temple on a stepped platform: mosaic fret frieze with carved masks, corbelled turquoise doorway, serpent heads, a roof comb with a sun disc and feathered serpents.',ground:'#4e7d3c'},
  frontier:{land:'Frontier',title:'Great Northern Bush-Plane Lodge',desc:'Log lodge on a river-rock base: glazed A-frame gable with a carved eagle, porch lanterns, rock chimney, a bush plane mounted on a post.',ground:'#7f8b55'},
  medieval:{land:'Medieval',title:'The Falconers’ Mews',desc:'Stone great hall: wheel window and lancets, a crenellated gatehouse with portcullis gate, heraldic banners, slate roof and a pennant on the gable.',ground:'#8aa66a'},
  gothic:{land:'Gothic',title:'The Gargoyle Aerie',desc:'Dark nave: glowing rose window, bat-wing tympanum and violet portal, pinnacled buttresses with gargoyles, flying buttresses, bats and mist.',ground:'#5e6a5f'},
  bavarian:{land:'Bavarian',title:'Die Ballonhalle',desc:'Half-timbered hall: red tile roof with a blue-and-white lozenge band and two real dormers, arched blue double door, shuttered windows, painted hot-air-balloon mural in the gable, flower-box balcony and a blue-white onion cupola.',ground:'#8fbf68'},
  fiesta:{land:'Fiesta',title:'Palacio de los Alebrijes',desc:'Pink baroque retablo with a haloed calavera, Talavera-tile dome, arcades, a giant alebrije mural, papel picado and marigold garlands.',ground:'#e0c097'},
  space:{land:'Space',title:'The Starport Rotunda',desc:'Round orbital rotunda in gunmetal and lavender: tiered saucer drums with violet glass bands, a ring of slender fins, a canopy entrance and a needle spire with atomic orbit rings and a landing rocket.',ground:'#8d95a7'},
  nordic:{land:'Nordic',title:'The Hall of the Allfather',desc:'Viking longhall: steep shingled roof, carved gable portal with a shield, a shield row along the eaves, smoke louver and two heroic statues of Thor and Odin out front.',ground:'#7f9a8c'},
  alpine:{land:'Alpine',title:'The Gliderport Lodge',desc:'Chalet under a snow-laden, stone-weighted roof: carved balcony, a paraglider wing mounted on the gable, crossed skis, snow banks.',ground:'#7f9a8c'},
  classic:{land:'Classic Midway',title:'The Aeroplane Pavilion',desc:'Fair exposition hall: striped canvas roof, a painted false front with a biplane poster, a bulb-lined arch, scalloped awnings, a biplane on a pylon.',ground:'#d8c394'}
};
/* every sprite is drawn 40% larger on its tile (building footprint ±4.4 units fills the hex); change FT_SCALE to resize all skins at once */
const FT_SCALE=1.4;
function flyingTheaterResolve(theme,tier){let t=FT_ALIAS[theme]||theme||'standard';if(!FT_SKIN[t])t='standard';if(tier!=null&&tier<3)t='standard';return t;}
function flyingTheaterSprite(R,theme,accent,name,scale){const C=flyingTheaterSprite._c=flyingTheaterSprite._c||{};const sc=scale||Math.max(1,Math.min(2,(typeof devicePixelRatio==='number'?devicePixelRatio:1))),key=[R,theme,accent,name,sc].join('|');if(C[key])return C[key];
  const W=Math.ceil(2.0*R),H=Math.ceil(2.05*R),oy=Math.ceil(1.62*R),cv=document.createElement('canvas');cv.width=Math.ceil(W*sc);cv.height=Math.ceil(H*sc);const g=cv.getContext('2d');g.scale(sc,sc);const S=R*0.08*FT_SCALE,cx=W/2,I=(X,Y,Z)=>[cx+(X-Y)*0.7*S,oy+(X+Y)*0.35*S-Z*S];
  FT_SKIN[theme](g,I,S,{A:accent||'#d9342b',name:name||''});return C[key]={canvas:cv,ox:W/2,oy,w:W,h:H};}
/* drawFlyingTheater(ctx, cx, cy, R, {theme, rideThemeTier, accent, name, scale}): (cx,cy) = the centre of the hex slot on the ground. Tier 0–2 always draws the unthemed Flight Hall. */
function drawFlyingTheater(ctx,cx,cy,R,o){o=o||{};const t=flyingTheaterResolve(o.theme||o.themeId,o.rideThemeTier!=null?o.rideThemeTier:o.tier),s=flyingTheaterSprite(R,t,o.accent||'#d9342b',o.name||'',o.scale);ctx.drawImage(s.canvas,cx-s.ox,cy-s.oy,s.w,s.h);}
/* ground circles (tile-local px) the building covers, to keep scenery out of its way */
function flyingTheaterFootprint(R){const S=R*0.08*FT_SCALE,P=(X,Y)=>[(X-Y)*0.7*S,(X+Y)*0.35*S],c=[];for(let Y=-3.4;Y<=3.6;Y+=1.7)[-3.6,-1.2,1.2,3.6].forEach(X=>{const p=P(X,Y);c.push({x:p[0],y:p[1],r:2.2*S});});return c;}


/* ===================== DEMO HARNESS ===================== */
const $=id=>document.getElementById(id);let DR=100;
window.drawFlyingTheater = drawFlyingTheater;
window.flyingTheaterFootprint = flyingTheaterFootprint;
return { draw: drawFlyingTheater, footprint: flyingTheaterFootprint, themes: Object.keys(FT_SKIN) };
})();
