/* Imported theater artwork, isolated by theme. */
const NEW_WORLD_THEATER_PACKS = Object.freeze({
  jurassic: (() => {
/* ===== SHARED ISOMETRIC & COLOR HELPERS ===== */
function shade(hex, amt) {
  if (!hex || hex[0] !== '#') return hex || '#888888';
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = c => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

function hexPath(c, x, y, R) {
  c.beginPath();
  [[0.866, 0.29], [0, 0.58], [-0.866, 0.29], [-0.866, -0.29], [0, -0.58], [0.866, -0.29]].forEach((v, i) => {
    const px = x + v[0] * R, py = y + v[1] * R;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  });
  c.closePath();
}

const TH = {
  ln(ctx, a, b, c, w) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  },
  ell(ctx, x, y, rx, ry, c, rot) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.2, rx), Math.max(0.2, ry), rot || 0, 0, Math.PI * 2);
    ctx.fill();
  },
  poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.lineJoin = 'round'; ctx.stroke(); }
  },
  iso(x, y, u, X, Y, Z) {
    return [x + (X - Y) * 0.7 * u, y + (X + Y) * 0.35 * u - Z * u];
  }
};

/* ============================================================================
   JURASSIC ISLAND THEATER FACILITY: MOSASAURUS LAGOON FEEDING SHOW AMPHITHEATER
   ============================================================================ */
function drawTheaterJurassic(ctx, cx, cy, R, opts = {}) {
  const flip = !!opts.flip;
  const t = opts.t || 0;
  const u = R * 0.105;
  const cyB = cy + R * 0.17;

  const I = (X, Y, Z) => TH.iso(cx, cyB, u, X, Y, Z);
  const poly = (pts, fill, stroke, lw) => TH.poly(ctx, pts, fill, stroke, lw);
  const ln = (a, b, col, w) => TH.ln(ctx, a, b, col, w || u * 0.055);
  const ell = (x, y, rx, ry, fill, rot = 0) => TH.ell(ctx, x, y, rx, ry, fill, rot);

  if (opts.tile) {
    hexPath(ctx, cx, cy, R);
    ctx.fillStyle = '#3d6838';
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, R * 0.025);
    ctx.strokeStyle = '#274724';
    ctx.stroke();
  }

  ctx.save();
  if (flip) {
    ctx.translate(cx, 0);
    ctx.scale(-1, 1);
    ctx.translate(-cx, 0);
  }

  // Jurassic Lagoon & Modern Steel-Glass Stadium Palette
  const steelL   = '#64748b'; // Brushed architectural steel highlight
  const steelM   = '#334155'; // Dark gunmetal steel structure
  const steelD   = '#1e293b'; // Deep steel shadow
  const concL    = '#cbd5e1'; // Light concrete trim
  const concM    = '#94a3b8'; // Mid concrete seating
  const lagDeep  = '#0e7490'; // Deep lagoon teal-blue
  const lagMid   = '#0891b2'; // Mid turquoise lagoon water
  const lagLite  = '#22d3ee'; // Sunlit aqua water shimmer
  const foamW    = '#ffffff'; // Breaching splash whitewater
  const foamMist = 'rgba(224, 242, 254, 0.72)';
  const mosaTop  = '#364942'; // Dark olive-slate crocodilian dorsal hide
  const mosaMid  = '#4d645b'; // Mid mottled Mosasaurus skin
  const mosaBelly= '#cbd5c0'; // Pale underbelly & inner jaw
  const amber    = '#f59e0b'; // Safety beacon / Jurassic amber accent

  // 1. Ground Ambient Shadow & Basalt Perimeter Apron
  ell(...I(0.35, 0.35, 0), u * 5.7, u * 2.85, 'rgba(8, 20, 12, 0.36)');

  // Rotate perspective (`stadiumRot = Math.PI * 0.25` in iso = straight down-screen!)
  // so the curved steel-and-glass grandstand sits squarely in the BACK and opens forward,
  // with the turquoise lagoon pool & breaching Mosasaurus centered right in the MIDDLE!
  const ox = 0.25, oy = 0.25;
  const stadiumRot = Math.PI * 0.25;
  const cosS = Math.cos(stadiumRot), sinS = Math.sin(stadiumRot);

  const stadPt = (ang, rad, z) => {
    const lx = -Math.cos(ang) * rad;
    const ly = -Math.sin(ang) * rad;
    const wx = ox + lx * cosS - ly * sinS;
    const wy = oy + lx * sinS + ly * cosS;
    return I(wx, wy, z);
  };

  // 2. Centered Turquoise Lagoon Arena Basin & Foreground Splash-Zone Seawall
  const pPool = I(0.65, 0.65, 0.08);
  ell(pPool[0], pPool[1] + u * 0.08, u * 3.95, u * 1.98, steelD);
  ell(pPool[0], pPool[1], u * 3.86, u * 1.92, lagDeep);
  ell(pPool[0], pPool[1] - u * 0.04, u * 3.22, u * 1.56, lagMid);
  ell(pPool[0], pPool[1] - u * 0.10, u * 2.15, u * 0.98, 'rgba(34, 211, 238, 0.32)');

  // Subtle concentric water ripples centered around the Mosasaurus breach zone
  const ripShift = Math.sin(t * 2.2) * u * 0.06;
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.36)';
  ctx.lineWidth = u * 0.032;
  ctx.beginPath();
  ctx.ellipse(pPool[0], pPool[1] + u * 0.08, u * 1.75 + ripShift, u * 0.84 + ripShift * 0.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // 3. Curved Multi-Tiered Grandstand Bleachers & Rear Stadium Shell (In the Back!)
  const spanAng = 0.52 * Math.PI; // ~187-degree curved amphitheater wrapping the rear
  const rInner = 2.05, rOuter = 4.35;
  const zLow = 0.78, zHigh = 3.45;
  const N_ARC = 24;

  // Solid dark gunmetal rear stadium outer wall
  for (let s = 0; s < N_ARC; s++) {
    const a0 = -spanAng + (s / N_ARC) * (spanAng * 2);
    const a1 = -spanAng + ((s + 1) / N_ARC) * (spanAng * 2);
    const pB0 = stadPt(a0, rOuter + 0.16, 0), pB1 = stadPt(a1, rOuter + 0.16, 0);
    const pT0 = stadPt(a0, rOuter + 0.16, zHigh + 0.35), pT1 = stadPt(a1, rOuter + 0.16, zHigh + 0.35);
    poly([pB0, pB1, pT1, pT0], s < N_ARC * 0.5 ? steelM : steelD);
    ln(pT0, pT1, steelL, u * 0.045);
  }

  // Lower Lagoon-Side Splash Wall & Cantilevered Trainer Presenter Platform
  for (let s = 0; s < N_ARC; s++) {
    const a0 = -spanAng + (s / N_ARC) * (spanAng * 2);
    const a1 = -spanAng + ((s + 1) / N_ARC) * (spanAng * 2);
    const pW0 = stadPt(a0, rInner, 0.08), pW1 = stadPt(a1, rInner, 0.08);
    const pWT0 = stadPt(a0, rInner, zLow), pWT1 = stadPt(a1, rInner, zLow);
    poly([pW0, pW1, pWT1, pWT0], s < N_ARC * 0.5 ? steelL : steelM);
    ln(pWT0, pWT1, concL, u * 0.04);
  }

  // Cantilevered Trainer Catwalk Platform jutting over the lagoon (right-center of seawall)
  const catAng = 0.28 * Math.PI;
  const pCat0 = stadPt(catAng - 0.08, rInner, zLow);
  const pCat1 = stadPt(catAng + 0.08, rInner, zLow);
  const pCat2 = stadPt(catAng + 0.07, rInner - 0.85, zLow);
  const pCat3 = stadPt(catAng - 0.07, rInner - 0.85, zLow);
  poly([pCat0, pCat1, pCat2, pCat3], concL, steelD, u * 0.03);
  ln([pCat3[0], pCat3[1] - u * 0.24], [pCat2[0], pCat2[1] - u * 0.24], amber, u * 0.035);
  // Tiny trainer figure in blue uniform standing on the catwalk
  const pTrainer = [(pCat2[0] + pCat3[0]) * 0.5, (pCat2[1] + pCat3[1]) * 0.5];
  ln(pTrainer, [pTrainer[0], pTrainer[1] - u * 0.28], '#0284c7', u * 0.11);
  ell(pTrainer[0], pTrainer[1] - u * 0.34, u * 0.06, u * 0.07, '#fde4c8');

  // Steeply Banked Curved Grandstand Seating Tiers with Colorful Spectators (Drawn Top-to-Bottom)
  const nRows = 9;
  const crowdCols = ['#f8fafc', '#38bdf8', '#facc15', '#fb7185', '#a7f3d0', '#fdba74', '#e2e8f0'];
  for (let row = nRows - 1; row >= 0; row--) {
    const f0 = row / nRows;
    const f1 = (row + 1) / nRows;
    const isConcourse = (row === 4);

    const r0 = rInner + (rOuter - rInner) * f0;
    const r1 = rInner + (rOuter - rInner) * f1;
    const z0 = zLow + (zHigh - zLow) * f0;
    const z1 = isConcourse ? z0 + 0.06 : zLow + (zHigh - zLow) * f1;

    for (let s = 0; s < N_ARC; s++) {
      const a0 = -spanAng + (s / N_ARC) * (spanAng * 2);
      const a1 = -spanAng + ((s + 1) / N_ARC) * (spanAng * 2);

      const pIn0 = stadPt(a0, r0, z0), pIn1 = stadPt(a1, r0, z0);
      const pR0  = stadPt(a0, r0, z1), pR1  = stadPt(a1, r0, z1);
      const pOut0= stadPt(a0, r1, z1), pOut1= stadPt(a1, r1, z1);

      poly([pIn0, pIn1, pR1, pR0], isConcourse ? steelL : steelD);
      poly([pR0, pR1, pOut1, pOut0], isConcourse ? concL : (s < N_ARC * 0.5 ? concM : steelL));

      if (!isConcourse && (s % 2 === row % 2)) {
        const am = (a0 + a1) * 0.5;
        const rm = (r0 + r1) * 0.5;
        const pSpec = stadPt(am, rm, z1 + 0.04);
        const cCol = crowdCols[(row * 7 + s * 3) % crowdCols.length];
        ell(pSpec[0], pSpec[1] - u * 0.06, u * 0.075, u * 0.085, cCol);
        ell(pSpec[0], pSpec[1] - u * 0.14, u * 0.045, u * 0.045, '#fde4c8');
      }
    }
  }

  // Radial concrete stair aisles & steel divider ribs
  [-0.26 * Math.PI, 0, 0.26 * Math.PI].forEach(aAisle => {
    ln(stadPt(aAisle, rInner, zLow + 0.03), stadPt(aAisle, rOuter, zHigh + 0.03), steelD, u * 0.08);
  });

  // Solid Structural Side Bulkhead Walls closing off both ends of the curved grandstands
  [-1, 1].forEach(sideSign => {
    const aEnd = sideSign * spanAng;
    const pInB  = stadPt(aEnd, rInner, 0.08);
    const pOutB = stadPt(aEnd, rOuter + 0.16, 0.00);
    const pInT  = stadPt(aEnd, rInner, zLow);
    const pOutT = stadPt(aEnd, rOuter + 0.16, zHigh + 0.35);

    // Main sloped structural end-wall
    poly([pInB, pOutB, pOutT, pInT], sideSign < 0 ? concM : steelL, steelD, u * 0.035);
    // Thick top coping cap & diagonal steel support rib
    ln(pInT, pOutT, concL, u * 0.08);
    ln(
      [pInB[0] + (pOutB[0] - pInB[0]) * 0.15, pInB[1] + (pOutB[1] - pInB[1]) * 0.15],
      [pInT[0] + (pOutT[0] - pInT[0]) * 0.85, pInT[1] + (pOutT[1] - pInT[1]) * 0.85],
      steelM,
      u * 0.065
    );
    // Horizontal architectural panel seam lines on the side bulkhead
    [0.33, 0.66].forEach(hf => {
      ln(
        [pInB[0] + (pInT[0] - pInB[0]) * hf, pInB[1] + (pInT[1] - pInB[1]) * hf],
        [pOutB[0] + (pOutT[0] - pOutB[0]) * hf, pOutB[1] + (pOutT[1] - pOutB[1]) * hf],
        'rgba(30, 41, 59, 0.35)',
        u * 0.025
      );
    });
  });

  // 4. Iconic Sweeping C-Shaped Steel Rib Arches & Translucent Glass Canopy Roof
  const ribAngles = [-0.38 * Math.PI, -0.13 * Math.PI, 0.13 * Math.PI, 0.38 * Math.PI];
  const canopyFrontPts = [];
  const canopyBackPts  = [];
  const canopyMidPts   = [];

  ribAngles.forEach(ang => {
    const pBase  = stadPt(ang, rOuter + 0.12, zLow + 0.45);
    const pBackT = stadPt(ang, rOuter + 0.18, zHigh + 1.45);
    const pMidT  = stadPt(ang, (rInner + rOuter) * 0.52, zHigh + 1.88);
    const pTip   = stadPt(ang, rInner - 0.35, zHigh + 1.72);

    canopyBackPts.push(pBackT);
    canopyMidPts.push(pMidT);
    canopyFrontPts.push(pTip);

    ctx.strokeStyle = steelD;
    ctx.lineWidth = u * 0.24;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pBase[0], pBase[1]);
    ctx.quadraticCurveTo(pBackT[0], pBackT[1] + u * 0.35, pBackT[0], pBackT[1]);
    ctx.quadraticCurveTo(pMidT[0], pMidT[1], pTip[0], pTip[1]);
    ctx.stroke();

    ctx.strokeStyle = steelL;
    ctx.lineWidth = u * 0.08;
    ctx.stroke();
  });

  for (let i = 0; i < ribAngles.length - 1; i++) {
    const b0 = canopyBackPts[i], b1 = canopyBackPts[i + 1];
    const m0 = canopyMidPts[i],  m1 = canopyMidPts[i + 1];
    const f0 = canopyFrontPts[i], f1 = canopyFrontPts[i + 1];

    poly([b0, b1, m1, m0], 'rgba(186, 230, 253, 0.46)', steelM, u * 0.045);
    poly([m0, m1, f1, f0], 'rgba(224, 242, 254, 0.54)', steelM, u * 0.045);

    [0.33, 0.66].forEach(pf => {
      ln(
        [b0[0] + (m0[0] - b0[0]) * pf, b0[1] + (m0[1] - b0[1]) * pf],
        [b1[0] + (m1[0] - b1[0]) * pf, b1[1] + (m1[1] - b1[1]) * pf],
        'rgba(30, 41, 59, 0.55)', u * 0.025
      );
      ln(
        [m0[0] + (f0[0] - m0[0]) * pf, m0[1] + (f0[1] - m0[1]) * pf],
        [m1[0] + (f1[0] - m1[0]) * pf, m1[1] + (f1[1] - m1[1]) * pf],
        'rgba(30, 41, 59, 0.55)', u * 0.025
      );
    });
  }
  for (let i = 0; i < canopyFrontPts.length - 1; i++) {
    ln(canopyFrontPts[i], canopyFrontPts[i + 1], steelD, u * 0.14);
    ln(canopyFrontPts[i], canopyFrontPts[i + 1], concL, u * 0.045);
  }

  // 5. Full Breach -> Jaw-Snap Chomp -> Submerge Feeding Show Cycle (4.6s loop)
  const cycleLen = 4.6;
  const phase = ((t % cycleLen) + cycleLen) % cycleLen / cycleLen; // 0..1

  let emerge = 0;      // 0 = completely submerged underwater, 1 = full apex breach height
  let jawRatio = 1;    // 1 = wide-open jaws, 0 = snapped tightly shut
  let splashAmp = 0;   // 0..1 splash foam intensity
  let sharkEaten = false;

  if (phase < 0.16) {
    // Underwater buildup & swirling ripples before breach
    emerge = 0;
    jawRatio = 1;
    splashAmp = (phase / 0.16) * 0.25;
  } else if (phase < 0.40) {
    // Explosive vertical breach out of the lagoon with jaws wide open
    const k = (phase - 0.16) / 0.24;
    emerge = Math.sin(k * Math.PI * 0.5); // smooth fast launch to apex (1.0)
    jawRatio = 1;
    splashAmp = 0.25 + emerge * 0.75;
  } else if (phase < 0.54) {
    // Apex hang-time: jaws snap shut on the shark bait!
    const k = (phase - 0.40) / 0.14;
    emerge = 1.0 - k * 0.06;
    jawRatio = Math.max(0, 1 - k * 2.4); // snaps closed quickly
    splashAmp = 1.0;
    sharkEaten = jawRatio < 0.35;
  } else if (phase < 0.80) {
    // Sliding back down into the lagoon with jaws clamped shut
    const k = (phase - 0.54) / 0.26;
    emerge = Math.max(0, (1 - k * k) * 0.94);
    jawRatio = 0;
    splashAmp = (1 - k) * 0.95;
    sharkEaten = true;
  } else {
    // Fully submerged underwater while expanding surface ripples settle & new bait lowers
    const k = (phase - 0.80) / 0.20;
    emerge = 0;
    jawRatio = 1;
    splashAmp = (1 - k) * 0.20;
    sharkEaten = false;
  }

  // Overhead Steel Feeding Crane Boom & Suspended Great White Shark Lure
  const pCraneBase = stadPt(-0.44 * Math.PI, rInner + 0.12, zLow + 0.1);
  const pCraneTop  = stadPt(-0.44 * Math.PI, rInner + 0.12, zHigh + 1.85);
  const pCraneTip  = I(0.55, 0.55, 5.45);

  ln(pCraneBase, pCraneTop, steelD, u * 0.16);
  ln(pCraneTop, pCraneTip, steelM, u * 0.12);
  ln(pCraneTop, pCraneTip, concL, u * 0.04);

  const cableDrop = sharkEaten ? u * 0.30 : u * 0.52;
  const pSharkHook = [pCraneTip[0], pCraneTip[1] + cableDrop];
  ln(pCraneTip, pSharkHook, '#e2e8f0', u * 0.025);

  if (!sharkEaten) {
    poly([
      [pSharkHook[0], pSharkHook[1]],
      [pSharkHook[0] - u * 0.14, pSharkHook[1] + u * 0.28],
      [pSharkHook[0] - u * 0.34, pSharkHook[1] + u * 0.36],
      [pSharkHook[0] - u * 0.14, pSharkHook[1] + u * 0.44],
      [pSharkHook[0], pSharkHook[1] + u * 0.68],
      [pSharkHook[0] + u * 0.14, pSharkHook[1] + u * 0.44],
      [pSharkHook[0] + u * 0.34, pSharkHook[1] + u * 0.36],
      [pSharkHook[0] + u * 0.14, pSharkHook[1] + u * 0.28]
    ], '#64748b', '#1e293b', u * 0.022);
    ell(pSharkHook[0], pSharkHook[1] + u * 0.38, u * 0.08, u * 0.22, '#f8fafc');
  }

  // 6. Colossal Breaching Mosasaurus (Clipped cleanly at the lagoon waterline so it emerges & disappears underwater!)
  const pMosaBase = I(0.55, 0.55, 0.12);
  const mx = pMosaBase[0];
  const waterY = pMosaBase[1] + u * 0.16;

  // Expanding concentric lagoon surface ripples during anticipation, breach & submerge
  const ripRad = u * (0.95 + phase * 1.45);
  ctx.strokeStyle = `rgba(224, 242, 254, ${0.48 * (1 - phase * 0.65)})`;
  ctx.lineWidth = u * 0.036;
  ctx.beginPath();
  ctx.ellipse(mx, waterY - u * 0.04, ripRad, ripRad * 0.48, 0, 0, Math.PI * 2);
  ctx.stroke();

  if (emerge > 0.01) {
    // At emerge = 0, the snout tip sits just below waterY; at emerge = 1, the torso & jaws reach the shark lure
    const riseH = emerge * u * 3.18;
    const my = waterY + u * 2.85 - riseH;

    // Rear splash water curtain behind the Mosasaurus
    ell(mx, waterY - u * 0.06, u * (0.75 + splashAmp * 0.78), u * (0.34 + splashAmp * 0.32), 'rgba(186, 230, 253, 0.55)');
    ell(mx, waterY - u * 0.22 * splashAmp, u * (0.55 + splashAmp * 0.65), u * (0.32 + splashAmp * 0.44), foamMist);

    // Clip the Mosasaurus body strictly above the lagoon waterline (`y <= waterY + u * 0.06`)
    ctx.save();
    ctx.beginPath();
    ctx.rect(mx - u * 2.5, waterY - u * 5.0, u * 5.0, u * 5.06);
    ctx.clip();

    // Massive muscular Mosasaurus neck/torso rising vertically out of the lagoon
    poly([
      [mx - u * 0.78, my + u * 0.35],
      [mx - u * 0.56, my - u * 1.35],
      [mx + u * 0.54, my - u * 1.35],
      [mx + u * 0.80, my + u * 0.35]
    ], mosaMid);
    // Shaded right flank & armored osteoderm ridges
    poly([
      [mx + u * 0.08, my + u * 0.35],
      [mx + u * 0.06, my - u * 1.35],
      [mx + u * 0.54, my - u * 1.35],
      [mx + u * 0.80, my + u * 0.35]
    ], mosaTop);

    // Left & Right Swept Hydrodynamic Flippers
    poly([
      [mx - u * 0.58, my - u * 0.45],
      [mx - u * 1.28, my - u * 0.12],
      [mx - u * 0.95, my + u * 0.18],
      [mx - u * 0.56, my - u * 0.12]
    ], mosaMid, steelD, u * 0.025);
    poly([
      [mx + u * 0.58, my - u * 0.45],
      [mx + u * 1.25, my - u * 0.10],
      [mx + u * 0.92, my + u * 0.20],
      [mx + u * 0.56, my - u * 0.12]
    ], mosaTop, steelD, u * 0.025);

    // Mosasaurus Jaws: Interpolate smoothly from wide-open V (`jawRatio = 1`) to snapped shut (`jawRatio = 0`)
    const openSpread = jawRatio * u * 0.64;
    const pThroat   = [mx, my - u * 1.22];
    const pUpperTip = [mx - u * 0.08 - openSpread, my - u * 2.88];
    const pLowerTip = [mx + u * 0.08 + openSpread * 0.96, my - u * 2.82];

    if (jawRatio > 0.08) {
      // Inner mouth cavity & pale throat palate (visible while jaws are open)
      poly([
        [mx - u * 0.46, my - u * 1.28],
        pUpperTip,
        pThroat,
        pLowerTip,
        [mx + u * 0.46, my - u * 1.28]
      ], '#9f5f68');
      ell(mx, my - u * 1.48, u * 0.26 * jawRatio, u * 0.20 * jawRatio, '#fca5a5');
    }

    // Upper Jaw (Left snout)
    poly([
      [mx - u * 0.56, my - u * 1.25],
      [mx - u * (0.48 + jawRatio * 0.24), my - u * 2.15],
      pUpperTip,
      [mx - u * (0.04 + jawRatio * 0.20), my - u * 1.45]
    ], mosaMid, steelD, u * 0.025);

    // Lower Jaw (Right mandible)
    poly([
      [mx + u * 0.54, my - u * 1.25],
      [mx + u * (0.46 + jawRatio * 0.24), my - u * 2.12],
      pLowerTip,
      [mx + u * (0.04 + jawRatio * 0.20), my - u * 1.45]
    ], mosaBelly, steelD, u * 0.025);

    // Rows of Sharp Conical White Mosasaurus Teeth lining both jaws
    for (let k = 1; k <= 5; k++) {
      const f = k / 6;
      const uStart = mx - u * (0.06 + jawRatio * 0.22);
      const ux = uStart + (pUpperTip[0] - uStart) * f;
      const uy = (my - u * 1.48) + (pUpperTip[1] - (my - u * 1.48)) * f;
      poly([[ux, uy - u * 0.04], [ux + u * 0.10, uy + u * 0.04], [ux - u * 0.02, uy + u * 0.08]], foamW);

      const lStart = mx + u * (0.06 + jawRatio * 0.22);
      const lx = lStart + (pLowerTip[0] - lStart) * f;
      const ly = (my - u * 1.48) + (pLowerTip[1] - (my - u * 1.48)) * f;
      poly([[lx, ly - u * 0.04], [lx - u * 0.10, ly + u * 0.04], [lx + u * 0.02, ly + u * 0.08]], foamW);
    }

    // Glowing Amber Predator Eye & Brow Ridge
    ell(mx - u * 0.40, my - u * 1.56, u * 0.075, u * 0.06, amber);
    ell(mx - u * 0.40, my - u * 1.56, u * 0.025, u * 0.045, '#090d16');

    ctx.restore();
  }

  // Foreground Whitewater Splash Plumes, Cascading Water Sheets & Foam Spray
  if (splashAmp > 0.02) {
    ell(mx, waterY + u * 0.02, u * (0.45 + splashAmp * 1.05), u * (0.18 + splashAmp * 0.38), foamW);
    [
      [-0.78, -0.45, 0.34, 0.58],
      [-0.36, -0.68, 0.38, 0.76],
      [ 0.14, -0.72, 0.40, 0.80],
      [ 0.62, -0.50, 0.34, 0.62],
      [ 0.92, -0.24, 0.28, 0.42]
    ].forEach(([dx, dy, rx, ry], idx) => {
      ell(
        mx + dx * u * (0.5 + splashAmp * 0.5),
        waterY + dy * u * splashAmp,
        rx * u * splashAmp,
        ry * u * splashAmp,
        idx % 2 ? foamW : foamMist
      );
    });

    // Flying water spray droplets around the splash plume
    if (splashAmp > 0.45) {
      [
        [-1.15, -1.05], [-0.95, -1.45], [0.98, -1.25], [1.18, -0.88], [-0.15, -1.35]
      ].forEach(([dx, dy]) => {
        ell(mx + dx * u * splashAmp, waterY + dy * u * splashAmp, u * 0.065 * splashAmp, u * 0.085 * splashAmp, foamW);
      });
    }
  }

  // 7. Foreground Low Splash-Zone Seawall & Safety Railing Framing the Bottom Edge
  const N_FG = 16;
  for (let k = 0; k < N_FG; k++) {
    const a0 = 0.62 * Math.PI + (k / N_FG) * 0.76 * Math.PI;
    const a1 = 0.62 * Math.PI + ((k + 1) / N_FG) * 0.76 * Math.PI;
    const rFgIn = 3.10, rFgOut = 3.48;
    const pI0 = stadPt(a0, rFgIn, 0.08), pI1 = stadPt(a1, rFgIn, 0.08);
    const pO0 = stadPt(a0, rFgOut, 0.00), pO1 = stadPt(a1, rFgOut, 0.00);
    const pI0T = stadPt(a0, rFgIn, 0.48), pI1T = stadPt(a1, rFgIn, 0.48);
    const pO0T = stadPt(a0, rFgOut, 0.48), pO1T = stadPt(a1, rFgOut, 0.48);

    poly([pO0, pO1, pO1T, pO0T], k % 2 ? steelM : steelD);
    poly([pI0T, pI1T, pO1T, pO0T], concM);
    ln([pI0T[0], pI0T[1] - u * 0.18], [pI1T[0], pI1T[1] - u * 0.18], concL, u * 0.032);
    if (k % 3 === 1) {
      ln(pI0T, [pI0T[0], pI0T[1] - u * 0.20], steelL, u * 0.045);
      ell(pI0T[0], pI0T[1] - u * 0.22, u * 0.04, u * 0.04, amber);
    }
  }

  ctx.restore();
}

/* ===== OFFSCREEN 2X RETINA BAKER ===== */
return drawTheaterJurassic;
})(),
  egypt: (() => {
/* ===== SHARED ISOMETRIC & COLOR HELPERS ===== */
function shade(hex, amt) {
  if (!hex || hex[0] !== '#') return hex || '#888888';
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = c => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

function hexPath(c, x, y, R) {
  c.beginPath();
  [[0.866, 0.29], [0, 0.58], [-0.866, 0.29], [-0.866, -0.29], [0, -0.58], [0.866, -0.29]].forEach((v, i) => {
    const px = x + v[0] * R, py = y + v[1] * R;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  });
  c.closePath();
}

const TH = {
  ln(ctx, a, b, c, w) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  },
  ell(ctx, x, y, rx, ry, c, rot) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.2, rx), Math.max(0.2, ry), rot || 0, 0, Math.PI * 2);
    ctx.fill();
  },
  poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.lineJoin = 'round'; ctx.stroke(); }
  },
  iso(x, y, u, X, Y, Z) {
    return [x + (X - Y) * 0.7 * u, y + (X + Y) * 0.35 * u - Z * u];
  },
  box(ctx, x, y, u, x0, x1, y0, y1, z0, z1, cf, ce, ct) {
    const I = (X, Y, Z) => TH.iso(x, y, u, X, Y, Z);
    TH.poly(ctx, [I(x0, y1, z0), I(x1, y1, z0), I(x1, y1, z1), I(x0, y1, z1)], cf);
    TH.poly(ctx, [I(x1, y0, z0), I(x1, y1, z0), I(x1, y1, z1), I(x1, y0, z1)], ce);
    if (ct !== false) {
      TH.poly(ctx, [I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1)], ct);
    }
  }
};

/* ============================================================================
   ANCIENT EGYPT THEATER FACILITY: ENCLOSED BOX MASKED BY GRAND PYLON TEMPLE
   ============================================================================ */
function drawTheaterEgypt(ctx, cx, cy, R, opts = {}) {
  const flip = !!opts.flip;
  const t = opts.t || 0;
  const u = R * 0.098;
  const cyB = cy + R * 0.16;

  const I = (X, Y, Z) => TH.iso(cx, cyB, u, X, Y, Z);
  const poly = (pts, fill, stroke, lw) => TH.poly(ctx, pts, fill, stroke, lw);
  const ln = (a, b, col, w) => TH.ln(ctx, a, b, col, w || u * 0.055);
  const ell = (x, y, rx, ry, fill, rot = 0) => TH.ell(ctx, x, y, rx, ry, fill, rot);
  const box = (x0, x1, y0, y1, z0, z1, cf, ce, ct) =>
    TH.box(ctx, cx, cyB, u, x0, x1, y0, y1, z0, z1, cf, ce || shade(cf, -0.26), ct !== false ? (ct || shade(cf, 0.14)) : false);

  if (opts.tile) {
    hexPath(ctx, cx, cy, R);
    ctx.fillStyle = '#e5c687';
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, R * 0.025);
    ctx.strokeStyle = '#c29b54';
    ctx.stroke();
  }

  ctx.save();
  if (flip) {
    ctx.translate(cx, 0);
    ctx.scale(-1, 1);
    ctx.translate(-cx, 0);
  }

  // Sunlit Egyptian Limestone, Gold Banner & Lapis-Turquoise Palette
  const sandL   = '#f7ebd2'; // Sunlit creamy Egyptian limestone
  const sandF   = '#e8d3a8'; // Main warm sandstone face
  const sandR   = '#c2a674'; // Shaded right wall
  const sandD   = '#997d4d'; // Deep stone shadow
  const gold    = '#facc15'; // Ceremonial gold banners & throne
  const goldM   = '#eab308';
  const goldD   = '#b45309';
  const lapis   = '#1d4ed8'; // Lapis lazuli cornice & obelisk trim
  const turq    = '#0d9488'; // Turquoise sacred pool & papyrus inlay
  const crimson = '#b91c1c'; // Waving royal pennant & carpet
  const cedar   = '#4a2c16'; // Cedar flagpole masts
  const linen   = '#faf8f2'; // Draped white linen portico swags

  // 1. Ground Ambient Shadow & Paved Sandstone Temple Forecourt Plinth
  ell(...I(0.45, 0.35, 0), u * 6.0, u * 3.0, 'rgba(56, 36, 12, 0.30)');
  box(-4.15, 4.15, -3.85, 3.65, 0.00, 0.30, sandR, sandD, sandL);

  // 2. Enclosed Rear Theater Auditorium Box (Masked behind the monumental Pylon facade!)
  //    Tucked behind the pylon towers (Y: -3.55 .. +0.35), styled with Egyptian clerestory
  //    vents, battered side walls, and a cavetto cornice roof so it reads seamlessly as the
  //    Hypostyle Hall / Theater auditorium behind the temple facade!
  const zBox0 = 0.30, zBox1 = 3.85;
  // Slightly battered auditorium box walls
  poly([I(-3.75, 0.35, zBox0), I(3.75, 0.35, zBox0), I(3.55, 0.25, zBox1), I(-3.55, 0.25, zBox1)], sandF);
  poly([I(3.75, -3.55, zBox0), I(3.75, 0.35, zBox0), I(3.55, 0.25, zBox1), I(3.55, -3.40, zBox1)], sandR);
  poly([I(-3.55, -3.40, zBox1), I(3.55, -3.40, zBox1), I(3.55, 0.25, zBox1), I(-3.55, 0.25, zBox1)], sandL);

  // Cavetto cornice cap & clerestory reliefs along the right side of the theater box
  box(-3.65, 3.65, -3.50, 0.35, zBox1 - 0.16, zBox1 + 0.08, sandL, sandR, sandL);
  for (let cyO = -2.95; cyO <= -0.25; cyO += 0.68) {
    // Engaged papyrus pilasters & upper clerestory vents on the side of the auditorium box
    ln(I(3.66, cyO, zBox0), I(3.56, cyO, zBox1 - 0.16), sandL, u * 0.085);
    poly([
      I(3.60, cyO - 0.18, zBox1 - 0.85),
      I(3.60, cyO + 0.18, zBox1 - 0.85),
      I(3.57, cyO + 0.18, zBox1 - 0.36),
      I(3.57, cyO - 0.18, zBox1 - 0.36)
    ], '#291d14', goldD, u * 0.025);
  }

  // 3. Twin Towering Battered Egyptian Pylon Towers Masking the Front of the Box!
  //    Left Tower: X in [-3.85 .. -1.15], Right Tower: X in [1.15 .. 3.85], Y in [0.15 .. 1.65]
  const zPyl0 = 0.30, zPyl1 = 5.45;
  const drawPylonTower = (x0, x1, seedShift) => {
    const xm = (x0 + x1) * 0.5;
    const bat = 0.24; // Classic Egyptian inward batter slope
    const yF0 = 1.68, yB0 = 0.12;
    const yF1 = yF0 - bat, yB1 = yB0 + bat * 0.6;
    const xL0 = x0, xR0 = x1;
    const xL1 = x0 + bat, xR1 = x1 - bat;

    // Front battered pylon face (+Y)
    poly([I(xL0, yF0, zPyl0), I(xR0, yF0, zPyl0), I(xR1, yF1, zPyl1), I(xL1, yF1, zPyl1)], sandL);
    // Right battered pylon face (+X)
    poly([I(xR0, yB0, zPyl0), I(xR0, yF0, zPyl0), I(xR1, yF1, zPyl1), I(xR1, yB1, zPyl1)], sandR);
    // Flat pylon summit terrace
    poly([I(xL1, yB1, zPyl1), I(xR1, yB1, zPyl1), I(xR1, yF1, zPyl1), I(xL1, yF1, zPyl1)], sandL);

    // Flared Cavetto Lotus-Leaf Cornice Crown & Torus Roll Molding
    const cOut = 0.18;
    poly([
      I(xL1, yF1, zPyl1 - 0.42), I(xR1, yF1, zPyl1 - 0.42),
      I(xR1 + cOut, yF1 + cOut, zPyl1 + 0.08), I(xL1 - cOut, yF1 + cOut, zPyl1 + 0.08)
    ], sandF, sandD, u * 0.03);
    poly([
      I(xR1, yB1, zPyl1 - 0.42), I(xR1, yF1, zPyl1 - 0.42),
      I(xR1 + cOut, yF1 + cOut, zPyl1 + 0.08), I(xR1 + cOut, yB1 - cOut, zPyl1 + 0.08)
    ], sandR, sandD, u * 0.03);

    // Painted blue-and-gold lotus-petal stripes along the cavetto cornice
    const nPetals = 9;
    for (let k = 0; k < nPetals; k++) {
      const f = (k + 0.5) / nPetals;
      const px0 = xL1 + (xR1 - xL1) * f;
      const px1 = (xL1 - cOut) + ((xR1 + cOut) - (xL1 - cOut)) * f;
      ln(I(px0, yF1 + 0.01, zPyl1 - 0.38), I(px1, yF1 + cOut + 0.01, zPyl1 + 0.04), k % 2 === 0 ? lapis : goldD, u * 0.045);
    }

    // Torus roll molding lines framing the battered pylon face
    ln(I(xL1, yF1, zPyl1 - 0.42), I(xR1, yF1, zPyl1 - 0.42), goldD, u * 0.055);
    ln(I(xL0 + 0.04, yF0, zPyl0), I(xL1 + 0.04, yF1, zPyl1 - 0.42), sandD, u * 0.045);
    ln(I(xR0 - 0.04, yF0, zPyl0), I(xR1 - 0.04, yF1, zPyl1 - 0.42), sandD, u * 0.045);

    // Carved Hieroglyphic Register Bands & Large Pharaoh Reliefs on Pylon Face
    [1.45, 2.35, 3.25, 4.15].forEach((zr, rIdx) => {
      const f = (zr - zPyl0) / (zPyl1 - zPyl0);
      const xl = xL0 + bat * f + 0.18, xr = xR0 - bat * f - 0.18;
      const yf = yF0 - bat * f + 0.01;
      ln(I(xl, yf, zr), I(xr, yf, zr), 'rgba(130, 98, 52, 0.34)', u * 0.032);
      // Small hieroglyphic cartouche glyphs along the band
      for (let gStep = 0; gStep < 5; gStep++) {
        const gx = xl + ((xr - xl) * (gStep + 0.5)) / 5;
        ell(...I(gx, yf, zr + 0.16), u * 0.045, u * 0.075, rIdx % 2 ? 'rgba(29, 78, 216, 0.38)' : 'rgba(180, 83, 9, 0.42)');
      }
    });

    // Twin Vertical Gold Silk Temple Banners hanging down the upper pylon face (matching reference!)
    [-0.48, 0.48].forEach(offX => {
      const bx = xm + offX;
      const fTop = (zPyl1 - 0.44 - zPyl0) / (zPyl1 - zPyl0);
      const fBot = (zPyl1 - 2.15 - zPyl0) / (zPyl1 - zPyl0);
      const yTop = yF0 - bat * fTop + 0.025;
      const yBot = yF0 - bat * fBot + 0.025;
      poly([
        I(bx - 0.16, yTop, zPyl1 - 0.44),
        I(bx + 0.16, yTop, zPyl1 - 0.44),
        I(bx + 0.16, yBot, zPyl1 - 2.15),
        I(bx,        yBot, zPyl1 - 2.32),
        I(bx - 0.16, yBot, zPyl1 - 2.15)
      ], goldM, goldD, u * 0.025);
      // Sacred solar scarab / Horus emblem on gold banner
      ell(...I(bx, (yTop + yBot) * 0.5 + 0.01, zPyl1 - 1.25), u * 0.075, u * 0.095, '#fef08a');
    });

    // Twin Towering Cedar Flagpoles with Bronze Clamps & Waving Crimson-Gold Pennants!
    const wave = Math.sin(t * 2.6 + seedShift) * u * 0.09;
    [-0.68, 0.68].forEach((fxOff, pIdx) => {
      const fx = xm + fxOff;
      // Recessed vertical flagpole slot niche in the pylon wall
      ln(I(fx, yF0 + 0.01, zPyl0), I(fx, yF1 + 0.01, zPyl1 - 0.42), '#5c4224', u * 0.09);
      // Tall cedar flagpole mast rising well above the pylon roof
      const pPoleB = I(fx, yF0 + 0.06, zPyl0);
      const pPoleT = I(fx, yF1 + 0.06, zPyl1 + 1.55);
      ln(pPoleB, pPoleT, cedar, u * 0.075);
      // Bronze mounting brackets
      [2.1, 3.6].forEach(zb => {
        const fb = (zb - zPyl0) / (zPyl1 - zPyl0);
        const pb = I(fx, yF0 - bat * fb + 0.04, zb);
        ln([pb[0] - u * 0.07, pb[1]], [pb[0] + u * 0.07, pb[1]], goldD, u * 0.055);
      });
      // Gilded spear finial & fluttering swallowtail temple pennant
      ell(pPoleT[0], pPoleT[1], u * 0.065, u * 0.09, gold);
      const wOff = pIdx === 0 ? wave : -wave;
      poly([
        [pPoleT[0], pPoleT[1] + u * 0.08],
        [pPoleT[0] + u * 0.72, pPoleT[1] + u * 0.22 + wOff],
        [pPoleT[0] + u * 0.52, pPoleT[1] + u * 0.36 + wOff * 0.7],
        [pPoleT[0] + u * 0.76, pPoleT[1] + u * 0.50 + wOff],
        [pPoleT[0], pPoleT[1] + u * 0.48]
      ], pIdx === 0 ? crimson : goldM, goldD, u * 0.022);
    });
  };

  drawPylonTower(-3.85, -1.12, 0.0);
  drawPylonTower( 1.12,  3.85, 1.4);

  // 4. Central Papyrus-Columned Portico Stage & Golden Lotus Throne Sanctuary
  //    Bridging the space between the two pylon towers (X in [-1.15 .. +1.15])
  const zPort1 = 3.15;
  // Recessed sanctuary backdrop wall with hieroglyphic reliefs
  poly([I(-1.15, 0.62, 0.30), I(1.15, 0.62, 0.30), I(1.15, 0.62, zPort1), I(-1.15, 0.62, zPort1)], sandF);

  // Stepped Central Stage Platform & Golden Lotus Throne (matching reference!)
  box(-0.78, 0.78, 0.68, 1.55, 0.30, 0.78, sandL, sandR, sandL);
  poly([I(-0.46, 1.55, 0.78), I(0.46, 1.55, 0.78), I(0.46, 2.25, 0.30), I(-0.46, 2.25, 0.30)], sandL);
  poly([I(-0.22, 1.55, 0.79), I(0.22, 1.55, 0.79), I(0.22, 2.25, 0.31), I(-0.22, 2.25, 0.31)], crimson);

  // Sculpted Golden Lotus Petals Backdrop & Royal Seat on the Stage
  const pLotus = I(0, 0.85, 1.32);
  [
    [-0.36, 0.06, 0.24, 0.42, -0.35],
    [ 0.36, 0.06, 0.24, 0.42,  0.35],
    [-0.18, -0.06, 0.22, 0.48, -0.15],
    [ 0.18, -0.06, 0.22, 0.48,  0.15],
    [ 0.00, -0.14, 0.24, 0.56,  0.00]
  ].forEach(([dx, dy, rx, ry, rot], idx) => {
    ell(pLotus[0] + dx * u, pLotus[1] + dy * u, rx * u, ry * u, idx === 4 ? gold : goldM, rot);
  });
  box(-0.22, 0.22, 0.82, 1.12, 0.78, 1.24, goldD, '#78350f', gold);

  // Twin Seated Colossal Pharaoh Statues Flanking the Portico Stage
  [-1.02, 1.02].forEach(sx => {
    box(sx - 0.24, sx + 0.24, 1.35, 1.85, 0.30, 1.15, '#4b5563', '#1f2937', '#6b7280');
    ln(I(sx, 1.58, 1.15), I(sx, 1.58, 2.15), '#374151', u * 0.26);
    ell(...I(sx, 1.58, 2.30), u * 0.16, u * 0.20, goldM);
  });

  // Portico Entablature Roof & 4 Papyrus-Capital Columns with Draped White Linen Festoons
  box(-1.26, 1.26, 0.62, 2.18, zPort1 - 0.34, zPort1, sandL, sandR, sandL);
  ln(I(-1.28, 2.19, zPort1 - 0.16), I(1.28, 2.19, zPort1 - 0.16), lapis, u * 0.065);

  const drawPapyrusCol = (cxO, cyO, z0, z1) => {
    const pB = I(cxO, cyO, z0), pT = I(cxO, cyO, z1);
    ln(pB, pT, sandL, u * 0.18);
    ln([pB[0] + u * 0.05, pB[1]], [pT[0] + u * 0.05, pT[1]], sandR, u * 0.06);
    // Flared polychrome papyrus blossom capital
    poly([
      [pT[0] - u * 0.12, pT[1] + u * 0.22],
      [pT[0] + u * 0.12, pT[1] + u * 0.22],
      [pT[0] + u * 0.22, pT[1]],
      [pT[0] - u * 0.22, pT[1]]
    ], goldM, turq, u * 0.03);
  };
  [-0.86, -0.32, 0.32, 0.86].forEach(px => drawPapyrusCol(px, 2.05, 0.30, zPort1 - 0.34));

  // White linen stage curtains & draped festoon swags across the portico lintel
  [-0.86, -0.32, 0.32, 0.86].forEach((px, idx) => {
    const pTop = I(px, 2.08, zPort1 - 0.34);
    poly([
      [pTop[0] - u * 0.11, pTop[1]],
      [pTop[0] + u * 0.11, pTop[1]],
      [pTop[0] + u * 0.09, pTop[1] + u * (idx === 1 || idx === 2 ? 0.58 : 0.82)],
      [pTop[0] - u * 0.09, pTop[1] + u * (idx === 1 || idx === 2 ? 0.58 : 0.82)]
    ], linen, '#d6cfc2', u * 0.02);
  });

  // 5. Twin Gilded Obelisks, Burning Incense Braziers & Sacred Courtyard Reflecting Pools
  [-2.65, 2.65].forEach(ox => {
    const oy = 2.45;
    box(ox - 0.32, ox + 0.32, oy - 0.32, oy + 0.32, 0.30, 0.72, sandL, sandR, goldM);
    const w0 = 0.22, w1 = 0.14, hOb = 3.15;
    poly([I(ox - w0, oy + w0, 0.72), I(ox + w0, oy + w0, 0.72), I(ox + w1, oy + w1, hOb), I(ox - w1, oy + w1, hOb)], sandL);
    poly([I(ox + w0, oy - w0, 0.72), I(ox + w0, oy + w0, 0.72), I(ox + w1, oy + w1, hOb), I(ox + w1, oy - w1, hOb)], sandR);
    const pTip = I(ox, oy, hOb + 0.42);
    poly([I(ox - w1, oy + w1, hOb), I(ox + w1, oy + w1, hOb), pTip], gold);
    poly([I(ox + w1, oy - w1, hOb), I(ox + w1, oy + w1, hOb), pTip], goldD);
  });

  // Twin Turquoise Sacred Reflecting Pools & Burning Bronze Braziers in Forecourt
  poly([I(-2.35, 2.55, 0.31), I(-0.78, 2.55, 0.31), I(-0.78, 3.45, 0.31), I(-2.35, 3.45, 0.31)], turq, goldD, u * 0.035);
  poly([I( 0.78, 2.55, 0.31), I( 2.35, 2.55, 0.31), I( 2.35, 3.45, 0.31), I( 0.78, 3.45, 0.31)], turq, goldD, u * 0.035);

  const flicker = Math.sin(t * 6.5) * u * 0.025;
  [-0.95, 0.95].forEach(bx => {
    const pBr = I(bx, 2.28, 0.30);
    ln(pBr, [pBr[0], pBr[1] - u * 0.34], goldD, u * 0.16);
    ell(pBr[0], pBr[1] - u * 0.38, u * 0.16 + flicker, u * 0.22 + flicker, '#f97316');
    ell(pBr[0], pBr[1] - u * 0.34, u * 0.08, u * 0.12, '#fef08a');
  });

  ctx.restore();
}

/* ===== OFFSCREEN 2X RETINA BAKER ===== */
return drawTheaterEgypt;
})(),
  babylon: (() => {
/* ===== DETERMINISTIC PRNG & COLOR UTILITIES ===== */
function mulberry32(seed) {
  let a = seed | 0;
  return function() {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shade(hex, amt) {
  if (!hex || hex[0] !== '#') return hex || '#888888';
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const adj = c => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return `rgb(${adj(r)},${adj(g)},${adj(b)})`;
}

/* ===== ISOMETRIC PROJECTION & VECTOR PRIMITIVES ===== */
function isoProject(cx, cy, u, X, Y, Z, rot = 0) {
  let rx = X, ry = Y;
  if (rot !== 0) {
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    rx = X * c - Y * s;
    ry = X * s + Y * c;
  }
  return [
    cx + (rx - ry) * 0.7 * u,
    cy + (rx + ry) * 0.35 * u - Z * u
  ];
}

function drawPoly(ctx, pts, fill, stroke, lw = 1) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function drawLine(ctx, a, b, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
}

function drawEllipse(ctx, x, y, rx, ry, fill, rot = 0, stroke = null, lw = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.2, rx), Math.max(0.2, ry), rot, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

/* ===== BEVELLED SANDSTONE HEX BASE TILE ===== */
function drawSandstoneHexBase(ctx, cx, cy, R, showGuides = false) {
  const verts = [
    [0.866, 0.29],
    [0, 0.58],
    [-0.866, 0.29],
    [-0.866, -0.29],
    [0, -0.58],
    [0.866, -0.29]
  ].map(([vx, vy]) => [cx + vx * R, cy + vy * R]);

  const depth = R * 0.085;

  // Ambient drop shadow under hex slab
  ctx.save();
  ctx.beginPath();
  verts.forEach(([vx, vy], i) => {
    const sy = vy + depth * 1.35;
    i === 0 ? ctx.moveTo(vx, sy) : ctx.lineTo(vx, sy);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(2, 6, 18, 0.55)';
  ctx.fill();
  ctx.restore();

  // Front-left bevel face (v1 -> v2) & front-right bevel face (v0 -> v1) & right side (v5 -> v0)
  const bevelFaces = [
    { i0: 1, i1: 2, col: '#b8894c' },
    { i0: 0, i1: 1, col: '#946934' },
    { i0: 5, i1: 0, col: '#785225' }
  ];
  bevelFaces.forEach(({ i0, i1, col }) => {
    const p0 = verts[i0], p1 = verts[i1];
    drawPoly(ctx, [
      p0, p1,
      [p1[0], p1[1] + depth],
      [p0[0], p0[1] + depth]
    ], col, '#5c3d19', 1);
  });

  // Top desert-ochre sandstone hex surface with warm sun gradient
  const grad = ctx.createLinearGradient(cx - R * 0.85, cy - R * 0.55, cx + R * 0.85, cy + R * 0.55);
  grad.addColorStop(0.00, '#edd09e');
  grad.addColorStop(0.52, '#dcb67a');
  grad.addColorStop(1.00, '#c49a5b');

  drawPoly(ctx, verts, grad, '#f7e3bd', Math.max(1.4, R * 0.012));

  // Subtle carved sandstone flagstone grid lines on top face
  ctx.save();
  drawPoly(ctx, verts, null);
  ctx.clip();
  ctx.strokeStyle = 'rgba(130, 88, 38, 0.16)';
  ctx.lineWidth = Math.max(1, R * 0.005);
  for (let k = -3; k <= 3; k++) {
    ctx.beginPath();
    ctx.moveTo(cx - R + k * R * 0.28, cy - R * 0.6);
    ctx.lineTo(cx + R + k * R * 0.28, cy + R * 0.4);
    ctx.stroke();
  }
  ctx.restore();

  if (showGuides) {
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.9, cy);
    ctx.lineTo(cx + R * 0.9, cy);
    ctx.moveTo(cx, cy - R * 0.62);
    ctx.lineTo(cx, cy + R * 0.62);
    ctx.stroke();
    ctx.setLineDash([]);
    drawEllipse(ctx, cx, cy, 4, 4, '#f43f5e');
    ctx.restore();
  }
}

/* ============================================================================
   MAIN RENDERER: ISHTAR GATE GRAND THEATER (ANCIENT BABYLON)
   ============================================================================ */
function drawTheaterBabylon(ctx, cx, cy, R, opts = {}) {
  const rot = opts.rot || 0;
  const t = opts.t || 0;
  const u = R * 0.096;
  const cyB = cy + R * 0.14;

  const I = (X, Y, Z) => isoProject(cx, cyB, u, X, Y, Z, rot);
  const poly = (pts, fill, stroke, lw) => drawPoly(ctx, pts, fill, stroke, lw);
  const ln = (a, b, col, w) => drawLine(ctx, a, b, col, w || u * 0.05);
  const ell = (x, y, rx, ry, fill, rAng = 0, stroke = null, lw = 1) =>
    drawEllipse(ctx, x, y, rx, ry, fill, rAng, stroke, lw);

  // Determine which vertical faces are visible under rotation `rot`
  // In standard isometric (rot = 0): +Y is front-left, +X is front-right.
  // Under rotation `rot`: local +Y normal is (-sin(rot), cos(rot)), local +X normal is (cos(rot), sin(rot)).
  const normFront = [-Math.sin(rot), Math.cos(rot)]; // +Y face normal
  const normRight = [ Math.cos(rot), Math.sin(rot)]; // +X face normal
  const normBack  = [ Math.sin(rot),-Math.cos(rot)]; // -Y face normal
  const normLeft  = [-Math.cos(rot),-Math.sin(rot)]; // -X face normal

  // Screen-downward visibility test (in iso, screen +Y points along (+1, +1) in rotated world coords)
  const visFront = (normFront[0] + normFront[1]) > -0.05;
  const visRight = (normRight[0] + normRight[1]) > -0.05;
  const visBack  = (normBack[0]  + normBack[1])  > -0.05;
  const visLeft  = (normLeft[0]  + normLeft[1])  > -0.05;

  // Painter-sorted 3D prism helper supporting arbitrary 90-degree rotation cleanly
  const drawPrism = (x0, x1, y0, y1, z0, z1, cols) => {
    const { front, right, back, left, top, stroke, lw } = cols;
    const faces = [];
    if (visBack && back) {
      faces.push({
        pts: [I(x0, y0, z0), I(x1, y0, z0), I(x1, y0, z1), I(x0, y0, z1)],
        fill: back
      });
    }
    if (visLeft && left) {
      faces.push({
        pts: [I(x0, y0, z0), I(x0, y1, z0), I(x0, y1, z1), I(x0, y0, z1)],
        fill: left
      });
    }
    if (visFront && front) {
      faces.push({
        pts: [I(x0, y1, z0), I(x1, y1, z0), I(x1, y1, z1), I(x0, y1, z1)],
        fill: front
      });
    }
    if (visRight && right) {
      faces.push({
        pts: [I(x1, y0, z0), I(x1, y1, z0), I(x1, y1, z1), I(x1, y0, z1)],
        fill: right
      });
    }
    faces.forEach(f => poly(f.pts, f.fill, stroke, lw));
    if (top !== false) {
      poly([I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1)], top, stroke, lw);
    }
  };

  // Palette: Lapis-Lazuli Glazed Brick, Desert Mudbrick Ochre, Gold & Ivory Reliefs
  const mudL     = '#edd3a6'; // Sunlit ochre plaster
  const mudF     = '#d9b47c'; // Main warm mudbrick wall
  const mudR     = '#b38b54'; // Shaded mudbrick right face
  const mudD     = '#8a6636'; // Deep ochre shadow
  const lapisL   = '#1675eb'; // Sunlit glazed lapis-lazuli blue
  const lapisF   = '#0b5ec9'; // Iconic cobalt Ishtar blue
  const lapisR   = '#08479e'; // Shaded glazed blue side
  const lapisD   = '#052e6b'; // Deep lapis shadow
  const gold     = '#facc15'; // Glazed yellow-gold trim & sirrush dragons
  const goldM    = '#eab308';
  const goldD    = '#b45309';
  const ivory    = '#faf8f2'; // White glazed bulls & rosette petals
  const bronze   = '#422a14'; // Wrought bronze gate & braziers
  const turq     = '#0d9488'; // Turquoise glazed accent

  // Helper: White Daisy / Rosette Floral Medallion (`*`)
  const drawRosette = (pt, rad) => {
    const [px, py] = pt;
    ell(px, py, rad * 1.15, rad * 1.15, '#1e293b');
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI;
      const dx = Math.cos(a) * rad * 0.92;
      const dy = Math.sin(a) * rad * 0.92;
      ln([px - dx, py - dy], [px + dx, py + dy], ivory, Math.max(0.8, rad * 0.34));
    }
    ell(px, py, rad * 0.38, rad * 0.38, gold);
  };

  // Helper: Stepped Crow-Step Crenellations (Merlons) along a 3D wall edge
  const drawCrenellations = (pA, pB, count, hStep, colFill, colShade) => {
    for (let k = 0; k < count; k++) {
      const f0 = (k + 0.14) / count;
      const f1 = (k + 0.86) / count;
      const fm = (f0 + f1) * 0.5;
      const q0 = [pA[0] + (pB[0] - pA[0]) * f0, pA[1] + (pB[1] - pA[1]) * f0];
      const q1 = [pA[0] + (pB[0] - pA[0]) * f1, pA[1] + (pB[1] - pA[1]) * f1];
      const qm = [pA[0] + (pB[0] - pA[0]) * fm, pA[1] + (pB[1] - pA[1]) * fm];
      const wHalf = (q1[0] - q0[0]) * 0.5;
      const yHalf = (q1[1] - q0[1]) * 0.5;

      // 3-step Babylonian crow-step merlon silhouette
      poly([
        q0,
        [q0[0], q0[1] - hStep * 0.42],
        [q0[0] + wHalf * 0.34, q0[1] + yHalf * 0.34 - hStep * 0.42],
        [q0[0] + wHalf * 0.34, q0[1] + yHalf * 0.34 - hStep * 0.76],
        [qm[0] - wHalf * 0.24, qm[1] - yHalf * 0.24 - hStep * 0.76],
        [qm[0] - wHalf * 0.24, qm[1] - yHalf * 0.24 - hStep],
        [qm[0] + wHalf * 0.24, qm[1] + yHalf * 0.24 - hStep],
        [qm[0] + wHalf * 0.24, qm[1] + yHalf * 0.24 - hStep * 0.76],
        [q1[0] - wHalf * 0.34, q1[1] - yHalf * 0.34 - hStep * 0.76],
        [q1[0] - wHalf * 0.34, q1[1] - yHalf * 0.34 - hStep * 0.42],
        [q1[0], q1[1] - hStep * 0.42],
        q1
      ], colFill, colShade, Math.max(0.6, u * 0.015));

      // Tiny white rosette dot inside each merlon
      ell(qm[0], qm[1] - hStep * 0.36, u * 0.032, u * 0.032, ivory);
    }
  };

  // Helper: Bas-Relief Sacred Animal Silhouette (Sirrush Dragon in Gold / Aurochs Bull in Ivory)
  const drawReliefCreature = (centerPt, dirX, scaleU, isDragon) => {
    const [cx0, cy0] = centerPt;
    const fill = isDragon ? gold : ivory;
    const shd  = isDragon ? goldD : '#cbd5e1';
    const sx = dirX * scaleU;
    const sy = scaleU;

    // Legs & torso
    ln([cx0 - sx * 0.24, cy0 + sy * 0.04], [cx0 - sx * 0.28, cy0 + sy * 0.24], shd, scaleU * 0.06);
    ln([cx0 + sx * 0.22, cy0 + sy * 0.04], [cx0 + sx * 0.26, cy0 + sy * 0.24], shd, scaleU * 0.06);
    ell(cx0, cy0, Math.abs(sx) * 0.34, sy * 0.11, fill);

    if (isDragon) {
      // Long slender sirrush neck, horned head & raised tail
      ln([cx0 + sx * 0.24, cy0 - sy * 0.02], [cx0 + sx * 0.38, cy0 - sy * 0.24], fill, scaleU * 0.075);
      ell(cx0 + sx * 0.42, cy0 - sy * 0.26, Math.abs(sx) * 0.11, sy * 0.06, fill);
      ln([cx0 - sx * 0.30, cy0 - sy * 0.02], [cx0 - sx * 0.46, cy0 - sy * 0.22], fill, scaleU * 0.05);
    } else {
      // Muscular aurochs bull shoulder hump & forward-curving horn
      ell(cx0 + sx * 0.22, cy0 - sy * 0.05, Math.abs(sx) * 0.18, sy * 0.13, fill);
      ln([cx0 + sx * 0.34, cy0 - sy * 0.08], [cx0 + sx * 0.46, cy0 - sy * 0.20], ivory, scaleU * 0.045);
      ln([cx0 - sx * 0.32, cy0 - sy * 0.02], [cx0 - sx * 0.40, cy0 + sy * 0.14], shd, scaleU * 0.04);
    }
  };

  // Helper: Draw a Glazed Lapis-Lazuli Band with Yellow/Black Borders & White Rosettes
  const drawGlazedFriezeBand = (p0, p1, hBand, nRosettes) => {
    const p0T = [p0[0], p0[1] - hBand];
    const p1T = [p1[0], p1[1] - hBand];
    poly([p0, p1, p1T, p0T], lapisD);
    ln(p0, p1, gold, Math.max(1, hBand * 0.22));
    ln(p0T, p1T, gold, Math.max(1, hBand * 0.22));
    for (let k = 0; k < nRosettes; k++) {
      const f = (k + 0.5) / nRosettes;
      drawRosette([
        p0[0] + (p1[0] - p0[0]) * f,
        p0[1] + (p1[1] - p0[1]) * f - hBand * 0.5
      ], hBand * 0.24);
    }
  };

  // 1. Soft Ground Contact Shadow & Paved Processional Way Forecourt
  ell(...I(0.15, 0.25, 0), u * 4.5, u * 2.35, 'rgba(38, 22, 6, 0.32)', rot * 0.5);

  // Processional Way paved sandstone approach leading up to the Ishtar Gate
  poly([
    I(-1.45, 1.35, 0.01), I(1.45, 1.35, 0.01),
    I(1.45, 3.65, 0.01), I(-1.45, 3.65, 0.01)
  ], '#f2dec0', '#b8894c', u * 0.03);
  // Subtle turquoise-and-gold ceremonial runner down the center of the Processional Way
  poly([
    I(-0.48, 1.35, 0.015), I(0.48, 1.35, 0.015),
    I(0.48, 3.65, 0.015), I(-0.48, 3.65, 0.015)
  ], 'rgba(13, 148, 136, 0.28)');

  // 2. ENCLOSED MUDBRICK & GLAZE THEATER AUDITORIUM BOX (Masked Behind the Ishtar Gate!)
  //    X: -2.95 .. +2.95, Y: -3.15 .. +0.35, Z: 0 .. 4.35
  const bx0 = -2.95, bx1 = 2.95;
  const by0 = -3.15, by1 = 0.35;
  const bz1 = 4.35;

  drawPrism(bx0, bx1, by0, by1, 0, bz1, {
    front: mudF,
    right: mudR,
    back:  mudR,
    left:  mudL,
    top:   mudL,
    stroke: mudD,
    lw: u * 0.025
  });

  // Raised Clerestory Roof Deck & Acoustic Lantern Monitor atop the Theater Box
  drawPrism(-2.15, 2.15, -2.55, -0.35, bz1, bz1 + 0.56, {
    front: mudL,
    right: mudR,
    back:  mudR,
    left:  mudL,
    top:   '#f7e6c8',
    stroke: mudD,
    lw: u * 0.022
  });
  // Clerestory louver vents along the raised theater roof monitor
  for (let vx = -1.65; vx <= 1.65; vx += 0.66) {
    if (visFront) {
      poly([
        I(vx - 0.16, -0.34, bz1 + 0.14), I(vx + 0.16, -0.34, bz1 + 0.14),
        I(vx + 0.16, -0.34, bz1 + 0.42), I(vx - 0.16, -0.34, bz1 + 0.42)
      ], '#291d14', goldM, u * 0.02);
    }
  }

  // Blind Recessed Architectural Pilasters & Glazed Frieze along the Box Side Walls
  for (let py = -2.75; py <= -0.15; py += 0.65) {
    if (visRight) {
      ln(I(bx1 + 0.01, py, 0), I(bx1 + 0.01, py, bz1 - 0.25), mudL, u * 0.09);
      ln(I(bx1 + 0.02, py + 0.05, 0), I(bx1 + 0.02, py + 0.05, bz1 - 0.25), mudD, u * 0.035);
    }
    if (visLeft) {
      ln(I(bx0 - 0.01, py, 0), I(bx0 - 0.01, py, bz1 - 0.25), mudF, u * 0.09);
    }
  }
  if (visRight) {
    drawGlazedFriezeBand(I(bx1 + 0.02, by0, bz1 - 0.38), I(bx1 + 0.02, by1, bz1 - 0.38), u * 0.24, 7);
    drawCrenellations(I(bx1, by0, bz1), I(bx1, by1, bz1), 7, u * 0.28, mudL, mudD);
  }
  if (visLeft) {
    drawGlazedFriezeBand(I(bx0 - 0.02, by1, bz1 - 0.38), I(bx0 - 0.02, by0, bz1 - 0.38), u * 0.24, 7);
    drawCrenellations(I(bx0, by1, bz1), I(bx0, by0, bz1), 7, u * 0.28, mudL, mudD);
  }
  if (visBack) {
    drawCrenellations(I(bx1, by0, bz1), I(bx0, by0, bz1), 10, u * 0.28, mudF, mudD);
  }

  // 3. MONUMENTAL LAPIS-LAZULI BLUE ISHTAR GATE FACADE MASKING THE FRONT
  //    Central Curtain Bridge Wall (X: -1.35 .. +1.35, Y: +0.35 .. +1.15, Z: 0 .. 4.95)
  //    Twin Tall Bastion Towers (X: -3.25 .. -1.15 and +1.15 .. +3.25, Y: +0.35 .. +1.45, Z: 0 .. 6.25)
  const zBridge = 4.95;
  const zTower  = 6.25;

  // Draw the Central Bridge Wall first so the projecting Bastion Towers overlap it cleanly
  drawPrism(-1.25, 1.25, 0.35, 1.15, 0, zBridge, {
    front: lapisF,
    right: lapisR,
    back:  lapisD,
    left:  lapisL,
    top:   lapisL,
    stroke: lapisD,
    lw: u * 0.025
  });

  if (visFront) {
    // Upper frieze band & stepped crenellations on the central bridge wall
    drawGlazedFriezeBand(I(-1.15, 1.16, zBridge - 0.42), I(1.15, 1.16, zBridge - 0.42), u * 0.32, 6);
    drawCrenellations(I(-1.15, 1.15, zBridge), I(1.15, 1.15, zBridge), 5, u * 0.32, lapisL, lapisD);

    // Semicircular Arched Portal & Radiating White-and-Gold Rosette Archivolt
    const archHalfW = 0.72;
    const zSpring   = 2.15;
    const zCrown    = 2.92;
    const nArchSegs = 16;

    // Outer gold & lapis archivolt arch frame
    const outerArchPts = [I(-archHalfW - 0.18, 1.165, 0), I(-archHalfW - 0.18, 1.165, zSpring)];
    for (let s = 0; s <= nArchSegs; s++) {
      const ang = Math.PI - (s / nArchSegs) * Math.PI;
      const ax = Math.cos(ang) * (archHalfW + 0.18);
      const az = zSpring + Math.sin(ang) * (zCrown - zSpring + 0.18);
      outerArchPts.push(I(ax, 1.165, az));
    }
    outerArchPts.push(I(archHalfW + 0.18, 1.165, zSpring), I(archHalfW + 0.18, 1.165, 0));
    poly(outerArchPts, lapisD, gold, u * 0.045);

    // Radiating white rosettes along the semicircular arch ring
    for (let s = 1; s < nArchSegs; s += 2) {
      const ang = Math.PI - (s / nArchSegs) * Math.PI;
      const ax = Math.cos(ang) * (archHalfW + 0.09);
      const az = zSpring + Math.sin(ang) * (zCrown - zSpring + 0.09);
      drawRosette(I(ax, 1.17, az), u * 0.068);
    }

    // Inner Archway Opening: Warm Golden Theater Lobby Glow & Ornate Wrought-Bronze Lattice Gate
    const innerArchPts = [I(-archHalfW, 1.17, 0), I(-archHalfW, 1.17, zSpring)];
    for (let s = 0; s <= nArchSegs; s++) {
      const ang = Math.PI - (s / nArchSegs) * Math.PI;
      const ax = Math.cos(ang) * archHalfW;
      const az = zSpring + Math.sin(ang) * (zCrown - zSpring);
      innerArchPts.push(I(ax, 1.17, az));
    }
    innerArchPts.push(I(archHalfW, 1.17, zSpring), I(archHalfW, 1.17, 0));

    // Warm golden-amber theater interior glow behind the wrought-bronze gate
    const glowGrad = ctx.createLinearGradient(
      I(0, 1.17, zCrown)[0], I(0, 1.17, zCrown)[1],
      I(0, 1.17, 0)[0], I(0, 1.17, 0)[1]
    );
    glowGrad.addColorStop(0.0, '#1e1b18');
    glowGrad.addColorStop(0.45, '#78350f');
    glowGrad.addColorStop(1.0, '#f59e0b');
    poly(innerArchPts, glowGrad);

    // Ornate Wrought-Bronze Double Gate Lattice Bars & Medallions
    ctx.save();
    poly(innerArchPts, null);
    ctx.clip();
    for (let gx = -0.54; gx <= 0.54; gx += 0.18) {
      ln(I(gx, 1.175, 0), I(gx, 1.175, zCrown), bronze, u * 0.032);
    }
    for (let gz = 0.45; gz <= 2.45; gz += 0.48) {
      ln(I(-archHalfW, 1.175, gz), I(archHalfW, 1.175, gz), bronze, u * 0.032);
    }
    // Central gate meeting stile & golden ring knockers
    ln(I(0, 1.18, 0), I(0, 1.18, zCrown), '#1c1208', u * 0.05);
    ell(...I(-0.18, 1.18, 1.15), u * 0.075, u * 0.085, gold);
    ell(...I( 0.18, 1.18, 1.15), u * 0.075, u * 0.085, gold);
    ctx.restore();

    // Re-stroke arch border cleanly
    poly(innerArchPts, null, goldD, u * 0.035);

    // Flanking single-column bas-relief animals on the narrow piers beside the arch
    [0.55, 1.25, 1.95, 2.65].forEach((zr, rIdx) => {
      const isDragon = rIdx % 2 === 0;
      drawReliefCreature(I(-0.98, 1.17, zr),  1, u * 0.42, isDragon);
      drawReliefCreature(I( 0.98, 1.17, zr), -1, u * 0.42, isDragon);
    });
  }

  // Helper: Draw one of the Twin Square-Bastioned Lapis-Lazuli Ishtar Towers
  const drawIshtarTower = (tx0, tx1, dirFacing) => {
    const ty0 = 0.35, ty1 = 1.45;
    drawPrism(tx0, tx1, ty0, ty1, 0, zTower, {
      front: lapisF,
      right: lapisR,
      back:  lapisD,
      left:  lapisL,
      top:   lapisL,
      stroke: lapisD,
      lw: u * 0.025
    });

    const xm = (tx0 + tx1) * 0.5;
    const zUpperTier = 4.95;

    if (visFront) {
      // Base plinth glazed rosette frieze
      drawGlazedFriezeBand(I(tx0, ty1 + 0.01, 0.04), I(tx1, ty1 + 0.01, 0.04), u * 0.26, 5);

      // Vertical gold-and-white rosette trim strips framing the left & right edges of the tower front
      const insetX = 0.14;
      [tx0 + insetX, tx1 - insetX].forEach(vx => {
        ln(I(vx, ty1 + 0.01, 0.30), I(vx, ty1 + 0.01, zUpperTier - 0.15), gold, u * 0.075);
        for (let rz = 0.55; rz <= zUpperTier - 0.45; rz += 0.58) {
          drawRosette(I(vx, ty1 + 0.015, rz), u * 0.048);
        }
      });

      // 6 Stacked Rows of Alternating Golden Sirrush Dragons & Ivory Aurochs Bulls (2 per row!)
      const rowsZ = [0.68, 1.34, 2.00, 2.66, 3.32, 3.98];
      rowsZ.forEach((zr, rIdx) => {
        const isDragon = rIdx % 2 === 0;
        drawReliefCreature(I(xm - 0.44, ty1 + 0.015, zr), dirFacing, u * 0.52, isDragon);
        drawReliefCreature(I(xm + 0.44, ty1 + 0.015, zr), dirFacing, u * 0.52, isDragon);
      });

      // Mid-tower horizontal glazed rosette cornice separating main shaft from upper watch-tier
      drawGlazedFriezeBand(I(tx0 - 0.03, ty1 + 0.02, zUpperTier - 0.18), I(tx1 + 0.03, ty1 + 0.02, zUpperTier - 0.18), u * 0.28, 5);

      // Upper Watch-Tier Pair of Recessed Circular Shield/Bullseye Bosses (Exact Reference Match!)
      [-0.46, 0.46].forEach(bxOff => {
        const pBoss = I(xm + bxOff, ty1 + 0.02, zUpperTier + 0.56);
        ell(pBoss[0], pBoss[1], u * 0.22, u * 0.25, gold);
        ell(pBoss[0], pBoss[1], u * 0.16, u * 0.18, lapisD);
        ell(pBoss[0], pBoss[1], u * 0.09, u * 0.10, '#090d16');
        ell(pBoss[0] - u * 0.03, pBoss[1] - u * 0.03, u * 0.03, u * 0.03, '#38bdf8');
      });

      // Top tower glazed rosette frieze & stepped crow-step crenellations
      drawGlazedFriezeBand(I(tx0 - 0.03, ty1 + 0.02, zTower - 0.34), I(tx1 + 0.03, ty1 + 0.02, zTower - 0.34), u * 0.28, 5);
      drawCrenellations(I(tx0, ty1, zTower), I(tx1, ty1, zTower), 4, u * 0.34, lapisL, lapisD);
    }

    if (visRight) {
      drawGlazedFriezeBand(I(tx1 + 0.01, ty0, 0.04), I(tx1 + 0.01, ty1, 0.04), u * 0.26, 3);
      [1.05, 2.15, 3.25].forEach((zr, rIdx) => {
        drawReliefCreature(I(tx1 + 0.015, (ty0 + ty1) * 0.5, zr), 1, u * 0.48, rIdx % 2 === 0);
      });
      drawGlazedFriezeBand(I(tx1 + 0.02, ty0 - 0.02, zUpperTier - 0.18), I(tx1 + 0.02, ty1 + 0.02, zUpperTier - 0.18), u * 0.28, 3);
      drawGlazedFriezeBand(I(tx1 + 0.02, ty0 - 0.02, zTower - 0.34), I(tx1 + 0.02, ty1 + 0.02, zTower - 0.34), u * 0.28, 3);
      drawCrenellations(I(tx1, ty0, zTower), I(tx1, ty1, zTower), 3, u * 0.34, lapisR, lapisD);
    }

    if (visLeft) {
      drawGlazedFriezeBand(I(tx0 - 0.01, ty1, 0.04), I(tx0 - 0.01, ty0, 0.04), u * 0.26, 3);
      [1.05, 2.15, 3.25].forEach((zr, rIdx) => {
        drawReliefCreature(I(tx0 - 0.015, (ty0 + ty1) * 0.5, zr), -1, u * 0.48, rIdx % 2 === 0);
      });
      drawGlazedFriezeBand(I(tx0 - 0.02, ty1 + 0.02, zUpperTier - 0.18), I(tx0 - 0.02, ty0 - 0.02, zUpperTier - 0.18), u * 0.28, 3);
      drawGlazedFriezeBand(I(tx0 - 0.02, ty1 + 0.02, zTower - 0.34), I(tx0 - 0.02, ty0 - 0.02, zTower - 0.34), u * 0.28, 3);
      drawCrenellations(I(tx0, ty1, zTower), I(tx0, ty0, zTower), 3, u * 0.34, lapisL, lapisD);
    }
  };

  drawIshtarTower(-3.25, -1.15,  1);
  drawIshtarTower( 1.15,  3.25, -1);

  // 4. Processional Way Guardian Lion Plinths & Flickering Bronze Fire Braziers
  const flicker1 = Math.sin(t * 7.2) * u * 0.03;
  const flicker2 = Math.cos(t * 6.4) * u * 0.03;

  [[-1.65, 1.95, flicker1], [1.65, 1.95, flicker2]].forEach(([gx, gy, flk]) => {
    // Low glazed blue & gold guardian plinth
    drawPrism(gx - 0.34, gx + 0.34, gy - 0.42, gy + 0.42, 0, 0.54, {
      front: lapisF,
      right: lapisR,
      back:  lapisD,
      left:  lapisL,
      top:   goldM,
      stroke: lapisD,
      lw: u * 0.02
    });
    // Sculpted golden striding lion figure atop plinth
    const pLion = I(gx, gy, 0.72);
    ell(pLion[0], pLion[1], u * 0.26, u * 0.13, gold);
    ell(pLion[0] + (gx < 0 ? u * 0.14 : -u * 0.14), pLion[1] - u * 0.06, u * 0.12, u * 0.12, goldD);
  });

  // Twin Ceremonial Bronze Fire Braziers flanking the Ishtar Gate Archway
  [[-1.08, 1.48, flicker1], [1.08, 1.48, flicker2]].forEach(([bx, by, flk]) => {
    const pBase = I(bx, by, 0);
    const pBowl = [pBase[0], pBase[1] - u * 0.52];
    ln(pBase, pBowl, bronze, u * 0.16);
    ell(pBowl[0], pBowl[1], u * 0.22, u * 0.11, goldD);
    // Animated flame plume
    ell(pBowl[0], pBowl[1] - u * 0.14, u * 0.20 + flk, u * 0.28 + flk, 'rgba(249, 115, 22, 0.42)');
    ell(pBowl[0], pBowl[1] - u * 0.12, u * 0.12 + flk * 0.6, u * 0.18 + flk * 0.6, '#f97316');
    ell(pBowl[0], pBowl[1] - u * 0.09, u * 0.06, u * 0.10, '#fef08a');
  });

  // 5. Subtle Desert Dust & Golden Sun Motes when Animation is Enabled
  if (t > 0) {
    const rnd = mulberry32(8088);
    for (let m = 0; m < 10; m++) {
      const mx = cx + (rnd() - 0.5) * R * 1.45 + Math.sin(t * 1.1 + m) * u * 0.25;
      const my = cy - R * 0.15 + (rnd() - 0.5) * R * 0.95 - ((t * 12 + m * 19) % (R * 0.65));
      const alpha = 0.25 + 0.25 * Math.sin(t * 2.5 + m * 1.7);
      ell(mx, my, u * 0.032, u * 0.032, `rgba(253, 224, 71, ${alpha.toFixed(2)})`);
    }
  }
}

/* ===== 2X RETINA TRANSPARENT PNG BAKER ===== */
return drawTheaterBabylon;
})(),
  japan: (() => {
/* ===== DETERMINISTIC PRNG & COLOR UTILITIES ===== */
function mulberry32(seed) {
  let a = seed | 0;
  return function() {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shade(hex, amt) {
  if (!hex || hex[0] !== '#') return hex || '#888888';
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const adj = c => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return `rgb(${adj(r)},${adj(g)},${adj(b)})`;
}

/* ===== ISOMETRIC PROJECTION & VECTOR PRIMITIVES ===== */
function isoProject(cx, cy, u, X, Y, Z, rot = 0) {
  let rx = X, ry = Y;
  if (rot !== 0) {
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    rx = X * c - Y * s;
    ry = X * s + Y * c;
  }
  return [
    cx + (rx - ry) * 0.7 * u,
    cy + (rx + ry) * 0.35 * u - Z * u
  ];
}

function drawPoly(ctx, pts, fill, stroke, lw = 1) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function drawLine(ctx, a, b, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
}

function drawEllipse(ctx, x, y, rx, ry, fill, rot = 0, stroke = null, lw = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.2, rx), Math.max(0.2, ry), rot, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

/* ===== BEVELLED NEUTRAL STONE / GRAVEL HEX BASE TILE ===== */
function drawJapanGardenHexBase(ctx, cx, cy, R, showGuides = false) {
  const verts = [
    [0.866, 0.29],
    [0, 0.58],
    [-0.866, 0.29],
    [-0.866, -0.29],
    [0, -0.58],
    [0.866, -0.29]
  ].map(([vx, vy]) => [cx + vx * R, cy + vy * R]);

  const depth = R * 0.085;

  // Ambient drop shadow under hex slab
  ctx.save();
  ctx.beginPath();
  verts.forEach(([vx, vy], i) => {
    const sy = vy + depth * 1.35;
    i === 0 ? ctx.moveTo(vx, sy) : ctx.lineTo(vx, sy);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(2, 6, 18, 0.58)';
  ctx.fill();
  ctx.restore();

  // Bevelled stone side faces
  const bevelFaces = [
    { i0: 1, i1: 2, col: '#64748b' },
    { i0: 0, i1: 1, col: '#475569' },
    { i0: 5, i1: 0, col: '#334155' }
  ];
  bevelFaces.forEach(({ i0, i1, col }) => {
    const p0 = verts[i0], p1 = verts[i1];
    drawPoly(ctx, [
      p0, p1,
      [p1[0], p1[1] + depth],
      [p0[0], p0[1] + depth]
    ], col, '#1e293b', 1);
  });

  // Clean neutral raked-stone hex surface
  const grad = ctx.createLinearGradient(cx - R * 0.85, cy - R * 0.55, cx + R * 0.85, cy + R * 0.55);
  grad.addColorStop(0.00, '#cbd5e1');
  grad.addColorStop(0.50, '#b0bccb');
  grad.addColorStop(1.00, '#94a3b8');

  drawPoly(ctx, verts, grad, '#e2e8f0', Math.max(1.4, R * 0.012));

  if (showGuides) {
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.9, cy);
    ctx.lineTo(cx + R * 0.9, cy);
    ctx.moveTo(cx, cy - R * 0.62);
    ctx.lineTo(cx, cy + R * 0.62);
    ctx.stroke();
    ctx.setLineDash([]);
    drawEllipse(ctx, cx, cy, 4, 4, '#f43f5e');
    ctx.restore();
  }
}

/* ============================================================================
   MAIN RENDERER: PHOENIX HALL (BYŌDŌ-IN) GRAND THEATER (JAPAN)
   Standalone Building Complex (No Pond, Flowers, Lanterns, or Bridges)
   ============================================================================ */
function drawTheaterJapan(ctx, cx, cy, R, opts = {}) {
  const rot = opts.rot || 0;
  const t = opts.t || 0;
  const u = R * 0.098;
  const cyB = cy + R * 0.14;

  const I = (X, Y, Z) => isoProject(cx, cyB, u, X, Y, Z, rot);
  const poly = (pts, fill, stroke, lw) => drawPoly(ctx, pts, fill, stroke, lw);
  const ln = (a, b, col, w) => drawLine(ctx, a, b, col, w || u * 0.05);
  const ell = (x, y, rx, ry, fill, rAng = 0, stroke = null, lw = 1) =>
    drawEllipse(ctx, x, y, rx, ry, fill, rAng, stroke, lw);

  // Face visibility tests under rotation `rot`
  const normFront = [-Math.sin(rot), Math.cos(rot)]; // +Y face normal
  const normRight = [ Math.cos(rot), Math.sin(rot)]; // +X face normal
  const normBack  = [ Math.sin(rot),-Math.cos(rot)]; // -Y face normal
  const normLeft  = [-Math.cos(rot),-Math.sin(rot)]; // -X face normal

  const visFront = (normFront[0] + normFront[1]) > -0.05;
  const visRight = (normRight[0] + normRight[1]) > -0.05;
  const visBack  = (normBack[0]  + normBack[1])  > -0.05;
  const visLeft  = (normLeft[0]  + normLeft[1])  > -0.05;

  // Painter-sorted 3D prism helper
  const drawPrism = (x0, x1, y0, y1, z0, z1, cols) => {
    const { front, right, back, left, top, stroke, lw } = cols;
    const faces = [];
    if (visBack && back) {
      faces.push({ pts: [I(x0, y0, z0), I(x1, y0, z0), I(x1, y0, z1), I(x0, y0, z1)], fill: back });
    }
    if (visLeft && left) {
      faces.push({ pts: [I(x0, y0, z0), I(x0, y1, z0), I(x0, y1, z1), I(x0, y0, z1)], fill: left });
    }
    if (visFront && front) {
      faces.push({ pts: [I(x0, y1, z0), I(x1, y1, z0), I(x1, y1, z1), I(x0, y1, z1)], fill: front });
    }
    if (visRight && right) {
      faces.push({ pts: [I(x1, y0, z0), I(x1, y1, z0), I(x1, y1, z1), I(x1, y0, z1)], fill: right });
    }
    faces.forEach(f => poly(f.pts, f.fill, stroke, lw));
    if (top !== false) {
      poly([I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1)], top, stroke, lw);
    }
  };

  // Authentic Heian-Period Byōdō-in Palette
  const plasW    = '#ffffff'; // Pure white shikkui plaster highlight
  const plasF    = '#f4f0e8'; // Warm white shikkui plaster wall
  const plasR    = '#dcd5c7'; // Shaded right plaster wall
  const vermL    = '#e04836'; // Sunlit vermilion lacquer
  const vermF    = '#c43222'; // Iconic Byōdō-in vermilion red
  const vermR    = '#942115'; // Shaded vermilion side
  const vermD    = '#69140c'; // Deep vermilion timber shadow
  const timber   = '#362218'; // Dark structural hinoki timber beams
  const roofL    = '#4a5568'; // Sunlit slate-charcoal kawara tile
  const roofF    = '#323c4d'; // Charcoal-blue kawara roof tile
  const roofR    = '#1e2533'; // Shaded right kawara slope
  const roofD    = '#111622'; // Deep roof eave shadow
  const jade     = '#158066'; // Tokyō bracket & frieze green accent
  const gold     = '#facc15'; // Gilded hōō phoenix finials & ridge caps
  const goldD    = '#a16207';
  const stoneL   = '#e2e8f0'; // White-grey granite plinth
  const stoneF   = '#cbd5e1';
  const stoneR   = '#94a3b8';
  const goldM    = '#eab308';

  // Helper: Crisp Faceted Japanese Irimoya (Hip-and-Gable) Roof with Upturned Eave Corners
  const drawJapaneseRoof = (x0, x1, y0, y1, zBase, rise, optsRoof = {}) => {
    const {
      overhang = 0.32,
      upturn = 0.22,
      ridgeAxis = 'X',
      phoenixFinials = false,
      jewelFinial = false,
      ridgeGold = true,
      gableInset = 0.58
    } = optsRoof;

    const xm = (x0 + x1) * 0.5;
    const ym = (y0 + y1) * 0.5;

    // 4 outer eave corners with subtle upturned feiyan/sori lift
    const eFL = I(x0 - overhang, y1 + overhang, zBase + upturn);
    const eFR = I(x1 + overhang, y1 + overhang, zBase + upturn);
    const eBR = I(x1 + overhang, y0 - overhang, zBase + upturn);
    const eBL = I(x0 - overhang, y0 - overhang, zBase + upturn);

    // Mid-eave points (slightly lower than corners to give authentic upturned corner sweep)
    const mF = I(xm, y1 + overhang * 0.96, zBase);
    const mR = I(x1 + overhang * 0.96, ym, zBase);
    const mB = I(xm, y0 - overhang * 0.96, zBase);
    const mL = I(x0 - overhang * 0.96, ym, zBase);

    // Under-eave dark timber rafter soffit plate
    poly([eFL, mF, eFR, mR, eBR, mB, eBL, mL], roofD);

    if (ridgeAxis === 'X') {
      const rL = I(x0 + gableInset, ym, zBase + rise);
      const rR = I(x1 - gableInset, ym, zBase + rise);
      const gL = I(x0 + gableInset * 0.55, ym, zBase + rise * 0.62);
      const gR = I(x1 - gableInset * 0.55, ym, zBase + rise * 0.62);

      // Back-left slope
      poly([eBL, mL, eFL, gL, rL, rR, gR, eBR, mB], roofL);
      // Front main slope (+Y)
      poly([eFL, mF, eFR, gR, rR, rL, gL], roofF);
      // Right hip skirt (+X)
      poly([eFR, mR, eBR, gR], roofR);
      // Left hip skirt (-X)
      poly([eBL, mL, eFL, gL], roofL);

      // Triangular Irimoya gable infill triangles at ends of main ridge
      poly([rL, gL, I(x0 + gableInset * 0.55, ym - 0.16, zBase + rise * 0.60), I(x0 + gableInset * 0.55, ym + 0.16, zBase + rise * 0.60)], plasW, timber, u * 0.02);
      poly([rR, gR, I(x1 - gableInset * 0.55, ym - 0.16, zBase + rise * 0.60), I(x1 - gableInset * 0.55, ym + 0.16, zBase + rise * 0.60)], plasR, timber, u * 0.02);

      // Kawara tile rib lines along front slope
      const nRibs = Math.max(5, Math.round((x1 - x0) * 2.2));
      for (let k = 1; k < nRibs; k++) {
        const f = k / nRibs;
        const pTop = [rL[0] + (rR[0] - rL[0]) * f, rL[1] + (rR[1] - rL[1]) * f];
        const pBot = [eFL[0] + (eFR[0] - eFL[0]) * f, eFL[1] + (eFR[1] - eFL[1]) * f];
        ln(pTop, pBot, 'rgba(15, 23, 42, 0.35)', u * 0.024);
      }
      // Tile ribs on right hip skirt
      for (let k = 1; k <= 3; k++) {
        const f = k / 4;
        const pBot = [eFR[0] + (eBR[0] - eFR[0]) * f, eFR[1] + (eBR[1] - eFR[1]) * f];
        ln(gR, pBot, 'rgba(10, 15, 28, 0.42)', u * 0.022);
      }

      // Crisp eave edge & descending hip ridges
      ln(eFL, mF, stoneL, u * 0.032);
      ln(mF, eFR, stoneL, u * 0.032);
      ln(eFR, mR, stoneF, u * 0.030);
      ln(mR, eBR, stoneF, u * 0.030);
      ln(eFL, gL, stoneF, u * 0.030);
      ln(eFR, gR, stoneF, u * 0.030);
      ln(eBR, gR, stoneR, u * 0.028);
      ln(gL, rL, stoneL, u * 0.036);
      ln(gR, rR, stoneL, u * 0.036);

      // Main horizontal ridge beam
      ln(rL, rR, ridgeGold ? gold : stoneL, u * 0.075);

      // Iconic Golden Hōō (Phoenix) Finials perched on both ends of the Central Hall ridge!
      if (phoenixFinials) {
        [rL, rR].forEach((rp, idx) => {
          const dir = idx === 0 ? -1 : 1;
          // Pedestal block
          ell(rp[0], rp[1] - u * 0.04, u * 0.09, u * 0.06, goldD);
          // Outstretched phoenix body, arched neck & tail plumes
          poly([
            [rp[0], rp[1] - u * 0.06],
            [rp[0] + dir * u * 0.14, rp[1] - u * 0.24],
            [rp[0] + dir * u * 0.20, rp[1] - u * 0.42],
            [rp[0] + dir * u * 0.06, rp[1] - u * 0.34],
            [rp[0] - dir * u * 0.12, rp[1] - u * 0.46],
            [rp[0] - dir * u * 0.06, rp[1] - u * 0.22]
          ], gold, goldD, u * 0.02);
          ell(rp[0] + dir * u * 0.18, rp[1] - u * 0.44, u * 0.05, u * 0.05, '#fef08a');
        });
      }

      if (jewelFinial) {
        const pMid = [(rL[0] + rR[0]) * 0.5, (rL[1] + rR[1]) * 0.5];
        ell(pMid[0], pMid[1] - u * 0.06, u * 0.11, u * 0.07, goldD);
        ln(pMid, [pMid[0], pMid[1] - u * 0.32], gold, u * 0.065);
        ell(pMid[0], pMid[1] - u * 0.34, u * 0.085, u * 0.085, '#fef08a');
      }
    } else {
      // Pyramid / Square Pavilion Hōgyō-zukuri roof (for the Rōkaku corner turrets)
      const pApex = I(xm, ym, zBase + rise);
      poly([eBL, mL, eFL, pApex], roofL);
      poly([eFL, mF, eFR, pApex], roofF);
      poly([eFR, mR, eBR, pApex], roofR);
      poly([eBR, mB, eBL, pApex], roofR);

      ln(eFL, mF, stoneL, u * 0.028);
      ln(mF, eFR, stoneL, u * 0.028);
      ln(eFR, mR, stoneF, u * 0.026);
      ln(mR, eBR, stoneF, u * 0.026);
      ln(eFL, pApex, stoneF, u * 0.032);
      ln(eFR, pApex, stoneF, u * 0.032);
      ln(eBR, pApex, stoneR, u * 0.028);

      if (jewelFinial) {
        ell(pApex[0], pApex[1] - u * 0.04, u * 0.12, u * 0.07, goldD);
        ln(pApex, [pApex[0], pApex[1] - u * 0.36], gold, u * 0.065);
        ell(pApex[0], pApex[1] - u * 0.38, u * 0.09, u * 0.09, '#fef08a');
      }
    }
  };

  // =========================================================================
  // 1. TIGHT GROUND CONTACT SHADOW & CLEAN GRANITE FOUNDATION PLINTH
  // =========================================================================
  poly([
    I(-3.65, 1.55, 0.00), I(3.65, 1.55, 0.00),
    I(3.65, -3.35, 0.00), I(-3.65, -3.35, 0.00)
  ], 'rgba(15, 23, 42, 0.32)');

  // Clean Low Granite Foundation Plinth (`Z: 0.00 .. 0.18`) directly under the building
  drawPrism(-3.55, 3.55, -3.25, 1.48, 0.00, 0.18, {
    front: stoneR,
    right: '#64748b',
    back:  '#64748b',
    left:  stoneF,
    top:   stoneL,
    stroke: '#64748b',
    lw: u * 0.02
  });

  // =========================================================================
  // 2. ENCLOSED TRADITIONAL JAPANESE AUDITORIUM BOX (Masked Behind Facade!)
  //    X: -3.10 .. +3.10, Y: -3.20 .. +0.35, Z: 0.18 .. 4.30
  // =========================================================================
  const bx0 = -3.10, bx1 = 3.10;
  const by0 = -3.20, by1 = 0.35;
  const bz0 = 0.18,  bz1 = 4.30;

  // Stone foundation plinth under auditorium box
  drawPrism(bx0 - 0.06, bx1 + 0.06, by0 - 0.06, by1, bz0, bz0 + 0.42, {
    front: stoneF, right: stoneR, back: stoneR, left: stoneL, top: stoneL, stroke: '#64748b', lw: u * 0.02
  });

  // White shikkui-plaster enclosed auditorium box walls
  drawPrism(bx0, bx1, by0, by1, bz0 + 0.42, bz1, {
    front: plasF,
    right: plasR,
    back:  plasR,
    left:  plasW,
    top:   plasF,
    stroke: timber,
    lw: u * 0.022
  });

  // Dark Hinoki timber structural post-and-beam framing on the enclosed box walls
  for (let ty = -2.85; ty <= 0.15; ty += 0.75) {
    if (visRight) {
      ln(I(bx1 + 0.01, ty, bz0 + 0.42), I(bx1 + 0.01, ty, bz1), timber, u * 0.085);
    }
    if (visLeft) {
      ln(I(bx0 - 0.01, ty, bz0 + 0.42), I(bx0 - 0.01, ty, bz1), timber, u * 0.085);
    }
  }
  for (let tx = -2.75; tx <= 2.75; tx += 1.10) {
    if (visBack) {
      ln(I(tx, by0 - 0.01, bz0 + 0.42), I(tx, by0 - 0.01, bz1), timber, u * 0.085);
    }
  }
  // Horizontal nageshi tie-beams & vermilion trim bands wrapping the auditorium box
  [1.85, 3.15, bz1 - 0.18].forEach((zb, idx) => {
    const bCol = idx === 2 ? vermF : timber;
    const bW   = idx === 2 ? u * 0.11 : u * 0.065;
    if (visRight) ln(I(bx1 + 0.015, by0, zb), I(bx1 + 0.015, by1, zb), bCol, bW);
    if (visLeft)  ln(I(bx0 - 0.015, by0, zb), I(bx0 - 0.015, by1, zb), bCol, bW);
    if (visBack)  ln(I(bx0, by0 - 0.015, zb), I(bx1, by0 - 0.015, zb), bCol, bW);
  });

  // Shōji warm backlit lattice clerestory windows along the upper box flanks
  for (let wy = -2.45; wy <= -0.25; wy += 0.75) {
    if (visRight) {
      poly([
        I(bx1 + 0.015, wy - 0.22, 3.30), I(bx1 + 0.015, wy + 0.22, 3.30),
        I(bx1 + 0.015, wy + 0.22, 3.92), I(bx1 + 0.015, wy - 0.22, 3.92)
      ], '#fef3c7', timber, u * 0.025);
    }
    if (visLeft) {
      poly([
        I(bx0 - 0.015, wy - 0.22, 3.30), I(bx0 - 0.015, wy + 0.22, 3.30),
        I(bx0 - 0.015, wy + 0.22, 3.92), I(bx0 - 0.015, wy - 0.22, 3.92)
      ], '#fef9c3', timber, u * 0.025);
    }
  }

  // Main Charcoal-Blue Kawara Tiled Roof & Raised Upper Clerestory Monitor over Auditorium Box
  drawJapaneseRoof(bx0, bx1, by0, by1, bz1, 1.38, {
    overhang: 0.34,
    upturn: 0.24,
    ridgeAxis: 'X',
    ridgeGold: true,
    gableInset: 0.72
  });

  // Raised Upper Acoustic Clerestory Lantern Monitor atop the Main Box Roof
  const zMon0 = bz1 + 0.92, zMon1 = bz1 + 1.54;
  drawPrism(-1.85, 1.85, -2.15, -0.75, zMon0, zMon1, {
    front: plasW, right: plasR, back: plasR, left: plasW, top: plasF, stroke: timber, lw: u * 0.02
  });
  drawJapaneseRoof(-1.85, 1.85, -2.15, -0.75, zMon1, 0.86, {
    overhang: 0.26,
    upturn: 0.18,
    ridgeAxis: 'X',
    jewelFinial: true,
    ridgeGold: true,
    gableInset: 0.45
  });

  // =========================================================================
  // 3. MONUMENTAL BYŌDŌ-IN (PHOENIX HALL) FACADE MASKING THE FRONT (`Y: +0.35 .. +1.55`)
  //    - Left & Right Elevated Wing Corridors (Yoku-rō) + Corner Turrets (Rōkaku)
  //    - Central Two-Story Main Hall (Chū-dō) with Golden Hōō Phoenix Finials
  // =========================================================================

  // Helper: Draw one of the Symmetrical Wing Corridors (Yoku-rō) & Corner Turret (Rōkaku)
  const drawPhoenixWing = (sideSign) => {
    // sideSign = -1 for Left Wing (X: -3.45 .. -1.15), +1 for Right Wing (X: +1.15 .. +3.45)
    const xInner = sideSign * 1.15;
    const xTurIn = sideSign * 2.45;
    const xOuter = sideSign * 3.45;
    const wx0 = Math.min(xInner, xTurIn), wx1 = Math.max(xInner, xTurIn);
    const tx0 = Math.min(xTurIn, xOuter), tx1 = Math.max(xTurIn, xOuter);
    const wy0 = 0.35, wy1 = 1.25;
    const ty0 = 0.35, ty1 = 1.38;

    // 3A. Elevated Gallery Corridor (Yoku-rō)
    const zDeck = 1.38;
    const zGalTop = 2.75;
    // Lower stilted vermilion support pillars standing in the shallow stone plinth
    [wx0 + 0.15, (wx0 + wx1) * 0.5, wx1 - 0.15].forEach(px => {
      ln(I(px, wy1 - 0.06, 0.16), I(px, wy1 - 0.06, zDeck), vermF, u * 0.12);
      ln(I(px, wy0 + 0.06, 0.16), I(px, wy0 + 0.06, zDeck), vermR, u * 0.11);
    });
    // Lower horizontal vermilion tie-beam
    if (visFront) ln(I(wx0, wy1 - 0.04, 0.72), I(wx1, wy1 - 0.04, 0.72), vermF, u * 0.075);

    // Elevated gallery deck & red balustrade railing
    drawPrism(wx0, wx1, wy0, wy1, zDeck, zDeck + 0.18, {
      front: vermL, right: vermR, back: vermD, left: vermL, top: '#7c2d12', stroke: vermD, lw: u * 0.018
    });
    if (visFront) {
      ln(I(wx0, wy1 + 0.02, zDeck + 0.44), I(wx1, wy1 + 0.02, zDeck + 0.44), vermL, u * 0.055);
      for (let bx = wx0 + 0.18; bx <= wx1 - 0.12; bx += 0.34) {
        ln(I(bx, wy1 + 0.02, zDeck + 0.18), I(bx, wy1 + 0.02, zDeck + 0.44), vermF, u * 0.045);
      }
    }

    // Upper corridor colonnade, white plaster frieze & charcoal-blue tiled corridor roof
    [wx0 + 0.15, (wx0 + wx1) * 0.5, wx1 - 0.15].forEach(px => {
      ln(I(px, wy1 - 0.05, zDeck + 0.18), I(px, wy1 - 0.05, zGalTop), vermL, u * 0.11);
    });
    drawPrism(wx0, wx1, wy0, wy1, zGalTop - 0.42, zGalTop, {
      front: plasW, right: plasR, back: plasR, left: plasW, top: vermF, stroke: vermD, lw: u * 0.018
    });
    if (visFront) {
      ln(I(wx0, wy1 + 0.01, zGalTop - 0.42), I(wx1, wy1 + 0.01, zGalTop - 0.42), vermF, u * 0.065);
      ln(I(wx0, wy1 + 0.01, zGalTop), I(wx1, wy1 + 0.01, zGalTop), jade, u * 0.065);
    }
    drawJapaneseRoof(wx0, wx1, wy0, wy1, zGalTop, 0.78, {
      overhang: 0.22,
      upturn: 0.16,
      ridgeAxis: 'X',
      ridgeGold: false,
      gableInset: 0.25
    });

    // 3B. Corner Two-Tiered Pavilion Turret (Rōkaku) anchoring each wing end!
    const zTur1 = 3.15;
    const zTur2 = 4.35;

    // Lower open-pillar turret stage
    [tx0 + 0.12, tx1 - 0.12].forEach(px => {
      [ty0 + 0.12, ty1 - 0.12].forEach(py => {
        ln(I(px, py, 0.16), I(px, py, zTur1), vermF, u * 0.13);
      });
    });
    // Mid-level turret gallery deck & balustrade
    drawPrism(tx0 - 0.04, tx1 + 0.04, ty0 - 0.04, ty1 + 0.04, zDeck, zDeck + 0.20, {
      front: vermL, right: vermR, back: vermD, left: vermL, top: '#7c2d12', stroke: vermD, lw: u * 0.018
    });
    if (visFront) {
      ln(I(tx0 - 0.04, ty1 + 0.05, zDeck + 0.46), I(tx1 + 0.04, ty1 + 0.05, zDeck + 0.46), vermL, u * 0.055);
    }
    if (visRight && sideSign > 0) {
      ln(I(tx1 + 0.05, ty0 - 0.04, zDeck + 0.46), I(tx1 + 0.05, ty1 + 0.04, zDeck + 0.46), vermR, u * 0.055);
    }

    // First-tier white plaster upper frieze & eaves roof
    drawPrism(tx0, tx1, ty0, ty1, zTur1 - 0.56, zTur1, {
      front: plasW, right: plasR, back: plasR, left: plasW, top: vermF, stroke: vermD, lw: u * 0.018
    });
    drawJapaneseRoof(tx0, tx1, ty0, ty1, zTur1, 0.72, {
      overhang: 0.28,
      upturn: 0.20,
      ridgeAxis: 'Y',
      ridgeGold: false,
      gableInset: 0.28
    });

    // Second-tier upper turret belvedere box & crowning Hōgyō pyramid roof with jewel finial
    const ins2 = 0.18;
    drawPrism(tx0 + ins2, tx1 - ins2, ty0 + ins2, ty1 - ins2, zTur1 + 0.35, zTur2, {
      front: plasW, right: plasR, back: plasR, left: plasW, top: vermF, stroke: timber, lw: u * 0.018
    });
    // Vermilion corner pillars & window lattice on upper turret story
    if (visFront) {
      ln(I(tx0 + ins2, ty1 - ins2 + 0.01, zTur1 + 0.35), I(tx0 + ins2, ty1 - ins2 + 0.01, zTur2), vermL, u * 0.09);
      ln(I(tx1 - ins2, ty1 - ins2 + 0.01, zTur1 + 0.35), I(tx1 - ins2, ty1 - ins2 + 0.01, zTur2), vermF, u * 0.09);
      ln(I(tx0 + ins2, ty1 - ins2 + 0.01, zTur2 - 0.06), I(tx1 - ins2, ty1 - ins2 + 0.01, zTur2 - 0.06), jade, u * 0.065);
    }
    drawJapaneseRoof(tx0 + ins2, tx1 - ins2, ty0 + ins2, ty1 - ins2, zTur2, 0.88, {
      overhang: 0.26,
      upturn: 0.20,
      ridgeAxis: 'P',
      jewelFinial: true
    });
  };

  drawPhoenixWing(-1);
  drawPhoenixWing( 1);

  // 3C. Central Two-Story Main Hall (Chū-dō) Masking the Center Front (`X: -1.18 .. +1.18`, `Y: +0.35 .. +1.55`)
  const cx0 = -1.18, cx1 = 1.18;
  const cy0 = 0.35,  cy1 = 1.55;
  const zBase = 0.56;
  const zLowRoof = 2.95;
  const zTopRoof = 4.65;

  // White granite podium platform & central ceremonial steps (`Z: 0.16 .. 0.56`)
  drawPrism(cx0 - 0.08, cx1 + 0.08, cy0, cy1 + 0.08, 0.16, zBase, {
    front: stoneL, right: stoneR, back: stoneR, left: stoneL, top: stoneL, stroke: '#64748b', lw: u * 0.02
  });
  if (visFront) {
    poly([
      I(-0.56, cy1 + 0.42, 0.16), I(0.56, cy1 + 0.42, 0.16),
      I(0.56, cy1 + 0.08, zBase), I(-0.56, cy1 + 0.08, zBase)
    ], stoneL, '#64748b', u * 0.02);
    for (let s = 1; s < 4; s++) {
      const f = s / 4;
      ln(I(-0.56, cy1 + 0.42 - 0.34 * f, 0.16 + 0.40 * f), I(0.56, cy1 + 0.42 - 0.34 * f, 0.16 + 0.40 * f), stoneR, u * 0.022);
    }
  }

  // Lower Story: Vermilion timber & white plaster sanctuary core with lattice doors
  drawPrism(cx0 + 0.12, cx1 - 0.12, cy0, cy1 - 0.16, zBase, zLowRoof, {
    front: vermF, right: vermR, back: plasR, left: vermL, top: vermF, stroke: vermD, lw: u * 0.02
  });

  // Front Veranda Colonnade (6 tall vermilion columns across `cy1`) & Ornate Lattice Doors
  const colXs = [-1.12, -0.66, -0.24, 0.24, 0.66, 1.12];
  colXs.forEach(px => {
    ln(I(px, cy1, zBase), I(px, cy1, zLowRoof), vermL, u * 0.14);
    // Gold-and-jade tokyō bracket capital atop each column
    ell(...I(px, cy1, zLowRoof - 0.06), u * 0.12, u * 0.07, jade);
  });

  if (visFront) {
    // Central sanctuary portal doors revealing warm golden lantern glow inside
    poly([
      I(-0.34, cy1 - 0.15, zBase), I(0.34, cy1 - 0.15, zBase),
      I(0.34, cy1 - 0.15, zLowRoof - 0.48), I(-0.34, cy1 - 0.15, zLowRoof - 0.48)
    ], '#29150c', gold, u * 0.035);
    // Warm golden glow inside the sanctuary shrine
    const glowPulse = 0.85 + 0.15 * Math.sin(t * 3.0);
    poly([
      I(-0.22, cy1 - 0.14, zBase + 0.04), I(0.22, cy1 - 0.14, zBase + 0.04),
      I(0.22, cy1 - 0.14, zLowRoof - 0.62), I(-0.22, cy1 - 0.14, zLowRoof - 0.62)
    ], `rgba(251, 191, 36, ${(0.42 * glowPulse).toFixed(2)})`);

    // Flanking vermilion shitomido lattice panels on left & right bays
    [-0.78, 0.78].forEach(bx => {
      poly([
        I(bx - 0.24, cy1 - 0.15, zBase + 0.28), I(bx + 0.24, cy1 - 0.15, zBase + 0.28),
        I(bx + 0.24, cy1 - 0.15, zLowRoof - 0.52), I(bx - 0.24, cy1 - 0.15, zLowRoof - 0.52)
      ], vermL, goldD, u * 0.025);
      ln(I(bx - 0.24, cy1 - 0.14, (zBase + zLowRoof) * 0.48), I(bx + 0.24, cy1 - 0.14, (zBase + zLowRoof) * 0.48), goldM, u * 0.028);
    });

    // Horizontal vermilion lintel beam & green-and-gold tokyō bracket frieze
    ln(I(cx0, cy1 + 0.01, zLowRoof - 0.34), I(cx1, cy1 + 0.01, zLowRoof - 0.34), vermL, u * 0.085);
    ln(I(cx0, cy1 + 0.01, zLowRoof - 0.12), I(cx1, cy1 + 0.01, zLowRoof - 0.12), jade, u * 0.085);
  }

  // Lower Eave Skirt Roof (Mokoshi) wrapping the Central Main Hall
  drawJapaneseRoof(cx0, cx1, cy0, cy1, zLowRoof, 0.92, {
    overhang: 0.28,
    upturn: 0.20,
    ridgeAxis: 'X',
    ridgeGold: false,
    gableInset: 0.36
  });

  // Upper Clerestory Story of the Central Main Hall (`z: 3.45 .. 4.65`)
  const ux0 = -0.94, ux1 = 0.94;
  const uy0 = 0.42,  uy1 = 1.32;
  drawPrism(ux0, ux1, uy0, uy1, zLowRoof + 0.42, zTopRoof, {
    front: plasW, right: plasR, back: plasR, left: plasW, top: vermF, stroke: timber, lw: u * 0.02
  });
  if (visFront) {
    [-0.90, -0.32, 0.32, 0.90].forEach(px => {
      ln(I(px, uy1 + 0.01, zLowRoof + 0.42), I(px, uy1 + 0.01, zTopRoof), vermL, u * 0.10);
    });
    ln(I(ux0, uy1 + 0.01, zTopRoof - 0.32), I(ux1, uy1 + 0.01, zTopRoof - 0.32), vermF, u * 0.075);
    ln(I(ux0, uy1 + 0.01, zTopRoof - 0.10), I(ux1, uy1 + 0.01, zTopRoof - 0.10), jade, u * 0.085);
    // Central high window opening under the upper eave
    poly([
      I(-0.24, uy1 + 0.015, zLowRoof + 0.56), I(0.24, uy1 + 0.015, zLowRoof + 0.56),
      I(0.24, uy1 + 0.015, zTopRoof - 0.38), I(-0.24, uy1 + 0.015, zTopRoof - 0.38)
    ], '#29150c', goldM, u * 0.025);
  }

  // Grand Crowning Irimoya Roof of the Central Main Hall with Twin Golden Hōō Phoenix Finials!
  drawJapaneseRoof(ux0, ux1, uy0, uy1, zTopRoof, 1.36, {
    overhang: 0.36,
    upturn: 0.26,
    ridgeAxis: 'X',
    phoenixFinials: true,
    ridgeGold: true,
    gableInset: 0.42
  });
}

/* ===== 2X RETINA TRANSPARENT PNG BAKER ===== */
return drawTheaterJapan;
})(),
  rome: (() => {
/* ===== SHARED ISOMETRIC & COLOR HELPERS ===== */
function shade(hex, amt) {
  if (!hex || hex[0] !== '#') return hex || '#888888';
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = c => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

function hexPath(c, x, y, R) {
  c.beginPath();
  [[0.866, 0.29], [0, 0.58], [-0.866, 0.29], [-0.866, -0.29], [0, -0.58], [0.866, -0.29]].forEach((v, i) => {
    const px = x + v[0] * R, py = y + v[1] * R;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  });
  c.closePath();
}

const TH = {
  ln(ctx, a, b, c, w) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  },
  ell(ctx, x, y, rx, ry, c, rot) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.2, rx), Math.max(0.2, ry), rot || 0, 0, Math.PI * 2);
    ctx.fill();
  },
  poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.lineJoin = 'round'; ctx.stroke(); }
  },
  iso(x, y, u, X, Y, Z) {
    return [x + (X - Y) * 0.7 * u, y + (X + Y) * 0.35 * u - Z * u];
  }
};

/* ============================================================================
   ANCIENT ROME THEATER FACILITY: FLAVIAN COLOSSEUM AMPHITHEATER
   ============================================================================ */
function drawTheaterRome(ctx, cx, cy, R, opts = {}) {
  const flip = !!opts.flip;
  const t = opts.t || 0;
  const u = R * 0.112;
  const cyB = cy + R * 0.17;

  const I = (X, Y, Z) => TH.iso(cx, cyB, u, X, Y, Z);
  const poly = (pts, fill, stroke, lw) => TH.poly(ctx, pts, fill, stroke, lw);
  const ln = (a, b, col, w) => TH.ln(ctx, a, b, col, w || u * 0.055);
  const ell = (x, y, rx, ry, fill, rot = 0) => TH.ell(ctx, x, y, rx, ry, fill, rot);

  if (opts.tile) {
    hexPath(ctx, cx, cy, R);
    ctx.fillStyle = '#768646';
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, R * 0.025);
    ctx.strokeStyle = '#55632c';
    ctx.stroke();
  }

  ctx.save();
  if (flip) {
    ctx.translate(cx, 0);
    ctx.scale(-1, 1);
    ctx.translate(-cx, 0);
  }

  // Imperial Roman Travertine & Arena Palette
  const travL   = '#f7efe0'; // Sunlit travertine highlight
  const travF   = '#e6d6b8'; // Warm Roman travertine main
  const travR   = '#bfa982'; // Shaded right travertine
  const travD   = '#8c7654'; // Deep stone shadow
  const travT   = '#fcf8f0'; // Top rim marble
  const archVoid= '#1c1510'; // Deep vaulted arcade shadow
  const sandF   = '#e8c488'; // Arena floor sand
  const sandD   = '#c99f5d';
  const pompRed = '#9e3324'; // Pompeian crimson velarium & podium
  const purp    = '#5b2147'; // Imperial purple banner
  const gold    = '#eab308'; // Gilded bronze shields & finials
  const goldHi  = '#fef08a';

  // Elliptical footprint helper oriented along the primary isometric axis
  const rotAng = -0.36;
  const cosR = Math.cos(rotAng), sinR = Math.sin(rotAng);
  const aOut = 4.25, bOut = 3.35; // Outer elliptical semi-axes in world units

  const rimPt = (theta, scaleR = 1.0, z = 0) => {
    const lx = aOut * scaleR * Math.cos(theta);
    const ly = bOut * scaleR * Math.sin(theta);
    const wx = lx * cosR - ly * sinR;
    const wy = lx * sinR + ly * cosR;
    return I(wx, wy, z);
  };

  // Helper: Draw a complete elliptical prism ring between z0 and z1
  const drawEllipticalBand = (scaleR, z0, z1, colL, colM, colR, colTop = null) => {
    const N = 48;
    // Draw segmented outer wall quads from back to front so lighting wraps smoothly around the ellipse
    const segs = [];
    for (let i = 0; i < N; i++) {
      const a0 = (i / N) * Math.PI * 2;
      const a1 = ((i + 1) / N) * Math.PI * 2;
      const am = (a0 + a1) * 0.5;
      const p0B = rimPt(a0, scaleR, z0), p1B = rimPt(a1, scaleR, z0);
      const p1T = rimPt(a1, scaleR, z1), p0T = rimPt(a0, scaleR, z1);
      const depthY = (p0B[1] + p1B[1]) * 0.5;
      // Directional sunlight from front-left (-X, +Y in screen)
      const lightDot = -Math.cos(am - 0.55);
      const col = lightDot > 0.25 ? colL : (lightDot > -0.35 ? colM : colR);
      segs.push({ depthY, pts: [p0B, p1B, p1T, p0T], col });
    }
    segs.sort((a, b) => a.depthY - b.depthY).forEach(s => {
      poly(s.pts, s.col);
    });

    if (colTop) {
      const topPts = [];
      for (let i = 0; i < N; i++) {
        topPts.push(rimPt((i / N) * Math.PI * 2, scaleR, z1));
      }
      poly(topPts, colTop);
    }
  };

  // 1. Ground Ambient Shadow & Travertine Piazza Apron
  const pGnd = I(0.35, 0.25, 0);
  ell(pGnd[0], pGnd[1], u * 5.6, u * 2.85, 'rgba(20, 22, 10, 0.34)', rotAng * 0.5);

  // Subtle paved travertine forecourt ring around the Colosseum base
  const apronPts = [];
  for (let i = 0; i < 48; i++) apronPts.push(rimPt((i / 48) * Math.PI * 2, 1.08, 0));
  poly(apronPts, 'rgba(223, 208, 180, 0.42)');

  // 2. Stepped Travertine Stylobate Base (z = 0.00 .. 0.34)
  drawEllipticalBand(1.03, 0.00, 0.34, travF, travR, travD, travT);

  // 3. Lower Three Arched Arcade Stories (z = 0.34 .. 3.16)
  const zWall0 = 0.34;
  const zTier1 = 1.28;
  const zTier2 = 2.22;
  const zTier3 = 3.16;
  const zAttic = 4.14; // Iconic 4th attic story!

  // Main solid travertine drum for the 3 lower arcade stories
  drawEllipticalBand(1.00, zWall0, zTier3, travL, travF, travR, travT);

  // Draw the 4th Attic Story (Stepped silhouette: full height on the back-left arc, stepped down on front-right!)
  const N_ATTIC = 48;
  const atticSegs = [];
  for (let i = 0; i < N_ATTIC; i++) {
    const a0 = (i / N_ATTIC) * Math.PI * 2;
    const a1 = ((i + 1) / N_ATTIC) * Math.PI * 2;
    const am = (a0 + a1) * 0.5;
    // Iconic stepped Colosseum silhouette: full 4th attic on the upper/left half, stepping down on front-right
    const isFullAttic = Math.sin(am + 0.65) < 0.32;
    const zTopSeg = isFullAttic ? zAttic : zTier3 + 0.16;

    const p0B = rimPt(a0, 1.00, zTier3), p1B = rimPt(a1, 1.00, zTier3);
    const p1T = rimPt(a1, 1.00, zTopSeg), p0T = rimPt(a0, 1.00, zTopSeg);
    const depthY = (p0B[1] + p1B[1]) * 0.5;
    const lightDot = -Math.cos(am - 0.55);
    const col = lightDot > 0.25 ? travL : (lightDot > -0.35 ? travF : travR);
    atticSegs.push({ depthY, pts: [p0B, p1B, p1T, p0T], col, am, isFullAttic, zTopSeg });
  }
  atticSegs.sort((a, b) => a.depthY - b.depthY).forEach(s => {
    poly(s.pts, s.col);
  });

  // 4. Interior Bowl: Stepped Marble Cavea Seating Tiers, Podium Wall & Sunken Sandy Arena
  //    Drawn inside the top rim so the open-air amphitheater interior has crisp 3D depth!
  const drawClosedEllipsePoly = (scaleR, z, fill, stroke = null, lw = 0) => {
    const pts = [];
    for (let i = 0; i < 48; i++) pts.push(rimPt((i / 48) * Math.PI * 2, scaleR, z));
    poly(pts, fill, stroke, lw);
  };

  // Outer attic walk rim & upper maenianum seating ring
  drawClosedEllipsePoly(0.95, zTier3 + 0.04, travR, travD, u * 0.03);
  // Concentric stepped marble Cavea seating tiers descending into the bowl
  const caveaTiers = [
    { sr: 0.90, z: 2.75, col: travF },
    { sr: 0.83, z: 2.32, col: travR },
    { sr: 0.76, z: 1.90, col: travF },
    { sr: 0.69, z: 1.48, col: travR },
    { sr: 0.62, z: 1.08, col: travD } // Tall marble podium wall bordering the arena
  ];
  caveaTiers.forEach(ct => {
    drawClosedEllipsePoly(ct.sr, ct.z, ct.col, 'rgba(60, 48, 32, 0.35)', u * 0.022);
  });

  // Radial vomitoria staircases dividing the marble seating wedges
  for (let v = 0; v < 12; v++) {
    const ang = (v / 12) * Math.PI * 2 + 0.15;
    ln(rimPt(ang, 0.92, 2.82), rimPt(ang, 0.62, 1.08), 'rgba(54, 42, 26, 0.42)', u * 0.035);
  }

  // Sunken Sandy Arena Floor (z = 0.68) with Wooden Trapdoor Stage & Imperial Crimson Podium Trim
  drawClosedEllipsePoly(0.58, 0.68, sandF, pompRed, u * 0.055);
  // Subtle raked arena sand tracks & central timber hypogeum stage platform
  const pArena = I(0, 0, 0.69);
  ell(pArena[0], pArena[1], u * 1.45, u * 0.74, sandD);
  ell(pArena[0], pArena[1], u * 1.25, u * 0.62, sandF);

  // Central wooden performance stage & tiny gladiator/actor figures
  poly([
    I(-0.48, 0.32, 0.72), I(0.48, 0.32, 0.72),
    I(0.48, -0.32, 0.72), I(-0.48, -0.32, 0.72)
  ], '#8c5832', '#451a03', u * 0.03);
  const pulse = Math.sin(t * 2.5) * u * 0.04;
  ell(pArena[0] - u * 0.18, pArena[1] - u * 0.08 + pulse, u * 0.07, u * 0.11, pompRed);
  ell(pArena[0] + u * 0.18, pArena[1] - u * 0.06 - pulse, u * 0.07, u * 0.11, '#1d4ed8');

  // Re-draw the foreground front-facing outer wall arc (theta in [0.05*PI .. 0.95*PI]) over the interior
  // so the front-facing wall cleanly occludes the sunken arena floor!
  const N_BAYS = 28;
  const frontArcBays = [];
  for (let b = 0; b < N_BAYS; b++) {
    const a0 = (b / N_BAYS) * Math.PI * 2;
    const a1 = ((b + 1) / N_BAYS) * Math.PI * 2;
    const am = (a0 + a1) * 0.5;
    const pMid = rimPt(am, 1.00, 0);
    const isFrontFacing = pMid[1] >= cyB - u * 0.35;
    if (!isFrontFacing) continue;

    const isFullAttic = Math.sin(am + 0.65) < 0.32;
    const zTopSeg = isFullAttic ? zAttic : zTier3 + 0.16;
    const lightDot = -Math.cos(am - 0.55);
    const colWall = lightDot > 0.25 ? travL : (lightDot > -0.35 ? travF : travR);

    frontArcBays.push({ a0, a1, am, depthY: pMid[1], colWall, isFullAttic, zTopSeg });
  }

  frontArcBays.sort((a, b) => a.depthY - b.depthY).forEach(bay => {
    const { a0, a1, am, colWall, isFullAttic, zTopSeg } = bay;
    const p0B = rimPt(a0, 1.00, zWall0), p1B = rimPt(a1, 1.00, zWall0);
    const p1T = rimPt(a1, 1.00, zTopSeg), p0T = rimPt(a0, 1.00, zTopSeg);
    poly([p0B, p1B, p1T, p0T], colWall);

    // Three tiers of arched Roman arcades (Doric, Ionic, Corinthian)
    const span = a1 - a0;
    const archA0 = a0 + span * 0.20;
    const archA1 = a1 - span * 0.20;
    const archMid = (archA0 + archA1) * 0.5;

    [
      [zWall0 + 0.04, zTier1 - 0.14],
      [zTier1 + 0.04, zTier2 - 0.14],
      [zTier2 + 0.04, zTier3 - 0.14]
    ].forEach(([za0, za1], tierIdx) => {
      const zSpring = za0 + (za1 - za0) * 0.62;
      poly([
        rimPt(archA0, 1.002, za0),
        rimPt(archA1, 1.002, za0),
        rimPt(archA1, 1.002, zSpring),
        rimPt(archMid, 1.002, za1),
        rimPt(archA0, 1.002, zSpring)
      ], archVoid);

      // Engaged Doric/Ionic/Corinthian half-column & moulded cornice band
      ln(rimPt(a0, 1.008, za0 - 0.04), rimPt(a0, 1.008, za1 + 0.14), travT, u * 0.048);
      ln(rimPt(a0, 1.010, za1 + 0.14), rimPt(a1, 1.010, za1 + 0.14), travT, u * 0.045);

      if (tierIdx > 0) {
        const pStat = rimPt(archMid, 1.006, za0 + 0.06);
        ell(pStat[0], pStat[1] - u * 0.14, u * 0.045, u * 0.12, travT);
      }
    });

    // 4th Attic Story Pilasters, Windows & Gilded Bronze Clipei Shields
    if (isFullAttic) {
      ln(rimPt(a0, 1.008, zTier3), rimPt(a0, 1.008, zAttic), travT, u * 0.048);
      ln(rimPt(a0, 1.010, zAttic), rimPt(a1, 1.010, zAttic), travT, u * 0.055);
      poly([
        rimPt(a0 + span * 0.34, 1.004, zTier3 + 0.22),
        rimPt(a1 - span * 0.34, 1.004, zTier3 + 0.22),
        rimPt(a1 - span * 0.34, 1.004, zTier3 + 0.46),
        rimPt(a0 + span * 0.34, 1.004, zTier3 + 0.46)
      ], archVoid);
      const pShield = rimPt(archMid, 1.010, zTier3 + 0.68);
      ell(pShield[0], pShield[1], u * 0.075, u * 0.095, gold);
      ell(pShield[0] - u * 0.015, pShield[1] - u * 0.02, u * 0.032, u * 0.042, goldHi);
    } else {
      ln(rimPt(a0, 1.010, zTopSeg), rimPt(a1, 1.010, zTopSeg), travT, u * 0.055);
    }
  });

  // 5. Grand Imperial Entrance Portico on Front-Left Plaza (Aligned to Curved Wall Tangent)
  const entAng = Math.PI * 0.62;
  const pEntC = rimPt(entAng, 1.03, 0.34);
  const dAng = 0.135;
  const aL = entAng + dAng, aR = entAng - dAng;
  const rInPort = 0.99, rOutPort = 1.11;
  const zP0 = 0.34, zP1 = 1.62, zPed = 2.02;

  // Portico Side Cheek Walls & Front Projection Block
  poly([
    rimPt(aL, rInPort, zP0), rimPt(aL, rOutPort, zP0),
    rimPt(aL, rOutPort, zP1), rimPt(aL, rInPort, zP1)
  ], travL, travD, u * 0.025);
  poly([
    rimPt(aR, rInPort, zP0), rimPt(aR, rOutPort, zP0),
    rimPt(aR, rOutPort, zP1), rimPt(aR, rInPort, zP1)
  ], travR, travD, u * 0.025);
  poly([
    rimPt(aL, rOutPort, zP0), rimPt(aR, rOutPort, zP0),
    rimPt(aR, rOutPort, zP1), rimPt(aL, rOutPort, zP1)
  ], travT, travD, u * 0.032);

  // Recessed Rounded Roman Imperial Archway
  const archSpan = dAng * 0.56;
  const aAL = entAng + archSpan, aAR = entAng - archSpan;
  const zSpring = zP0 + (zP1 - zP0) * 0.56;
  const zCrown  = zP0 + (zP1 - zP0) * 0.84;
  poly([
    rimPt(aAL, rOutPort + 0.004, zP0),
    rimPt(aAR, rOutPort + 0.004, zP0),
    rimPt(aAR, rOutPort + 0.004, zSpring),
    rimPt(entAng + archSpan * 0.5, rOutPort + 0.004, zCrown * 0.96 + zSpring * 0.04),
    rimPt(entAng, rOutPort + 0.004, zCrown),
    rimPt(entAng - archSpan * 0.5, rOutPort + 0.004, zCrown * 0.96 + zSpring * 0.04),
    rimPt(aAL, rOutPort + 0.004, zSpring)
  ], archVoid);

  // Flanking Engaged Columns, Entablature Cornice & Triangular Classical Pediment
  ln(rimPt(aL - 0.02, rOutPort + 0.01, zP0), rimPt(aL - 0.02, rOutPort + 0.01, zP1), travT, u * 0.065);
  ln(rimPt(aR + 0.02, rOutPort + 0.01, zP0), rimPt(aR + 0.02, rOutPort + 0.01, zP1), travT, u * 0.065);
  ln(rimPt(aL, rOutPort + 0.015, zP1), rimPt(aR, rOutPort + 0.015, zP1), gold, u * 0.055);
  poly([
    rimPt(aL + 0.015, rOutPort + 0.01, zP1),
    rimPt(aR - 0.015, rOutPort + 0.01, zP1),
    rimPt(entAng, rOutPort + 0.01, zPed)
  ], travT, travD, u * 0.032);
  poly([
    rimPt(aL - 0.01, rOutPort + 0.014, zP1 + 0.04),
    rimPt(aR + 0.01, rOutPort + 0.014, zP1 + 0.04),
    rimPt(entAng, rOutPort + 0.014, zPed - 0.08)
  ], pompRed);
  // Threshold step at plaza level
  poly([
    rimPt(aL, rOutPort, 0.02), rimPt(aR, rOutPort, 0.02),
    rimPt(aR, rOutPort + 0.06, 0.02), rimPt(aL, rOutPort + 0.06, 0.02)
  ], travT, travD, u * 0.025);

  // 6. Wooden Velarium Rigging Masts & Billowing Crimson-and-Gold Sun-Shade Sails
  const wave = Math.sin(t * 2.1) * u * 0.04;
  const nMasts = 14;
  for (let m = 0; m < nMasts; m++) {
    const a = (m / nMasts) * Math.PI * 2 + 0.18;
    const isFullAttic = Math.sin(a + 0.65) < 0.32;
    const zBaseM = isFullAttic ? zAttic : zTier3 + 0.16;
    const pM0 = rimPt(a, 0.99, zBaseM);
    const pM1 = [pM0[0], pM0[1] - u * 0.62];
    ln(pM0, pM1, '#5c3a1e', u * 0.045);
    ell(pM1[0], pM1[1], u * 0.04, u * 0.04, goldHi);

    // Unfurled Velarium canvas sail stretching inward over the top seating rim
    if (m % 2 === 0) {
      const aNext = ((m + 1) / nMasts) * Math.PI * 2 + 0.18;
      const pN0 = rimPt(aNext, 0.99, isFullAttic ? zAttic : zTier3 + 0.16);
      const pN1 = [pN0[0], pN0[1] - u * 0.62];
      const pIn0 = rimPt(a, 0.84, zBaseM + 0.18);
      const pIn1 = rimPt(aNext, 0.84, zBaseM + 0.18);
      poly([
        pM1,
        pN1,
        [pIn1[0], pIn1[1] + wave],
        [pIn0[0], pIn0[1] - wave]
      ], m % 4 === 0 ? pompRed : purp, gold, u * 0.025);
    }
  }

  ctx.restore();
}

/* ===== OFFSCREEN 2X RETINA BAKER ===== */
return drawTheaterRome;
})(),
  china: (() => {
/* ===== SHARED ISOMETRIC & COLOR HELPERS ===== */
function shade(hex, amt) {
  if (!hex || hex[0] !== '#') return hex || '#888888';
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = c => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

function hexPath(c, x, y, R) {
  c.beginPath();
  [[0.866, 0.29], [0, 0.58], [-0.866, 0.29], [-0.866, -0.29], [0, -0.58], [0.866, -0.29]].forEach((v, i) => {
    const px = x + v[0] * R, py = y + v[1] * R;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  });
  c.closePath();
}

const TH = {
  ln(ctx, a, b, c, w) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  },
  ell(ctx, x, y, rx, ry, c, rot) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.2, rx), Math.max(0.2, ry), rot || 0, 0, Math.PI * 2);
    ctx.fill();
  },
  poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.lineJoin = 'round'; ctx.stroke(); }
  },
  iso(x, y, u, X, Y, Z) {
    return [x + (X - Y) * 0.7 * u, y + (X + Y) * 0.35 * u - Z * u];
  },
  box(ctx, x, y, u, x0, x1, y0, y1, z0, z1, cf, ce, ct) {
    const I = (X, Y, Z) => TH.iso(x, y, u, X, Y, Z);
    TH.poly(ctx, [I(x0, y1, z0), I(x1, y1, z0), I(x1, y1, z1), I(x0, y1, z1)], cf);
    TH.poly(ctx, [I(x1, y0, z0), I(x1, y1, z0), I(x1, y1, z1), I(x1, y0, z1)], ce);
    if (ct !== false) {
      TH.poly(ctx, [I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1)], ct);
    }
  }
};

/* ============================================================================
   CHINA THEATER FACILITY: IMPERIAL FORBIDDEN CITY PAVILION (TAIHEDIAN STYLE)
   ============================================================================ */
function drawTheaterChina(ctx, cx, cy, R, opts = {}) {
  const flip = !!opts.flip;
  const t = opts.t || 0;
  const u = R * 0.098;
  const cyB = cy + R * 0.16;

  const I = (X, Y, Z) => TH.iso(cx, cyB, u, X, Y, Z);
  const poly = (pts, fill, stroke, lw) => TH.poly(ctx, pts, fill, stroke, lw);
  const ln = (a, b, col, w) => TH.ln(ctx, a, b, col, w || u * 0.055);
  const ell = (x, y, rx, ry, fill, rot = 0) => TH.ell(ctx, x, y, rx, ry, fill, rot);
  const box = (x0, x1, y0, y1, z0, z1, cf, ce, ct) =>
    TH.box(ctx, cx, cyB, u, x0, x1, y0, y1, z0, z1, cf, ce || shade(cf, -0.26), ct !== false ? (ct || shade(cf, 0.14)) : false);

  if (opts.tile) {
    hexPath(ctx, cx, cy, R);
    ctx.fillStyle = '#5c8e43';
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, R * 0.025);
    ctx.strokeStyle = '#3f682c';
    ctx.stroke();
  }

  ctx.save();
  if (flip) {
    ctx.translate(cx, 0);
    ctx.scale(-1, 1);
    ctx.translate(-cx, 0);
  }

  // Forbidden City Imperial Palette
  const marF   = '#f5f2eb'; // White marble sunlit face
  const marR   = '#d6cfc2'; // White marble shaded right face
  const marT   = '#ffffff'; // White marble terrace top
  const marD   = '#b8b0a2';
  const vermF  = '#b83227'; // Forbidden City lacquered vermilion
  const vermD  = '#7e1e17';
  const vermL  = '#d44638';
  const goldF  = '#eab308'; // Imperial yellow-gold glazed roof tile
  const goldL  = '#facc15';
  const goldD  = '#b45309';
  const goldHi = '#fef08a';
  const jade   = '#0d9488'; // Emerald-teal dougong bracket & frieze paint
  const lapis  = '#1d4ed8'; // Imperial blue beam accent

  // 1. Ground Ambient Shadow & Terracotta-Paved Imperial Courtyard Apron
  ell(...I(0.55, 0.35, 0), u * 6.0, u * 3.0, 'rgba(14, 34, 16, 0.34)');
  poly([
    I(-4.4, 3.2, 0), I(4.4, 3.2, 0), I(4.4, 4.4, 0), I(-4.4, 4.4, 0)
  ], '#9a7b64');
  poly([
    I(3.2, -3.9, 0), I(4.4, -3.9, 0), I(4.4, 4.4, 0), I(3.2, 4.4, 0)
  ], '#826652');

  // 2. Deeper Two-Tiered White Marble Xumi Pedestal & Carved Balustrades
  // Lower Marble Terrace (z = 0.00 .. 0.46)
  box(-4.15, 4.15, -3.75, 3.25, 0.00, 0.46, marF, marR, marT);
  box(-4.20, 4.20, -3.80, 3.30, 0.36, 0.46, marT, marR, marT);

  // Upper Marble Terrace (z = 0.46 .. 0.92)
  box(-3.65, 3.65, -3.25, 2.75, 0.46, 0.92, marF, marR, marT);
  box(-3.70, 3.70, -3.30, 2.80, 0.82, 0.92, marT, marR, marT);

  // Lower terrace balustrade posts & rails
  for (let bx = -3.95; bx <= 3.95; bx += 0.65) {
    if (Math.abs(bx) < 0.95) continue;
    const pB = I(bx, 3.20, 0.46), pT = I(bx, 3.20, 0.82);
    ln(pB, pT, marT, u * 0.058);
    ell(pT[0], pT[1], u * 0.042, u * 0.042, goldL);
  }
  ln(I(-4.05, 3.20, 0.76), I(-0.95, 3.20, 0.76), marT, u * 0.044);
  ln(I( 0.95, 3.20, 0.76), I( 4.05, 3.20, 0.76), marT, u * 0.044);

  for (let by = -3.55; by <= 3.05; by += 0.66) {
    const pB = I(4.10, by, 0.46), pT = I(4.10, by, 0.82);
    ln(pB, pT, marR, u * 0.054);
    ell(pT[0], pT[1], u * 0.040, u * 0.040, goldF);
  }
  ln(I(4.10, -3.65, 0.76), I(4.10, 3.15, 0.76), marR, u * 0.042);

  // Upper terrace balustrade posts & rails
  for (let bx = -3.48; bx <= 3.48; bx += 0.62) {
    if (Math.abs(bx) < 0.92) continue;
    const pB = I(bx, 2.70, 0.92), pT = I(bx, 2.70, 1.28);
    ln(pB, pT, marT, u * 0.058);
    ell(pT[0], pT[1], u * 0.042, u * 0.042, goldL);
  }
  ln(I(-3.56, 2.70, 1.22), I(-0.92, 2.70, 1.22), marT, u * 0.044);
  ln(I( 0.92, 2.70, 1.22), I( 3.56, 2.70, 1.22), marT, u * 0.044);

  // Ceremonial Imperial Stairway & Gilded Dragon Spirit Ramp (Danbi) on Front (+Y)
  poly([I(-0.88, 4.05, 0), I(0.88, 4.05, 0), I(0.88, 2.75, 0.92), I(-0.88, 2.75, 0.92)], marT);
  poly([I(0.88, 2.75, 0), I(0.88, 4.05, 0), I(0.88, 2.75, 0.92)], marR);
  for (let s = 1; s < 9; s++) {
    const f = s / 9;
    ln(I(-0.88, 4.05 - 1.30 * f, 0.92 * f), I(0.88, 4.05 - 1.30 * f, 0.92 * f), marD, u * 0.025);
  }
  poly([I(-0.28, 4.05, 0.01), I(0.28, 4.05, 0.01), I(0.28, 2.75, 0.93), I(-0.28, 2.75, 0.93)], goldF);
  ln(I(-0.88, 4.05, 0.16), I(-0.88, 2.75, 1.08), marT, u * 0.07);
  ln(I( 0.88, 4.05, 0.16), I( 0.88, 2.75, 1.08), marT, u * 0.07);

  // Twin Gilded Bronze Ding Incense Cauldrons flanking top landing
  [-1.36, 1.36].forEach(dx => {
    const pD = I(dx, 2.48, 0.92);
    ell(pD[0], pD[1], u * 0.24, u * 0.11, goldD);
    ln(pD, [pD[0], pD[1] - u * 0.34], goldL, u * 0.24);
    ell(pD[0], pD[1] - u * 0.38, u * 0.18, u * 0.09, goldHi);
  });

  // 3. Fully Enclosed Indoor Imperial Palace Theater Hall (z = 0.92 .. 3.15)
  //    The entire porch footprint is now enclosed indoors behind vermilion walls,
  //    gilded lattice geshan screens, and grand imperial theater doors!
  const zH0 = 0.92, zH1 = 3.15;
  box(-3.20, 3.20, -2.85, 2.25, zH0, zH1, vermF, vermD, vermL);

  // White marble dado base band wrapping the enclosed exterior walls
  box(-3.22, 3.22, -2.87, 2.27, zH0, zH0 + 0.34, marF, marR, marT);

  // Grand Central Imperial Theater Double Doors on Front (+Y = 2.26)
  poly([
    I(-0.74, 2.26, zH0 + 0.34),
    I( 0.74, 2.26, zH0 + 0.34),
    I( 0.74, 2.26, zH1 - 0.38),
    I(-0.74, 2.26, zH1 - 0.38)
  ], '#450a0a', goldL, u * 0.055);
  ln(I(0, 2.27, zH0 + 0.34), I(0, 2.27, zH1 - 0.38), goldL, u * 0.05);
  // Gilded door bosses (men-ding)
  [-0.28, 0.28].forEach(dx => {
    [1.55, 1.95, 2.35].forEach(dz => {
      ell(...I(dx, 2.28, dz), u * 0.045, u * 0.045, goldHi);
    });
  });

  // Warm backlit golden-amber Geshan lattice windows along both Front (+Y) and Right (+X) indoor walls
  [-2.48, -1.42, 1.42, 2.48].forEach(wx => {
    poly([
      I(wx - 0.36, 2.26, zH0 + 0.52),
      I(wx + 0.36, 2.26, zH0 + 0.52),
      I(wx + 0.36, 2.26, zH1 - 0.44),
      I(wx - 0.36, 2.26, zH1 - 0.44)
    ], '#fef3c7', goldD, u * 0.045);
    ln(I(wx, 2.27, zH0 + 0.52), I(wx, 2.27, zH1 - 0.44), vermD, u * 0.032);
    ln(I(wx - 0.36, 2.27, (zH0 + zH1) * 0.52), I(wx + 0.36, 2.27, (zH0 + zH1) * 0.52), vermD, u * 0.032);
  });

  [-2.15, -1.10, -0.05, 1.00, 1.85].forEach(wy => {
    poly([
      I(3.21, wy - 0.32, zH0 + 0.52),
      I(3.21, wy + 0.32, zH0 + 0.52),
      I(3.21, wy + 0.32, zH1 - 0.44),
      I(3.21, wy - 0.32, zH1 - 0.44)
    ], '#fde68a', goldD, u * 0.042);
    ln(I(3.22, wy, zH0 + 0.52), I(3.22, wy, zH1 - 0.44), vermD, u * 0.030);
    ln(I(3.22, wy - 0.32, (zH0 + zH1) * 0.52), I(3.22, wy + 0.32, (zH0 + zH1) * 0.52), vermD, u * 0.030);
  });

  // Engaged Vermilion Timber Pilasters along Front & Right Walls
  [-3.18, -1.95, -0.82, 0.82, 1.95, 3.18].forEach(cxO => {
    ln(I(cxO, 2.26, zH0), I(cxO, 2.26, zH1), vermL, u * 0.14);
  });
  [-2.82, -1.62, -0.55, 0.50, 1.50, 2.22].forEach(cyO => {
    ln(I(3.21, cyO, zH0), I(3.21, cyO, zH1), vermD, u * 0.14);
  });

  // Emerald-Jade & Imperial-Blue Dougong Bracket Architrave Band
  box(-3.28, 3.28, -2.93, 2.33, zH1 - 0.32, zH1 + 0.04, jade, shade(jade, -0.26), goldF);
  ln(I(-3.28, 2.34, zH1 - 0.14), I(3.28, 2.34, zH1 - 0.14), lapis, u * 0.09);
  ln(I(3.29, -2.93, zH1 - 0.14), I(3.29, 2.33, zH1 - 0.14), shade(lapis, -0.25), u * 0.09);

  // Gold-framed Imperial Plaque centered above the main doors
  poly([I(-0.68, 2.35, zH1 - 0.42), I(0.68, 2.35, zH1 - 0.42), I(0.68, 2.35, zH1 + 0.08), I(-0.68, 2.35, zH1 + 0.08)], '#1e1b4b', goldL, u * 0.055);
  ell(...I(0, 2.36, zH1 - 0.17), u * 0.36, u * 0.11, goldHi);

  // 4. Clean, Crisp Double-Eave Imperial Yellow Glazed Tile Roof (Chongyan Wuding)
  const drawImperialYellowRoof = (x0, x1, y0, y1, zBase, rise, flare, isUpper) => {
    const xm = (x0 + x1) * 0.5, ym = (y0 + y1) * 0.5;
    const ov = 0.34;
    const eFL = I(x0 - ov, y1 + ov, zBase + flare * 0.45);
    const eFR = I(x1 + ov, y1 + ov, zBase + flare * 0.70);
    const eBR = I(x1 + ov, y0 - ov, zBase + flare * 0.45);
    const eBL = I(x0 - ov, y0 - ov, zBase + flare * 0.30);

    const inset = isUpper ? 0.92 : 0.78;
    const rL = I(x0 + inset, ym, zBase + rise);
    const rR = I(x1 - inset, ym, zBase + rise);

    // Back-left slope (clean faceted hip)
    poly([eBL, eFL, rL, rR], goldL);
    // Right hip slope (clean shaded hip)
    poly([eFR, eBR, rR], goldD);
    // Front main slope (clean sunlit imperial gold slope)
    poly([eFL, eFR, rR, rL], goldF);

    // Glazed yellow tile ribs running cleanly down the front slope
    const nRibs = isUpper ? 9 : 13;
    for (let k = 1; k < nRibs; k++) {
      const f = k / nRibs;
      const pTop = [rL[0] + (rR[0] - rL[0]) * f, rL[1] + (rR[1] - rL[1]) * f];
      const pBot = [eFL[0] + (eFR[0] - eFL[0]) * f, eFL[1] + (eFR[1] - eFL[1]) * f];
      ln(pTop, pBot, 'rgba(120, 53, 15, 0.28)', u * 0.036);
    }

    // Glazed tile ribs on right hip slope
    const nSideRibs = isUpper ? 5 : 7;
    for (let k = 1; k < nSideRibs; k++) {
      const f = k / nSideRibs;
      const pBot = [eFR[0] + (eBR[0] - eFR[0]) * f, eFR[1] + (eBR[1] - eFR[1]) * f];
      ln(rR, pBot, 'rgba(92, 40, 10, 0.30)', u * 0.032);
    }

    // Crisp Jade-Green & Gold Eave Trim + Hip Ridges
    ln(eFL, eFR, jade, u * 0.075);
    ln(eFR, eBR, shade(jade, -0.22), u * 0.075);
    ln(eFL, rL, goldHi, u * 0.048);
    ln(eFR, rR, goldHi, u * 0.052);
    ln(eBR, rR, goldF, u * 0.045);

    // Corner Zoushou guardian beasts
    [eFL, eFR, eBR].forEach(ep => {
      ell(ep[0], ep[1] - u * 0.08, u * 0.075, u * 0.10, goldHi);
    });

    if (isUpper) {
      // Heavy golden main ridge + Chiwen dragon-fish finials at both ends
      ln(rL, rR, goldHi, u * 0.13);
      [rL, rR].forEach((rp, idx) => {
        const dir = idx === 0 ? -1 : 1;
        poly([
          [rp[0] - u * 0.08, rp[1]],
          [rp[0] + u * 0.08, rp[1]],
          [rp[0] + dir * u * 0.12, rp[1] - u * 0.34],
          [rp[0] - dir * u * 0.06, rp[1] - u * 0.24]
        ], goldL);
      });
    }
    return { eFL, eFR, eBR };
  };

  // Lower Eave Skirt Roof (z = 3.12 .. 4.25)
  const lowEaves = drawImperialYellowRoof(-3.32, 3.32, -2.96, 2.36, 3.12, 1.18, 0.30, false);

  // Upper Clerestory Story & Crown Roof (z = 4.02 .. 5.95)
  box(-2.45, 2.45, -2.12, 1.68, 4.02, 4.68, vermF, vermD, jade);
  box(-2.52, 2.52, -2.18, 1.74, 4.44, 4.68, jade, shade(jade, -0.26), goldF);
  const topEaves = drawImperialYellowRoof(-2.55, 2.55, -2.20, 1.76, 4.68, 1.42, 0.34, true);

  // 5. Swaying Red Silk Palace Lanterns under Lower Eave Corners
  const lanternSwing = Math.sin(t * 2.2) * u * 0.05;
  [lowEaves.eFL, lowEaves.eFR, lowEaves.eBR].forEach((ep, idx) => {
    const lx = ep[0] + (idx === 1 ? 0 : (idx === 0 ? u * 0.12 : -u * 0.12)) + lanternSwing;
    const ly = ep[1] + u * 0.06;
    ln([ep[0], ep[1]], [lx, ly + u * 0.14], '#1c1917', u * 0.03);
    ell(lx, ly + u * 0.30, u * 0.16, u * 0.14, '#ef4444');
    ell(lx - u * 0.03, ly + u * 0.27, u * 0.06, u * 0.07, '#fef08a');
    ln([lx - u * 0.09, ly + u * 0.17], [lx + u * 0.09, ly + u * 0.17], goldL, u * 0.04);
    ln([lx - u * 0.09, ly + u * 0.43], [lx + u * 0.09, ly + u * 0.43], goldL, u * 0.04);
    ln([lx, ly + u * 0.44], [lx + lanternSwing * 0.6, ly + u * 0.62], '#dc2626', u * 0.028);
  });

  ctx.restore();
}

/* ===== OFFSCREEN 2X RETINA BAKER ===== */
return drawTheaterChina;
})(),
  greece: (() => {
/* ===== SHARED ISOMETRIC & COLOR HELPERS ===== */
function shade(hex, amt) {
  if (!hex || hex[0] !== '#') return hex || '#888888';
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = c => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

function hexPath(c, x, y, R) {
  c.beginPath();
  [[0.866, 0.29], [0, 0.58], [-0.866, 0.29], [-0.866, -0.29], [0, -0.58], [0.866, -0.29]].forEach((v, i) => {
    const px = x + v[0] * R, py = y + v[1] * R;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  });
  c.closePath();
}

const TH = {
  ln(ctx, a, b, c, w) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  },
  ell(ctx, x, y, rx, ry, c, rot) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.2, rx), Math.max(0.2, ry), rot || 0, 0, Math.PI * 2);
    ctx.fill();
  },
  poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.lineJoin = 'round'; ctx.stroke(); }
  },
  iso(x, y, u, X, Y, Z) {
    return [x + (X - Y) * 0.7 * u, y + (X + Y) * 0.35 * u - Z * u];
  },
  box(ctx, x, y, u, x0, x1, y0, y1, z0, z1, cf, ce, ct) {
    const I = (X, Y, Z) => TH.iso(x, y, u, X, Y, Z);
    TH.poly(ctx, [I(x0, y1, z0), I(x1, y1, z0), I(x1, y1, z1), I(x0, y1, z1)], cf);
    TH.poly(ctx, [I(x1, y0, z0), I(x1, y1, z0), I(x1, y1, z1), I(x1, y0, z1)], ce);
    if (ct !== false) {
      TH.poly(ctx, [I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1)], ct);
    }
  }
};

/* ============================================================================
   ANCIENT GREECE THEATER FACILITY: EPIDAURUS / SEGESTA HILLSIDE AMPHITHEATER
   ============================================================================ */
function drawTheaterGreece(ctx, cx, cy, R, opts = {}) {
  const flip = !!opts.flip;
  const t = opts.t || 0;
  const u = R * 0.104;
  const cyB = cy + R * 0.18;

  const I = (X, Y, Z) => TH.iso(cx, cyB, u, X, Y, Z);
  const poly = (pts, fill, stroke, lw) => TH.poly(ctx, pts, fill, stroke, lw);
  const ln = (a, b, col, w) => TH.ln(ctx, a, b, col, w || u * 0.055);
  const ell = (x, y, rx, ry, fill, rot = 0) => TH.ell(ctx, x, y, rx, ry, fill, rot);

  if (opts.tile) {
    hexPath(ctx, cx, cy, R);
    ctx.fillStyle = '#8aa054';
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, R * 0.025);
    ctx.strokeStyle = '#65783a';
    ctx.stroke();
  }

  ctx.save();
  if (flip) {
    ctx.translate(cx, 0);
    ctx.scale(-1, 1);
    ctx.translate(-cx, 0);
  }

  // Sunlit Pentelic Marble, Warm Limestone & Mediterranean Hillside Palette
  const marW    = '#ffffff'; // Sunlit white marble
  const marF    = '#f2ede2'; // Main warm white marble
  const marR    = '#d4ccb8'; // Shaded marble riser / right face
  const marD    = '#a69d88'; // Deep marble shadow
  const limeF   = '#e3d7be'; // Ashlar limestone wall front
  const limeR   = '#b8aa8e'; // Ashlar limestone wall shaded
  const hillTop = '#8da656'; // Sunlit olive meadow hill crest
  const hillMid = '#728c43'; // Mid-slope olive grass
  const hillShd = '#566e31'; // Shaded right hillside slope
  const rockF   = '#cfc4ae'; // Karst limestone outcrop
  const rockD   = '#9c907a';
  const terra   = '#c2593a'; // Terracotta roof tiles
  const aegean  = '#1d5fa7'; // Aegean blue trim
  const gold    = '#eab308'; // Gilded bronze trim

  // 1. Ground Ambient Shadow & Paved Forecourt
  ell(...I(0.35, 0.35, 0), u * 5.6, u * 2.8, 'rgba(26, 32, 14, 0.30)', -0.22);

  // Face the amphitheater bowl straight toward the front-bottom viewer (`rotBowl = Math.PI * 0.25` in iso = straight down-screen!)
  const ox = 0.35, oy = 0.35;
  const rotBowl = Math.PI * 0.25;
  const cosB = Math.cos(rotBowl), sinB = Math.sin(rotBowl);

  // Polar helper in the theater's local frame:
  // ang = 0 is directly up-slope (back summit); ang in [-0.56*PI .. +0.56*PI] sweeps left-to-right facing the viewer!
  const bowlPt = (ang, rad, z) => {
    const lx = -Math.cos(ang) * rad;
    const ly = -Math.sin(ang) * rad;
    const wx = ox + lx * cosB - ly * sinB;
    const wy = oy + lx * sinB + ly * cosB;
    return I(wx, wy, z);
  };

  const zBowlRim  = 3.35;
  const rInner    = 1.55;
  const rOuter    = 4.15;
  const zInner    = 0.22;
  const spanAng   = 0.56 * Math.PI; // ~202-degree horseshoe bowl

  // 2. Solid, Opaque Mediterranean Hillside Dome Rising Behind the Theater
  //    Drawn as a unified solid hill mass so there are zero transparent gaps anywhere!
  const pHillSummit = bowlPt(0, rOuter + 1.35, zBowlRim + 1.55);
  const pHillBaseL  = bowlPt(-0.76 * Math.PI, rOuter + 0.95, 0);
  const pHillBaseR  = bowlPt( 0.76 * Math.PI, rOuter + 0.95, 0);
  const pHillMidL   = bowlPt(-0.42 * Math.PI, rOuter + 1.25, zBowlRim + 0.72);
  const pHillMidR   = bowlPt( 0.42 * Math.PI, rOuter + 1.25, zBowlRim + 0.65);

  // Left sunlit hillside flank
  ctx.beginPath();
  ctx.moveTo(pHillBaseL[0], pHillBaseL[1]);
  ctx.quadraticCurveTo(pHillMidL[0], pHillMidL[1], pHillSummit[0], pHillSummit[1]);
  ctx.lineTo(bowlPt(0, rInner, 0)[0], bowlPt(0, rInner, 0)[1]);
  ctx.closePath();
  ctx.fillStyle = hillTop;
  ctx.fill();

  // Right shaded hillside flank
  ctx.beginPath();
  ctx.moveTo(pHillBaseR[0], pHillBaseR[1]);
  ctx.quadraticCurveTo(pHillMidR[0], pHillMidR[1], pHillSummit[0], pHillSummit[1]);
  ctx.lineTo(bowlPt(0, rInner, 0)[0], bowlPt(0, rInner, 0)[1]);
  ctx.closePath();
  ctx.fillStyle = hillShd;
  ctx.fill();

  // Central hill crest cap & karst limestone ledges
  ctx.beginPath();
  ctx.moveTo(pHillMidL[0], pHillMidL[1]);
  ctx.quadraticCurveTo(pHillSummit[0], pHillSummit[1] - u * 0.25, pHillMidR[0], pHillMidR[1]);
  ctx.lineTo(bowlPt(0, rOuter * 0.6, zBowlRim)[0], bowlPt(0, rOuter * 0.6, zBowlRim)[1]);
  ctx.closePath();
  ctx.fillStyle = hillMid;
  ctx.fill();

  // Exposed karst limestone rock crags along the outer hillside shoulders
  [
    [-0.64 * Math.PI, rOuter + 0.45, 1.85, rockF],
    [ 0.64 * Math.PI, rOuter + 0.45, 1.75, rockD]
  ].forEach(([ang, rad, zTop, col]) => {
    poly([
      bowlPt(ang - 0.12, rad + 0.35, 0),
      bowlPt(ang + 0.12, rad + 0.35, 0),
      bowlPt(ang + 0.08, rad - 0.05, zTop),
      bowlPt(ang - 0.08, rad - 0.05, zTop * 0.92)
    ], col);
  });

  // 3. Upper Arched Colonnade Gallery & Parapet Crown (Matching your reference photo!)
  const N_ARC = 28;
  for (let s = 0; s < N_ARC; s++) {
    const a0 = -spanAng + (s / N_ARC) * (spanAng * 2);
    const a1 = -spanAng + ((s + 1) / N_ARC) * (spanAng * 2);
    const am = (a0 + a1) * 0.5;
    const isFrontLight = am < 0.15;
    const wallCol = isFrontLight ? limeF : limeR;

    // Back arcade wall & top cornice
    const pB0 = bowlPt(a0, rOuter, zBowlRim), pB1 = bowlPt(a1, rOuter, zBowlRim);
    const pT0 = bowlPt(a0, rOuter + 0.18, zBowlRim + 0.62), pT1 = bowlPt(a1, rOuter + 0.18, zBowlRim + 0.62);
    poly([pB0, pB1, pT1, pT0], wallCol, marD, u * 0.022);
    ln(pT0, pT1, marW, u * 0.045);

    // Dark arched gallery niche in each upper bay
    const aN0 = a0 + (a1 - a0) * 0.24;
    const aN1 = a1 - (a1 - a0) * 0.24;
    poly([
      bowlPt(aN0, rOuter + 0.02, zBowlRim + 0.06),
      bowlPt(aN1, rOuter + 0.02, zBowlRim + 0.06),
      bowlPt(aN1, rOuter + 0.12, zBowlRim + 0.42),
      bowlPt(aN0, rOuter + 0.12, zBowlRim + 0.42)
    ], '#29241c');
  }

  // 4. Solid, Opaque Concentric Marble Koilon Seating Tiers (Drawn Top-to-Bottom)
  const nTiers = 11;
  for (let tier = nTiers - 1; tier >= 0; tier--) {
    const f0 = tier / nTiers;
    const f1 = (tier + 1) / nTiers;
    const isDiazoma = (tier === 5); // Wide mid-bowl horizontal walkway

    const r0 = rInner + (rOuter - rInner) * f0;
    const r1 = rInner + (rOuter - rInner) * f1;
    const z0 = zInner + (zBowlRim - zInner) * f0;
    const z1 = isDiazoma ? z0 + 0.07 : zInner + (zBowlRim - zInner) * f1;

    for (let s = 0; s < N_ARC; s++) {
      const a0 = -spanAng + (s / N_ARC) * (spanAng * 2);
      const a1 = -spanAng + ((s + 1) / N_ARC) * (spanAng * 2);
      const am = (a0 + a1) * 0.5;

      const pIn0    = bowlPt(a0, r0, z0), pIn1    = bowlPt(a1, r0, z0);
      const pRiser0 = bowlPt(a0, r0, z1), pRiser1 = bowlPt(a1, r0, z1);
      const pOut0   = bowlPt(a0, r1, z1), pOut1   = bowlPt(a1, r1, z1);

      // Directional marble shading across the amphitheater bowl
      const benchCol = isDiazoma
        ? limeF
        : (am < -0.25 ? marW : (am < 0.35 ? marF : marR));
      const riserCol = isDiazoma
        ? aegean
        : (am < 0.10 ? marR : marD);

      // Solid vertical step riser + solid horizontal marble bench seat
      poly([pIn0, pIn1, pRiser1, pRiser0], riserCol);
      poly([pRiser0, pRiser1, pOut1, pOut0], benchCol);
    }
  }

  // Radial Klimakes Staircase Aisles dividing the seating into 7 wedges (kerkides)
  const nAisles = 6;
  for (let k = 1; k < nAisles; k++) {
    const aStair = -spanAng + (k / nAisles) * (spanAng * 2);
    ln(bowlPt(aStair, rInner, zInner + 0.02), bowlPt(aStair, rOuter, zBowlRim + 0.02), 'rgba(72, 64, 50, 0.55)', u * 0.055);
  }

  // 5. Tall Ashlar Stone Analemma Retaining Wing Walls Flanking Both Sides (Like your reference photo!)
  [-1, 1].forEach(sideSign => {
    const aEnd = sideSign * spanAng;
    const pInB  = bowlPt(aEnd, rInner, 0);
    const pOutB = bowlPt(aEnd, rOuter + 0.18, 0);
    const pOutT = bowlPt(aEnd, rOuter + 0.18, zBowlRim + 0.62);
    const pInT  = bowlPt(aEnd, rInner, zInner + 0.65);

    // Solid outer ashlar stone retaining wall face
    poly([pInB, pOutB, pOutT, pInT], sideSign < 0 ? limeF : limeR, marD, u * 0.032);
    ln(pInT, pOutT, marW, u * 0.055);

    // Horizontal ashlar stone block courses & vertical joints
    [0.25, 0.50, 0.75].forEach(hf => {
      ln(
        [pInB[0] + (pInT[0] - pInB[0]) * hf, pInB[1] + (pInT[1] - pInB[1]) * hf],
        [pOutB[0] + (pOutT[0] - pOutB[0]) * hf, pOutB[1] + (pOutT[1] - pOutB[1]) * hf],
        'rgba(82, 72, 54, 0.34)', u * 0.024
      );
    });

    // Square corner bastion buttress at the outer wing tip
    const pButt0 = bowlPt(aEnd + sideSign * 0.07, rOuter + 0.22, 0);
    const pButt1 = bowlPt(aEnd + sideSign * 0.07, rOuter + 0.22, zBowlRim + 0.62);
    poly([pOutB, pButt0, pButt1, pOutT], sideSign < 0 ? limeR : marD, marD, u * 0.028);
  });

  // 6. Circular Pentelic Marble Orchestra Floor & Central Bronze Thymele Altar
  const pOrch = I(ox, oy, 0.06);
  ell(pOrch[0], pOrch[1] + u * 0.08, u * 2.15, u * 1.08, marD);
  ell(pOrch[0], pOrch[1], u * 2.12, u * 1.06, marF, 0, aegean, u * 0.05);
  ell(pOrch[0], pOrch[1], u * 1.52, u * 0.76, marW, 0, gold, u * 0.032);

  // Radial marble paving joints on the Orchestra floor
  for (let p = 0; p < 8; p++) {
    const a = (p / 8) * Math.PI * 2 + 0.2;
    ln(pOrch, [pOrch[0] + Math.cos(a) * u * 2.05, pOrch[1] + Math.sin(a) * u * 1.02], 'rgba(148, 138, 118, 0.35)', u * 0.025);
  }

  // Central Bronze Thymele Altar & Animated Greek Chorus Performers
  ell(pOrch[0], pOrch[1], u * 0.24, u * 0.12, gold);
  ln(pOrch, [pOrch[0], pOrch[1] - u * 0.22], '#b45309', u * 0.18);
  ell(pOrch[0], pOrch[1] - u * 0.24, u * 0.14, u * 0.07, '#fef08a');

  const stepDance = Math.sin(t * 2.4) * u * 0.05;
  [
    [-0.55, -0.06, '#ffffff', gold],
    [ 0.52, -0.06, aegean, '#ffffff'],
    [ 0.02,  0.22, terra, gold]
  ].forEach(([dx, dy, robeCol, trimCol], idx) => {
    const px = pOrch[0] + dx * u;
    const py = pOrch[1] + dy * u + (idx === 1 ? -stepDance : stepDance);
    ell(px, py + u * 0.04, u * 0.12, u * 0.06, 'rgba(30, 24, 16, 0.28)');
    poly([[px - u * 0.10, py], [px + u * 0.10, py], [px + u * 0.07, py - u * 0.32], [px - u * 0.07, py - u * 0.32]], robeCol, trimCol, u * 0.025);
    ell(px, py - u * 0.38, u * 0.065, u * 0.075, '#fde4c8');
  });

  // 7. Low Classical Doric Marble Skene Stage House (Front-Right Edge, matching your reference photo!)
  const skPt = (along, depth, z) => {
    const lx = 1.92 + depth;
    const ly = 0.78 + along;
    const wx = ox + lx * cosB - ly * sinB;
    const wy = oy + lx * sinB + ly * cosB;
    return I(wx, wy, z);
  };

  const skHalfW = 1.18;
  const zSk0 = 0.06, zSk1 = 0.96, zSkRoof = 1.28;
  // Marble proskenion platform
  poly([
    skPt(-skHalfW, -0.38, zSk0), skPt(skHalfW, -0.38, zSk0),
    skPt(skHalfW,  0.38, zSk0), skPt(-skHalfW,  0.38, zSk0)
  ], marW, marD, u * 0.028);
  poly([
    skPt(-skHalfW,  0.38, 0), skPt(skHalfW,  0.38, 0),
    skPt(skHalfW,  0.38, zSk0 + 0.12), skPt(-skHalfW,  0.38, zSk0 + 0.12)
  ], marR);

  // Back wall & 4 Doric columns of the Skene
  poly([
    skPt(-skHalfW + 0.10, 0.26, zSk0 + 0.12), skPt(skHalfW - 0.10, 0.26, zSk0 + 0.12),
    skPt(skHalfW - 0.10, 0.26, zSk1), skPt(-skHalfW + 0.10, 0.26, zSk1)
  ], limeR);
  [-0.98, -0.34, 0.34, 0.98].forEach(along => {
    ln(skPt(along, -0.18, zSk0 + 0.12), skPt(along, -0.18, zSk1), marW, u * 0.10);
  });

  // Terracotta tiled Skene roof & triangular pediment
  const sFL = skPt(-skHalfW - 0.08, -0.28, zSk1), sFR = skPt(skHalfW + 0.08, -0.28, zSk1);
  const sBR = skPt(skHalfW + 0.08,  0.38, zSk1), sBL = skPt(-skHalfW - 0.08,  0.38, zSk1);
  const sRidgeL = skPt(-skHalfW - 0.08, 0.05, zSkRoof), sRidgeR = skPt(skHalfW + 0.08, 0.05, zSkRoof);

  poly([sFL, sFR, sRidgeR, sRidgeL], terra);
  poly([sFR, sBR, sRidgeR], marF, marD, u * 0.028);
  poly([sFL, sBL, sRidgeL], marR, marD, u * 0.028);
  ln(sRidgeL, sRidgeR, gold, u * 0.045);

  // 8. Mediterranean Olive Tree & Cypresses Framing the Hillside (Matching your reference photo!)
  const drawOliveCluster = (px, py, sc = 1) => {
    ell(px + u * 0.14 * sc, py + u * 0.06 * sc, u * 0.92 * sc, u * 0.34 * sc, 'rgba(26, 32, 14, 0.28)');
    ln([px, py], [px, py - u * 0.95 * sc], '#5c4b3b', u * 0.22 * sc);
    ell(px, py - u * 1.25 * sc, u * 1.05 * sc, u * 0.62 * sc, '#6c8748');
    ell(px - u * 0.28 * sc, py - u * 1.42 * sc, u * 0.76 * sc, u * 0.46 * sc, '#8ca868');
    ell(px + u * 0.24 * sc, py - u * 1.35 * sc, u * 0.65 * sc, u * 0.38 * sc, '#9eb878');
  };

  const drawCypress = (px, py, sc = 1) => {
    const h = u * 2.15 * sc;
    ell(px + u * 0.10 * sc, py + u * 0.04 * sc, u * 0.36 * sc, u * 0.14 * sc, 'rgba(26, 32, 14, 0.26)');
    ln([px, py], [px, py - h * 0.22], '#4a3728', u * 0.12 * sc);
    poly([
      [px - u * 0.26 * sc, py - h * 0.18],
      [px, py - h],
      [px + u * 0.26 * sc, py - h * 0.18]
    ], '#2d5232');
    poly([
      [px, py - h],
      [px + u * 0.26 * sc, py - h * 0.18],
      [px + u * 0.06 * sc, py - h * 0.16]
    ], '#1f3b23');
  };

  // Upper hillside ridge cypresses & olive trees
  const pRidgeL = bowlPt(-0.28 * Math.PI, rOuter + 0.55, zBowlRim + 0.72);
  const pRidgeR = bowlPt( 0.25 * Math.PI, rOuter + 0.55, zBowlRim + 0.72);
  drawCypress(pRidgeL[0], pRidgeL[1], 0.95);
  drawCypress(pRidgeL[0] + u * 0.36, pRidgeL[1] - u * 0.08, 0.82);
  drawOliveCluster(pRidgeR[0], pRidgeR[1], 0.78);

  // Foreground-left olive tree nestled beside the left analemma wall (just like in your photo!)
  const pLeftWingTree = bowlPt(-0.62 * Math.PI, rOuter * 0.85, 0.12);
  drawOliveCluster(pLeftWingTree[0], pLeftWingTree[1], 0.96);

  ctx.restore();
}

/* ===== OFFSCREEN 2X RETINA BAKER ===== */
return drawTheaterGreece;
})(),
  galactic: (() => {
/* ===== SHARED ISOMETRIC & COLOR HELPERS ===== */
function shade(hex, amt) {
  if (!hex || hex[0] !== '#') return hex || '#888888';
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = c => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

function hexPath(c, x, y, R) {
  c.beginPath();
  [[0.866, 0.29], [0, 0.58], [-0.866, 0.29], [-0.866, -0.29], [0, -0.58], [0.866, -0.29]].forEach((v, i) => {
    const px = x + v[0] * R, py = y + v[1] * R;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  });
  c.closePath();
}

const TH = {
  ln(ctx, a, b, c, w) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  },
  ell(ctx, x, y, rx, ry, c, rot) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.2, rx), Math.max(0.2, ry), rot || 0, 0, Math.PI * 2);
    ctx.fill();
  },
  poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.lineJoin = 'round'; ctx.stroke(); }
  },
  iso(x, y, u, X, Y, Z) {
    return [x + (X - Y) * 0.7 * u, y + (X + Y) * 0.35 * u - Z * u];
  },
  box(ctx, x, y, u, x0, x1, y0, y1, z0, z1, cf, ce, ct) {
    const I = (X, Y, Z) => TH.iso(x, y, u, X, Y, Z);
    TH.poly(ctx, [I(x0, y1, z0), I(x1, y1, z0), I(x1, y1, z1), I(x0, y1, z1)], cf);
    TH.poly(ctx, [I(x1, y0, z0), I(x1, y1, z0), I(x1, y1, z1), I(x1, y0, z1)], ce);
    if (ct !== false) {
      TH.poly(ctx, [I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1)], ct);
    }
  }
};

/* ============================================================================
   GALACTIC OUTPOST THEATER: DUNE SEA PALACE & CANTINA HOLO-STAGE (JABBA STYLE)
   ============================================================================ */
function drawTheaterGalactic(ctx, cx, cy, R, opts = {}) {
  const flip = !!opts.flip;
  const t = opts.t || 0;
  const u = R * 0.104;
  const cyB = cy + R * 0.17;

  const I = (X, Y, Z) => TH.iso(cx, cyB, u, X, Y, Z);
  const poly = (pts, fill, stroke, lw) => TH.poly(ctx, pts, fill, stroke, lw);
  const ln = (a, b, col, w) => TH.ln(ctx, a, b, col, w || u * 0.055);
  const ell = (x, y, rx, ry, fill, rot = 0) => TH.ell(ctx, x, y, rx, ry, fill, rot);
  const box = (x0, x1, y0, y1, z0, z1, cf, ce, ct) =>
    TH.box(ctx, cx, cyB, u, x0, x1, y0, y1, z0, z1, cf, ce || shade(cf, -0.26), ct !== false ? (ct || shade(cf, 0.14)) : false);

  if (opts.tile) {
    hexPath(ctx, cx, cy, R);
    ctx.fillStyle = '#cda372';
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, R * 0.025);
    ctx.strokeStyle = '#9c7448';
    ctx.stroke();
  }

  ctx.save();
  if (flip) {
    ctx.translate(cx, 0);
    ctx.scale(-1, 1);
    ctx.translate(-cx, 0);
  }

  // Dune Sea Sandstone, Weathered Plaster & Copper-Patina Palette
  const sandL   = '#ead4b7'; // Sunlit desert plaster
  const sandF   = '#d6b48c'; // Warm adobe-sandstone main
  const sandR   = '#a8845c'; // Shaded right wall
  const sandD   = '#7c5d3c'; // Deep sandstone shadow
  const rockF   = '#9c623e'; // Dune Sea red-ochre crag
  const rockR   = '#6e4228';
  const domeL   = '#5a9486'; // Patinated verdigris-copper highlight
  const domeF   = '#3b6e62'; // Patinated copper-patina dome
  const domeD   = '#23453d';
  const steel   = '#334155'; // Rusted durasteel door & trim
  const steelD  = '#1e293b';
  const terra   = '#b85a3a'; // Terracotta canopy & accents
  const cyan    = '#38bdf8'; // Hologram & diagnostic glow
  const amber   = '#f59e0b'; // Torch & beacon glow

  // Helper: Draw a 3D Cylindrical Dune Sea Drum with Weathering Seams
  const drawPalaceDrum = (X, Y, rad, z0, z1, colMain, colDark, seams = 2) => {
    const pB = I(X, Y, z0), pT = I(X, Y, z1);
    const rx = 0.99 * rad * u, ry = 0.495 * rad * u;
    const gr = ctx.createLinearGradient(pB[0] - rx, 0, pB[0] + rx, 0);
    gr.addColorStop(0.00, shade(colMain, 0.20));
    gr.addColorStop(0.45, colMain);
    gr.addColorStop(0.85, colDark || shade(colMain, -0.28));
    gr.addColorStop(1.00, shade(colMain, -0.42));

    ctx.beginPath();
    ctx.moveTo(pB[0] - rx, pB[1]);
    ctx.lineTo(pT[0] - rx, pT[1]);
    ctx.ellipse(pT[0], pT[1], rx, ry, 0, Math.PI, 0, false);
    ctx.lineTo(pB[0] + rx, pB[1]);
    ctx.ellipse(pB[0], pB[1], rx, ry, 0, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = gr;
    ctx.fill();

    // Horizontal plaster bands
    ctx.strokeStyle = 'rgba(54, 34, 18, 0.30)';
    ctx.lineWidth = u * 0.038;
    for (let s = 1; s <= seams; s++) {
      const f = s / (seams + 1);
      const sy = pB[1] + (pT[1] - pB[1]) * f;
      ctx.beginPath();
      ctx.ellipse(pB[0], sy, rx * 0.99, ry * 0.96, 0, 0.08, Math.PI - 0.08);
      ctx.stroke();
    }
    return { pB, pT, rx, ry };
  };

  // Helper: Draw Hemispherical Copper-Patina Dome with Collar Ring & Finial
  const drawHemisphereDome = (X, Y, rad, z0, hDome, colL, colM, colD) => {
    const pB = I(X, Y, z0);
    const rx = 0.99 * rad * u, ry = 0.495 * rad * u;

    // Overhanging stone collar cornice
    ell(pB[0], pB[1] + u * 0.03, rx * 1.07, ry * 1.07, sandD);
    ell(pB[0], pB[1], rx * 1.05, ry * 1.05, sandL);

    const gr = ctx.createLinearGradient(pB[0] - rx, pB[1] - hDome * u, pB[0] + rx, pB[1]);
    gr.addColorStop(0.00, colL);
    gr.addColorStop(0.50, colM);
    gr.addColorStop(1.00, colD);

    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.ellipse(pB[0], pB[1] - u * 0.02, rx, hDome * u, 0, Math.PI, 0, false);
    ctx.ellipse(pB[0], pB[1] - u * 0.02, rx, ry * 0.94, 0, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();

    // Meridional copper plate seams
    [-0.45, 0, 0.45].forEach(f => {
      ctx.strokeStyle = 'rgba(18, 38, 34, 0.30)';
      ctx.lineWidth = u * 0.028;
      ctx.beginPath();
      ctx.ellipse(pB[0], pB[1] - u * 0.02, rx * Math.abs(f || 0.03), hDome * u, 0, Math.PI, 0);
      ctx.stroke();
    });

    // Summit finial spire
    const pTop = [pB[0], pB[1] - hDome * u];
    ell(pTop[0], pTop[1], u * 0.24, u * 0.11, sandD);
    ln(pTop, [pTop[0], pTop[1] - u * 0.65], '#cbd5e1', u * 0.065);
    ell(pTop[0], pTop[1] - u * 0.68, u * 0.09, u * 0.09, amber);
  };

  // 1. Clean Tight Ground Ambient Shadow Directly Under the Palace Footprint
  ell(...I(0.05, -0.25, 0), u * 3.35, u * 1.72, 'rgba(28, 16, 8, 0.30)');
  ell(...I(-2.35, -0.85, 0), u * 1.25, u * 0.65, 'rgba(28, 16, 8, 0.26)');
  ell(...I(2.05, -1.35, 0), u * 1.65, u * 0.85, 'rgba(28, 16, 8, 0.26)');

  // 2. Tall Slender Cylindrical Watchtower Turret (Left-Rear, Jabba's Palace Iconic Silhouette!)
  const towX = -2.35, towY = -0.85;
  drawPalaceDrum(towX, towY, 1.02, 0.00, 5.15, sandF, sandR, 4);
  // Slit observation windows & rusted intake vents on tower
  [1.95, 3.25, 4.35].forEach(zw => {
    const pw = I(towX + 0.38, towY + 0.58, zw);
    ell(pw[0], pw[1], u * 0.14, u * 0.08, steelD);
    ell(pw[0], pw[1], u * 0.07, u * 0.04, amber);
  });
  drawHemisphereDome(towX, towY, 1.08, 5.15, 0.98, domeL, domeF, domeD);

  // 3. Secondary Rear Bastion Drum (Right-Rear)
  drawPalaceDrum(2.05, -1.35, 1.42, 0.00, 2.95, sandR, sandD, 2);
  drawHemisphereDome(2.05, -1.35, 1.46, 2.95, 1.08, domeF, domeD, '#152b26');

  // 4. Grand Central Rotunda Citadel & Massive Copper-Patina Dome
  const mainX = 0.05, mainY = -0.25;
  drawPalaceDrum(mainX, mainY, 2.95, 0.00, 2.75, sandL, sandR, 3);

  // Clean recessed base plinth molding wrapping the bottom of the rotunda
  const pRotBase = I(mainX, mainY, 0.00);
  ctx.strokeStyle = 'rgba(72, 48, 28, 0.55)';
  ctx.lineWidth = u * 0.14;
  ctx.beginPath();
  ctx.ellipse(pRotBase[0], pRotBase[1], 0.99 * 2.97 * u, 0.495 * 2.97 * u, 0, 0.02, Math.PI - 0.02);
  ctx.stroke();

  // Massive Hemispherical Copper-Patina Main Dome
  drawHemisphereDome(mainX, mainY, 3.02, 2.75, 2.38, domeL, domeF, domeD);

  // 5. Monumental Recessed Durasteel Blast Door & Security Eye-Stalk Gatehouse (Centered Front)
  const dX = -0.25, dY = 2.45;
  poly([
    I(dX - 1.15, dY + 0.15, 0.00), I(dX + 1.05, dY + 0.45, 0.00),
    I(dX + 0.96, dY + 0.35, 2.45), I(dX - 1.06, dY + 0.08, 2.45)
  ], sandL, sandD, u * 0.035);

  // Heavy recessed iron blast gate with horizontal rib plates
  poly([
    I(dX - 0.70, dY + 0.22, 0.00), I(dX + 0.60, dY + 0.40, 0.00),
    I(dX + 0.56, dY + 0.36, 1.85), I(dX - 0.66, dY + 0.18, 1.85)
  ], steel, steelD, u * 0.04);
  [0.46, 0.92, 1.38].forEach(zb => {
    ln(I(dX - 0.66, dY + 0.19, zb), I(dX + 0.56, dY + 0.37, zb), steelD, u * 0.045);
  });
  // Glowing red-amber droid security scanner eye above gate
  const pEye = I(dX - 0.05, dY + 0.28, 2.08);
  ell(pEye[0], pEye[1], u * 0.15, u * 0.11, steelD);
  ell(pEye[0], pEye[1], u * 0.075, u * 0.055, '#ef4444');

  // Subtle entrance threshold slab & twin desert torch bollards flanking the blast gate
  poly([
    I(dX - 1.35, dY + 0.35, 0.00), I(dX + 1.25, dY + 0.65, 0.00),
    I(dX + 1.55, dY + 1.25, 0.00), I(dX - 1.05, dY + 0.95, 0.00)
  ], sandR);

  const flicker = Math.sin(t * 6.0) * u * 0.02;
  [[-1.55, 2.65], [1.15, 2.95]].forEach(([bx, by]) => {
    const pB = I(bx, by, 0.00), pT = [pB[0], pB[1] - u * 0.62];
    ln(pB, pT, steel, u * 0.15);
    ell(pT[0], pT[1] - u * 0.06, u * 0.18 + flicker, u * 0.18 + flicker, 'rgba(245, 158, 11, 0.38)');
    ell(pT[0], pT[1] - u * 0.06, u * 0.085, u * 0.085, amber);
  });

  ctx.restore();
}

/* ===== OFFSCREEN 2X RETINA BAKER ===== */
return drawTheaterGalactic;
})()
});

/* ===== THEATER PACK V12 ===== ===== */
const THEATER_PACK_V12 = (() => {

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
/* ---- theater helpers ---- */
/* convex prism from an (X,Y) polygon: draws the faces that look toward the viewer (+X / +Y), shaded between cL (+Y) and cR (+X) */
FK.prism=function(g,I,poly,z0,z1,cT,cL,cR,stroke,courses){const n=poly.length,cx=poly.reduce((a,p)=>a+p[0],0)/n,cy=poly.reduce((a,p)=>a+p[1],0)/n,E=[];
  for(let i=0;i<n;i++){const a=poly[i],b=poly[(i+1)%n];let nx=b[1]-a[1],ny=-(b[0]-a[0]);const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(nx*(mx-cx)+ny*(my-cy)<0){nx=-nx;ny=-ny;}const m=Math.hypot(nx,ny)||1;nx/=m;ny/=m;if(nx+ny>0.02)E.push({a,b,nx,ny,k:mx+my});}
  E.sort((p,q)=>p.k-q.k);E.forEach(e=>{const t=Math.max(0,Math.min(1,0.5+(e.ny-e.nx)*0.5)),col=FK.mix(cR,cL,t);FK.poly(g,[I(e.a[0],e.a[1],z0),I(e.b[0],e.b[1],z0),I(e.b[0],e.b[1],z1),I(e.a[0],e.a[1],z1)],col,stroke,0.8);
    if(courses){for(let k=1;k<courses;k++){const z=z0+(z1-z0)*k/courses;FK.ln(g,I(e.a[0],e.a[1],z),I(e.b[0],e.b[1],z),'rgba(30,20,10,.22)',0.7);}}});
  FK.poly(g,poly.map(p=>I(p[0],p[1],z1)),cT,stroke,0.8);};
/* truncated pyramid / hip roof: base rect (x0,x1,y0,y1) at zb up to top rect at zt; draws +Y and +X slopes; fn(g,quad,face) may texture them */
FB.hip=function(g,I,b,t,zb,zt,cT,cL,cR,fn){const [x0,x1,y0,y1]=b,[u0,u1,v0,v1]=t;
  const fy=[I(x0,y1,zb),I(x1,y1,zb),I(u1,v1,zt),I(u0,v1,zt)],fx=[I(x1,y1,zb),I(x1,y0,zb),I(u1,v0,zt),I(u1,v1,zt)];
  FK.poly(g,fy,cL);if(fn)fn(g,fy,0);FK.poly(g,fx,cR);if(fn)fn(g,fx,1);if(u1>u0&&v1>v0)FK.poly(g,[I(u0,v0,zt),I(u1,v0,zt),I(u1,v1,zt),I(u0,v1,zt)],cT);};
/* thatch texture over a quad (bottom edge p0->p1, top edge p3->p2): ragged courses and strokes */
FB.thatch=function(g,q,seed,base,S){const r=mulberry(seed||1),L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];g.save();g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();
  const rows=7;for(let k=0;k<rows;k++){const f=k/rows,a=L(q[0],q[3],f),b=L(q[1],q[2],f),a2=L(q[0],q[3],f+1/rows),b2=L(q[1],q[2],f+1/rows);FK.poly(g,[a,b,b2,a2],FK.sh(base,(r()-0.5)*0.12));g.strokeStyle='rgba(40,24,6,.35)';g.lineWidth=S*0.05;g.beginPath();g.moveTo(a2[0],a2[1]);g.lineTo(b2[0],b2[1]);g.stroke();}
  g.lineWidth=S*0.04;for(let k=0;k<70;k++){const t=r(),f=r()*0.9,a=L(L(q[0],q[1],t),L(q[3],q[2],t),f),b=L(L(q[0],q[1],t),L(q[3],q[2],t),Math.min(1,f+0.14));g.strokeStyle=r()<0.5?'rgba(255,230,160,.28)':'rgba(40,24,6,.3)';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();}g.restore();};
/* bulbs along a screen-space line */
FB.bulbs=function(g,a,b,n,S,col,glowCol){for(let k=0;k<n;k++){const f=(k+0.5)/n,p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];if(glowCol)FB.glow(g,p,S*0.45,glowCol);FK.ell(g,p,S*0.08,S*0.08,col||'#fff6c0');}};
/* film-reel / star emblems painted in local face coordinates (y up) */
FT_TEX.reel=function(g,cx,cy,r,col,bg){g.fillStyle=col;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.fillStyle=bg;for(let k=0;k<5;k++){const a=k*Math.PI*2/5+0.3;g.beginPath();g.arc(cx+Math.cos(a)*r*0.58,cy+Math.sin(a)*r*0.58,r*0.2,0,7);g.fill();}g.beginPath();g.arc(cx,cy,r*0.13,0,7);g.fill();};
FT_TEX.star=function(g,cx,cy,r,col){g.fillStyle=col;g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*0.45:r;g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}g.closePath();g.fill();};
FT_TEX.mask=function(g,cx,cy,r,col,sad){g.fillStyle=col;g.beginPath();g.moveTo(cx-r,cy+r*0.8);g.quadraticCurveTo(cx-r,cy-r*1.1,cx,cy-r*1.1);g.quadraticCurveTo(cx+r,cy-r*1.1,cx+r,cy+r*0.8);g.quadraticCurveTo(cx,cy+r*0.55,cx-r,cy+r*0.8);g.fill();g.fillStyle='rgba(30,20,10,.75)';g.beginPath();g.ellipse(cx-r*0.4,cy+r*0.2,r*0.2,r*0.12,0,0,7);g.ellipse(cx+r*0.4,cy+r*0.2,r*0.2,r*0.12,0,0,7);g.fill();g.strokeStyle='rgba(30,20,10,.75)';g.lineWidth=r*0.12;g.beginPath();if(sad)g.arc(cx,cy-r*0.65,r*0.45,0.3,Math.PI-0.3);else g.arc(cx,cy+r*0.05,r*0.5,Math.PI+0.3,2*Math.PI-0.3);g.stroke();};
/* ====================== 1. AMERICANA: the Rialto (1930s Victorian playhouse) ====================== */
FT_SKIN.americana=function(g,I,S,o){const r=mulberry(131),brick='#a2523b',brickL='#b3604a',brickD='#7e3d2b',cream='#f3ead2',creamD='#cfc3a2',red='#c8362d',slate='#3b4658',slateL='#566277',gold='#e8b830';
  const brk=(g,W,H,seed)=>FT_TEX.stone(g,W,H,brick,seed,3,'rgba(240,225,200,.28)');
  const archWin=(g,x,y,w,h)=>{FT_TEX.arch(g,x-1.4,y-1.4,w+2.8,h+2.8,cream,'round',w/2+1.4);FT_TEX.arch(g,x,y,w,h,'#2a2f42','round');const gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,'#f6dc8c');gr.addColorStop(1,'#e8a850');g.fillStyle=gr;FT_TEX.arch(g,x+0.8,y+0.8,w-1.6,h-1.6,gr,'round');g.strokeStyle='#5a3a24';g.lineWidth=0.8;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h-w/2);g.moveTo(x,y+h*0.45);g.lineTo(x+w,y+h*0.45);g.stroke();g.fillStyle=cream;g.fillRect(x+w/2-1.2,y+h+0.6,2.4,2.2);};
  /* the fly-loft behind: tall brick stage house */
  FK.box(g,I,-3.2,3.2,-4.1,-1.0,0,6.7,'#4a4f60',brick,brickD);
  FK.faceX(g,I,S,3.2,-4.1,-1.0,0,6.7,(g,W,H)=>{brk(g,W,H,7);[0.2,0.62].forEach(f=>archWin(g,W*f,H*0.46,7,H*0.36));g.fillStyle=cream;g.fillRect(0,H-6,W,2.6);g.fillRect(0,H-2.4,W,2.4);for(let x=1;x<W;x+=3.4){g.fillRect(x,H-9,1.6,2.6);}});
  FK.faceY(g,I,S,-3.2,3.2,-1.0,0,6.7,(g,W,H)=>{brk(g,W,H,9);g.fillStyle=cream;g.fillRect(0,H-6,W,2.6);g.fillRect(0,H-2.4,W,2.4);},{dark:0});
  FK.ln(g,I(-3.2,-1.0,6.7),I(3.2,-1.0,6.7),'#2a2f42',S*0.1);
  for(let k=0;k<12;k++){const X=-3.0+k*0.55,p=I(X,-1.0,6.7),q=I(X,-1.0,7.0);FK.ln(g,p,q,'#2a2f42',S*0.05);FK.ell(g,q,S*0.07,S*0.07,gold);}
  /* front house: brick, two storeys */
  FK.box(g,I,-4.0,4.0,-1.0,2.6,0,4.2,'#4a4f60',brick,brickD);
  FK.faceY(g,I,S,-4.0,4.0,2.6,0,4.2,(g,W,H)=>{brk(g,W,H,3);g.fillStyle=cream;g.fillRect(0,0,W,4.5);g.fillStyle=creamD;g.fillRect(0,4.5,W,1);
    [2,28,52,77].forEach(x=>{g.fillStyle=cream;g.fillRect(x,0,3,24);g.fillStyle=creamD;g.fillRect(x+2.2,0,0.8,24);});
    /* entrance arch */
    FT_TEX.arch(g,31,3,18,19,cream,'round',9);FT_TEX.arch(g,33,3,14,17,'#2a1a12','round');const gl=g.createLinearGradient(0,3,0,20);gl.addColorStop(0,'#ffe9a0');gl.addColorStop(1,'#d88a3a');FT_TEX.arch(g,34,3,12,15,gl,'round');g.strokeStyle='#5a3a24';g.lineWidth=0.8;g.beginPath();g.moveTo(40,3);g.lineTo(40,15);g.stroke();
    /* poster cases */
    [[7,0],[56,1]].forEach(([x,k])=>{g.fillStyle='#3a2418';g.fillRect(x-1.2,6.6,17.4,15.8);const gr=g.createLinearGradient(x,7,x+15,21);gr.addColorStop(0,'#e8554a');gr.addColorStop(1,'#6a1c20');g.fillStyle=gr;g.fillRect(x,7.8,15,13);if(k)FT_TEX.mask(g,x+7.5,14.5,4.4,'#f3ead2',true);else FT_TEX.star(g,x+7.5,14.5,5,'#fff3b0');g.fillStyle=gold;g.fillRect(x-1.2,22.4,17.4,1.1);});
    g.fillStyle=cream;g.fillRect(0,24,W,1.8);for(let x=1;x<W;x+=2.8)g.fillRect(x,22.5,1.2,1.5);
    /* second floor windows */
    [14,27,40,53,66].forEach(x=>archWin(g,x-3.2,28.2,6.4,10));
    g.fillStyle=cream;g.fillRect(0,H-3.4,W,3.4);g.fillStyle=creamD;g.fillRect(0,H-3.4,W,0.8);for(let x=1;x<W;x+=2.2)g.fillRect(x,H-5,1.1,1.6);},{dark:0});
  FK.faceX(g,I,S,4.0,-1.0,2.6,0,4.2,(g,W,H)=>{brk(g,W,H,5);g.fillStyle=cream;g.fillRect(0,0,W,4.5);[0.25,0.6].forEach(f=>archWin(g,W*f-3.2,28,6.4,10));[0.25,0.6].forEach(f=>archWin(g,W*f-3.2,7,6.4,12));g.fillStyle=cream;g.fillRect(0,24,W,1.8);g.fillRect(0,H-3.4,W,3.4);for(let x=1;x<W;x+=2.2)g.fillRect(x,H-5,1.1,1.6);});
  /* mansard roof with dormers */
  FB.hip(g,I,[-4.0,4.0,-1.0,2.6],[-3.2,3.2,-0.4,2.0],4.2,5.4,slate,slate,FK.sh(slate,-0.3),(g,q,f)=>{g.save();g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();const L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let k=1;k<4;k++){const a=L(q[0],q[3],k/4),b=L(q[1],q[2],k/4);FK.ln(g,a,b,'rgba(10,14,24,.4)',S*0.05);}for(let k=0;k<26;k++){const t=k/26,a=L(q[0],q[1],t),b=L(q[3],q[2],t);FK.ln(g,a,b,'rgba(150,170,200,.16)',S*0.03);}g.restore();});
  FK.ln(g,I(-3.2,2.0,5.4),I(3.2,2.0,5.4),'#1f2430',S*0.1);FK.ln(g,I(3.2,2.0,5.4),I(3.2,-0.4,5.4),'#1f2430',S*0.1);
  for(let k=0;k<14;k++){const p=I(-3.1+k*0.48,2.0,5.4),q=I(-3.1+k*0.48,2.0,5.75);FK.ln(g,p,q,'#1f2430',S*0.045);FK.ell(g,q,S*0.06,S*0.06,gold);}

  /* marquee */
  [[-1.5],[1.5]].forEach(([X])=>FK.ln(g,I(X,3.85,0),I(X,3.85,2.7),'#4a3a28',S*0.16));
  FK.box(g,I,-1.8,1.8,2.6,4.0,2.7,3.05,cream,red,FK.sh(red,-0.4));
  FK.faceY(g,I,S,-1.8,1.8,4.0,2.5,3.45,(g,W,H)=>{g.fillStyle='#7a1f1a';g.fillRect(0,0,W,H);g.fillStyle=red;g.fillRect(2,2,W-4,H-4);g.fillStyle=cream;g.fillRect(2,H*0.35,W-4,1.2);g.fillRect(2,H*0.7,W-4,1.2);FT_TEX.star(g,W/2,H*0.5,H*0.28,'#fff3b0');g.fillStyle='#fff3b0';for(let b=0;b<16;b++){g.fillRect(3+b*(W-6)/15.5,H*0.78,1.5,1.7);}g.fillStyle=cream;for(let k=0;k<12;k++){g.beginPath();g.arc(2+k*(W-4)/11.5,3,1.9,0,Math.PI);g.fill();}},{dark:0});
  for(let k=0;k<8;k++){const p=I(-1.65+k*0.47,4.0,2.55);FB.glow(g,p,S*0.4,'rgba(255,240,170,.5)');FK.ell(g,p,S*0.075,S*0.075,'#fff6c0');}
  FK.faceX(g,I,S,1.8,2.6,4.0,2.5,3.45,(g,W,H)=>{g.fillStyle=FK.sh(red,-0.3);g.fillRect(0,0,W,H);g.fillStyle=cream;g.fillRect(0,H*0.5,W,1.2);},{dark:0.1});
  /* vertical neon blade sign */
  FK.faceX(g,I,S,4.2,2.7,3.6,2.0,6.6,(g,W,H)=>{g.fillStyle='#7a1f1a';g.fillRect(0,0,W,H);g.fillStyle=red;g.fillRect(1.4,1.4,W-2.8,H-2.8);g.fillStyle=cream;for(let k=0;k<5;k++){g.beginPath();const y=H*(0.16+k*0.17);g.moveTo(W*0.2,y);g.lineTo(W*0.5,y+3.2);g.lineTo(W*0.8,y);g.lineTo(W*0.8,y+2);g.lineTo(W*0.5,y+5.2);g.lineTo(W*0.2,y+2);g.closePath();g.fill();}FT_TEX.star(g,W/2,H-6,W*0.36,'#fff3b0');g.fillStyle='#fff3b0';for(let b=0;b<14;b++){g.fillRect(0.2,3+b*(H-6)/13,1.2,1.7);g.fillRect(W-1.4,3+b*(H-6)/13,1.2,1.7);}},{dark:0});
  FK.ln(g,I(4.0,2.7,3.0),I(4.2,3.0,3.0),'#2a2f42',S*0.1);FK.ln(g,I(4.0,2.7,5.4),I(4.2,3.0,5.4),'#2a2f42',S*0.1);
  /* gas-lamp style standards */
  [[-3.3,3.4],[3.3,3.4]].forEach(([X,Y])=>{FK.ln(g,I(X,Y,0),I(X,Y,2.2),'#232832',S*0.1);const t=I(X,Y,2.35);FB.glow(g,t,S*0.9,'rgba(255,220,130,.55)');FK.ell(g,t,S*0.16,S*0.2,'#ffe9a0','#232832',S*0.05);});
};
/* ====================== 2. TIKI: the Enchanted Tiki Hale ====================== */
FT_TEX.bird=function(g,cx,cy,s,c1,c2,flip){const f=flip?-1:1;g.save();g.translate(cx,cy);g.scale(f,1);g.fillStyle=c2;g.beginPath();g.moveTo(-s*0.3,-s*0.2);g.quadraticCurveTo(-s*1.2,-s*0.9,-s*1.5,-s*1.3);g.quadraticCurveTo(-s*0.9,-s*0.5,-s*0.55,-s*0.05);g.closePath();g.fill();g.beginPath();g.moveTo(-s*0.35,-s*0.1);g.quadraticCurveTo(-s*1.3,-s*0.5,-s*1.6,-s*0.7);g.quadraticCurveTo(-s*0.9,-s*0.1,-s*0.5,s*0.05);g.closePath();g.fillStyle='#e8c33a';g.fill();
  g.fillStyle=c1;g.beginPath();g.ellipse(0,0,s*0.62,s*0.4,-0.5,0,7);g.fill();g.fillStyle=c2;g.beginPath();g.ellipse(-s*0.05,-s*0.02,s*0.4,s*0.2,-0.3,0,7);g.fill();g.fillStyle=c1;g.beginPath();g.arc(s*0.5,s*0.42,s*0.27,0,7);g.fill();g.fillStyle='#f6ecd2';g.beginPath();g.arc(s*0.56,s*0.46,s*0.09,0,7);g.fill();g.fillStyle='#222';g.beginPath();g.arc(s*0.58,s*0.46,s*0.04,0,7);g.fill();g.fillStyle='#f4efe0';g.beginPath();g.moveTo(s*0.72,s*0.5);g.quadraticCurveTo(s*1.1,s*0.5,s*0.95,s*0.15);g.quadraticCurveTo(s*0.85,s*0.35,s*0.7,s*0.35);g.closePath();g.fill();g.restore();};
FT_SKIN.tiki=function(g,I,S,o){const r=mulberry(251),bamb='#c8a64e',bambD='#8a6a26',wood='#7a4424',woodD='#3e2210',thatch='#caa25c',turq='#25b0b5',orange='#e8742a',red='#c8362d',mag='#d6407e';
  FB.palm(g,I,S,-4.3,-3.0,6.4,-0.7,3);FB.palm(g,I,S,4.3,-3.6,5.8,0.9,8);FB.palm(g,I,S,-4.2,1.2,4.6,-0.5,12);
  const poles=(g,W,H)=>{g.fillStyle=bambD;g.fillRect(0,0,W,H);for(let x=0;x<W;x+=2.6){const gr=g.createLinearGradient(x,0,x+2.4,0);gr.addColorStop(0,'#e0c068');gr.addColorStop(0.5,bamb);gr.addColorStop(1,'#8a6a26');g.fillStyle=gr;g.fillRect(x+0.1,0,2.3,H);}g.strokeStyle='rgba(60,40,10,.55)';g.lineWidth=0.6;for(let y=5;y<H;y+=11){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}g.fillStyle='#5a3a1a';g.fillRect(0,H*0.5-0.5,W,1.6);g.fillRect(0,0,W,2);};
  /* bamboo show hall */
  FK.box(g,I,-3.6,3.6,-3.8,2.2,0,2.4,'#d4b560',bamb,bambD);
  FK.faceY(g,I,S,-3.6,3.6,2.2,0,2.4,(g,W,H)=>{poles(g,W,H);},{dark:0});
  FK.faceX(g,I,S,3.6,-3.8,2.2,0,2.4,(g,W,H)=>{poles(g,W,H);[0.14,0.38,0.62,0.86].forEach((f,k)=>{const x=W*f;g.fillStyle='#2a1608';g.beginPath();g.arc(x,H*0.52,5.4,0,7);g.fill();g.fillStyle=['#2fb8c0','#f0a030','#d6407e','#4aa84a'][k];g.beginPath();g.arc(x,H*0.52,4.5,0,7);g.fill();FT_TEX.bird(g,x,H*0.5,3,['#e8352a','#2aa7c9','#f3c230','#e8742a'][k],['#2a60b8','#e8352a','#2a60b8','#2aa7c9'][k],k%2);});});
  /* two-tier thatched roof */
  const th=(seed)=>(g,q)=>FB.thatch(g,q,seed,thatch,S);
  FB.hip(g,I,[-4.3,4.3,-4.5,2.9],[-2.8,2.8,-3.5,1.7],2.2,3.9,'#b58a42',thatch,FK.sh(thatch,-0.25),th(5));
  FB.hip(g,I,[-2.8,2.8,-3.5,1.7],[-0.3,0.3,-2.6,0.8],3.9,6.8,'#b58a42',thatch,FK.sh(thatch,-0.25),th(9));
  for(let k=0;k<30;k++){const t=k/29,a=I(-4.3+t*8.6,2.9,2.2);FK.ln(g,a,[a[0]+(r()-0.5)*S*0.2,a[1]+S*(0.25+r()*0.35)],r()<0.5?'#9a7430':'#7a5a22',S*0.07);}
  for(let k=0;k<22;k++){const t=k/21,a=I(4.3,2.9-t*7.4,2.2);FK.ln(g,a,[a[0]+(r()-0.5)*S*0.2,a[1]+S*(0.25+r()*0.35)],r()<0.5?'#9a7430':'#7a5a22',S*0.07);}
  FK.ln(g,I(0,-2.6,6.8),I(0,0.8,6.8),'#5a3a1a',S*0.16);FK.ell(g,I(0,0.8,6.9),S*0.2,S*0.12,'#c8362d');
  /* projecting entrance porch with its carved gable */
  FK.box(g,I,-1.9,1.9,2.2,4.0,0,2.1,'#7a4424',wood,woodD);
  FK.faceY(g,I,S,-1.9,1.9,4.0,0,2.1,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6a3a1e',4,3.2);g.fillStyle='#120804';FT_TEX.arch(g,W*0.3,0,W*0.4,H*0.86,'#120804','round');const gl=g.createLinearGradient(0,0,0,H);gl.addColorStop(0,'rgba(255,200,110,.7)');gl.addColorStop(1,'rgba(255,120,40,.2)');FT_TEX.arch(g,W*0.3+1.6,0,W*0.4-3.2,H*0.8,gl,'round');g.strokeStyle='#d8b060';g.lineWidth=0.7;for(let x=W*0.3+3;x<W*0.7-2;x+=2.2){g.beginPath();g.moveTo(x,0);g.lineTo(x,H*0.7);g.stroke();}
    [[0.12],[0.88]].forEach(([f])=>{g.fillStyle='#d8b060';g.beginPath();g.arc(W*f,H*0.5,2.6,0,7);g.fill();g.fillStyle='#2a1608';g.beginPath();g.arc(W*f,H*0.5,1.8,0,7);g.fill();});},{dark:0});
  FK.box(g,I,-2.0,2.0,4.0,4.5,2.1,2.3,'#a8742e','#7a4424','#5a3016');
  FK.poly(g,[I(0,2.0,4.8),I(0,4.7,4.8),I(2.2,4.7,2.2),I(2.2,2.0,2.2)],thatch);FB.thatch(g,[I(2.2,2.0,2.2),I(2.2,4.7,2.2),I(0,4.7,4.8),I(0,2.0,4.8)],14,thatch,S);
  FK.faceY(g,I,S,-2.2,2.2,4.55,2.1,4.9,(g,W,H)=>{FT_TEX.planks(g,W,H,'#6e3c1e',9,3.6);g.fillStyle='#e8742a';g.fillRect(0,0,W,3);g.fillStyle='#25b0b5';for(let k=0;k<12;k++){g.beginPath();g.moveTo(k*W/12,3);g.lineTo(k*W/12+W/24,6.5);g.lineTo((k+1)*W/12,3);g.closePath();g.fill();}
    g.fillStyle='rgba(255,170,60,.22)';g.beginPath();g.moveTo(W/2,H*0.55);for(let k=0;k<=12;k++){const a=Math.PI*k/12;g.lineTo(W/2+Math.cos(a)*W*0.52,H*0.55+Math.sin(a)*H*0.75);}g.closePath();g.fill();
    FT_TEX.tikiFace(g,W/2,H*0.52,13,'#8a4a24','#2a1208','#c8362d');g.fillStyle='#e8742a';g.beginPath();g.moveTo(W/2-8,H*0.52+7);g.lineTo(W/2-6,H*0.52+13);g.lineTo(W/2-3,H*0.52+8);g.lineTo(W/2,H*0.52+15);g.lineTo(W/2+3,H*0.52+8);g.lineTo(W/2+6,H*0.52+13);g.lineTo(W/2+8,H*0.52+7);g.closePath();g.fill();FT_TEX.bird(g,6.5,H*0.35,2.4,'#e8352a','#2a60b8',0);FT_TEX.bird(g,W-6.5,H*0.35,2.4,'#2aa7c9','#e8352a',1);},{clip:[[-2.2,2.1],[2.2,2.1],[2.2,2.4],[0,4.9],[-2.2,2.4]],dark:0});
  FK.ln(g,I(-2.2,4.7,2.35),I(0,4.7,4.95),'#7a5a22',S*0.14);FK.ln(g,I(2.2,4.7,2.35),I(0,4.7,4.95),'#7a5a22',S*0.14);
  /* totem posts either side of the entrance, with spread-wing finials */
  [[-2.7],[2.7]].forEach(([X],k)=>{const x0=X-0.5,x1=X+0.5;FK.box(g,I,x0,x1,4.3,5.0,0,5.0,wood,wood,woodD);
    FK.faceY(g,I,S,x0-0.9,x1+0.9,5.0,0,6.1,(g,W,H)=>{const cx=W/2;g.fillStyle='#6a3a1e';g.fillRect(cx-5,0,10,50);const tones=[red,turq,orange,mag];for(let j=0;j<4;j++){FT_TEX.tikiFace(g,cx,6.5+j*11.5,9.4,j%2?'#9a5a2c':'#7a4424','#2a1208',tones[(j+k)%4]);g.fillStyle=tones[(j+k+1)%4];g.fillRect(cx-5,j*11.5+12.2,10,1.6);}
      g.fillStyle=turq;g.beginPath();g.moveTo(cx,52);g.quadraticCurveTo(cx-8,60,cx-17,55);g.quadraticCurveTo(cx-11,52,cx-14,47);g.quadraticCurveTo(cx-6,49,cx,46);g.closePath();g.fill();g.fillStyle=orange;g.beginPath();g.moveTo(cx,52);g.quadraticCurveTo(cx+8,60,cx+17,55);g.quadraticCurveTo(cx+11,52,cx+14,47);g.quadraticCurveTo(cx+6,49,cx,46);g.closePath();g.fill();FT_TEX.tikiFace(g,cx,53,8,'#8a4a24','#2a1208',red);},{dark:0,clip:[[x0-0.9,0],[x1+0.9,0],[x1+0.9,6.1],[x0-0.9,6.1]]});
    FK.faceX(g,I,S,x1,4.3,5.0,0,5.0,(g,W,H)=>{g.fillStyle=woodD;g.fillRect(0,0,W,H);},{dark:0.2});});
  /* torches and flower pots */
  FB.torch(g,I,S,-3.5,4.2,2.6);FB.torch(g,I,S,3.5,4.2,2.6);FB.torch(g,I,S,3.9,0.4,2.2);
  [[-1.3,4.9],[1.3,4.9]].forEach(([X,Y],k)=>{FK.ell(g,I(X,Y,0.35),S*0.4,S*0.22,'#7a4424');[mag,orange,'#ffd24a','#e8352a'].forEach((c,j)=>FK.ell(g,I(X+(j-1.5)*0.18,Y+(j%2?0.1:-0.1),0.62),S*0.13,S*0.1,c));});
};
/* ====================== 0. UNTHEMED: the Grand Theater (accent = land colour) ====================== */
FT_SKIN.standard=function(g,I,S,o){const A=o.A,A2=FK.sh(A,-0.32),wl='#e8e3d6',wr='#c9c3b4',top='#d8dde6',gold='#f0c860';
  /* stage house (taller block behind) */
  FK.box(g,I,-3.2,3.2,-3.9,-0.8,4.8,6.7,top,'#ddd8ca','#bdb7a8');
  FK.faceX(g,I,S,3.2,-3.9,-0.8,4.8,6.7,(g,W,H)=>{FT_TEX.stucco(g,W,H,wr,3);g.fillStyle=A;g.fillRect(0,H-4,W,4);g.fillStyle='rgba(40,50,70,.35)';for(let k=0;k<4;k++)g.fillRect(4+k*7,5,3,8);});
  FK.faceY(g,I,S,-3.2,3.2,-0.8,4.8,6.7,(g,W,H)=>{FT_TEX.stucco(g,W,H,'#ddd8ca',4);g.fillStyle=A;g.fillRect(0,H-4,W,4);},{dark:0});
  FK.ln(g,I(-3.2,-0.8,6.7),I(3.2,-0.8,6.7),A2,S*0.14);FK.ln(g,I(3.2,-0.8,6.7),I(3.2,-3.9,6.7),A2,S*0.14);
  /* main house: one solid volume */
  FK.box(g,I,-4.0,4.0,-3.9,2.4,0,4.8,top,wl,wr);
  FK.faceY(g,I,S,-4.0,4.0,2.4,0,4.8,(g,W,H)=>{FT_TEX.stucco(g,W,H,wl,5);g.fillStyle='#9a968a';g.fillRect(0,0,W,3.5);
    /* fins */
    [0,26,51,77].forEach(x=>{g.fillStyle=A;g.fillRect(x,3.5,3,22);g.fillStyle=A2;g.fillRect(x+2.2,3.5,0.8,22);});
    /* poster bays */
    [[5,'star'],[54,'mask']].forEach(([x,k])=>{g.fillStyle='#10161f';g.fillRect(x-1.2,7.2,19.4,17);const gr=g.createLinearGradient(x,8,x+17,23);gr.addColorStop(0,FK.sh(A,0.2));gr.addColorStop(1,FK.sh(A,-0.6));g.fillStyle=gr;g.fillRect(x,8.4,17,14.6);if(k==='star')FT_TEX.star(g,x+8.5,15.7,5.6,'#fff3b0');else FT_TEX.mask(g,x+8.5,16.2,4.6,'#f6f4ee',true);g.fillStyle='#fff3b0';for(let b=0;b<6;b++){g.fillRect(x-0.6+b*3.4,24.7,1.5,1.2);}});
    /* recessed entrance: tall doors under a lintel */
    g.fillStyle=A2;g.fillRect(29,3.5,22,22);g.fillStyle='#161d2a';g.fillRect(31,3.5,18,19);const gl=g.createLinearGradient(0,3.5,0,22);gl.addColorStop(0,'#ffe7a0');gl.addColorStop(1,'#e69a48');g.fillStyle=gl;[[32,6.5],[40.6,6.5]].forEach(([x])=>g.fillRect(x,3.5,7.4,17));g.strokeStyle='#161d2a';g.lineWidth=0.9;[[32],[40.6]].forEach(([x])=>{g.strokeRect(x,3.5,7.4,17);g.beginPath();g.moveTo(x,12);g.lineTo(x+7.4,12);g.stroke();});
    /* the proscenium panel: curtains, masks and bulbs */
    g.fillStyle=A;g.fillRect(13,32,54,13.4);g.fillStyle='#10161f';g.fillRect(14.6,33.6,50.8,10.2);const bg=g.createLinearGradient(0,33,0,44);bg.addColorStop(0,'#2a3556');bg.addColorStop(1,'#0e1426');g.fillStyle=bg;g.fillRect(14.6,33.6,50.8,10.2);
    g.fillStyle='#b32a2a';g.beginPath();g.moveTo(14.6,43.8);g.lineTo(14.6,33.6);g.lineTo(26,33.6);g.quadraticCurveTo(21,37,22,43.8);g.closePath();g.fill();g.beginPath();g.moveTo(65.4,43.8);g.lineTo(65.4,33.6);g.lineTo(54,33.6);g.quadraticCurveTo(59,37,58,43.8);g.closePath();g.fill();g.fillStyle='#d8403a';g.beginPath();g.moveTo(14.6,33.6);g.lineTo(65.4,33.6);g.lineTo(65.4,36);g.quadraticCurveTo(52,34.6,40,36.4);g.quadraticCurveTo(28,34.6,14.6,36);g.closePath();g.fill();g.fillStyle=gold;g.fillRect(14.6,33.4,50.8,0.8);
    FT_TEX.mask(g,35.5,39.6,2.8,'#f6f4ee',false);FT_TEX.mask(g,44.5,39.6,2.8,'#f6f4ee',true);
    g.fillStyle='#fff3b0';for(let b=0;b<18;b++){g.fillRect(13.6+b*3,31,1.5,1.2);}
    g.fillStyle=A;g.fillRect(0,H-4.4,W,4.4);g.fillStyle=A2;g.fillRect(0,H-5.2,W,0.8);for(let x=1.5;x<W;x+=3)g.fillRect(x,H-7,1.4,1.6);},{dark:0});
  FK.faceX(g,I,S,4.0,-3.9,2.4,0,4.8,(g,W,H)=>{FT_TEX.stucco(g,W,H,wr,7);g.fillStyle='#8c887c';g.fillRect(0,0,W,3.5);[3,22,41,58].forEach((x,k)=>{g.fillStyle=A;g.fillRect(x,3.5,2.8,H-8);});
    [[8,'reel'],[27,'star'],[46,'mask']].forEach(([x,k])=>{g.fillStyle='#10161f';g.fillRect(x-1,22,14,17);const gr=g.createLinearGradient(x,22,x+12,38);gr.addColorStop(0,FK.sh(A,0.2));gr.addColorStop(1,FK.sh(A,-0.6));g.fillStyle=gr;g.fillRect(x,23.2,12,14.6);if(k==='star')FT_TEX.star(g,x+6,30.5,4.6,'#fff3b0');else if(k==='reel')FT_TEX.reel(g,x+6,30.5,4.6,'#f4f6fa',FK.sh(A,-0.4));else FT_TEX.mask(g,x+6,31,3.8,'#f6f4ee');});
    g.fillStyle='#2a2f3a';g.fillRect(W-9,3.5,6,14);g.fillStyle='#e8c33a';g.fillRect(W-9.6,17.5,7.2,1.2);g.fillStyle=A;g.fillRect(0,H-4.4,W,4.4);g.fillStyle=A2;g.fillRect(0,H-5.2,W,0.8);for(let x=1.5;x<W;x+=3)g.fillRect(x,H-7,1.4,1.6);});
  FK.ln(g,I(-4.0,2.4,4.8),I(4.0,2.4,4.8),A2,S*0.12);FK.ln(g,I(4.0,2.4,4.8),I(4.0,-3.9,4.8),A2,S*0.12);
  /* crowning frontispiece over the entrance */
  FK.box(g,I,-2.0,2.0,1.9,2.4,4.8,5.7,A,A,A2);FK.faceY(g,I,S,-2.0,2.0,2.4,4.8,6.4,(g,W,H)=>{g.fillStyle=A2;g.fillRect(0,0,W,H);g.fillStyle=A;g.fillRect(1.2,1.2,W-2.4,H-1.2);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(1.2,H*0.5,W-2.4,H*0.1);FT_TEX.star(g,W/2,H*0.52,H*0.24,'#fff3b0');FT_TEX.mask(g,W*0.2,H*0.4,H*0.14,'#f6f4ee',false);FT_TEX.mask(g,W*0.8,H*0.4,H*0.14,'#f6f4ee',true);g.fillStyle='#fff3b0';for(let b=0;b<9;b++)g.fillRect(2.4+b*(W-5)/8.4,H-3,1.5,1.5);},{clip:[[-2.0,4.8],[2.0,4.8],[2.0,5.5],[1.2,5.9],[0.5,6.4],[-0.5,6.4],[-1.2,5.9],[-2.0,5.5]],dark:0});
  [[-2.8,-0.6],[1.0,-0.4]].forEach(([X,Y])=>{FK.box(g,I,X,X+1.3,Y,Y+0.9,4.8,5.5,'#bfc6d2','#a3acba','#8b95a6');FK.ell(g,I(X+0.65,Y+0.45,5.5),S*0.3,S*0.15,'#8b95a6');});
  /* marquee canopy over the doors */
  [[-2.3],[2.3]].forEach(([X])=>FK.ln(g,I(X,3.1,0),I(X,3.1,2.9),'#8e98a8',S*0.16));
  FK.box(g,I,-2.7,2.7,2.4,3.3,2.85,3.15,A,A2,FK.sh(A,-0.45));
  FK.faceY(g,I,S,-2.7,2.7,3.3,2.6,3.55,(g,W,H)=>{g.fillStyle='#10161f';g.fillRect(0,0,W,H);g.strokeStyle='#eef2f8';g.lineWidth=1;g.strokeRect(1.5,1.5,W-3,H-3);g.fillStyle=A;g.fillRect(3,H*0.28,W-6,H*0.44);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(3,H*0.55,W-6,H*0.17);FT_TEX.mask(g,W*0.38,H*0.5,3.2,'#f6f4ee',false);FT_TEX.mask(g,W*0.62,H*0.5,3.2,'#f6f4ee',true);FT_TEX.star(g,W*0.5,H*0.5,2.6,'#fff3b0');g.fillStyle='#fff3b0';for(let b=0;b<14;b++){g.fillRect(3+b*(W-6)/13.5,2.4,1.5,1.5);g.fillRect(3+b*(W-6)/13.5,H-4,1.5,1.5);}},{dark:0});
  for(let k=0;k<9;k++){const p=I(-2.5+k*0.62,3.3,2.66);FB.glow(g,p,S*0.4,'rgba(255,240,170,.5)');FK.ell(g,p,S*0.075,S*0.075,'#fff6c0');}
  FK.faceX(g,I,S,2.7,2.4,3.3,2.6,3.55,(g,W,H)=>{g.fillStyle=A2;g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(0,0,W,3);},{dark:0.1});
  /* vertical blade sign on the right corner */
  FK.faceX(g,I,S,4.15,2.5,3.5,1.9,6.5,(g,W,H)=>{g.fillStyle='#10161f';g.fillRect(0,0,W,H);g.fillStyle=A;g.fillRect(1.6,1.6,W-3.2,H-3.2);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(1.6,H*0.5,W-3.2,H*0.1);FT_TEX.star(g,W/2,H*0.82,W*0.34,'#fff3b0');FT_TEX.mask(g,W/2,H*0.5,W*0.3,'#f6f4ee',false);FT_TEX.mask(g,W/2,H*0.22,W*0.3,'#f6f4ee',true);g.fillStyle='#fff3b0';for(let b=0;b<12;b++){g.fillRect(0.2,3+b*(H-6)/11,1.4,1.8);g.fillRect(W-1.6,3+b*(H-6)/11,1.4,1.8);}},{dark:0});
  FK.ln(g,I(4.0,2.55,3.1),I(4.15,2.9,3.1),'#7d8798',S*0.1);FK.ln(g,I(4.0,2.55,5.4),I(4.15,2.9,5.4),'#7d8798',S*0.1);
};
/* ====================== 3. RETRO-FUTURE: the Carousel of Progress (one sleek round show building) ====================== */
FT_SKIN.retro_future=function(g,I,S,o){const wh='#f6f8fc',whD='#d3dbe8',bl='#2f9bf0',blL='#a8e0ff',or='#f39a2b',dk='#14203a',D=Math.PI/180,R0=3.9;
  const P=(th,z,rr)=>I(Math.cos(th)*rr,Math.sin(th)*rr,z);
  const quad=(a0,a1,z0,z1,rr,col)=>FK.poly(g,[P(a0*D,z0,rr),P(a1*D,z0,rr),P(a1*D,z1,rr),P(a0*D,z1,rr)],col);
  const strip=(z0,z1,col,a0,a1,rr)=>{const pts=[],n=30;for(let k=0;k<=n;k++)pts.push(P((a0+(a1-a0)*k/n)*D,z0,rr));for(let k=n;k>=0;k--)pts.push(P((a0+(a1-a0)*k/n)*D,z1,rr));FK.poly(g,pts,col);};
  const A0=-48,A1=138;
  /* the drum: smooth white, silver plinth, a continuous ribbon of glazing under a blue neon line */
  FB.cyl(g,I,S,0,0,R0,0,2.6,wh,'#fbfcfe');strip(0,0.35,'#a9b6cc',A0,A1,R0);
  for(let a=A0;a<A1;a+=4){const g1=g.createLinearGradient(0,P(a*D,2.05,R0)[1],0,P(a*D,1.1,R0)[1]);g1.addColorStop(0,'#bfe6fb');g1.addColorStop(1,'#3d86c4');quad(a+0.2,a+3.8,1.1,2.05,R0+0.01,g1);}
  for(let a=A0;a<=A1;a+=4)FK.ln(g,P(a*D,1.1,R0+0.02),P(a*D,2.05,R0+0.02),'rgba(255,255,255,.7)',S*0.04);
  strip(1.04,1.1,'#e8eef8',A0,A1,R0+0.02);strip(2.05,2.12,'#e8eef8',A0,A1,R0+0.02);
  strip(2.3,2.38,blL,A0,A1,R0+0.02);for(let a=A0;a<=A1;a+=10)FB.glow(g,P(a*D,2.34,R0+0.05),S*0.35,'rgba(120,200,255,.5)');
  /* tall slot entrance on the front, glowing, with a swept canopy */
  {const c=45,hw=9;quad(c-hw-2,c+hw+2,0,2.2,R0+0.03,wh);quad(c-hw,c+hw,0,2.1,R0+0.04,'#0f1a30');const gr=g.createLinearGradient(0,P(c*D,0,R0+0.05)[1],0,P(c*D,2.0,R0+0.05)[1]);gr.addColorStop(0,'#ffe9b0');gr.addColorStop(1,'#bfe6fb');quad(c-hw+1.2,c+hw-1.2,0,1.95,R0+0.05,gr);FK.ln(g,P(c*D,0,R0+0.06),P(c*D,1.95,R0+0.06),dk,S*0.05);quad(c-hw+1.2,c+hw-1.2,1.2,1.25,R0+0.06,dk);
    const top=[],bot=[],n=14;for(let k=0;k<=n;k++){const a=(c-26+52*k/n)*D;top.push(P(a,2.5,4.5-0.5*Math.abs(k/n-0.5)*2*0.6));bot.push(P(a,2.5,R0));}
    FK.poly(g,top.concat(bot.reverse()),'#ffffff');const ed=[];for(let k=0;k<=n;k++){const a=(c-26+52*k/n)*D;ed.push(P(a,2.5,4.5-0.5*Math.abs(k/n-0.5)*2*0.6));}for(let k=n;k>=0;k--){const a=(c-26+52*k/n)*D;ed.push(P(a,2.3,4.5-0.5*Math.abs(k/n-0.5)*2*0.6));}FK.poly(g,ed,whD);g.strokeStyle=bl;g.lineWidth=S*0.07;g.beginPath();for(let k=0;k<=n;k++){const a=(c-26+52*k/n)*D,p=P(a,2.31,4.5-0.5*Math.abs(k/n-0.5)*2*0.6);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);}g.stroke();
    [-17,17].forEach(d=>FK.ln(g,P((c+d)*D,0,4.38),P((c+d)*D,2.3,4.38),'#e4eaf4',S*0.12));}
  /* thin overhanging roof disc with a glowing rim */
  FB.cyl(g,I,S,0,0,4.3,2.6,2.85,wh,'#ffffff');strip(2.66,2.74,blL,A0,A1,4.31);for(let a=A0;a<=A1;a+=8)FB.glow(g,P(a*D,2.7,4.33),S*0.3,'rgba(120,200,255,.45)');
  /* shallow glazed dome: white ribs and blue-glass panels */
  const ap=FB.dome(g,I,S,0,0,3.95,2.85,2.0,k=>k%3===1?'#c6e5f8':'#f6f8fc',18,'rgba(110,140,185,.5)');
  /* emblem: looping arrows on a disc, riding on the dome front */
  {const c0=I(0,0,2.85),cx=c0[0],cy=c0[1]-S*0.55,rr=S*1.0;g.save();g.translate(cx,cy);g.fillStyle=dk;g.beginPath();g.arc(0,0,rr*1.16,0,7);g.fill();g.fillStyle=wh;g.beginPath();g.arc(0,0,rr*1.03,0,7);g.fill();g.lineCap='round';g.lineWidth=rr*0.34;const arc=(a0,a1,col)=>{g.strokeStyle=col;g.beginPath();g.arc(0,0,rr*0.66,a0*D,a1*D);g.stroke();};arc(205,330,or);arc(25,150,bl);const head=(a,col)=>{const px=Math.cos(a*D)*rr*0.66,py=Math.sin(a*D)*rr*0.66,tx=-Math.sin(a*D),ty=Math.cos(a*D),nx=Math.cos(a*D),ny=Math.sin(a*D);g.fillStyle=col;g.beginPath();g.moveTo(px+tx*rr*0.5,py+ty*rr*0.5);g.lineTo(px+nx*rr*0.4,py+ny*rr*0.4);g.lineTo(px-nx*rr*0.4,py-ny*rr*0.4);g.closePath();g.fill();};head(150,bl);head(330,or);g.fillStyle=dk;g.beginPath();g.arc(0,0,rr*0.2,0,7);g.fill();g.restore();}
  /* mast with two little saucers and a glowing atom */
  const m0=ap,m1=I(0,0,8.2);FK.ln(g,m0,m1,'#8a96ac',S*0.1);[[0.35,0.55],[0.6,0.4]].forEach(([f,rr],k)=>{const p=[m0[0]+(m1[0]-m0[0])*f,m0[1]+(m1[1]-m0[1])*f];FK.ell(g,p,S*rr,S*rr*0.45,wh,bl,S*0.05);});
  FK.ell(g,m1,S*0.24,S*0.24,or);FB.glow(g,m1,S*1.1,'rgba(255,190,90,.5)');
  /* two tall swept fins flanking the entrance, tips lit blue */
  [[19,1],[71,-1]].forEach(([a,sd])=>{const b=[P((a-3)*D,0.2,R0+0.2),P((a+3)*D,0.2,R0+0.2)],t=[P((a-0.8+sd*2)*D,6.3,R0+0.5),P((a+0.8+sd*2)*D,6.3,R0+0.5)];FK.poly(g,[b[0],b[1],t[1],t[0]],wh,'rgba(150,170,200,.7)',S*0.04);FK.poly(g,[b[1],t[1],[t[1][0],t[1][1]+0.01],[b[1][0],b[1][1]]],whD);FK.ln(g,b[1],t[1],bl,S*0.07);FK.ell(g,[(t[0][0]+t[1][0])/2,(t[0][1]+t[1][1])/2],S*0.16,S*0.16,blL);FB.glow(g,[(t[0][0]+t[1][0])/2,(t[0][1]+t[1][1])/2],S*0.9,'rgba(130,210,255,.55)');});
};
/* ====================== 4. CARIBBEAN: Fuerte San Teatro, a Spanish colonial star fort with a playhouse keep ====================== */
FT_SKIN.caribbean=function(g,I,S,o){const D=Math.PI/180,r=mulberry(341),cream='#f4e8c6',tile='#c2482c',tileD='#8f3220',red='#c8362d',yel='#f1c232';
  const planeArt=(A,B,z0,z1,fn,dark)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L;FK.art(g,I,S,[A[0],A[1],z0],ux,uy,L*10,(z1-z0)*10,fn,[I(A[0],A[1],z0),I(B[0],B[1],z0),I(B[0],B[1],z1),I(A[0],A[1],z1)],dark||0);};
  const cen=p=>[p.reduce((a,q)=>a+q[0],0)/p.length,p.reduce((a,q)=>a+q[1],0)/p.length];
  const scl=(p,f)=>{const c=cen(p);return p.map(q=>[c[0]+(q[0]-c[0])*f,c[1]+(q[1]-c[1])*f]);};
  /* visible outer faces of a convex footprint, back to front */
  const faces=(poly,sel)=>{const c=cen(poly),E=[];for(let i=0;i<poly.length;i++){let A=poly[i],B=poly[(i+1)%poly.length],nx=B[1]-A[1],ny=-(B[0]-A[0]);const m=[(A[0]+B[0])/2,(A[1]+B[1])/2];if(nx*(m[0]-c[0])+ny*(m[1]-c[1])<0){nx=-nx;ny=-ny;}const h=Math.hypot(nx,ny)||1;nx/=h;ny/=h;const vis=nx+ny>0.02;if(sel==='inner'?(nx+ny<-0.02):vis){if((A[0]-A[1])>(B[0]-B[1])){const t=A;A=B;B=t;}E.push({A,B,nx,ny,k:m[0]+m[1]});}}E.sort((a,b)=>a.k-b.k);return E;};
  const shade=(nx,ny)=>0.3*(1-Math.max(0,Math.min(1,0.5+(ny-nx)*0.5)));
  const wst=(seed,base)=>(g,W,H)=>{const rr=mulberry(seed);FT_TEX.stone(g,W,H,base,seed,5.2,'rgba(70,48,20,.42)');for(let k=0;k<W*H/220;k++){g.fillStyle=rr()<0.5?'rgba(200,120,90,.12)':'rgba(110,125,100,.12)';g.fillRect(rr()*W,rr()*H,2+rr()*7,1.5+rr()*4);}g.fillStyle='rgba(60,44,28,.17)';for(let k=0;k<W/5;k++){const h=H*(0.2+rr()*0.5);g.fillRect(rr()*W,H-h,0.7+rr()*1.4,h);}g.fillStyle='rgba(70,115,50,.3)';for(let k=0;k<W/2.5;k++){g.beginPath();g.ellipse(rr()*W,rr()*H*0.16,1.5+rr()*3,0.9+rr()*1.5,0,0,7);g.fill();}g.strokeStyle='rgba(50,34,18,.4)';g.lineWidth=0.5;for(let k=0;k<W/22;k++){let x=rr()*W,y=H*(0.4+rr()*0.5);g.beginPath();g.moveTo(x,y);for(let j=0;j<4;j++){x+=(rr()-0.5)*2.6;y-=2+rr()*3;g.lineTo(x,y);}g.stroke();}};
  const parapetArt=(seed,base)=>(g,W,H)=>{g.fillStyle='#3a2e22';g.fillRect(0,0,W,H);let x=0,k=0;while(x<W){const w=4.2;FT_TEX.stone(g,w,H,base,seed+k,3);g.save();g.translate(x,0);g.fillStyle=base;g.fillRect(0,0,w,H);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(0,H-1.2,w,1.2);g.fillStyle='rgba(60,40,15,.25)';g.fillRect(w-0.8,0,0.8,H);g.restore();x+=w+2.4;k++;}};
  /* a stone mass: talus plinth, battered body, string-course, then a merloned parapet with a visible inner face and deck */
  const mass=(poly,zb,zt,seed,base,par)=>{
    faces(scl(poly,1.16)).forEach(e=>planeArt(e.A,e.B,0,0.9,wst(seed+1,FK.sh(base,-0.08)),shade(e.nx,e.ny)+0.04));
    faces(poly).forEach(e=>planeArt(e.A,e.B,0.9,zt,wst(seed,base),shade(e.nx,e.ny)));
    faces(scl(poly,1.025)).forEach(e=>planeArt(e.A,e.B,zt-0.42,zt-0.26,(g,W,H)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,FK.sh(base,-0.1));gr.addColorStop(1,FK.sh(base,0.28));g.fillStyle=gr;g.fillRect(0,0,W,H);},shade(e.nx,e.ny)));
    FK.poly(g,poly.map(p=>I(p[0],p[1],zt+par)),FK.sh(base,0.22));
    const inn=scl(poly,0.74);FK.poly(g,inn.map(p=>I(p[0],p[1],zt)),FK.sh(base,-0.12));
    faces(inn,'inner').forEach(e=>{FK.poly(g,[I(e.A[0],e.A[1],zt),I(e.B[0],e.B[1],zt),I(e.B[0],e.B[1],zt+par),I(e.A[0],e.A[1],zt+par)],FK.sh(base,0.1));});
    faces(poly).forEach(e=>planeArt(e.A,e.B,zt,zt+par,parapetArt(seed+7,FK.sh(base,0.04)),shade(e.nx,e.ny)*0.8));
    return inn;};
  const items=[];const Ib=I,Sb=S;
  /* five pointed bastions around a pentagonal curtain; one curtain (with the gate) faces the viewer */
  const V=[[-0.9,0.5],[0.0,0.95],[1.7,0],[0.0,-0.95],[-0.9,-0.5]],Rb=2.75,phis=[45,135,225,315].map(a=>a*D);
  const B=phis.map(phi=>V.map(([u,w])=>[(Rb+u)*Math.cos(phi)-w*Math.sin(phi),(Rb+u)*Math.sin(phi)+w*Math.cos(phi)]));
  const stones=['#d9c291','#d4bb88','#dcc89a','#cfb785','#d8c08e'];
  /* courtyard floor */
  const court=[];phis.forEach((p,k)=>{const a=B[k][0],b=B[(k+3)%4][4];court.push(a,b);});
  /* curtain k joins bastion k's V0 to bastion k+1's V4 */
  const curt=phis.map((p,k)=>{const A=B[k][0],Bp=B[(k+1)%4][4],inA=A.map(v=>v*(1-0.75/Math.hypot(A[0],A[1]))),inB=Bp.map(v=>v*(1-0.75/Math.hypot(Bp[0],Bp[1])));return [A,Bp,inB,inA];});
  const frontK=3; /* curtain between the 9 and 81 degree bastions faces the viewer */
  items.push({k:-99,f:()=>{FK.poly(g,curt.map(c=>c[3]).concat([]).map(p=>I(p[0],p[1],0)),'#c4b289');const cc=curt.map(c=>c[3]);FK.poly(g,cc.map(p=>I(p[0],p[1],0)),'#c8b78f');g.save();g.beginPath();cc.forEach((p,i)=>{const q=I(p[0],p[1],0);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.closePath();g.clip();g.strokeStyle='rgba(90,70,40,.35)';g.lineWidth=S*0.03;for(let x=-2.4;x<=2.4;x+=0.45){const a=I(x,-2.4,0),b=I(x,2.4,0);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();const c2=I(-2.4,x,0),d=I(2.4,x,0);g.beginPath();g.moveTo(c2[0],c2[1]);g.lineTo(d[0],d[1]);g.stroke();}g.restore();}});
  /* back palms in the courtyard */
  curt.forEach((q,k)=>{const c=cen(q);items.push({k:c[0]+c[1]+(k===frontK?-0.4:0),f:()=>{mass(q,0,1.35,50+k,'#d6bf8f',0.4);}});});
  B.forEach((poly,k)=>{const c=cen(poly);items.push({k:c[0]+c[1]+0.2,f:()=>{
    const inn=mass(poly,0,1.7,70+k*3,stones[k],0.45);
    }});});
  /* the playhouse keep, axis-aligned so both faces read */
  items.push({k:-0.3,f:()=>{const q=0.56,I=(x,y,z)=>Ib(x*q,y*q-0.2,z*q+0.05),S=Sb*q;
    const x0=-1.25,x1=1.25,y0=-1.7,y1=0.8,zw=4.0,zr=4.95;
    FK.box(g,I,x0,x1,y0,y1,0,zw,cream,cream,'#d6c79c');
    FK.faceX(g,I,S,x1,y0,y1,0,zw,(g,W,H)=>{FT_TEX.stucco(g,W,H,'#e2d2a6',4);g.fillStyle='rgba(80,50,20,.16)';for(let k=0;k<14;k++)g.fillRect(k*W/14,0,0.8,H);[0.2,0.5,0.8].forEach(f=>{const x=W*f;FT_TEX.arch(g,x-2.8,19,5.6,15,'#c9a86a','round');FT_TEX.arch(g,x-2.1,19.7,4.2,13.6,'#3a2a1c','round');FT_TEX.arch(g,x-1.6,20.2,3.2,11,'#f0d080','round');g.strokeStyle='#5a3a24';g.lineWidth=0.6;g.beginPath();g.moveTo(x,20.2);g.lineTo(x,28);g.stroke();});g.fillStyle='#a8905e';g.fillRect(0,H-2.6,W,2.6);},{dark:0.2});
    FK.poly(g,[I(0,y0-0.3,zr),I(0,y1+0.1,zr),I(x1+0.4,y1+0.1,zw-0.05),I(x1+0.4,y0-0.3,zw-0.05)],tile);
    FK.grid(g,I(x1+0.4,y0-0.3,zw-0.05),I(x1+0.4,y1+0.1,zw-0.05),I(0,y1+0.1,zr),I(0,y0-0.3,zr),5,16,(i,j)=>({fill:(i+j)%2?tile:FK.sh(tile,-0.16),stroke:'rgba(70,20,10,.4)',lw:0.5}));
    FK.ln(g,I(0,y0-0.3,zr),I(0,y1+0.1,zr),tileD,S*0.16);FK.ln(g,I(x1+0.4,y0-0.3,zw-0.05),I(x1+0.4,y1+0.1,zw-0.05),tileD,S*0.1);
    /* lantern cupola on the ridge */
    FK.box(g,I,-0.35,0.35,-1.0,-0.4,zr,zr+0.5,cream,cream,'#d6c79c');FB.cone(g,I,S,0,-0.7,0.5,zr+0.5,zr+1.1,tile,3);FK.ell(g,I(0,-0.7,zr+1.15),S*0.07,S*0.07,yel);
    /* baroque gable facade: pilasters, grand arched window with balcony, cartouche, scrolls */
    FK.faceY(g,I,S,x0-0.25,x1+0.25,y1,0,5.9,(g,W,H)=>{FT_TEX.stucco(g,W,H,'#f1e3bd',6);const cx=W/2;g.fillStyle='#bba67a';g.fillRect(0,0,3,H);g.fillRect(W-3,0,3,H);g.fillStyle='#e4d4a4';g.fillRect(3,0,1.2,H);g.fillRect(W-4.2,0,1.2,H);
      FT_TEX.arch(g,cx-6.5,21,13,20,'#c9a86a','round');FT_TEX.arch(g,cx-5.2,22.3,10.4,17.4,'#3a2a1c','round');const gr=g.createLinearGradient(0,22,0,40);gr.addColorStop(0,'#ffe9a0');gr.addColorStop(1,'#e8a850');FT_TEX.arch(g,cx-4,23.5,8,15,gr,'round');g.strokeStyle='#5a3a24';g.lineWidth=0.8;g.beginPath();g.moveTo(cx,23.5);g.lineTo(cx,34);g.moveTo(cx-4,29.5);g.lineTo(cx+4,29.5);g.stroke();
      g.fillStyle='#2a2f42';g.fillRect(cx-8.5,20.6,17,1.6);for(let x=cx-8;x<cx+8.5;x+=2.1)g.fillRect(x,17.4,0.9,3.4);g.fillRect(cx-8.5,17,17,1);
      [5.8,W-5.8].forEach(x=>{FT_TEX.arch(g,x-2.2,22,4.4,11,'#c9a86a','round');FT_TEX.arch(g,x-1.5,22.7,3,9.6,'#4a3626','round');});
      g.fillStyle=red;g.fillRect(3,42,W-6,2);g.fillStyle=yel;g.fillRect(3,44,W-6,1.2);g.fillStyle='#c9a86a';g.beginPath();g.arc(cx,49.5,5.4,0,7);g.fill();g.fillStyle='#f6ecd0';g.beginPath();g.arc(cx,49.5,4.3,0,7);g.fill();FT_TEX.mask(g,cx-1.9,50,2,'#c9a040',false);FT_TEX.mask(g,cx+1.9,50,2,'#c9a040',true);
      g.fillStyle='#bba67a';[-1,1].forEach(s=>{g.beginPath();g.moveTo(cx+s*6,45);g.quadraticCurveTo(cx+s*13,46,cx+s*14,52);g.quadraticCurveTo(cx+s*9,50,cx+s*5,54);g.closePath();g.fill();});
      g.fillStyle=yel;g.beginPath();g.arc(cx,56.5,1.6,0,7);g.fill();},{clip:[[x0-0.25,0],[x1+0.25,0],[x1+0.25,4.2],[x1-0.2,4.45],[x1-0.5,4.9],[0.7,5.2],[0.45,5.7],[0,5.9],[-0.45,5.7],[-0.7,5.2],[x0+0.5,4.9],[x0+0.2,4.45],[x0-0.25,4.2]],dark:0});
    FK.ln(g,I(0,0.2,zr+1.6),I(0,0.2,zr+3.6),'#6a5a40',S*0.09);FK.poly(g,[I(0,0.2,zr+3.6),I(0,-0.8,zr+3.4),I(0,-0.8,zr+2.9),I(0,0.2,zr+3.1)],red);FK.poly(g,[I(0,0.2,zr+3.4),I(0,-0.8,zr+3.25),I(0,-0.8,zr+3.1),I(0,0.2,zr+3.25)],yel);}});
  /* gate in the front curtain: carved baroque portal, plank doors, lowered drawbridge */
  items.push({k:99,f:()=>{const q=curt[frontK],A=q[0],Bp=q[1],L=Math.hypot(Bp[0]-A[0],Bp[1]-A[1]);const e1=[(Bp[0]-A[0])/L,(Bp[1]-A[1])/L];const flip=(A[0]-A[1])>(Bp[0]-Bp[1]);const P0=flip?Bp:A,P1=flip?A:Bp;const ux=(P1[0]-P0[0])/L,uy=(P1[1]-P0[1])/L,nx=uy,ny=-ux;const nn=(nx+ny>0)?[nx,ny]:[-nx,-ny];
    const pt=(a,b,z)=>I(P0[0]+ux*a+nn[0]*b,P0[1]+uy*a+nn[1]*b,z);
    planeArt([P0[0]+nn[0]*0.02,P0[1]+nn[1]*0.02],[P1[0]+nn[0]*0.02,P1[1]+nn[1]*0.02],0,1.75,(g,W,H)=>{const cx=W/2;g.fillStyle='#8a7648';g.fillRect(0,0,W,H);g.fillStyle='#e8d6a6';g.fillRect(1,0,W-2,H*0.7);g.fillStyle='#d8c38c';g.fillRect(1,0,2,H*0.7);g.fillRect(W-3,0,2,H*0.7);
      FT_TEX.arch(g,cx-4.4,0,8.8,17,'#bba67a','round');FT_TEX.arch(g,cx-3.6,0,7.2,15.6,'#140c06','round');FT_TEX.arch(g,cx-3,0,6,14.4,'#4a2c16','round');g.strokeStyle='#2a1808';g.lineWidth=0.6;for(let x=cx-2.6;x<cx+3;x+=1.3){g.beginPath();g.moveTo(x,0);g.lineTo(x,13);g.stroke();}g.fillStyle='#1f1a14';for(let k=0;k<5;k++)g.fillRect(cx-2.6+k*1.3,13.6,0.6,2.2);
      g.fillStyle=red;g.beginPath();g.moveTo(cx-3.2,19);g.lineTo(cx+3.2,19);g.lineTo(cx+3.2,24);g.quadraticCurveTo(cx,28.4,cx-3.2,24);g.closePath();g.fill();g.fillStyle=yel;g.beginPath();g.moveTo(cx,19);g.lineTo(cx+3.2,19);g.lineTo(cx+3.2,24);g.quadraticCurveTo(cx+1.6,26.6,cx,26.6);g.closePath();g.fill();g.fillStyle='#c9a040';g.beginPath();g.moveTo(cx-2,27.4);g.lineTo(cx,29.6);g.lineTo(cx+2,27.4);g.closePath();g.fill();[-1,1].forEach(s=>{g.strokeStyle='#c9a040';g.lineWidth=0.9;g.beginPath();g.arc(cx+s*5,22,1.5,0,Math.PI*1.7*s);g.stroke();});},0);
    const mid=L/2,bw=0.5;FK.poly(g,[pt(mid-bw,0.02,0.08),pt(mid+bw,0.02,0.08),pt(mid+bw,1.2,0.04),pt(mid-bw,1.2,0.04)],'#a8743a','#5a3a1a',S*0.04);for(let k=1;k<7;k++){FK.ln(g,pt(mid-bw,0.02+k*0.17,0.07),pt(mid+bw,0.02+k*0.17,0.07),'rgba(40,20,6,.4)',S*0.04);}FK.ln(g,pt(mid-bw,0.04,0.3),pt(mid-bw,1.2,0.06),'#3a2a1a',S*0.03);FK.ln(g,pt(mid+bw,0.04,0.3),pt(mid+bw,1.2,0.06),'#3a2a1a',S*0.03);}});
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
/* ====================== 5. MEDIEVAL: jousting tournament lists ====================== */
const MEDX=(P)=>function(g,I,S,o){const red=P.red,blue=P.blue,cream=P.cream,wood=P.wood,woodD=P.woodD,sand=P.sand,gold=P.gold;
  let items=[];const r=mulberry(77);
  const wFn=(seed,base,pw)=>(g,W,H)=>FT_TEX.planks(g,W,H,base,seed,pw||3.6);
  const AX=3.1,AY=2.3,N=30,E=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2;E.push([Math.cos(a)*AX,Math.sin(a)*AY]);}
  /* sand arena */
  items.push({k:-99,f:()=>{FK.poly(g,E.map(p=>I(p[0],p[1],0)),sand);g.save();g.beginPath();E.forEach((p,i)=>{const q=I(p[0],p[1],0);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.closePath();g.clip();const rr=mulberry(5);for(let k=0;k<140;k++){const p=I((rr()-0.5)*6.4,(rr()-0.5)*4.6,0);g.fillStyle=rr()<0.5?P.sp1:P.sp2;g.beginPath();g.ellipse(p[0],p[1],S*(0.1+rr()*0.35),S*(0.04+rr()*0.12),0,0,7);g.fill();}g.strokeStyle=P.sp3;g.lineWidth=S*0.05;for(let y=-1.8;y<=1.9;y+=0.6){const a=I(-2.8,y,0),b=I(2.8,y,0);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();}g.restore();}});
  /* back grandstand (faces +y) */
  items.push({k:-4,f:()=>{[[2,-4.5,-4.05,1.2],[1,-4.05,-3.6,0.8],[0,-3.6,-3.15,0.4]].forEach(([i,y0,y1,h])=>{FK.box(g,I,-2.4,2.4,y0,y1,0,h,P.top,wood,woodD);FK.faceY(g,I,S,-2.4,2.4,y1,0,h,wFn(10+i,wood),{dark:0});FK.faceX(g,I,S,2.4,y0,y1,0,h,wFn(20+i,woodD),{});FK.ln(g,I(-2.4,y1,h),I(2.4,y1,h),P.rail,S*0.07);});
    [-2.4,2.4].forEach(x=>FK.ln(g,I(x,-3.1,0),I(x,-3.1,2.4),woodD,S*0.2));
        FK.grid(g,I(-2.7,-3.0,2.4),I(2.7,-3.0,2.4),I(2.7,-4.7,3.0),I(-2.7,-4.7,3.0),1,12,(i,j)=>({fill:j%2?cream:red}));
    FK.faceY(g,I,S,-2.7,2.7,-3.0,1.95,2.4,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);const n=14,w=W/n;for(let k=0;k<n;k++){g.fillStyle=k%2?red:blue;g.beginPath();g.moveTo(k*w,H);g.lineTo((k+1)*w,H);g.lineTo(k*w+w/2,0);g.closePath();g.fill();}g.fillStyle=gold;g.fillRect(0,H-1.2,W,1.2);},{dark:0});
    FK.poly(g,[I(2.7,-3.0,2.4),I(2.7,-4.7,3.0),I(2.7,-4.7,2.8),I(2.7,-3.0,2.2)],FK.sh(red,-0.3));}});
  /* left grandstand (faces +x) */
  items.push({k:-3.6,f:()=>{[[2,-4.5,-4.1,1.2],[1,-4.1,-3.7,0.8],[0,-3.7,-3.3,0.4]].forEach(([i,x0,x1,h])=>{FK.box(g,I,x0,x1,-1.6,2.1,0,h,P.top,wood,woodD);FK.faceX(g,I,S,x1,-1.6,2.1,0,h,wFn(30+i,wood),{dark:0.1});FK.ln(g,I(x1,-1.6,h),I(x1,2.1,h),P.rail,S*0.07);FK.faceY(g,I,S,x0,x1,2.1,0,h,wFn(40+i,woodD),{});});
    [-1.6,2.1].forEach(y=>FK.ln(g,I(-3.3,y,0),I(-3.3,y,2.4),woodD,S*0.2));
    FK.grid(g,I(-3.3,2.3,2.4),I(-3.3,-1.8,2.4),I(-4.7,-1.8,3.0),I(-4.7,2.3,3.0),1,12,(i,j)=>({fill:j%2?cream:blue}));
    FK.faceX(g,I,S,-3.3,-1.8,2.3,1.95,2.4,(g,W,H)=>{g.fillStyle=cream;g.fillRect(0,0,W,H);const n=12,w=W/n;for(let k=0;k<n;k++){g.fillStyle=k%2?blue:red;g.beginPath();g.moveTo(k*w,H);g.lineTo((k+1)*w,H);g.lineTo(k*w+w/2,0);g.closePath();g.fill();}g.fillStyle=gold;g.fillRect(0,H-1.2,W,1.2);},{dark:0.1});}});
  /* fence ring */
  const fence=(a,b)=>{const m=(a[0]+b[0])/2+(a[1]+b[1])/2;items.push({k:m*0.9,f:()=>{const A0=I(a[0]*1.06,a[1]*1.06,0),B0=I(b[0]*1.06,b[1]*1.06,0),A1=I(a[0]*1.06,a[1]*1.06,0.55),B1=I(b[0]*1.06,b[1]*1.06,0.55);const lit=0.5+((b[1]-a[1])-(b[0]-a[0]))*0.1;FK.poly(g,[A0,B0,B1,A1],FK.mix(wood,woodD,Math.max(0,Math.min(1,lit))),'rgba(30,16,6,.5)',0.7);const mid=[(A0[0]+B0[0])/2,(A0[1]+B0[1])/2];FK.ln(g,[A0[0],A0[1]-S*0.18],[B0[0],B0[1]-S*0.18],'rgba(30,16,6,.35)',S*0.05);FK.ln(g,[A0[0],A0[1]-S*0.38],[B0[0],B0[1]-S*0.38],'rgba(30,16,6,.35)',S*0.05);FK.ln(g,A1,B1,P.rail,S*0.08);FK.ln(g,A0,A1,woodD,S*0.1);}});};
  for(let i=0;i<N;i++){if(i===0||i===N/2)continue;fence(E[i],E[(i+1)%N]);}
  /* tilt barrier down the middle with painted shields */
  if(!P.noTilt)items.push({k:0,f:()=>{FK.box(g,I,-2.5,2.5,-0.08,0.08,0,0.62,'#f4ecd8',cream,'#d8ccb0');FK.faceY(g,I,S,-2.5,2.5,0.08,0,0.62,(g,W,H)=>{const n=26,w=W/n;for(let k=0;k<n;k++){g.fillStyle=k%2?red:cream;g.fillRect(k*w,0,w,H);}g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,H-1.4,W,1.4);[6,14,22].forEach(f=>{const x=W*f/28+W*0.01;g.fillStyle='#2a1c10';g.beginPath();g.moveTo(x-2,H-1);g.lineTo(x+2,H-1);g.lineTo(x+2,H*0.45);g.lineTo(x,H*0.12);g.lineTo(x-2,H*0.45);g.closePath();g.fill();g.fillStyle=f%12?blue:gold;g.beginPath();g.moveTo(x-1.5,H-1.5);g.lineTo(x+1.5,H-1.5);g.lineTo(x+1.5,H*0.48);g.lineTo(x,H*0.2);g.lineTo(x-1.5,H*0.48);g.closePath();g.fill();});},{dark:0});
    [-2.5,2.5].forEach(x=>{FK.ln(g,I(x,0,0),I(x,0,1.0),woodD,S*0.16);FK.ell(g,I(x,0,1.05),S*0.12,S*0.12,gold);});}});
  /* pavilions */
  const tent=(X,Y,rad,c1,c2,k)=>items.push({k:X+Y,f:()=>{FB.cyl(g,I,S,X,Y,rad,0,0.9,cream,null);FB.cone(g,I,S,X,Y,rad*1.2,0.9,2.7,c1,3);const t=I(X,Y,2.7);FK.ln(g,t,[t[0],t[1]-S*0.6],woodD,S*0.07);FK.poly(g,[[t[0],t[1]-S*0.6],[t[0]+S*0.9,t[1]-S*0.45],[t[0]+S*0.6,t[1]-S*0.34],[t[0]+S*0.9,t[1]-S*0.2],[t[0],t[1]-S*0.2]],c2);
    const b=I(X+rad*0.55,Y+rad*0.55,0);FK.poly(g,[[b[0]-S*0.22,b[1]],[b[0]+S*0.22,b[1]],[b[0]+S*0.1,b[1]-S*0.9],[b[0]-S*0.1,b[1]-S*0.9]],'#2a1c10');}});
  tent(3.6,-3.2,0.6,P.t1,P.t2);tent(-3.0,3.4,0.55,P.t2,P.t1);
  if(P.snow){const pine=(X,Y,h,k)=>items.push({k:X+Y,f:()=>{FK.ln(g,I(X,Y,0),I(X,Y,0.5),'#4a3220',S*0.18);for(let i=0;i<4;i++){const z=0.4+i*h*0.2,rr=(1.0-i*0.2)*h*0.17;FB.cone(g,I,S,X,Y,rr,z,z+h*0.42,i%2?'#2f6a4a':'#2a5e44',2);const t=I(X,Y,z+h*0.42);FK.ell(g,[t[0],t[1]+S*0.12],S*rr*0.5,S*rr*0.2,'#f4f8ff');}}});}
  /* corner banners */
  [[3.4,0.9,red,blue],[-0.8,2.9,blue,red]].forEach(([X,Y,c1,c2])=>items.push({k:X+Y,f:()=>{const b=I(X,Y,0),t=I(X,Y,3.6);FK.ln(g,b,t,woodD,S*0.1);FK.ell(g,t,S*0.1,S*0.1,gold);const p=[t[0],t[1]+S*0.1],q=[t[0],t[1]+S*0.9];FK.poly(g,[p,[p[0]+S*1.4,p[1]+S*0.12],[p[0]+S*1.0,p[1]+S*0.4],[p[0]+S*1.4,p[1]+S*0.68],q],c1);FK.poly(g,[p,[p[0]+S*0.7,p[1]+S*0.06],[q[0]+S*0.7,q[1]-S*0.1],q],c2);}}));
  if(P.torches)[4,9,21,26].forEach(i=>{const X=E[i][0]*1.06,Y=E[i][1]*1.06;items.push({k:(X+Y)*0.9+0.05,f:()=>{const b=I(X,Y,0),t=I(X,Y,1.5);FK.ln(g,b,t,woodD,S*0.12);FB.cyl(g,I,S,X,Y,0.16,1.4,1.6,'#3a3a40',null);const f=[t[0],t[1]-S*0.05];FB.glow(g,f,S*1.1,'rgba(255,150,50,.5)');FK.poly(g,[[f[0]-S*0.14,f[1]],[f[0]+S*0.14,f[1]],[f[0]+S*0.03,f[1]-S*0.55]],'#ff8a28');FK.poly(g,[[f[0]-S*0.07,f[1]],[f[0]+S*0.07,f[1]],[f[0],f[1]-S*0.3]],'#ffe070');}});});
  if(P.layer==='back')items=items.filter(it=>it.k<0);if(P.layer==='front')items=items.filter(it=>it.k>=0);
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
FT_SKIN.medieval=MEDX({red:'#b4262b',blue:'#2c4f9e',cream:'#f1e6c8',wood:'#8a5a30',woodD:'#5e3a1c',sand:'#dcc48e',gold:'#e8b830',rail:'#c89a5c',t1:'#b4262b',t2:'#2c4f9e',snow:false,sp1:'rgba(120,84,40,.22)',sp2:'rgba(255,240,200,.28)',sp3:'rgba(120,84,40,.3)',top:'#a9783f'});
FT_SKIN.alps=MEDX({red:'#2f7a52',blue:'#3a6ea8',cream:'#ffffff',wood:'#7a5230',woodD:'#4a3220',sand:'#eaf1f8',gold:'#e8b830',rail:'#f4f8ff',t1:'#2f7a52',t2:'#c8dcf0',snow:true,sp1:'rgba(140,170,205,.28)',sp2:'rgba(255,240,200,.28)',sp3:'rgba(140,170,205,.35)',top:'#eef4fb'});
FT_SKIN.nordic_back=MEDX(Object.assign({red:'#8c2b2b',blue:'#3b5d7a',cream:'#c9d3d8',wood:'#5a4030',woodD:'#2c1e14',sand:'#5d5a56',gold:'#c8a040',rail:'#8a7458',t1:'#8c2b2b',t2:'#3b5d7a',snow:false,sp1:'rgba(20,16,14,.35)',sp2:'rgba(190,180,170,.16)',sp3:'rgba(20,16,14,.4)',top:'#6a5844',noTilt:true,torches:true},{layer:'back'}));
FT_SKIN.nordic_front=MEDX(Object.assign({red:'#8c2b2b',blue:'#3b5d7a',cream:'#c9d3d8',wood:'#5a4030',woodD:'#2c1e14',sand:'#5d5a56',gold:'#c8a040',rail:'#8a7458',t1:'#8c2b2b',t2:'#3b5d7a',snow:false,sp1:'rgba(20,16,14,.35)',sp2:'rgba(190,180,170,.16)',sp3:'rgba(20,16,14,.4)',top:'#6a5844',noTilt:true,torches:true},{layer:'front'}));
FT_SKIN.nordic=function(g,I,S,o){FT_SKIN.nordic_back(g,I,S,o);FT_SKIN.nordic_front(g,I,S,o);};
/* ====================== 6. GOTHIC: a long stone crypt with a gable roof ====================== */
FT_SKIN.gothic=function(g,I,S,o){const st='#7c8189',stD='#585c66',slate='#3d4452',glowC='#8fe8b0',X1=1.8,Y1=2.2,YB=-3.4,ZW=2.4,ZR=4.6;
  const sFn=(seed,base,drip)=>(g,W,H)=>{const rr=mulberry(seed);FT_TEX.stone(g,W,H,base,seed,5.5,'rgba(14,18,26,.55)');for(let k=0;k<W*H/160;k++){g.fillStyle=rr()<0.5?'rgba(255,255,255,.06)':'rgba(10,14,20,.1)';g.fillRect(rr()*W,rr()*H,2+rr()*6,1+rr()*3);}g.fillStyle='rgba(20,24,30,.22)';for(let k=0;k<W/4;k++){const h=H*(0.1+rr()*0.35);g.fillRect(rr()*W,H-h,0.6+rr()*1.2,h);}g.fillStyle='rgba(70,120,70,.38)';for(let k=0;k<W/1.6;k++){g.beginPath();g.ellipse(rr()*W,rr()*H*0.2,1.5+rr()*3.5,1+rr()*1.8,0,0,7);g.fill();}};
  const ldg=(g,x,y,w,h,rise)=>{const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#d8ffe6');gr.addColorStop(1,'#3fb878');FT_TEX.arch(g,x-0.9,y-0.9,w+1.8,h+1.4,'#9aa0aa','point',rise+1);FT_TEX.arch(g,x,y,w,h,gr,'point',rise);g.fillStyle='rgba(10,30,20,.6)';g.fillRect(x+w/2-0.3,y,0.6,h-rise*0.6);};
  /* plinth + body */
  FK.box(g,I,-2.05,2.05,YB-0.15,Y1+0.4,0,0.45,'#6a6e78','#5e626c','#4c505a');
  FK.box(g,I,-X1,X1,YB,Y1,0.45,ZW,st,st,stD);
  FK.faceX(g,I,S,X1,YB,Y1,0.45,ZW,(g,W,H)=>{sFn(3,st)(g,W,H);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,H-1.5,W,1.5);[-2.9,-1.5,-0.1,1.3].forEach(Y=>{const lx=(Y1-Y-0.1)*10;ldg(g,lx-2.4,6,4.8,11,3);});g.fillStyle='#9aa0aa';g.fillRect(0,H-3.2,W,1);},{dark:0.22});
  FK.faceY(g,I,S,-X1,X1,Y1,0.45,ZR-0.2,(g,W,H)=>{sFn(5,'#7a7f88')(g,W,H);const cx=W/2;
    FT_TEX.arch(g,cx-7.4,0,14.8,24,'#aab0ba','point',7);FT_TEX.arch(g,cx-6,0,12,22,'#9aa0aa','point',6);FT_TEX.arch(g,cx-5,0,10,20.4,'#0d1411','point',5);
    const gl=g.createRadialGradient(cx,6,0,cx,6,10);gl.addColorStop(0,'rgba(150,255,200,.5)');gl.addColorStop(1,'rgba(150,255,200,0)');g.fillStyle=gl;g.fillRect(cx-10,0,20,20);
    g.fillStyle='#3a2c1e';g.fillRect(cx-4.4,0,4.2,16.5);g.fillRect(cx+0.2,0,4.2,16.5);FT_TEX.arch(g,cx-4.4,10,4.2,9,'#3a2c1e','point',3);FT_TEX.arch(g,cx+0.2,10,4.2,9,'#3a2c1e','point',3);g.fillStyle='#16110c';[4,10,14].forEach(y=>{g.fillRect(cx-4.4,y,8.8,0.8);});g.fillStyle='#9a8a40';g.beginPath();g.arc(cx-1,8,0.6,0,7);g.arc(cx+1,8,0.6,0,7);g.fill();
    const ry=33,rr2=5.2;g.fillStyle='#9aa0aa';g.beginPath();g.arc(cx,ry,rr2+1.2,0,7);g.fill();const rg=g.createRadialGradient(cx,ry,0,cx,ry,rr2);rg.addColorStop(0,'#e0ffec');rg.addColorStop(1,'#3fb878');g.fillStyle=rg;g.beginPath();g.arc(cx,ry,rr2,0,7);g.fill();g.strokeStyle='#3b4048';g.lineWidth=0.7;for(let k=0;k<8;k++){const a=k*Math.PI/4;g.beginPath();g.moveTo(cx,ry);g.lineTo(cx+Math.cos(a)*rr2,ry+Math.sin(a)*rr2);g.stroke();}g.beginPath();g.arc(cx,ry,rr2*0.55,0,7);g.stroke();
    [5,W-5].forEach(x=>ldg(g,x-1.8,14,3.6,13,2.4));g.fillStyle='#9aa0aa';g.fillRect(0,28.2,W,0.001);g.fillStyle='#8a909a';g.fillRect(0,25.8,W,0.9);g.fillRect(0,H-2.2,0.001,2);},{clip:[[-X1,0.45],[X1,0.45],[X1,ZW],[0,ZR-0.2],[-X1,ZW]],dark:0});
  /* steps */
  FK.box(g,I,-1.1,1.1,Y1,Y1+0.8,0,0.2,'#6e727c','#5e626c','#4c505a');FK.box(g,I,-0.8,0.8,Y1,Y1+0.45,0.2,0.4,'#767a84','#656974','#555964');
  /* buttresses with pinnacles on the +x wall */
  [-3.0,-1.6,-0.2,1.2].forEach(Y=>{FK.box(g,I,X1,X1+0.42,Y-0.2,Y+0.2,0.45,2.0,'#8a8f98','#6a6e78','#565a64');FK.poly(g,[I(X1,Y-0.2,2.0),I(X1+0.42,Y-0.2,2.0),I(X1+0.42,Y+0.2,2.0),I(X1,Y+0.2,2.0)],'#9aa0aa');FK.poly(g,[I(X1+0.42,Y-0.2,2.0),I(X1+0.42,Y+0.2,2.0),I(X1+0.2,Y+0.2,2.6),I(X1+0.2,Y-0.2,2.6)],'#6a6e78');FB.cone(g,I,S,X1+0.1,Y,0.2,2.55,3.1,'#8a8f98',2);});
  /* corner buttress at the front */
  FK.box(g,I,X1-0.1,X1+0.5,Y1-0.1,Y1+0.5,0.45,2.9,'#8a8f98','#6e727c','#565a64');FB.cone(g,I,S,X1+0.2,Y1+0.2,0.28,2.9,3.6,'#8a8f98',2);FK.ell(g,I(X1+0.2,Y1+0.2,3.65),S*0.06,S*0.06,'#aab0ba');
  FK.box(g,I,-X1-0.5,-X1+0.1,Y1-0.1,Y1+0.5,0.45,2.9,'#8a8f98','#6e727c','#565a64');FB.cone(g,I,S,-X1-0.2,Y1+0.2,0.28,2.9,3.6,'#8a8f98',2);
  /* roof: dark slate slabs */
  FB.slopeRight(g,I,0,2.15,YB-0.2,Y1+0.25,ZR,ZW-0.1,10,9,(i,j)=>({fill:(i+j)%3?slate:FK.sh(slate,0.08),stroke:'rgba(8,10,16,.5)',lw:0.5}));
  FK.ln(g,I(0,YB-0.2,ZR),I(0,Y1+0.25,ZR),'#7c8189',S*0.14);
  FK.ln(g,I(-2.15,Y1+0.25,ZW-0.1),I(0,Y1+0.25,ZR),'#5a5f6a',S*0.12);FK.ln(g,I(0,Y1+0.25,ZR),I(2.15,Y1+0.25,ZW-0.1),'#6a6f7a',S*0.12);
  /* cross finial and glow */
  FK.ln(g,I(0,Y1,ZR),I(0,Y1,ZR+0.9),'#8a8f98',S*0.1);FK.ln(g,I(-0.25,Y1,ZR+0.65),I(0.25,Y1,ZR+0.65),'#8a8f98',S*0.1);
  FK.ell(g,I(0,Y1+1.1,0.05),S*2.4,S*0.9,'rgba(150,230,180,.16)');
  /* gravestones */
  [[-1.9,3.2,0.9,0],[1.5,3.7,0.75,0],[2.8,2.5,0.7,0]].forEach(([x,y,h],i)=>{FK.box(g,I,x,x+0.55,y,y+0.14,0,h,'#8f949c','#7a7f88','#666a74');FK.faceY(g,I,S,x,x+0.55,y+0.14,0,h,(g,W,H)=>{g.fillStyle='#868b94';g.fillRect(0,0,W,H);g.fillStyle='rgba(20,24,30,.45)';g.fillRect(W*0.44,H*0.35,W*0.12,H*0.5);g.fillRect(W*0.28,H*0.62,W*0.44,H*0.1);g.fillStyle='rgba(70,120,70,.4)';g.fillRect(0,0,W,H*0.2);},{clip:[[x,0],[x+0.55,0],[x+0.55,h-0.2],[x+0.4,h-0.05],[x+0.275,h],[x+0.15,h-0.05],[x,h-0.2]],dark:0});});
};
/* ====================== 7. WESTERN: a big lumber mill ====================== */
FT_SKIN.western=function(g,I,S,o){const I0=I;I=(x,y,z)=>I0(x+1.5,y-0.5,z);const bd='#8a6b46',bdD='#5a4228',tin='#8d99a3',tinD='#5f6b76',rust='#9a4e28',pine='#d9b878',items=[];
  const brd=(seed,base,pw)=>(g,W,H)=>{FT_TEX.planks(g,W,H,base,seed,pw||4);g.fillStyle='rgba(30,18,6,.35)';for(let x=0;x<W;x+=pw*2)g.fillRect(x+pw-0.5,0,1,H);};
  const logEnd=(p,rx,ry)=>{FK.ell(g,p,rx,ry,'#c99a5a','#5a3a1c',0.8);FK.ell(g,p,rx*0.62,ry*0.62,null,'rgba(90,50,20,.55)',0.6);FK.ell(g,p,rx*0.25,ry*0.25,'#8a5a2a');};
  const logBox=(x0,x1,y0,y1,rows,key)=>items.push({k:key,f:()=>{const h=rows*0.42;FK.box(g,I,x0,x1,y0,y1,0,h,'#7a5632','#6a4628','#4e3420');FK.faceY(g,I,S,x0,x1,y1,0,h,(g,W,H)=>{g.fillStyle='#4e3420';g.fillRect(0,0,W,H);const n=Math.round((x1-x0)/0.42),w=W/n,hh=H/rows;for(let r2=0;r2<rows;r2++)for(let c=0;c<n;c++){const cx=(c+0.5)*w+((r2%2)?0:0),cy=(r2+0.5)*hh;g.fillStyle='#c99a5a';g.beginPath();g.arc(cx,cy,Math.min(w,hh)*0.46,0,7);g.fill();g.strokeStyle='rgba(90,50,20,.6)';g.lineWidth=0.5;g.beginPath();g.arc(cx,cy,Math.min(w,hh)*0.28,0,7);g.stroke();g.fillStyle='#8a5a2a';g.beginPath();g.arc(cx,cy,0.7,0,7);g.fill();}},{dark:0});FK.faceX(g,I,S,x1,y0,y1,0,h,(g,W,H)=>{FT_TEX.logs(g,W,H,'#6a4628',9,H/rows);},{});}});
  const lumber=(x0,x1,y0,y1,h,key)=>items.push({k:key,f:()=>{FK.box(g,I,x0,x1,y0,y1,0,h,pine,pine,'#b89458');FK.faceY(g,I,S,x0,x1,y1,0,h,(g,W,H)=>{g.fillStyle=pine;g.fillRect(0,0,W,H);const n=Math.round(h/0.18);for(let k=0;k<n;k++){g.fillStyle=k%2?'#e2c690':'#cfa968';g.fillRect(0,k*H/n,W,H/n-0.5);g.fillStyle='rgba(80,50,20,.35)';g.fillRect(0,k*H/n,W,0.5);}g.fillStyle='rgba(80,50,20,.55)';for(let x=W*0.15;x<W;x+=W*0.35)g.fillRect(x,0,1.2,H);},{dark:0});FK.faceX(g,I,S,x1,y0,y1,0,h,(g,W,H)=>{g.fillStyle='#b89458';g.fillRect(0,0,W,H);const n=Math.round(h/0.18);for(let k=0;k<n;k++){g.fillStyle=k%2?'#c4a068':'#b08c50';g.fillRect(0,k*H/n,W,H/n-0.5);}},{});}});
  /* teepee burner at the back */
  items.push({k:-1.6,f:()=>{FB.cone(g,I,S,-3.9,2.3,0.9,0,4.2,rust,0);const c=I(-3.9,2.3,0);g.save();g.strokeStyle='rgba(40,16,6,.4)';g.lineWidth=S*0.03;for(let k=0;k<7;k++){const a=I(-3.9,2.3,0.4+k*0.55);g.beginPath();g.ellipse(a[0],a[1],S*0.99*0.9*(1-(0.4+k*0.55)/4.2),S*0.495*0.9*(1-(0.4+k*0.55)/4.2),0,0,Math.PI);g.stroke();}g.restore();const t=I(-3.9,2.3,4.25);FK.ell(g,t,S*0.14,S*0.07,'#2a1a10');FB.glow(g,t,S*0.9,'rgba(255,150,40,.55)');FK.ell(g,[t[0],t[1]-S*0.05],S*0.08,S*0.05,'#ffc060');const d=I(-3.9+0.8,2.3+0.8,0.5);FK.poly(g,[[d[0]-S*0.2,d[1]],[d[0]+S*0.2,d[1]],[d[0]+S*0.15,d[1]-S*0.6],[d[0]-S*0.15,d[1]-S*0.6]],'#2a1a10');}});
  /* brick stack behind ridge */
  items.push({k:-5,f:()=>{const X=-1.6,Y=-2.0,r=0.46;FB.cyl(g,I,S,X,Y,r,0,7.0,'#9a4a34',null);for(let k=1;k<14;k++){const a=I(X,Y,k*0.5);g.strokeStyle='rgba(30,10,6,.25)';g.lineWidth=S*0.03;g.beginPath();g.ellipse(a[0],a[1],S*0.99*r,S*0.495*r,0,0,Math.PI);g.stroke();}FB.cyl(g,I,S,X,Y,r*1.25,6.7,7.0,'#6a4a3a',null);FB.cone(g,I,S,X,Y,r*1.1,7.0,7.7,'#4a4048',2);}});
  /* main hall */
  items.push({k:-2,f:()=>{const x0=-3.0,x1=1.2,y0=-2.4,y1=0.8,zw=3.4,zr=5.0;
    FK.box(g,I,x0,x1,y0,y1,0,zw,bd,bd,bdD);
    FK.faceY(g,I,S,x0,x1,y1,0,zw,(g,W,H)=>{brd(11,bd,4)(g,W,H);[4,12,20,28].forEach(x=>{if(x>5)return;});g.fillStyle='#1c130a';g.fillRect(W*0.52,0,W*0.4,H*0.72);g.fillStyle=bdD;g.fillRect(W*0.52,0,W*0.2,H*0.72);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(W*0.72,0,1,H*0.72);g.fillStyle='#caa860';g.fillRect(W*0.52-1,H*0.72,W*0.4+2,1.6);[0.08,0.3].forEach(f=>{g.fillStyle='#1c130a';g.fillRect(W*f,H*0.5,5,6);g.fillStyle='#f0c870';g.fillRect(W*f+0.8,H*0.5+0.8,3.4,4.4);});},{dark:0});
    FK.faceX(g,I,S,x1,y0,y1,0,zr,(g,W,H)=>{brd(12,bd,4)(g,W,H);const cx=W*0.5;g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,H*0.64,W,1.4);
      g.fillStyle='#14100a';g.fillRect(W*0.34,0,W*0.32,H*0.5);g.fillStyle='#caa860';g.fillRect(W*0.34-1,H*0.5,W*0.32+2,1.4);g.fillRect(W*0.34-1,0,1,H*0.5);g.fillRect(W*0.66,0,1,H*0.5);
      [W*0.14,W*0.86].forEach(x=>{g.fillStyle='#14100a';g.fillRect(x-3,H*0.34,6,8);g.fillStyle='#f0c870';g.fillRect(x-2.2,H*0.34+0.8,4.4,6.4);g.fillStyle='#5a4228';g.fillRect(x-0.3,H*0.34,0.6,8);});
      const sy=H*0.8,sr=5.4;g.fillStyle='#2a2e34';g.beginPath();g.arc(cx,sy,sr+1,0,7);g.fill();g.fillStyle='#cfd5da';g.beginPath();for(let k=0;k<24;k++){const a=k*Math.PI/12,rr=k%2?sr-1.4:sr;g.lineTo(cx+Math.cos(a)*rr,sy+Math.sin(a)*rr);}g.closePath();g.fill();g.fillStyle='#9aa4ac';g.beginPath();g.arc(cx,sy,sr*0.62,0,7);g.fill();g.fillStyle='#2a2e34';g.beginPath();g.arc(cx,sy,1.2,0,7);g.fill();g.strokeStyle='#2a2e34';g.lineWidth=0.5;for(let k=0;k<6;k++){const a=k*Math.PI/3;g.beginPath();g.moveTo(cx+Math.cos(a)*1.6,sy+Math.sin(a)*1.6);g.lineTo(cx+Math.cos(a)*sr*0.6,sy+Math.sin(a)*sr*0.6);g.stroke();}},{clip:[[y1,0],[y0,0],[y0,zw],[-0.8,zr],[y1,zw]],dark:0.22});
    /* roof +y slope: corrugated tin */
    const q=[I(x0-0.2,1.1,3.1),I(x1+0.3,1.1,3.1),I(x1+0.3,-0.8,5.05),I(x0-0.2,-0.8,5.05)];FK.poly(g,q,tin);g.save();g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();for(let x=x0-0.2;x<=x1+0.3;x+=0.2){const a=I(x,1.1,3.1),b=I(x,-0.8,5.05);FK.ln(g,a,b,Math.round(x*5)%2?'rgba(255,255,255,.18)':'rgba(30,40,50,.25)',S*0.07);}const rr=mulberry(9);for(let k=0;k<26;k++){const p=I(x0+rr()*(x1-x0+0.4),1.0-rr()*1.8,3.2+rr()*1.7);g.fillStyle='rgba(154,78,40,.28)';g.beginPath();g.ellipse(p[0],p[1],S*(0.2+rr()*0.5),S*0.14,0,0,7);g.fill();}g.restore();
    FK.ln(g,I(x0-0.2,-0.8,5.05),I(x1+0.3,-0.8,5.05),'#cfd5da',S*0.1);
    FK.ln(g,I(x1+0.28,1.1,3.1),I(x1+0.28,-0.8,5.1),bdD,S*0.12);FK.ln(g,I(x1+0.28,-0.8,5.1),I(x1+0.28,-2.7,3.1),bdD,S*0.12);
    FK.box(g,I,-1.5,-0.7,-1.2,-0.5,4.9,5.4,tinD,tinD,'#46505a');FK.poly(g,[I(-1.7,-0.4,5.4),I(-0.5,-0.4,5.4),I(-0.5,-1.3,5.4),I(-1.7,-1.3,5.4)],tin);}});
  /* lean-to shed along the +y side */
  items.push({k:0.3,f:()=>{const x0=-2.9,x1=-0.4,y0=0.8,y1=2.3;FK.box(g,I,x0,x1,y0,y1,0,2.0,bd,bd,bdD);FK.faceY(g,I,S,x0,x1,y1,0,2.0,(g,W,H)=>{brd(21,bd,4)(g,W,H);g.fillStyle='#14100a';g.fillRect(W*0.15,H*0.05,W*0.38,H*0.55);g.fillStyle='#caa860';g.fillRect(W*0.15-1,H*0.6,W*0.38+2,1.4);g.fillStyle='#2a1a10';g.fillRect(W*0.62,H*0.4,6,6.5);g.fillStyle='#f0c870';g.fillRect(W*0.62+0.8,H*0.4+0.8,4.4,4.9);},{dark:0});FK.faceX(g,I,S,x1,y0,y1,0,2.0,brd(22,bdD,4),{});
    const q=[I(x0-0.15,2.55,1.85),I(x1+0.2,2.55,1.85),I(x1+0.2,0.7,2.9),I(x0-0.15,0.7,2.9)];FK.poly(g,q,tin);g.save();g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();for(let x=x0-0.15;x<=x1+0.2;x+=0.2){FK.ln(g,I(x,2.55,1.85),I(x,0.7,2.9),Math.round(x*5)%2?'rgba(255,255,255,.18)':'rgba(30,40,50,.25)',S*0.07);}g.restore();}});
  /* water barrel + sawhorse flavour */
  items.push({k:4.8,f:()=>{FB.cyl(g,I,S,-1.9,3.3,0.32,0,0.75,'#7a5632','#5a3c1e');const t=I(-1.9,3.3,0.75);FK.ell(g,t,S*0.3,S*0.15,'#3a5a7a');FK.ln(g,I(-1.9,3.3,0.25),I(-1.9,3.3,0.25),'#222',1);[0.25,0.55].forEach(z=>{const a=I(-1.9,3.3,z);g.strokeStyle='#2a2a2a';g.lineWidth=S*0.04;g.beginPath();g.ellipse(a[0],a[1],S*0.32,S*0.16,0,0,Math.PI);g.stroke();});}});
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
/* ====================== 8. FRONTIER: a big overshot-wheel gristmill ====================== */
FT_SKIN.frontier=function(g,I,S,o){const red='#a8453a',redD='#7a2f28',trim='#f2ead6',stn='#a39a88',wd='#7a5230',wdD='#4d3320',shg='#6a5a4e',wat='#4f9fd0',items=[];
  const stoneFn=(seed)=>(g,W,H)=>{FT_TEX.stone(g,W,H,stn,seed,5.5,'rgba(40,30,20,.45)');const rr=mulberry(seed);g.fillStyle='rgba(70,110,60,.25)';for(let k=0;k<W/2;k++){g.beginPath();g.ellipse(rr()*W,H-rr()*H*0.25,1.5+rr()*3,1+rr()*1.5,0,0,7);g.fill();}};
  const clap=(g,W,H,y0)=>{g.fillStyle=red;g.fillRect(0,y0,W,H-y0);for(let y=y0;y<H;y+=1.3){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,y,W,0.35);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(0,y+0.4,W,0.3);}};
  const win=(g,x,y,w,h)=>{g.fillStyle=trim;g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle='#2a2030';g.fillRect(x,y,w,h);g.fillStyle='#f0c870';g.fillRect(x+0.5,y+0.5,w-1,h-1);g.fillStyle=trim;g.fillRect(x+w/2-0.3,y,0.6,h);g.fillRect(x,y+h/2-0.3,w,0.6);g.fillStyle='#3d6a4a';g.fillRect(x-2.6,y,1.5,h);g.fillRect(x+w+1.1,y,1.5,h);};
  /* stone chimney behind */
  items.push({k:-6,f:()=>{FK.box(g,I,-1.7,-1.1,-2.5,-1.9,0,6.4,stn,stn,'#7a7262');FK.box(g,I,-1.8,-1.0,-2.6,-1.8,6.2,6.5,'#8a8272','#8a8272','#6a6252');}});
  /* body */
  items.push({k:-2,f:()=>{const x0=-2.6,x1=1.4,y0=-2.4,y1=1.4,zs=1.0,zw=3.8,zr=5.6;
    FK.box(g,I,x0,x1,y0,y1,0,zw,'#b0503f',red,redD);
    FK.faceY(g,I,S,x0,x1,y1,0,zr,(g,W,H)=>{clap(g,W,H,zs*10);g.save();stoneFn(3)(g,W,zs*10);g.restore();g.fillStyle='#c9bfa8';g.fillRect(0,zs*10,W,1);g.fillStyle=trim;g.fillRect(0,zs*10,1.6,H);g.fillRect(W-1.6,zs*10,1.6,H);g.fillRect(0,zs*10+19,W,0.8);
      g.fillStyle='#1c130a';g.fillRect(W*0.38,0,9.5,13.5);FT_TEX.arch(g,W*0.38-0.5,0,10.5,15,'#1c130a','round');g.fillStyle=wd;g.fillRect(W*0.38+0.5,0,4,12.5);g.fillRect(W*0.38+5,0,4,12.5);g.fillStyle=trim;g.fillRect(W*0.38-1.2,0,1.2,13);g.fillRect(W*0.38+9.5,0,1.2,13);
      win(g,6.5,19,6,10);win(g,W-13,19,6,10);win(g,W*0.5-3,22,6,9);
      g.fillStyle=trim;g.fillRect(W*0.5-4.5,37,9,11);g.fillStyle='#1c130a';g.fillRect(W*0.5-3.6,37.8,7.2,9.4);g.fillStyle=wd;g.fillRect(W*0.5-3.6,37.8,3.5,9.4);g.fillStyle=trim;g.fillRect(0,H-0.01,0.01,0.01);},{clip:[[x0,0],[x1,0],[x1,zw],[-0.6,zr],[x0,zw]],dark:0});
    FK.faceX(g,I,S,x1,y0,y1,0,zw,(g,W,H)=>{clap(g,W,H,zs*10);stoneFn(4)(g,W,zs*10);g.fillStyle='#c9bfa8';g.fillRect(0,zs*10,W,1);g.fillStyle=trim;g.fillRect(0,zs*10,1.6,H);g.fillRect(W-1.6,zs*10,1.6,H);[8,30].forEach(x=>win(g,x,19,6,10));},{dark:0.22});
    /* shingle roof */
    FB.slopeRight(g,I,-0.6,1.55,y0-0.3,y1+0.3,zr,3.65,9,16,(i,j)=>({fill:(i+j)%3?shg:FK.sh(shg,-0.12),stroke:'rgba(20,14,10,.5)',lw:0.5}));
    FK.ln(g,I(-0.6,y0-0.3,zr),I(-0.6,y1+0.3,zr),'#4a3c32',S*0.14);
    FK.ln(g,I(-2.75,y1+0.3,3.65),I(-0.6,y1+0.3,zr),trim,S*0.1);FK.ln(g,I(-0.6,y1+0.3,zr),I(1.55,y1+0.3,3.65),trim,S*0.1);
    /* hoist beam with rope and sack */
    FK.ln(g,I(-0.6,1.4,5.0),I(-0.6,2.4,5.0),wdD,S*0.13);FK.ln(g,I(-0.6,2.35,5.0),I(-0.6,2.35,3.9),'#c8b080',S*0.03);FK.ell(g,I(-0.6,2.35,3.75),S*0.2,S*0.22,'#e8dcc0','#8a7a5a',0.8);}});
  /* tail race stream */
  items.push({k:-1,f:()=>{FK.poly(g,[I(1.7,-1.4,0),I(4.4,-1.4,0),I(4.4,0.4,0),I(1.7,0.4,0)],'#78705e');FK.poly(g,[I(1.7,-1.2,0),I(4.4,-1.2,0),I(4.4,0.2,0),I(1.7,0.2,0)],wat);g.save();g.beginPath();[[1.7,-1.2],[4.4,-1.2],[4.4,0.2],[1.7,0.2]].forEach((p,i)=>{const q=I(p[0],p[1],0);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.closePath();g.clip();const rr=mulberry(8);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=S*0.04;for(let k=0;k<18;k++){const a=I(1.9+rr()*2.3,-1.1+rr()*1.2,0);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[0]+S*0.5,a[1]+S*0.18);g.stroke();}g.restore();}});
  /* overshot wheel in the YZ plane */
  items.push({k:0.5,f:()=>{const cy=-0.3,cz=1.85,R=1.7,xb=1.75,xf=2.2,P=(x,a,r)=>I(x,cy+Math.cos(a)*r,cz+Math.sin(a)*r),n=16;
    const ring=(x,r,col,w)=>{g.beginPath();for(let k=0;k<=48;k++){const p=P(x,k/48*Math.PI*2,r);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);}g.strokeStyle=col;g.lineWidth=w;g.lineJoin='round';g.stroke();};
    ring(xb,R,wdD,S*0.14);for(let k=0;k<n;k++){const a=k/n*Math.PI*2,b=(k+0.5)/n*Math.PI*2;FK.poly(g,[P(xb,a,R),P(xf,a,R),P(xf,b,R-0.28),P(xb,b,R-0.28)],k%2?'#8a5e36':'#6e4a2a','rgba(30,16,6,.5)',0.6);}
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2+0.2;FK.ln(g,P(xf,a,0.18),P(xf,a,R-0.05),'#a87a48',S*0.1);}ring(xf,R,'#9a6e40',S*0.14);ring(xf,R-0.3,'#7a5230',S*0.06);FK.ell(g,P(xf,0,0),S*0.2,S*0.2,'#3a2818','#c8a468',1.2);FK.ln(g,P(xb,0,0),P(xf,0,0),'#3a2818',S*0.16);}});
  /* grindstones, sacks, loading dock */
  items.push({k:3.4,f:()=>{FK.box(g,I,-1.6,0.9,1.4,2.2,0,0.4,'#9a7448',wd,wdD);FK.faceY(g,I,S,-1.6,0.9,2.2,0,0.4,(g,W,H)=>FT_TEX.planks(g,W,H,'#7a5230',5,3),{dark:0});
    [[-1.2,1.8],[-0.8,1.9]].forEach(([x,y],i)=>{const c=I(x,y,0.4);FK.ell(g,[c[0],c[1]-S*0.2],S*0.34,S*0.38,'#ece2c6','#9a8a68',0.8);FK.ell(g,[c[0],c[1]-S*0.5],S*0.14,S*0.07,'#c8b890');});
    [[-0.1,1.8]].forEach(([x,y])=>{const c=I(x,y,0.4);FK.ell(g,[c[0],c[1]-S*0.2],S*0.34,S*0.38,'#ece2c6','#9a8a68',0.8);});
    FB.cyl(g,I,S,-1.4,3.0,0.62,0,0.3,'#9a9a9a','#b8b8b8');const t=I(-1.4,3.0,0.3);FK.ell(g,t,S*0.1,S*0.05,'#4a4a4a');g.strokeStyle='rgba(60,60,60,.5)';g.lineWidth=S*0.03;for(let k=0;k<8;k++){const a=k*Math.PI/4;g.beginPath();g.moveTo(t[0]+Math.cos(a)*S*0.14,t[1]+Math.sin(a)*S*0.07);g.lineTo(t[0]+Math.cos(a)*S*0.55,t[1]+Math.sin(a)*S*0.28);g.stroke();}
    FB.cyl(g,I,S,0.3,3.1,0.5,0,0.26,'#8f8f8f','#adadad');}});
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
/* ====================== 9. JUNGLE: a Mayan step-pyramid temple ====================== */
FT_SKIN.jungle=function(g,I,S,o){const stn='#b0ab8c',stD='#7d7a62',moss='#5f8a45',items=[];
  const sFn=(seed,fret)=>(g,W,H)=>{const rr=mulberry(seed);FT_TEX.stone(g,W,H,stn,seed,5.2,'rgba(40,36,24,.45)');for(let k=0;k<W/1.5;k++){g.fillStyle=rr()<0.6?'rgba(80,130,60,.35)':'rgba(40,36,20,.12)';g.beginPath();g.ellipse(rr()*W,rr()*H,1.5+rr()*3.5,1+rr()*2,0,0,7);g.fill();}g.fillStyle='rgba(60,110,50,.5)';g.fillRect(0,H-1.2,W,1.2);if(fret){g.fillStyle='rgba(50,44,30,.55)';const y=H*0.35,h=H*0.3,u=h/3;for(let x=1;x<W-u*4;x+=u*5){g.fillRect(x,y,u*4,u*0.7);g.fillRect(x,y,u*0.7,h);g.fillRect(x,y+h-u*0.7,u*2.6,u*0.7);g.fillRect(x+u*1.9,y+u*0.8,u*0.7,h-u*1.6);g.fillRect(x+u*1.9,y+u*0.8,u*2,u*0.7);}}};
  const bush=(X,Y,Z,s,seed)=>{const rr=mulberry(seed);for(let k=0;k<9;k++){const p=I(X+(rr()-0.5)*s,Y+(rr()-0.5)*s,Z+rr()*s*0.5);FK.ell(g,p,S*s*(0.35+rr()*0.25),S*s*(0.28+rr()*0.18),k%3?'#3f7a3a':(k%2?'#2f6a30':'#5aa04a'));}};
  const T=[[3.0,0,0.9],[2.0,0.9,2.4]];
  FB.palm(g,I,S,-3.6,-2.0,4.6,-0.5,4);FB.palm(g,I,S,2.2,-3.4,4.2,0.7,9);
  T.forEach(([h,z0,z1],i)=>{FK.box(g,I,-h,h,-h,h,z0,z1,'#c0bb9c',stn,stD);FK.faceY(g,I,S,-h,h,h,z0,z1,sFn(10+i,i%2===0),{dark:0});FK.faceX(g,I,S,h,-h,h,z0,z1,sFn(20+i,i%2===0),{});FK.poly(g,[I(-h,h,z1),I(h,h,z1),I(h+0.0,h,z1)],'#c6c2a4');});
  /* stairs on +y and +x */
  const stair=(dir)=>{const P=(u,d,z)=>dir?I(d,u,z):I(u,d,z);FK.grid(g,P(-0.65,3.6,0),P(0.65,3.6,0),P(0.65,2.0,2.4),P(-0.65,2.0,2.4),12,1,(i)=>({fill:i%2?'#cfcab0':'#a9a58a',stroke:'rgba(40,36,24,.35)',lw:0.5}));
    [-1,1].forEach(s=>{const u0=0.65*s,u1=0.9*s;FK.poly(g,[P(u0,3.6,0.35),P(u1,3.6,0.35),P(u1,2.0,2.75),P(u0,2.0,2.75)],'#c6c2a4');FK.poly(g,[P(u1,3.6,0),P(u1,2.0,2.4),P(u1,2.0,2.75),P(u1,3.6,0.35)],s>0?'#a5a186':'#8d8a72');});
    const b=P(0.0,3.8,0);};
  stair(false);stair(true);
  /* braziers at the stair feet */
  [[0.95,3.9],[-0.95,3.9],[3.9,0.95],[3.9,-0.95]].forEach(([x,y])=>{FB.cyl(g,I,S,x,y,0.2,0,0.5,'#6a665a','#8a8672');const t=I(x,y,0.55);FB.glow(g,t,S*0.7,'rgba(255,170,60,.5)');FK.poly(g,[[t[0]-S*0.1,t[1]],[t[0]+S*0.1,t[1]],[t[0]+S*0.02,t[1]-S*0.45]],'#ff9a30');FK.poly(g,[[t[0]-S*0.05,t[1]],[t[0]+S*0.05,t[1]],[t[0],t[1]-S*0.25]],'#ffe070');});
  /* temple on top */
  FK.box(g,I,-1.15,1.15,-1.15,1.15,2.4,3.8,'#c6c2a4',stn,stD);
  FK.faceY(g,I,S,-1.15,1.15,1.15,2.4,3.8,(g,W,H)=>{sFn(40,false)(g,W,H);g.fillStyle='#14110c';g.fillRect(W*0.3,0,W*0.4,H*0.72);g.fillStyle=stn;g.fillRect(W*0.46,0,W*0.08,H*0.72);g.fillStyle='#8a8670';[0.3,0.64].forEach(f=>g.fillRect(W*f-1,0,W*0.06+2,H*0.76));g.fillStyle='rgba(50,44,30,.6)';g.fillRect(0,H*0.82,W,H*0.18);},{dark:0});
  FK.faceX(g,I,S,1.15,-1.15,1.15,2.4,3.8,(g,W,H)=>{sFn(41,false)(g,W,H);g.fillStyle='#14110c';g.fillRect(W*0.3,0,W*0.4,H*0.72);g.fillStyle='#8a8670';[0.3,0.64].forEach(f=>g.fillRect(W*f-1,0,W*0.06+2,H*0.76));g.fillStyle='rgba(50,44,30,.6)';g.fillRect(0,H*0.82,W,H*0.18);},{});
  FK.box(g,I,-1.3,1.3,-1.3,1.3,3.8,4.05,'#bdb999','#a5a186','#8d8a72');
  FK.box(g,I,-0.2,0.2,-0.95,0.95,4.05,5.5,'#c0bb9c',stn,stD);
  FK.faceX(g,I,S,0.2,-0.95,0.95,4.05,5.5,(g,W,H)=>{sFn(42,false)(g,W,H);g.fillStyle='rgba(40,34,22,.6)';for(let k=0;k<3;k++){const y=H*(0.2+k*0.25),x=W*(0.15+((k%2)*0.35));g.fillRect(x,y,W*0.35,H*0.12);g.fillRect(x,y,W*0.1,H*0.2);}g.fillStyle='rgba(60,110,50,.4)';g.fillRect(0,0,W,H*0.08);},{clip:[[0.95,4.05],[-0.95,4.05],[-0.95,4.6],[-0.55,4.8],[-0.55,5.2],[-0.2,5.5],[0.2,5.5],[0.55,5.2],[0.55,4.8],[0.95,4.6]],dark:0.22});
  /* jungle growth */
  [[-3.1,3.0,0],[3.2,2.6,0],[-3.2,-0.5,0],[1.0,-3.3,0],[-1.8,1.3,0.9],[1.6,-1.5,0.9],[-1.2,-1.5,2.4],[0.8,1.3,2.4]].forEach(([x,y,z],i)=>bush(x,y,z,i<4?1.1:0.7,30+i));
  /* vines on the facades */
  [[-2.8,3.0],[2.0,3.0]].forEach(([x,y],i)=>{g.strokeStyle='#3f7a3a';g.lineWidth=S*0.07;for(let k=0;k<3;k++){const a=I(x+k*0.35,y,2.7-k*0.5),b=I(x+k*0.35+0.1,y,0.4);g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2+S*0.2,(a[1]+b[1])/2,b[0],b[1]);g.stroke();}});
};
/* ====================== 10. MIDWAY: a big striped rectangular tent ====================== */
FT_SKIN.midway=function(g,I,S,o){const red='#cf2f3a',cream='#f6ecd2',gold='#f0c040',blue='#2a56a8',X=3.4,Y=2.3,ZE=2.4,ZR=4.6,RX=2.2;
  const L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const strip=(a,b,c,d,n,c1,c2)=>{for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n;FK.poly(g,[L(a,b,t0),L(a,b,t1),L(d,c,t1),L(d,c,t0)],k%2?c1:c2);}};
  const sc=(g,W,H,c1,c2,n)=>{const w=W/n;for(let k=0;k<n;k++){g.fillStyle=k%2?c1:c2;g.fillRect(k*w,0,w+0.4,H);}g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,0,W,H*0.12);};
  const scal=(g,W,H,n,c1,c2)=>{const w=W/n;g.fillStyle=gold;g.fillRect(0,H-1.2,W,1.2);for(let k=0;k<n;k++){g.fillStyle=k%2?c1:c2;g.beginPath();g.moveTo(k*w,H);g.lineTo((k+1)*w,H);g.quadraticCurveTo((k+0.5)*w,0,k*w,H);g.fill();g.fillStyle=k%2?c1:c2;g.fillRect(k*w,H,w,0.1);}};
  /* walls */
  FK.box(g,I,-X,X,-Y,Y,0,ZE,cream,cream,'#d8cdb0');
  FK.faceY(g,I,S,-X,X,Y,0,ZE,(g,W,H)=>{sc(g,W,H,red,cream,26);const cx=W/2;g.fillStyle='#1a0f1a';g.beginPath();g.moveTo(cx-6,0);g.lineTo(cx-6,H*0.62);g.quadraticCurveTo(cx,H*1.08,cx+6,H*0.62);g.lineTo(cx+6,0);g.closePath();g.fill();const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ffd878');gr.addColorStop(1,'#a8501e');g.fillStyle=gr;g.beginPath();g.moveTo(cx-4.4,0);g.lineTo(cx-4.4,H*0.55);g.quadraticCurveTo(cx,H*0.92,cx+4.4,H*0.55);g.lineTo(cx+4.4,0);g.closePath();g.fill();g.fillStyle=red;[-1,1].forEach(s=>{g.beginPath();g.moveTo(cx+s*6.2,H*0.7);g.quadraticCurveTo(cx+s*3.4,H*0.55,cx+s*4,0);g.lineTo(cx+s*6.2,0);g.closePath();g.fill();g.fillStyle=gold;g.fillRect(cx+s*6-0.4,0,0.8,H*0.7);g.fillStyle=red;});g.fillStyle=gold;g.fillRect(cx-6.4,H*0.62,12.8,1);},{dark:0});
  FK.faceX(g,I,S,X,-Y,Y,0,ZE,(g,W,H)=>{sc(g,W,H,red,cream,22);},{dark:0.2});
  /* peaked roof: +y slope and +x hip */
  const eY=[I(-X-0.15,Y+0.2,ZE),I(X+0.2,Y+0.2,ZE)],rY=[I(-RX,0,ZR),I(RX,0,ZR)];
  const sl=[eY[0],eY[1],rY[1],rY[0]];strip(eY[0],eY[1],rY[1],rY[0],1,red,red);
  for(let k=0;k<22;k++){const t0=k/22,t1=(k+1)/22;FK.poly(g,[L(eY[0],eY[1],t0),L(eY[0],eY[1],t1),L(rY[0],rY[1],t1),L(rY[0],rY[1],t0)],k%2?red:cream);}
  const e1=I(X+0.2,Y+0.2,ZE),e2=I(X+0.2,-Y-0.2,ZE),ap=I(RX,0,ZR);
  for(let k=0;k<14;k++){const t0=k/14,t1=(k+1)/14;FK.poly(g,[L(e1,e2,t0),L(e1,e2,t1),ap],k%2?red:FK.sh(cream,-0.12));}
  FK.ln(g,I(-RX,0,ZR),I(RX,0,ZR),gold,S*0.1);
  /* scalloped valance + bulbs along the eaves */
  FK.faceY(g,I,S,-X-0.15,X+0.2,Y+0.2,ZE-0.5,ZE,(g,W,H)=>scal(g,W,H,26,red,cream),{dark:0});
  FK.faceX(g,I,S,X+0.2,-Y-0.2,Y+0.2,ZE-0.5,ZE,(g,W,H)=>scal(g,W,H,12,red,cream),{dark:0.2});
  FB.bulbs(g,I(-X,Y+0.22,ZE+0.02),I(X+0.2,Y+0.22,ZE+0.02),16,S,'#fff3b0','rgba(255,230,140,.45)');FB.bulbs(g,I(X+0.22,Y+0.2,ZE+0.02),I(X+0.22,-Y,ZE+0.02),10,S,'#fff3b0','rgba(255,230,140,.45)');
  /* finials, flags, gold arch over the door */
  [-RX,RX].forEach((x,i)=>{const b=I(x,0,ZR),t=[b[0],b[1]-S*1.4];FK.ln(g,b,t,'#6a5a40',S*0.07);FK.ell(g,t,S*0.1,S*0.1,gold);const c=i?[red,gold]:[blue,gold];FK.poly(g,[[t[0],t[1]],[t[0]+S*1.0,t[1]+S*0.12],[t[0]+S*0.7,t[1]+S*0.3],[t[0]+S*1.0,t[1]+S*0.48],[t[0],t[1]+S*0.5]],c[0]);});
  /* guy ropes and stakes */
  [[-X-0.15,Y+0.2],[X+0.2,Y+0.2],[X+0.2,-Y-0.2]].forEach(([x,y])=>{const a=I(x,y,ZE),b=I(x+(x>0?0.7:-0.7)*0.8,y+(y>0?0.7:-0.7),0);FK.ln(g,a,b,'rgba(60,40,20,.6)',S*0.03);FK.ln(g,b,[b[0],b[1]+S*0.16],'#5a4228',S*0.07);});
  /* box ticket stand at the entrance */
  FK.box(g,I,2.0,3.0,Y+0.4,Y+1.2,0,1.2,cream,red,FK.sh(red,-0.3));FK.faceY(g,I,S,2.0,3.0,Y+1.2,0,1.2,(g,W,H)=>{sc(g,W,H,red,cream,8);g.fillStyle='#2a1a1a';g.fillRect(W*0.2,H*0.35,W*0.6,H*0.35);g.fillStyle='#ffd878';g.fillRect(W*0.2+0.6,H*0.35+0.6,W*0.6-1.2,H*0.35-1.2);},{dark:0});
  FK.poly(g,[I(1.9,Y+1.3,1.2),I(3.1,Y+1.3,1.2),I(3.1,Y+0.3,1.5),I(1.9,Y+0.3,1.5)],gold);
};
/* ====================== 11. BAVARIAN: a Munich beer-hall style music hall ====================== */
FT_SKIN.bavarian=function(g,I,S,o){const wall='#eac56e',wallD='#c79c44',cream='#f8efd8',blue='#2f7bc0',roof='#b44a32',roofD='#7e2f20',items=[];
  const lozenge=(g,x0,y0,w,h,c1,c2,n)=>{const cw=w/n;g.fillStyle=c1;g.fillRect(x0,y0,w,h);g.fillStyle=c2;for(let k=0;k<n;k++){g.beginPath();g.moveTo(x0+k*cw,y0+h/2);g.lineTo(x0+k*cw+cw/2,y0);g.lineTo(x0+(k+1)*cw,y0+h/2);g.lineTo(x0+k*cw+cw/2,y0+h);g.closePath();g.fill();}};
  const win=(g,x,y,w,h,arch)=>{g.fillStyle=cream;if(arch){FT_TEX.arch(g,x-1,y-1,w+2,h+2,cream,'round');}else g.fillRect(x-1,y-1,w+2,h+2);const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#ffe9a0');gr.addColorStop(1,'#e8a850');if(arch)FT_TEX.arch(g,x,y,w,h,gr,'round');else{g.fillStyle=gr;g.fillRect(x,y,w,h);}g.fillStyle='#5a3a24';g.fillRect(x+w/2-0.3,y,0.6,h);g.fillStyle=blue;g.fillRect(x-2.2,y,1.4,h);g.fillRect(x+w+0.8,y,1.4,h);g.fillStyle=cream;g.fillRect(x-2.2,y+h*0.3,1.4,0.5);g.fillRect(x+w+0.8,y+h*0.3,1.4,0.5);};
  const x0=-3.2,x1=2.8,y0=-2.3,y1=1.9,zw=3.9,zr=6.0;
  const body=(g,W,H,windows)=>{FT_TEX.stucco(g,W,H,wall,3);g.fillStyle=wallD;g.fillRect(0,H*0.0,W,1.4);lozenge(g,0,zw*10-2.6,W,2.2,cream,blue,Math.round(W/3));g.fillStyle=cream;g.fillRect(0,H*0.4,W,0.9);g.fillRect(0,H*0.68,W,0.9);};
  FK.box(g,I,x0,x1,y0,y1,0,zw,wall,wall,wallD);
  FK.faceY(g,I,S,x0,x1,y1,0,zw,(g,W,H)=>{body(g,W,H);const n=6,w=W/n;for(let k=0;k<n;k++){const cx=(k+0.5)*w;if(k===3){continue;}win(g,cx-2,3.5,4,10,true);win(g,cx-2,17,4,8,false);}
    const cx=3.5*w;g.fillStyle=cream;FT_TEX.arch(g,cx-5.2,0,10.4,17,cream,'round');FT_TEX.arch(g,cx-4.4,0,8.8,15.8,'#1c120a','round');FT_TEX.arch(g,cx-3.6,0,7.2,14.6,'#6a4220','round');g.fillStyle='#2a1808';g.fillRect(cx-0.3,0,0.6,12);win(g,cx-2.5,19.5,5,8,true);g.fillStyle=blue;g.fillRect(cx-6.5,17.4,13,0.9);},{dark:0});
  FK.faceX(g,I,S,x1,y0,y1,0,zw,(g,W,H)=>{body(g,W,H);const n=5,w=W/n;for(let k=0;k<n;k++){win(g,(k+0.5)*w-2,3.5,4,10,true);win(g,(k+0.5)*w-2,17,4,8,false);}},{dark:0.22});
  /* hip roof, red tile */
  const t=(i,j)=>({fill:(i+j)%2?roof:FK.sh(roof,-0.1),stroke:'rgba(60,16,8,.45)',lw:0.5});
  FK.grid(g,I(x0-0.3,y1+0.3,zw),I(x1+0.3,y1+0.3,zw),I(x1-1.2,(y0+y1)/2,zr),I(x0+1.2,(y0+y1)/2,zr),9,28,t);
  FK.grid(g,I(x1+0.3,y1+0.3,zw),I(x1+0.3,y0-0.3,zw),I(x1-1.2,(y0+y1)/2,zr),I(x1-1.2,(y0+y1)/2,zr),9,16,t);
  FK.ln(g,I(x0+1.2,(y0+y1)/2,zr),I(x1-1.2,(y0+y1)/2,zr),roofD,S*0.1);
  FK.ln(g,I(x0-0.3,y1+0.3,zw),I(x1+0.3,y1+0.3,zw),cream,S*0.08);
  /* stepped baroque gable facade at the front */
  FK.faceY(g,I,S,-1.3,1.3,y1+0.12,zw,7.3,(g,W,H)=>{FT_TEX.stucco(g,W,H,wall,5);lozenge(g,1.5,2,W-3,H-5,blue,cream,0);const cw=3,n=Math.floor((W-3)/cw),rows=Math.floor((H-5)/cw);for(let j=0;j<rows;j++)for(let k=0;k<n;k++){g.fillStyle=(j+k)%2?blue:cream;g.beginPath();const cx=1.5+(k+0.5)*cw+((j%2)*cw/2),cy=2+(j+0.5)*cw;g.moveTo(cx-cw/2,cy);g.lineTo(cx,cy-cw/2);g.lineTo(cx+cw/2,cy);g.lineTo(cx,cy+cw/2);g.closePath();g.fill();}g.fillStyle=cream;g.beginPath();g.arc(W/2,H*0.42,5,0,7);g.fill();const gr=g.createRadialGradient(W/2,H*0.42,0,W/2,H*0.42,4);gr.addColorStop(0,'#fff1b0');gr.addColorStop(1,'#e8a850');g.fillStyle=gr;g.beginPath();g.arc(W/2,H*0.42,3.8,0,7);g.fill();g.strokeStyle='#5a3a24';g.lineWidth=0.5;g.beginPath();g.moveTo(W/2-3.8,H*0.42);g.lineTo(W/2+3.8,H*0.42);g.moveTo(W/2,H*0.42-3.8);g.lineTo(W/2,H*0.42+3.8);g.stroke();g.fillStyle=cream;g.fillRect(0,0,1.5,H);g.fillRect(W-1.5,0,1.5,H);},{clip:[[-1.3,zw],[1.3,zw],[1.3,4.7],[0.95,4.9],[0.95,5.7],[0.5,5.9],[0.5,6.6],[0.2,6.8],[0,7.3],[-0.2,6.8],[-0.5,6.6],[-0.5,5.9],[-0.95,5.7],[-0.95,4.9],[-1.3,4.7]],dark:0});
  FK.ell(g,I(0,y1+0.15,7.45),S*0.12,S*0.12,'#e8b830');
  /* onion-dome tower at the left corner */
  items.push({k:0,f:()=>{const tx=2.0,ty=1.1,tw=0.85;FK.box(g,I,tx-tw-0.06,tx+tw+0.06,ty-tw-0.06,ty+tw+0.06,0,0.3,'#b8b09a','#a39b86','#8a826e');FK.box(g,I,tx-tw,tx+tw,ty-tw,ty+tw,0.3,5.2,wall,wall,wallD);FK.faceY(g,I,S,tx-tw,tx+tw,ty+tw,0.3,5.2,(g,W,H)=>{FT_TEX.stucco(g,W,H,wall,8);win(g,W/2-2,6,4,9,true);win(g,W/2-2,28,4,9,true);lozenge(g,0,H*0.8,W,2.4,cream,blue,5);g.fillStyle=cream;g.fillRect(0,H*0.55,W,0.9);},{dark:0});FK.faceX(g,I,S,tx+tw,ty-tw,ty+tw,0.3,5.2,(g,W,H)=>{FT_TEX.stucco(g,W,H,wall,9);win(g,W/2-2,28,4,9,true);lozenge(g,0,H*0.8,W,2.4,cream,blue,5);},{dark:0.22});
    FK.box(g,I,tx-tw-0.1,tx+tw+0.1,ty-tw-0.1,ty+tw+0.1,5.2,5.45,cream,cream,'#d6cdb4');
    FB.hip(g,I,[tx-tw-0.2,tx+tw+0.2,ty-tw-0.2,ty+tw+0.2],[tx,tx,ty,ty],5.45,8.0,roof,roof,roofD,(g,q,f)=>{g.save();g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.clip();const Lp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let k=1;k<9;k++){FK.ln(g,Lp(q[0],q[3],k/9),Lp(q[1],q[2],k/9),'rgba(60,16,8,.4)',S*0.04);}for(let k=1;k<7;k++){const t=k/7;FK.ln(g,Lp(q[0],q[1],t),Lp(q[3],q[2],t),'rgba(60,16,8,.22)',S*0.03);}g.restore();});
    const ap=I(tx,ty,8.0);FK.ln(g,ap,[ap[0],ap[1]-S*0.8],'#e8b830',S*0.06);FK.ell(g,[ap[0],ap[1]-S*0.4],S*0.14,S*0.14,'#e8b830');}});
  /* bunting along the eaves */
  items.push({k:3,f:()=>{const a=I(x0,y1+0.35,zw-0.6),b=I(x1,y1+0.35,zw-0.6);for(let k=0;k<14;k++){const f0=k/14,f1=(k+1)/14,p0=[a[0]+(b[0]-a[0])*f0,a[1]+(b[1]-a[1])*f0],p1=[a[0]+(b[0]-a[0])*f1,a[1]+(b[1]-a[1])*f1];FK.poly(g,[p0,p1,[(p0[0]+p1[0])/2,p0[1]+S*0.4]],k%2?blue:cream);}}});
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
/* ====================== animated dragon for the Nordic arena (drawn live, between the baked back and front layers) ====================== */
function nordicDragon(g,Iw,Sw,t){const I=(x,y,z)=>Iw(x*1.3,y*1.3,z*1.3),S=Sw*1.3,N=15,th=t*0.42,items=[],AX=2.3,AY=1.5;
  const pos=i=>{const a=th-i*0.19,x=AX*Math.cos(a)+0.12*Math.sin(a*4-t*2.2)*Math.sin(a),y=AY*Math.sin(a)+0.12*Math.sin(a*4-t*2.2)*Math.cos(a);let z=0.46+0.07*Math.sin(a*3-t*2.6);if(i<4)z+=(4-i)*0.14;const dx=-AX*Math.sin(a),dy=AY*Math.cos(a),L=Math.hypot(dx,dy);return{x,y,z,tx:dx/L,ty:dy/L};};
  const P=[];for(let i=0;i<N;i++)P.push(pos(i));
  const rad=i=>i===0?0.36:Math.max(0.1,0.46-i*0.027);
  const green1='#3d7358',green2='#2c5842',belly='#c8b878',red='#b8402a';
  P.forEach((p,i)=>{const q=I(p.x,p.y,0);items.push({k:p.x+p.y-0.02,f:()=>FK.ell(g,q,S*rad(i)*1.1,S*rad(i)*0.45,'rgba(0,0,0,.28)')});});
  /* legs */
  [3,8].forEach(i=>{const p=P[i],nx=-p.ty,ny=p.tx;[1,-1].forEach(s=>{const sw=Math.sin(t*3+i+s)*0.12;const top=I(p.x+nx*0.2*s,p.y+ny*0.2*s,p.z),foot=I(p.x+nx*0.28*s+p.tx*sw,p.y+ny*0.28*s+p.ty*sw,0.02);items.push({k:p.x+p.y+nx*0.25*s+ny*0.25*s,f:()=>{FK.ln(g,top,foot,green2,S*0.22);FK.ell(g,foot,S*0.18,S*0.09,'#1f3a2c');}});});});
  /* wings */
  const fl=Math.sin(t*4.2),p4=P[4],nx4=-p4.ty,ny4=p4.tx;
  [1,-1].forEach(s=>{const B=[p4.x,p4.y,p4.z+0.22],pt=(a,b,c)=>I(B[0]+(nx4*s*a-p4.tx*b)*1.35,B[1]+(ny4*s*a-p4.ty*b)*1.35,B[2]+c*1.35);
    const K=pt(0.55,-0.1,0.85+0.5*fl),T=pt(1.45,0.0,0.75+0.7*fl),R=pt(0.95,0.75,0.3+0.25*fl),Q=pt(0.05,0.55,0.12);
    items.push({k:p4.x+p4.y+(nx4+ny4)*s*0.9,f:()=>{const b=I(B[0],B[1],B[2]);FK.poly(g,[b,K,T,R,Q],s>0?'rgba(140,48,40,.95)':'rgba(110,36,32,.95)','#4a1612',S*0.04);FK.ln(g,b,K,'#3a1a14',S*0.07);FK.ln(g,K,T,'#3a1a14',S*0.06);FK.ln(g,K,R,'rgba(60,20,16,.6)',S*0.03);FK.ln(g,T,R,'rgba(60,20,16,.0)',1);}});});
  /* body segments */
  for(let i=N-1;i>=0;i--){const p=P[i],r=rad(i),c=I(p.x,p.y,p.z);items.push({k:p.x+p.y+0.01*(N-i)*0,f:()=>{FK.ell(g,c,S*r*1.15,S*r*0.95,i%2?green1:green2);FK.ell(g,[c[0],c[1]+S*r*0.25],S*r*0.7,S*r*0.45,belly);if(i>0&&i<N-1){FK.poly(g,[[c[0]-S*r*0.35,c[1]-S*r*0.75],[c[0]+S*r*0.35,c[1]-S*r*0.75],[c[0],c[1]-S*r*1.6]],red);}if(i===N-1){const a=P[i],tp=I(a.x-a.tx*0.35,a.y-a.ty*0.35,a.z-0.02);FK.poly(g,[[c[0]-S*0.07,c[1]],[c[0]+S*0.07,c[1]],tp],green2);}}});}
  /* head */
  const h=P[0],hx=h.x+h.tx*0.36,hy=h.y+h.ty*0.36,hz=h.z+0.06;
  const mouth=[h.x+h.tx*0.78,h.y+h.ty*0.78,hz-0.02];
  items.push({k:hx+hy+0.2,f:()=>{const c=I(hx,hy,hz),sn=I(h.x+h.tx*0.68,h.y+h.ty*0.68,hz-0.03);
    FK.poly(g,[[c[0]-S*0.1,c[1]-S*0.2],[c[0]-S*0.38,c[1]-S*0.62],[c[0]-S*0.18,c[1]-S*0.12]],'#d8d0b0');FK.poly(g,[[c[0]+S*0.08,c[1]-S*0.2],[c[0]+S*0.34,c[1]-S*0.66],[c[0]+S*0.2,c[1]-S*0.12]],'#d8d0b0');
    FK.ell(g,c,S*0.4,S*0.32,green1);FK.ell(g,[(c[0]+sn[0])/2,(c[1]+sn[1])/2+S*0.02],S*0.34,S*0.2,green1);FK.ell(g,sn,S*0.18,S*0.13,green2);
    FK.ell(g,[c[0]+S*0.07,c[1]-S*0.07],S*0.065,S*0.05,'#ffe040');FK.ell(g,[c[0]+S*0.08,c[1]-S*0.07],S*0.025,S*0.04,'#201000');
    FK.ell(g,[sn[0]+S*0.05,sn[1]-S*0.02],S*0.025,S*0.02,'#102018');}});
  /* fire breath for ~1.5 s every 7 s */
  const ph=t%7;if(ph<1.6){const m=mouth,u=Math.sin(Math.PI*ph/1.6);items.push({k:m[0]+m[1]+0.6,f:()=>{for(let j=0;j<12;j++){const d=j*0.15*(0.4+u),fx=m[0]+h.tx*d,fy=m[1]+h.ty*d,fz=m[2]-0.05-j*0.012+0.05*Math.sin(t*20+j),p=I(fx,fy,fz),rr=S*(0.1+j*0.045)*(0.5+u*0.7),al=Math.max(0,(1-j/12))*Math.min(1,u*1.6);const gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],rr);gr.addColorStop(0,'rgba(255,240,150,'+al+')');gr.addColorStop(0.45,'rgba(255,140,40,'+al*0.85+')');gr.addColorStop(1,'rgba(220,50,10,0)');g.fillStyle=gr;g.beginPath();g.arc(p[0],p[1],rr,0,7);g.fill();}}});}
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());}
/* ====================== 12. FIESTA: a big colourful casita ====================== */
FT_SKIN.fiesta=function(g,I,S,o){const yel='#f4b83a',mag='#d63e80',tur='#1fa8b0',orn='#f07a2a',cream='#fbf0d6',tile='#c4552e',tileD='#8f3a1e',grn='#3a8a4a',items=[];
  const x0=-3.4,x1=3.0,y0=-2.3,y1=1.7,zw=2.7;
  const wall=(g,W,H,base)=>{FT_TEX.stucco(g,W,H,base,3);g.fillStyle='rgba(120,60,20,.18)';const rr=mulberry(4);for(let k=0;k<W/3;k++)g.fillRect(rr()*W,H*0.5+rr()*H*0.5,0.8,2+rr()*5);};
  const shutterWin=(g,x,y,w,h,c)=>{g.fillStyle=cream;g.fillRect(x-1.4,y-1.4,w+2.8,h+2.8);g.fillStyle='#2a1c1a';g.fillRect(x,y,w,h);const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#ffe9a0');gr.addColorStop(1,'#e8a850');g.fillStyle=gr;g.fillRect(x+0.5,y+0.5,w-1,h-1);g.fillStyle='#6a3a20';g.fillRect(x+w/2-0.3,y,0.6,h);g.fillStyle=c;g.fillRect(x-3.1,y-0.5,2.2,h+1);g.fillRect(x+w+0.9,y-0.5,2.2,h+1);g.fillStyle='rgba(0,0,0,.25)';for(let k=1;k<5;k++){g.fillRect(x-3.1,y-0.5+k*(h+1)/5,2.2,0.4);g.fillRect(x+w+0.9,y-0.5+k*(h+1)/5,2.2,0.4);}};
  /* back: big bell gable (espadaña) on the ridge */
  FK.box(g,I,x0,x1,y0,y1,0,zw,yel,yel,mag);
  FK.faceY(g,I,S,x0,x1,y1,0,zw,(g,W,H)=>{wall(g,W,H,yel);g.fillStyle=mag;g.fillRect(0,0,W,6);g.fillStyle=cream;g.fillRect(0,6,W,0.9);g.fillStyle=tur;g.fillRect(0,H-2,W,2);g.fillStyle=orn;for(let x=0;x<W;x+=3){g.beginPath();g.moveTo(x,H-2);g.lineTo(x+1.5,H-4);g.lineTo(x+3,H-2);g.fill();}[5,12].forEach(x=>shutterWin(g,x,10,5,9,tur));[W-17,W-10].forEach(x=>shutterWin(g,x,10,5,9,mag));},{dark:0});
  FK.faceX(g,I,S,x1,y0,y1,0,zw,(g,W,H)=>{wall(g,W,H,mag);g.fillStyle=yel;g.fillRect(0,0,W,6);g.fillStyle=cream;g.fillRect(0,6,W,0.9);g.fillStyle=tur;g.fillRect(0,H-2,W,2);[8,22,34].forEach(x=>shutterWin(g,x,10,5,9,yel));},{dark:0.18});
  /* hip roof, terracotta barrel tile */
  const tl=(i,j)=>({fill:j%2?tile:FK.sh(tile,-0.14),stroke:'rgba(70,20,8,.4)',lw:0.5});
  FK.grid(g,I(x0-0.4,y1+0.45,zw),I(x1+0.4,y1+0.45,zw),I(x1-1.5,-0.3,4.2),I(x0+1.6,-0.3,4.2),7,32,tl);
  FK.grid(g,I(x1+0.4,y1+0.45,zw),I(x1+0.4,y0-0.4,zw),I(x1-1.5,-0.3,4.2),I(x1-1.5,-0.3,4.2),7,18,tl);
  FK.ln(g,I(x0+1.6,-0.3,4.2),I(x1-1.5,-0.3,4.2),tileD,S*0.1);
  /* bell gable on the roof */
  FK.faceY(g,I,S,-0.7,0.7,0.05,3.3,6.1,(g,W,H)=>{FT_TEX.stucco(g,W,H,cream,6);g.fillStyle=mag;g.fillRect(0,0,W,1.2);[0.27,0.73].forEach(f=>{FT_TEX.arch(g,W*f-2,H*0.36,4,11,'#2a1c1a','round');});FT_TEX.arch(g,W/2-1.6,H*0.7,3.2,5,'#2a1c1a','round');g.fillStyle='#d8a838';[0.27,0.73].forEach(f=>{g.beginPath();g.arc(W*f,H*0.5,1.4,0,7);g.fill();g.fillRect(W*f-0.2,H*0.5+1.2,0.4,1.6);});g.fillStyle=tur;g.fillRect(0,H*0.3,W,0.8);},{clip:[[-0.7,3.3],[0.7,3.3],[0.7,4.9],[0.5,5.1],[0.42,5.5],[0.18,5.7],[0,6.1],[-0.18,5.7],[-0.42,5.5],[-0.5,5.1],[-0.7,4.9]],dark:0});
  FK.ln(g,I(0,0.05,6.1),I(0,0.05,6.65),'#6a5a40',S*0.07);FK.ln(g,I(-0.2,0.05,6.45),I(0.2,0.05,6.45),'#6a5a40',S*0.07);
  /* front portico: lean-to tile roof on arched columns */
  const px0=-2.7,px1=2.4,py=2.75;
  items.push({k:2,f:()=>{
    FK.box(g,I,px0,px1,y1,py,0,0.18,'#d9b78a','#c9a578','#a98858');
    for(let k=0;k<=5;k++){const x=px0+0.15+k*(px1-px0-0.3)/5;FB.cyl(g,I,S,x,py-0.15,0.17,0.18,2.25,k%2?tur:mag,null);}
    FK.faceY(g,I,S,px0,px1,py-0.15,1.5,2.4,(g,W,H)=>{const n=5,w=W/n;g.fillStyle=cream;g.fillRect(0,0,W,H);for(let k=0;k<n;k++){FT_TEX.arch(g,k*w+1.2,0,w-2.4,H-1,'#2a1c1a','round');const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(255,200,120,.5)');gr.addColorStop(1,'rgba(255,200,120,.05)');g.fillStyle=gr;g.fillRect(k*w+1.2,0,w-2.4,H*0.6);}g.fillStyle=orn;g.fillRect(0,H-1.2,W,1.2);},{clip:[[px0,1.5],[px1,1.5],[px1,2.4],[px0,2.4]],dark:0});
    FK.grid(g,I(px0-0.2,py+0.3,2.4),I(px1+0.2,py+0.3,2.4),I(px1+0.2,y1,3.1),I(px0-0.2,y1,3.1),4,24,tl);
    FK.ln(g,I(px0-0.2,py+0.3,2.4),I(px1+0.2,py+0.3,2.4),tileD,S*0.12);
    FK.poly(g,[I(px1+0.2,py+0.3,2.4),I(px1+0.2,y1,3.1),I(px1+0.2,y1,2.9),I(px1+0.2,py+0.3,2.2)],tileD);
    /* papel picado strings */
    const cols=[mag,yel,tur,orn,'#7a4fc8','#e8e8f8'];for(let s=0;s<2;s++){const a=I(px0,py+0.35+s*0.5,2.1-s*0.15),b=I(px1,py+0.35+s*0.5,2.1-s*0.15);g.strokeStyle='rgba(60,40,20,.5)';g.lineWidth=S*0.02;g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+S*0.5,b[0],b[1]);g.stroke();for(let k=0;k<16;k++){const f=(k+0.5)/16,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f+Math.sin(f*Math.PI)*S*0.25;FK.poly(g,[[x-S*0.14,y],[x+S*0.14,y],[x+S*0.14,y+S*0.3],[x,y+S*0.22],[x-S*0.14,y+S*0.3]],cols[(k+s*2)%6]);}}}});
  /* cacti, pots, fountain */
  const cactus=(X,Y,h,k)=>items.push({k:X+Y,f:()=>{FB.cyl(g,I,S,X,Y,0.2,0,h,'#4f9a52','#6ab86c');[[-1,0.5],[1,0.65]].forEach(([s,f])=>{const a=I(X+s*0.2,Y,h*f),b=I(X+s*0.52,Y,h*f);FK.ln(g,a,b,'#4f9a52',S*0.15);FK.ln(g,b,[b[0],b[1]-S*h*0.3],'#4f9a52',S*0.15);FK.ell(g,[b[0],b[1]-S*h*0.3],S*0.075,S*0.075,'#6ab86c');});FK.ell(g,I(X,Y,h),S*0.2,S*0.1,'#6ab86c');FK.ell(g,I(X,Y,h+0.02),S*0.07,S*0.04,'#f06a9a');}});
  cactus(3.7,2.2,1.5,1);cactus(-3.9,2.1,1.2,2);cactus(3.9,-1.0,1.0,3);
  const pot=(X,Y,c,k)=>items.push({k:X+Y,f:()=>{FB.cyl(g,I,S,X,Y,0.28,0,0.55,c,'#6a3a20');const t=I(X,Y,0.55);for(let i=0;i<7;i++){const a=i*0.9;FK.ell(g,[t[0]+Math.cos(a)*S*0.22,t[1]-S*0.18-Math.sin(a*1.7)*S*0.12],S*0.11,S*0.1,['#f04a7a','#ffcf40','#f06a2a'][i%3]);}FK.ell(g,[t[0],t[1]-S*0.12],S*0.2,S*0.12,'#3a8a4a');}});
  pot(-2.9,3.35,tur,1);pot(1.0,3.5,orn,2);pot(2.8,3.2,mag,3);pot(-1.0,3.5,yel,4);
  items.push({k:5.6,f:()=>{const X=-0.2,Y=3.95;FB.cyl(g,I,S,X,Y,0.75,0,0.4,'#e8d8b0','#f0e4c4');const t=I(X,Y,0.4);FK.ell(g,t,S*0.62,S*0.31,'#4ab8d8');FK.ell(g,[t[0]-S*0.1,t[1]+S*0.02],S*0.3,S*0.12,'rgba(255,255,255,.35)');FB.cyl(g,I,S,X,Y,0.12,0.4,1.1,'#e8d8b0','#f0e4c4');FK.ell(g,I(X,Y,1.12),S*0.2,S*0.1,'#e8d8b0');FK.ln(g,I(X,Y,1.12),I(X,Y,1.0),'rgba(140,210,240,.8)',S*0.04);}});
  /* bougainvillea on the corner */
  items.push({k:6,f:()=>{const rr=mulberry(12);for(let k=0;k<26;k++){const p=I(x1+0.1+rr()*0.15,1.1+rr()*0.5,0.6+rr()*2.0);FK.ell(g,p,S*(0.1+rr()*0.12),S*(0.1+rr()*0.1),['#e8318a','#f05aa6','#d02a78','#3a8a4a'][k%4]);}}});
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
/* ====================== 13. SPACE: a giant hangar docking bay ====================== */
FT_SKIN.space=function(g,I,S,o){const hull='#9ca8b6',hullD='#6a7684',dark='#2c3440',cy='#6fe0ff',orn='#f08a2a',items=[];
  const x0=-3.6,x1=2.6,y0=-2.6,y1=2.0,zw=3.4;
  const pan=(seed,base)=>(g,W,H)=>{FT_TEX.panels(g,W,H,base,seed,8,6,'rgba(20,30,44,.4)');g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,H-2,W,2);};
  const haz=(g,x,y,w,h)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#f0c020';g.fillRect(x,y,w,h);g.fillStyle='#1a1a1a';for(let k=-h;k<w+h;k+=3){g.beginPath();g.moveTo(x+k,y);g.lineTo(x+k+1.5,y);g.lineTo(x+k+1.5-h,y+h);g.lineTo(x+k-h,y+h);g.fill();}g.restore();};
  /* back: tanks, dish */
  items.push({k:-6,f:()=>{[[-4.0,-2.0],[-4.3,-0.6]].forEach(([x,y],i)=>{FB.cyl(g,I,S,x,y,0.62,0,2.6,'#c8d2de','#e0e8f0');FB.cone(g,I,S,x,y,0.62,2.6,3.1,'#aab6c4',2);[0.7,1.5].forEach(z=>{const a=I(x,y,z);g.strokeStyle=orn;g.lineWidth=S*0.08;g.beginPath();g.ellipse(a[0],a[1],S*0.99*0.62,S*0.495*0.62,0,0,Math.PI);g.stroke();});});}});
  /* hangar body */
  items.push({k:-2,f:()=>{
    FK.box(g,I,x0,x1,y0,y1,0,zw,hull,hull,hullD);
    FK.faceX(g,I,S,x1,y0,y1,0,zw,(g,W,H)=>{pan(5,'#8a96a4')(g,W,H);g.fillStyle=dark;g.fillRect(W*0.08,H*0.62,W*0.84,H*0.14);g.fillStyle=cy;for(let k=0;k<14;k++)g.fillRect(W*0.1+k*W*0.059,H*0.65,W*0.04,H*0.08);haz(g,0,0,W,2.4);g.fillStyle=orn;g.fillRect(0,H-2.2,W,2.2);},{dark:0.25});
    FK.faceY(g,I,S,x0,x1,y1,0,zw,(g,W,H)=>{pan(6,hull)(g,W,H);const bx=W*0.14,bw=W*0.72,bh=H*0.74;
      g.fillStyle='#10161e';g.fillRect(bx-3,0,bw+6,bh+3);haz(g,bx-3,bh+0.6,bw+6,2.4);haz(g,bx-3,0,2.4,bh+3);haz(g,bx+bw+0.6,0,2.4,bh+3);
      const gr=g.createLinearGradient(0,0,0,bh);gr.addColorStop(0,'#0b2a44');gr.addColorStop(0.6,'#1f6a9a');gr.addColorStop(1,'#7fe0ff');g.fillStyle=gr;g.fillRect(bx,0,bw,bh);
      g.fillStyle='rgba(180,240,255,.18)';for(let k=0;k<6;k++)g.fillRect(bx+bw*(0.08+k*0.17),0,bw*0.05,bh);
      const cx=bx+bw/2;g.fillStyle='#c4ced8';g.beginPath();g.moveTo(cx-bw*0.34,2);g.quadraticCurveTo(cx-bw*0.36,bh*0.62,cx-bw*0.12,bh*0.78);g.lineTo(cx+bw*0.12,bh*0.78);g.quadraticCurveTo(cx+bw*0.36,bh*0.62,cx+bw*0.34,2);g.closePath();g.fill();
      g.fillStyle='#e6edf4';g.beginPath();g.moveTo(cx-bw*0.2,bh*0.3);g.quadraticCurveTo(cx,bh*0.04,cx+bw*0.2,bh*0.3);g.lineTo(cx+bw*0.14,bh*0.58);g.lineTo(cx-bw*0.14,bh*0.58);g.closePath();g.fill();
      g.fillStyle='#1a3a5a';g.beginPath();g.moveTo(cx-bw*0.13,bh*0.32);g.quadraticCurveTo(cx,bh*0.14,cx+bw*0.13,bh*0.32);g.lineTo(cx+bw*0.09,bh*0.46);g.lineTo(cx-bw*0.09,bh*0.46);g.closePath();g.fill();g.fillStyle='rgba(160,230,255,.5)';g.fillRect(cx-bw*0.09,bh*0.33,bw*0.05,bh*0.1);
      g.fillStyle=orn;g.fillRect(cx-bw*0.34,bh*0.52,bw*0.68,bh*0.04);[-1,1].forEach(s=>{g.fillStyle='#8a96a4';g.fillRect(cx+s*bw*0.28-bw*0.05,bh*0.58,bw*0.1,bh*0.2);g.fillStyle=cy;g.fillRect(cx+s*bw*0.28-bw*0.035,bh*0.6,bw*0.07,bh*0.04);});
      g.fillStyle='#e6edf4';g.fillRect(cx-bw*0.012,0,bw*0.024,bh);
      [W*0.04,W*0.96].forEach(x=>{g.fillStyle=cy;for(let k=0;k<5;k++){g.beginPath();g.arc(x,H*0.12+k*H*0.14,0.9,0,7);g.fill();}});g.fillStyle=orn;g.fillRect(0,H-2.2,W,2.2);},{dark:0});
    /* roof: angular raised band + panels */
    FK.box(g,I,x0+0.3,x1-0.3,y0+0.4,y1-0.4,zw,zw+0.3,'#aab6c4',hull,hullD);
    FK.box(g,I,x0+1.2,x1-1.2,y0+1.2,y1-1.0,zw+0.3,zw+0.9,'#b8c4d0',hull,hullD);
    FK.faceY(g,I,S,x0+1.2,x1-1.2,y1-1.0,zw+0.3,zw+0.9,(g,W,H)=>{g.fillStyle=dark;g.fillRect(0,0,W,H);g.fillStyle=cy;for(let k=0;k<20;k++)g.fillRect(2+k*(W-4)/20,H*0.3,(W-4)/20*0.6,H*0.4);},{dark:0});
    FK.grid(g,I(x0+1.2,y1-1.0,zw+0.9),I(x1-1.2,y1-1.0,zw+0.9),I(x1-1.2,y0+1.2,zw+0.9),I(x0+1.2,y0+1.2,zw+0.9),3,8,(i,j)=>({fill:(i+j)%2?'#c4cfda':'#b4c0cc',stroke:'rgba(30,40,56,.35)',lw:0.6}));}});
  /* radar dish */
  items.push({k:-1,f:()=>{const b=I(-1.8,-0.4,zw+0.9),t=I(-1.8,-0.4,zw+2.0);FK.ln(g,b,t,'#6a7684',S*0.12);FK.ell(g,[t[0],t[1]-S*0.1],S*0.9,S*0.55,'#dde5ee','#7a8694',S*0.05);FK.ell(g,[t[0]+S*0.05,t[1]-S*0.06],S*0.7,S*0.4,'#b4c0cc');FK.ln(g,[t[0],t[1]-S*0.05],[t[0]+S*0.4,t[1]-S*0.9],'#6a7684',S*0.05);FK.ell(g,[t[0]+S*0.4,t[1]-S*0.92],S*0.08,S*0.08,'#ff4040');}});
  /* docking gantry with swing arm at the right */
  items.push({k:2.5,f:()=>{const X=3.5,Y=1.0,h=5.2;[[-0.35,-0.35],[0.35,-0.35],[0.35,0.35],[-0.35,0.35]].forEach(([dx,dy])=>FK.ln(g,I(X+dx,Y+dy,0),I(X+dx*0.7,Y+dy*0.7,h),'#8a96a4',S*0.08));for(let z=0.5;z<h;z+=0.75){const q=[[-0.35,0.35],[0.35,0.35],[0.35,-0.35]].map(([dx,dy])=>I(X+dx*(1-z/h*0.3),Y+dy*(1-z/h*0.3),z));FK.ln(g,q[0],q[1],'#6a7684',S*0.05);FK.ln(g,q[1],q[2],'#6a7684',S*0.05);FK.ln(g,q[0],I(X+0.3*(1-z/h*0.3),Y-0.3*(1-z/h*0.3),z+0.75),'rgba(90,104,120,.7)',S*0.035);}
    const a=I(X,Y,3.2),b=I(2.2,Y,3.2);FK.ln(g,a,b,'#aab6c4',S*0.22);FK.ln(g,b,I(2.0,Y,3.2),orn,S*0.26);FK.ell(g,I(2.0,Y,3.2),S*0.16,S*0.12,cy);
    const t=I(X,Y,h);FK.box(g,I,X-0.4,X+0.4,Y-0.4,Y+0.4,h,h+0.3,'#c4cfda',hull,hullD);FK.ell(g,I(X,Y,h+0.5),S*0.1,S*0.1,'#ff4040');FB.glow(g,I(X,Y,h+0.5),S*0.7,'rgba(255,60,60,.5)');}});
  items.sort((a,b)=>a.k-b.k);items.forEach(it=>it.f());
};
const FT_ALIAS={unthemed:'standard',retro:'retro_future',retrofuture:'retro_future',tomorrowland:'retro_future',carousel:'retro_future',fort:'caribbean',pirate:'caribbean',polynesian:'tiki'};
const FT_ORDER=["standard","americana","tiki","retro_future","caribbean","medieval","gothic","western","frontier","jungle","midway","bavarian","alps","fiesta","nordic","space"];
const FT_INFO={
  standard:{land:'Unthemed (tiers 0–2)',title:'The Grand Theater',desc:'Classic playhouse as one solid volume: stucco house with a taller stage house behind, land-colour pilaster fins, poster bays either side of a recessed entrance, a curtain-and-masks proscenium panel above, a bulb marquee and a vertical blade sign.',ground:'#9aa6b8'},
  americana:{land:'Americana',title:'The Rialto Playhouse (1930s Victorian)',desc:'Victorian-revival playhouse dressed for the 1930s: red brick with cream terracotta, arched windows, a slate mansard with iron cresting, a bulb marquee, a vertical neon blade sign and a tall brick fly-loft behind.',ground:'#b9a58a'},
  tiki:{land:'Tiki',title:'The Enchanted Tiki Hale',desc:'Enchanted-Tiki-Room-style show hall: a two-tier thatched roof with a carved gable face, towering totem posts with spread-wing finials, painted bird murals on bamboo walls, torches and palms.',ground:'#4e8a58'},
  retro_future:{land:'Retro-Future',title:'The Carousel of Progress',desc:'A single sleek white drum in the Tomorrowland style: ribbon glazing lit by a neon line, a slot entrance under a swept canopy, a glazed shallow dome with the looping-arrows emblem, two tall swept fins and an orbit-ring mast.',ground:'#8fa8c6'},
  caribbean:{land:'Caribbean',title:'Fuerte San Teatro (star fort)',desc:'Spanish colonial star fort: four pointed bastions with sentry boxes, coral-stone curtain walls with cannons, a carved baroque gate and a tile-roofed playhouse rising inside the walls.',ground:'#e8d3a0'}
};
FT_INFO.medieval={land:'Medieval',title:'The Royal Tilt-Yard',desc:'A jousting tournament ring: raked sand lists inside a timber fence, a striped tilt barrier with painted shields, two canopied grandstands, heraldic pavilions and swallowtail banners.',ground:'#7f9a5a'};
FT_INFO.gothic={land:'Gothic',title:'The Hollow Crypt',desc:'A long rectangular crypt with a gable roof: weathered stone, buttresses with pinnacles, glowing lancet windows, a pointed-arch portal under a rose window, and crooked gravestones.',ground:'#5b6670'};
FT_INFO.western={land:'Western',title:'The High Pines Lumber Mill',desc:'A big weathered sawmill: board-and-batten hall under a tin gable roof, a brick stack, a glowing teepee burner and a saw-blade emblem.',ground:'#c9a066'};
FT_INFO.frontier={land:'Frontier',title:'The Millrace Grist Mill',desc:'A big frontier gristmill: stone base, red clapboard, a hoist beam at the gable, a large waterwheel and a tail-race stream with millstones and grain sacks.',ground:'#8fae62'};
['fiesta','space','nordic_back','nordic_front','jungle','midway','bavarian','alps','medieval','gothic','western','frontier','retro_future','caribbean'].forEach(t=>{const f=FT_SKIN[t];FT_SKIN[t]=(g,I,S,o)=>f(g,(x,y,z)=>I(x*1.3,y*1.3,z*1.3),S*1.3,o);});
FT_INFO.jungle={land:'Jungle',title:'The Temple of the Feathered Serpent',desc:'A Mayan step-pyramid: two terraced tiers of mossy carved limestone with stepped-fret friezes, stairs on two sides lit by braziers, a columned temple with a lattice roof comb, palms, vines and jungle growth.',ground:'#4e8a4a'};
FT_INFO.midway={land:'Classic Midway',title:'The Grand Midway Tent',desc:'A big rectangular striped carnival tent: red-and-cream walls with a scalloped valance, a peaked hip roof in matching stripes, bulb-lined eaves, a gold-trimmed curtained entrance, ridge flags, guy ropes and a little ticket stand.',ground:'#d9b45a'};
FT_INFO.bavarian={land:'Bavarian',title:'The Hofgarten Music Hall',desc:'A Munich-style beer and music hall: ochre stucco with white-trimmed arched windows, blue-and-white lozenge bands, a steep red tile hip roof, a stepped baroque front gable, a green onion-dome tower, bunting and a maypole.',ground:'#7fa860'};
FT_INFO.alps={land:'Alps',title:'The Snowfield Tilt-Yard',desc:'The tournament ring dressed for the mountains: snow-packed lists inside a frosted timber fence, green-and-white canopied grandstands, alpine pavilions and banners.',ground:'#dfe9f2'};
FT_INFO.fiesta={land:'Fiesta',title:'La Casita Grande',desc:'A large colourful casita: yellow and magenta stucco, a terracotta hip roof with a bell gable, a tiled arcade on turquoise and magenta columns, papel-picado strings, cacti, flower pots and a little fountain.',ground:'#d9a85a'};
FT_INFO.nordic={land:'Nordic',title:'The Dragon Pit (animated)',desc:'The tilt-yard turned dragon-fighting arena: ash-dark ring inside a black timber palisade with torches, stands and pavilions, and a live dragon that prowls the pit, flaps its wings and breathes fire every few seconds.',ground:'#7e8a96'};
FT_INFO.space={land:'Space',title:'The Orbital Docking Bay',desc:'A giant hangar docking bay: panelled steel hull with hazard-striped bay door glowing cyan around a docked shuttle, a lit roof band, radar dish, fuel tanks and a gantry with a swing arm.',ground:'#58667a'};
const FT_SCALE=1.4;
function theaterResolve(theme,tier){let t=FT_ALIAS[theme]||theme||'standard';if(!FT_SKIN[t])t='standard';if(tier!=null&&tier<3)t='standard';return t;}
function theaterSprite(R,theme,accent,scale){const C=theaterSprite._c=theaterSprite._c||{};const sc=scale||Math.max(1,Math.min(2,(typeof devicePixelRatio==='number'?devicePixelRatio:1))),key=[R,theme,accent,sc].join('|');if(C[key])return C[key];
  const W=Math.ceil(2.0*R),H=Math.ceil(2.05*R),oy=Math.ceil(1.62*R),cv=document.createElement('canvas');cv.width=Math.ceil(W*sc);cv.height=Math.ceil(H*sc);const g=cv.getContext('2d');g.scale(sc,sc);const S=R*0.08*FT_SCALE,cx=W/2,I=(X,Y,Z)=>[cx+(X-Y)*0.7*S,oy+(X+Y)*0.35*S-Z*S];
  FT_SKIN[theme](g,I,S,{A:accent||'#d9342b'});return C[key]={canvas:cv,ox:W/2,oy,w:W,h:H};}
function drawTheater(ctx,cx,cy,R,o){o=o||{};const t=theaterResolve(o.theme||o.themeId,o.rideThemeTier!=null?o.rideThemeTier:o.tier),ac=o.accent||'#d9342b';
  if(t==='nordic'){const b=theaterSprite(R,'nordic_back',ac,o.scale),f=theaterSprite(R,'nordic_front',ac,o.scale),S=R*0.08*FT_SCALE,tt=o.t!=null?o.t:performance.now()/1000;ctx.drawImage(b.canvas,cx-b.ox,cy-b.oy,b.w,b.h);nordicDragon(ctx,(X,Y,Z)=>[cx+(X-Y)*0.7*S,cy+(X+Y)*0.35*S-Z*S],S,tt);ctx.drawImage(f.canvas,cx-f.ox,cy-f.oy,f.w,f.h);return;}
  const s=theaterSprite(R,t,ac,o.scale);ctx.drawImage(s.canvas,cx-s.ox,cy-s.oy,s.w,s.h);}
function theaterFootprint(R){const S=R*0.08*FT_SCALE,P=(X,Y)=>[(X-Y)*0.7*S,(X+Y)*0.35*S],c=[];for(let Y=-3.4;Y<=3.6;Y+=1.7)[-3.6,-1.2,1.2,3.6].forEach(X=>{const p=P(X,Y);c.push({x:p[0],y:p[1],r:2.2*S});});return c;}
const $=id=>document.getElementById(id);let DR=100;
window.drawTheater = drawTheater;
window.theaterFootprint = theaterFootprint;
return { draw: drawTheater, footprint: theaterFootprint };
})();
