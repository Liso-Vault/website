import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

const SQRT1_2 = Math.SQRT1_2;

/**
 * Exact 17x17 Liso diamond-labyrinth geometry mapped into 3D local coordinates
 * (normalized to radius ~1 inside [-0.52, +0.52] unrotated square, rotated 45deg).
 */
function diamondPoint(u, v, scale) {
  const un = (u / 8.5) * scale;
  const vn = (v / 8.5) * scale;
  return {
    x: (un - vn) * SQRT1_2,
    y: (un + vn) * SQRT1_2,
  };
}

function buildRoundedRectPoints(half, radius, stepsPerCorner = 5) {
  const pts = [];
  const corners = [
    { cx: -half + radius, cy: -half + radius, start: Math.PI, end: Math.PI * 1.5 },
    { cx: half - radius, cy: -half + radius, start: Math.PI * 1.5, end: Math.PI * 2 },
    { cx: half - radius, cy: half - radius, start: 0, end: Math.PI * 0.5 },
    { cx: -half + radius, cy: half - radius, start: Math.PI * 0.5, end: Math.PI },
  ];
  for (const c of corners) {
    for (let i = 0; i <= stepsPerCorner; i++) {
      const a = c.start + ((c.end - c.start) * i) / stepsPerCorner;
      pts.push({ u: c.cx + Math.cos(a) * radius, v: c.cy + Math.sin(a) * radius });
    }
  }
  return pts;
}

const LOGO_SCALE = 0.52;

// Outer rounded square (CCW) and inner cutout (CW for even-odd fill)
const OUTER_RING_2D = buildRoundedRectPoints(8.5, 2.05, 6).map((p) =>
  diamondPoint(p.u, p.v, LOGO_SCALE)
);

const INNER_HOLE_2D = [
  { u: -6.5, v: -6.5 },
  { u: -6.5, v: 6.5 },
  { u: 6.5, v: 6.5 },
  { u: 6.5, v: -6.5 },
].map((p) => diamondPoint(p.u, p.v, LOGO_SCALE));

// Single seamless 12-vertex polygon for the internal H-labyrinth (zero internal seams)
const LABYRINTH_CORE_2D = [
  { u: -3.5, v: -6.55 },
  { u: -1.5, v: -6.55 },
  { u: -1.5, v: -1.35 },
  { u: 1.5, v: -1.35 },
  { u: 1.5, v: -3.5 },
  { u: 3.5, v: -3.5 },
  { u: 3.5, v: 6.55 },
  { u: 1.5, v: 6.55 },
  { u: 1.5, v: 1.35 },
  { u: -1.5, v: 1.35 },
  { u: -1.5, v: 3.5 },
  { u: -3.5, v: 3.5 },
].map((p) => diamondPoint(p.u, p.v, LOGO_SCALE));

// Deterministic geodesic lattice nodes on the crystal shell
function buildSphereLattice() {
  const nodes = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const count = 42;
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    nodes.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
    });
  }
  return nodes;
}

const LATTICE_NODES = buildSphereLattice();

function rotate3D(x, y, z, rx, ry, rz) {
  // Rotate around Y
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;

  // Rotate around X
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;

  // Rotate around Z
  if (rz) {
    const cz = Math.cos(rz);
    const sz = Math.sin(rz);
    return {
      x: x1 * cz - y2 * sz,
      y: x1 * sz + y2 * cz,
      z: z2,
    };
  }
  return { x: x1, y: y2, z: z2 };
}

function projectPoint(p, cx, cy, radius, fov = 3.6) {
  const perspective = fov / (fov - p.z);
  return {
    x: cx + p.x * radius * perspective,
    y: cy + p.y * radius * perspective,
    z: p.z,
    scale: perspective,
  };
}

function traceProjectedPoly(ctx, pts2d, zOffset, rx, ry, rz, cx, cy, radius) {
  for (let i = 0; i < pts2d.length; i++) {
    const rot = rotate3D(pts2d[i].x, pts2d[i].y, zOffset, rx, ry, rz);
    const proj = projectPoint(rot, cx, cy, radius);
    if (i === 0) ctx.moveTo(proj.x, proj.y);
    else ctx.lineTo(proj.x, proj.y);
  }
  ctx.closePath();
}

export default function LisoVaultOrb() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  // Mutable animation state stored in ref for zero-jank 60fps loop
  const stateRef = useRef({
    dark: true,
    unlocked: false,
    // Target and current pointer-driven / drag angles
    rotX: -0.14,
    rotY: 0.24,
    velX: 0,
    velY: 0,
    hoverX: 0,
    hoverY: 0,
    isHovering: false,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragDistance: 0,
    // Pulse & dial burst on click
    pulse: 0, // 0..1 shockwave
    dialBoost: 0,
    ringExpand: 0, // smoothly lerps 0 -> 1 when unlocked
    dialAngle: 0,
    reducedMotion: false,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    stateRef.current.dark = !mounted || resolvedTheme !== "light";
  }, [resolvedTheme, mounted]);

  useEffect(() => {
    stateRef.current.unlocked = unlocked;
  }, [unlocked]);

  const triggerSealToggle = () => {
    const s = stateRef.current;
    s.pulse = 1;
    s.dialBoost = 1;
    setUnlocked((prev) => !prev);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    stateRef.current.reducedMotion = mq.matches;
    const onMqChange = (e) => {
      stateRef.current.reducedMotion = e.matches;
    };
    mq.addEventListener?.("change", onMqChange);

    let width = 480;
    let height = 460;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(280, Math.round(rect.width));
      height = Math.max(280, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const drawRingHalf = (
      ringRadius,
      tiltX,
      tiltY,
      spin,
      cx,
      cy,
      orbR,
      frontPass,
      strokeStyle,
      lineWidth,
      withTicks,
      packetCount,
      dark,
      unlockedAmt
    ) => {
      const segs = 96;
      ctx.save();
      ctx.lineWidth = lineWidth;

      // Draw continuous arc segments filtered by front/back Z
      ctx.beginPath();
      let drawing = false;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2 + spin;
        const lx = Math.cos(a) * ringRadius;
        const lz = Math.sin(a) * ringRadius;
        const p = rotate3D(lx, 0, lz, tiltX, tiltY, 0);
        const isFront = p.z >= 0;
        if (isFront === frontPass) {
          const proj = projectPoint(p, cx, cy, orbR);
          if (!drawing) {
            ctx.moveTo(proj.x, proj.y);
            drawing = true;
          } else {
            ctx.lineTo(proj.x, proj.y);
          }
        } else {
          drawing = false;
        }
      }
      ctx.strokeStyle = strokeStyle;
      ctx.stroke();

      // Precision vault-dial tick marks
      if (withTicks) {
        const ticks = 72;
        for (let i = 0; i < ticks; i++) {
          const a = (i / ticks) * Math.PI * 2 + spin;
          const isMajor = i % 9 === 0;
          const rIn = ringRadius - (isMajor ? 0.055 : 0.028);
          const rOut = ringRadius + (isMajor ? 0.025 : 0.012);
          const pIn = rotate3D(Math.cos(a) * rIn, 0, Math.sin(a) * rIn, tiltX, tiltY, 0);
          const pOut = rotate3D(Math.cos(a) * rOut, 0, Math.sin(a) * rOut, tiltX, tiltY, 0);
          if ((pIn.z >= 0) !== frontPass) continue;

          const aProj = projectPoint(pIn, cx, cy, orbR);
          const bProj = projectPoint(pOut, cx, cy, orbR);
          const depthAlpha = frontPass ? 0.42 + pIn.z * 0.4 : 0.14;

          ctx.beginPath();
          ctx.moveTo(aProj.x, aProj.y);
          ctx.lineTo(bProj.x, bProj.y);
          ctx.lineWidth = isMajor ? 1.5 : 0.9;
          ctx.strokeStyle = dark
            ? isMajor
              ? `rgba(2, 242, 151, ${depthAlpha})`
              : `rgba(210, 245, 230, ${depthAlpha * 0.55})`
            : isMajor
              ? `rgba(0, 164, 101, ${depthAlpha})`
              : `rgba(20, 42, 34, ${depthAlpha * 0.4})`;
          ctx.stroke();
        }
      }

      // Orbiting luminous sync packets
      if (packetCount > 0) {
        for (let k = 0; k < packetCount; k++) {
          const baseAngle = spin * (1.8 + unlockedAmt * 0.9) + (k * Math.PI * 2) / packetCount;
          const trailSteps = 12;
          for (let t = trailSteps; t >= 0; t--) {
            const a = baseAngle - t * 0.045;
            const p = rotate3D(Math.cos(a) * ringRadius, 0, Math.sin(a) * ringRadius, tiltX, tiltY, 0);
            if ((p.z >= 0) !== frontPass) continue;
            const proj = projectPoint(p, cx, cy, orbR);
            const frac = 1 - t / trailSteps;
            const dotR = (t === 0 ? 3.2 : 1.7 * frac) * proj.scale;
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, dotR, 0, Math.PI * 2);
            const alpha = frac * (frontPass ? 0.92 : 0.32);
            ctx.fillStyle = dark
              ? t === 0
                ? `rgba(0, 255, 213, ${alpha})`
                : `rgba(2, 242, 151, ${alpha * 0.65})`
              : t === 0
                ? `rgba(0, 164, 101, ${alpha})`
                : `rgba(0, 171, 105, ${alpha * 0.55})`;
            ctx.fill();
          }
        }
      }

      ctx.restore();
    };

    const drawCoreMark = (rx, ry, rz, cx, cy, orbR, dark, timeSec, unlockedAmt, pulse) => {
      // Extruded 3D crystal slices from back (-depth) to front (+depth)
      const depth = 0.075;
      const slices = 9;

      // Determine front/back ordering based on Z orientation so extrusion always layers back-to-front
      const normalZ = rotate3D(0, 0, 1, rx, ry, rz).z;
      const flip = normalZ < 0;

      for (let i = 0; i <= slices; i++) {
        const t = i / slices; // 0 = deepest back, 1 = front crystal face
        const z = flip ? depth - t * depth * 2 : -depth + t * depth * 2;
        const isFrontFace = i === slices;

        ctx.save();
        ctx.beginPath();
        traceProjectedPoly(ctx, OUTER_RING_2D, z, rx, ry, rz, cx, cy, orbR);
        traceProjectedPoly(ctx, INNER_HOLE_2D, z, rx, ry, rz, cx, cy, orbR);

        if (isFrontFace) {
          // Brand emerald gradient across the rotated diamond
          const g = ctx.createLinearGradient(
            cx - orbR * 0.45,
            cy - orbR * 0.55,
            cx + orbR * 0.45,
            cy + orbR * 0.55
          );
          if (dark) {
            g.addColorStop(0, "#02F297");
            g.addColorStop(0.55, "#00D68F");
            g.addColorStop(1, "#00FFD5");
          } else {
            g.addColorStop(0, "#00995D");
            g.addColorStop(0.55, "#00B874");
            g.addColorStop(1, "#00D6A8");
          }
          ctx.fillStyle = g;
          ctx.shadowColor = dark
            ? `rgba(2, 242, 151, ${0.42 + unlockedAmt * 0.25 + pulse * 0.3})`
            : `rgba(0, 164, 101, ${0.28 + unlockedAmt * 0.16})`;
          ctx.shadowBlur = (dark ? 22 : 14) + pulse * 14;
          ctx.fill("evenodd");

          // Subtle specular sheen sweep across outer diamond crystal
          ctx.shadowBlur = 0;
          const sheenOffset = Math.sin(timeSec * 0.9 + ry * 2.2) * orbR * 0.45;
          const sheen = ctx.createLinearGradient(
            cx + sheenOffset - orbR * 0.3,
            cy - orbR * 0.45,
            cx + sheenOffset + orbR * 0.3,
            cy + orbR * 0.45
          );
          sheen.addColorStop(0, "rgba(255,255,255,0)");
          sheen.addColorStop(0.5, dark ? "rgba(255,255,255,0.24)" : "rgba(255,255,255,0.34)");
          sheen.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = sheen;
          ctx.fill("evenodd");
        } else {
          // Crystal extrusion depth walls
          const shade = 0.16 + t * 0.42;
          ctx.fillStyle = dark
            ? `rgba(0, ${Math.round(90 + t * 115)}, ${Math.round(72 + t * 88)}, ${shade})`
            : `rgba(0, ${Math.round(115 + t * 70)}, ${Math.round(78 + t * 55)}, ${shade * 0.85})`;
          ctx.fill("evenodd");
        }
        ctx.restore();

        // Draw the unified 12-vertex internal labyrinth core at the same z-slice
        ctx.save();
        ctx.beginPath();
        traceProjectedPoly(ctx, LABYRINTH_CORE_2D, z, rx, ry, rz, cx, cy, orbR);
        if (isFrontFace) {
          const g = ctx.createLinearGradient(
            cx - orbR * 0.45,
            cy - orbR * 0.55,
            cx + orbR * 0.45,
            cy + orbR * 0.55
          );
          if (dark) {
            g.addColorStop(0, "#02F297");
            g.addColorStop(0.55, "#00D68F");
            g.addColorStop(1, "#00FFD5");
          } else {
            g.addColorStop(0, "#00995D");
            g.addColorStop(0.55, "#00B874");
            g.addColorStop(1, "#00D6A8");
          }
          ctx.fillStyle = g;
          ctx.fill();

          // Matching specular sheen sweep across the inner labyrinth
          const sheenOffset = Math.sin(timeSec * 0.9 + ry * 2.2) * orbR * 0.45;
          const sheen = ctx.createLinearGradient(
            cx + sheenOffset - orbR * 0.3,
            cy - orbR * 0.45,
            cx + sheenOffset + orbR * 0.3,
            cy + orbR * 0.45
          );
          sheen.addColorStop(0, "rgba(255,255,255,0)");
          sheen.addColorStop(0.5, dark ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.38)");
          sheen.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = sheen;
          ctx.fill();

          // Crisp crystal rim edges on both outer frame and inner labyrinth
          ctx.strokeStyle = dark ? "rgba(220, 255, 244, 0.35)" : "rgba(255, 255, 255, 0.55)";
          ctx.lineWidth = 0.9;
          ctx.stroke();

          ctx.beginPath();
          traceProjectedPoly(ctx, OUTER_RING_2D, z, rx, ry, rz, cx, cy, orbR);
          ctx.strokeStyle = dark ? "rgba(220, 255, 244, 0.45)" : "rgba(255, 255, 255, 0.68)";
          ctx.lineWidth = 1.1;
          ctx.stroke();
        } else {
          const shade = 0.16 + t * 0.42;
          ctx.fillStyle = dark
            ? `rgba(0, ${Math.round(90 + t * 115)}, ${Math.round(72 + t * 88)}, ${shade})`
            : `rgba(0, ${Math.round(115 + t * 70)}, ${Math.round(78 + t * 55)}, ${shade * 0.85})`;
          ctx.fill();
        }
        ctx.restore();
      }
    };

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const timeSec = now * 0.001;
      const s = stateRef.current;
      const dark = s.dark;

      // Update spring physics & animations
      if (!s.reducedMotion) {
        const targetExpand = s.unlocked ? 1 : 0;
        s.ringExpand += (targetExpand - s.ringExpand) * Math.min(1, dt * 4.5);
        s.pulse = Math.max(0, s.pulse - dt * 1.35);
        s.dialBoost = Math.max(0, s.dialBoost - dt * 1.4);
        s.dialAngle += dt * (0.16 + s.ringExpand * 0.22 + s.dialBoost * 3.8);

        if (!s.isDragging) {
          // Gentle inertia + return toward subtle hover tilt & breathing drift
          const idleX = -0.14 + Math.sin(timeSec * 0.55) * 0.09;
          const idleY = 0.24 + Math.cos(timeSec * 0.42) * 0.16;
          const targetX = s.isHovering ? s.hoverY * 0.45 : idleX;
          const targetY = s.isHovering ? s.hoverX * 0.55 : idleY;

          s.rotX += s.velX;
          s.rotY += s.velY;
          s.velX *= Math.pow(0.08, dt);
          s.velY *= Math.pow(0.08, dt);

          // Soft spring back toward hover/idle when inertia settles
          const settle = Math.min(1, dt * 1.8);
          s.rotX += (targetX - s.rotX) * settle;
          s.rotY += (targetY - s.rotY) * settle;
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const orbR = Math.min(width, height) * 0.37;

      // 1. Studio ambient bloom / caustic floor shadow
      const bloomR = orbR * (1.42 + s.ringExpand * 0.08 + s.pulse * 0.14);
      const bloom = ctx.createRadialGradient(cx, cy, orbR * 0.15, cx, cy, bloomR);
      if (dark) {
        bloom.addColorStop(0, `rgba(0, 212, 146, ${0.18 + s.ringExpand * 0.08 + s.pulse * 0.12})`);
        bloom.addColorStop(0.5, `rgba(0, 164, 101, ${0.07 + s.ringExpand * 0.04})`);
        bloom.addColorStop(1, "rgba(0, 164, 101, 0)");
      } else {
        bloom.addColorStop(0, `rgba(2, 242, 151, ${0.22 + s.ringExpand * 0.08 + s.pulse * 0.12})`);
        bloom.addColorStop(0.52, `rgba(0, 171, 105, ${0.08 + s.ringExpand * 0.03})`);
        bloom.addColorStop(1, "rgba(0, 171, 105, 0)");
      }
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(cx, cy, bloomR, 0, Math.PI * 2);
      ctx.fill();

      // Floor caustic shadow beneath orb
      const shadowY = cy + orbR * 1.08;
      const shadowGrad = ctx.createRadialGradient(cx, shadowY, 4, cx, shadowY, orbR * 0.82);
      if (dark) {
        shadowGrad.addColorStop(0, "rgba(0, 255, 213, 0.14)");
        shadowGrad.addColorStop(0.45, "rgba(0, 0, 0, 0.5)");
        shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        shadowGrad.addColorStop(0, "rgba(0, 164, 101, 0.2)");
        shadowGrad.addColorStop(0.48, "rgba(18, 36, 28, 0.12)");
        shadowGrad.addColorStop(1, "rgba(18, 36, 28, 0)");
      }
      ctx.save();
      ctx.translate(cx, shadowY);
      ctx.scale(1, 0.22);
      ctx.beginPath();
      ctx.arc(0, 0, orbR * 0.82, 0, Math.PI * 2);
      ctx.fillStyle = shadowGrad;
      ctx.fill();
      ctx.restore();

      const expand = s.ringExpand * 0.09;
      const ring1TiltX = 0.42 + s.rotX * 0.85;
      const ring1TiltY = s.rotY * 0.85;
      const ring2TiltX = -0.68 + s.rotX * 0.7;
      const ring2TiltY = 0.52 + s.rotY * 0.7;
      const ring3TiltX = 1.08 + s.rotX * 0.55;
      const ring3TiltY = -0.78 + s.rotY * 0.55;

      // 2. Back-hemisphere orbital rings (behind the glass orb & core)
      drawRingHalf(
        1.14 + expand,
        ring1TiltX,
        ring1TiltY,
        s.dialAngle,
        cx,
        cy,
        orbR,
        false,
        dark ? "rgba(2, 242, 151, 0.16)" : "rgba(0, 164, 101, 0.16)",
        1.1,
        true,
        0,
        dark,
        s.ringExpand
      );
      drawRingHalf(
        0.92 + expand * 0.8,
        ring2TiltX,
        ring2TiltY,
        -s.dialAngle * 1.15,
        cx,
        cy,
        orbR,
        false,
        dark ? "rgba(0, 255, 213, 0.14)" : "rgba(0, 164, 101, 0.16)",
        1,
        false,
        2,
        dark,
        s.ringExpand
      );
      drawRingHalf(
        1.27 + expand * 1.1,
        ring3TiltX,
        ring3TiltY,
        s.dialAngle * 0.65,
        cx,
        cy,
        orbR,
        false,
        dark ? "rgba(255, 255, 255, 0.08)" : "rgba(20, 40, 32, 0.09)",
        0.9,
        false,
        1,
        dark,
        s.ringExpand
      );

      // 3. Optical Glass Sphere Body
      const sphereGrad = ctx.createRadialGradient(
        cx - orbR * 0.32,
        cy - orbR * 0.34,
        orbR * 0.08,
        cx,
        cy,
        orbR
      );
      if (dark) {
        sphereGrad.addColorStop(0, "rgba(38, 56, 48, 0.68)");
        sphereGrad.addColorStop(0.55, "rgba(18, 22, 20, 0.88)");
        sphereGrad.addColorStop(0.86, "rgba(10, 16, 14, 0.94)");
        sphereGrad.addColorStop(1, "rgba(2, 242, 151, 0.26)");
      } else {
        sphereGrad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
        sphereGrad.addColorStop(0.55, "rgba(238, 247, 243, 0.86)");
        sphereGrad.addColorStop(0.86, "rgba(216, 238, 229, 0.82)");
        sphereGrad.addColorStop(1, "rgba(0, 164, 101, 0.24)");
      }
      ctx.beginPath();
      ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Subtle back-side geodesic lattice vertices inside glass
      for (const n of LATTICE_NODES) {
        const rot = rotate3D(n.x * 0.96, n.y * 0.96, n.z * 0.96, s.rotX * 0.8, s.rotY * 0.8 + timeSec * 0.08, 0);
        if (rot.z >= 0) continue;
        const proj = projectPoint(rot, cx, cy, orbR);
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, 1.15, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "rgba(2, 242, 151, 0.14)" : "rgba(0, 164, 101, 0.15)";
        ctx.fill();
      }

      // 4. Suspended 3D Extruded Liso Diamond-Labyrinth Core
      const floatY = s.reducedMotion ? 0 : Math.sin(timeSec * 1.4) * 4;
      const coreScale = orbR * (1 + s.ringExpand * 0.045 + Math.sin(s.pulse * Math.PI) * 0.05);
      drawCoreMark(
        s.rotX,
        s.rotY,
        Math.sin(timeSec * 0.4) * 0.04,
        cx,
        cy + floatY,
        coreScale,
        dark,
        timeSec,
        s.ringExpand,
        s.pulse
      );

      // 5. Front-side geodesic lattice vertices + Fresnel Glass Shell + Specular Reflections
      for (const n of LATTICE_NODES) {
        const rot = rotate3D(n.x * 0.96, n.y * 0.96, n.z * 0.96, s.rotX * 0.8, s.rotY * 0.8 + timeSec * 0.08, 0);
        if (rot.z < 0) continue;
        const proj = projectPoint(rot, cx, cy, orbR);
        const alpha = 0.1 + rot.z * 0.28;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, 1.3 * proj.scale, 0, Math.PI * 2);
        ctx.fillStyle = dark ? `rgba(2, 242, 151, ${alpha})` : `rgba(0, 164, 101, ${alpha * 0.9})`;
        ctx.fill();
      }

      // Glass sphere Fresnel edge ring
      ctx.beginPath();
      ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
      const rimGrad = ctx.createLinearGradient(cx - orbR, cy - orbR, cx + orbR, cy + orbR);
      if (dark) {
        rimGrad.addColorStop(0, "rgba(255, 255, 255, 0.34)");
        rimGrad.addColorStop(0.45, "rgba(2, 242, 151, 0.24)");
        rimGrad.addColorStop(1, "rgba(0, 255, 213, 0.42)");
      } else {
        rimGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        rimGrad.addColorStop(0.5, "rgba(0, 164, 101, 0.25)");
        rimGrad.addColorStop(1, "rgba(0, 171, 105, 0.4)");
      }
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Upper-left studio optical glass reflection arc
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, orbR - 2, 0, Math.PI * 2);
      ctx.clip();

      const glossGrad = ctx.createRadialGradient(
        cx - orbR * 0.42,
        cy - orbR * 0.48,
        orbR * 0.02,
        cx - orbR * 0.32,
        cy - orbR * 0.36,
        orbR * 0.65
      );
      glossGrad.addColorStop(0, dark ? "rgba(255, 255, 255, 0.22)" : "rgba(255, 255, 255, 0.85)");
      glossGrad.addColorStop(0.45, dark ? "rgba(255, 255, 255, 0.04)" : "rgba(255, 255, 255, 0.22)");
      glossGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glossGrad;
      ctx.fillRect(cx - orbR, cy - orbR, orbR * 2, orbR * 2);

      // Subtle emerald internal bounce along lower-right rim
      const bounceGrad = ctx.createRadialGradient(
        cx + orbR * 0.42,
        cy + orbR * 0.48,
        orbR * 0.04,
        cx + orbR * 0.32,
        cy + orbR * 0.38,
        orbR * 0.7
      );
      bounceGrad.addColorStop(0, dark ? "rgba(0, 255, 213, 0.22)" : "rgba(2, 242, 151, 0.24)");
      bounceGrad.addColorStop(1, "rgba(0, 255, 213, 0)");
      ctx.fillStyle = bounceGrad;
      ctx.fillRect(cx - orbR, cy - orbR, orbR * 2, orbR * 2);
      ctx.restore();

      // 6. Click shockwave pulse ring
      if (s.pulse > 0.01) {
        const waveR = orbR * (0.65 + (1 - s.pulse) * 0.85);
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.strokeStyle = dark
          ? `rgba(0, 255, 213, ${s.pulse * 0.65})`
          : `rgba(0, 164, 101, ${s.pulse * 0.55})`;
        ctx.lineWidth = 2.2 * s.pulse;
        ctx.stroke();
      }

      // 7. Front-hemisphere orbital rings (wrapping in FRONT of the glass sphere)
      drawRingHalf(
        1.14 + expand,
        ring1TiltX,
        ring1TiltY,
        s.dialAngle,
        cx,
        cy,
        orbR,
        true,
        dark ? "rgba(2, 242, 151, 0.48)" : "rgba(0, 164, 101, 0.46)",
        1.3,
        true,
        0,
        dark,
        s.ringExpand
      );
      drawRingHalf(
        0.92 + expand * 0.8,
        ring2TiltX,
        ring2TiltY,
        -s.dialAngle * 1.15,
        cx,
        cy,
        orbR,
        true,
        dark ? "rgba(0, 255, 213, 0.36)" : "rgba(0, 164, 101, 0.38)",
        1.15,
        false,
        2,
        dark,
        s.ringExpand
      );
      drawRingHalf(
        1.27 + expand * 1.1,
        ring3TiltX,
        ring3TiltY,
        s.dialAngle * 0.65,
        cx,
        cy,
        orbR,
        true,
        dark ? "rgba(255, 255, 255, 0.2)" : "rgba(20, 40, 32, 0.2)",
        1,
        false,
        1,
        dark,
        s.ringExpand
      );

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mq.removeEventListener?.("change", onMqChange);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (e.pointerType === "touch") return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = stateRef.current;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    s.hoverX = nx;
    s.hoverY = ny;

    if (s.isDragging) {
      const dx = e.clientX - s.dragStartX;
      const dy = e.clientY - s.dragStartY;
      s.dragDistance += Math.hypot(dx, dy);
      s.dragStartX = e.clientX;
      s.dragStartY = e.clientY;
      s.rotY += dx * 0.011;
      s.rotX = Math.max(-1.25, Math.min(1.25, s.rotX + dy * 0.011));
      s.velY = dx * 0.004;
      s.velX = dy * 0.004;
    }
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === "touch") return;
    const s = stateRef.current;
    s.isDragging = true;
    s.suppressClick = false;
    s.dragStartX = e.clientX;
    s.dragStartY = e.clientY;
    s.dragDistance = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = (e) => {
    if (e.pointerType === "touch") return;
    const s = stateRef.current;
    if (s.isDragging && s.dragDistance >= 7) {
      s.suppressClick = true;
    }
    s.isDragging = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleClick = () => {
    const s = stateRef.current;
    if (s.suppressClick) {
      s.suppressClick = false;
      return;
    }
    triggerSealToggle();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerSealToggle();
    }
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-pressed={unlocked}
        aria-label={
          unlocked
            ? "Liso cryptographic vault orb — unlocked realtime sync state. Click to seal vault or drag to rotate."
            : "Liso cryptographic vault orb — zero-knowledge sealed state. Click to simulate unlock pulse or drag to rotate."
        }
        onPointerEnter={(e) => {
          if (e.pointerType === "touch") return;
          stateRef.current.isHovering = true;
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "touch") return;
          stateRef.current.isHovering = false;
          stateRef.current.isDragging = false;
        }}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="w-full max-w-[490px] aspect-square md:cursor-grab md:active:cursor-grabbing touch-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02F297] rounded-full"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>

      {/* Subtle status & interaction cue */}
      <div className="-mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
        <button
          type="button"
          onClick={triggerSealToggle}
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] text-[#141414] dark:text-[#E8F5EE] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              unlocked
                ? "bg-[#00FFD5] shadow-[0_0_8px_#00FFD5]"
                : "bg-[#00A465] dark:bg-[#02F297]"
            }`}
            aria-hidden="true"
          />
          <span className="font-medium">
            {unlocked ? "Key unlocked · realtime sync" : "Zero-knowledge vault sealed"}
          </span>
        </button>
        <span className="hidden md:inline text-[#6B7670] dark:text-[#7D8782]">
          Drag to inspect · Click to pulse
        </span>
        <span className="md:hidden text-[#6B7670] dark:text-[#7D8782]">
          Tap to pulse
        </span>
      </div>
    </div>
  );
}
