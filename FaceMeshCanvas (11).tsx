import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Landmark group definitions with colors adapted to the site's palette
const GROUPS: Record<string, { color: string; wire: string; points: number[] }> = {
  'Face Oval':     { color: '#3b82f6', wire: '#2563eb', points: [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109] },
  'Right Eye':     { color: '#06b6d4', wire: '#0891b2', points: [33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246] },
  'Left Eye':      { color: '#0891b2', wire: '#0e7490', points: [362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398] },
  'Right Eyebrow': { color: '#22c55e', wire: '#16a34a', points: [46,53,52,65,55,70,63,105,66,107] },
  'Left Eyebrow':  { color: '#16a34a', wire: '#15803d', points: [276,283,282,295,285,300,293,334,296,336] },
  'Nose Bridge':   { color: '#f59e0b', wire: '#d97706', points: [168,6,197,195,5,4,1,19,94,2,3] },
  'Nose':          { color: '#f59e0b', wire: '#d97706', points: [1,2,4,19,94,3,51,45,44,43,42,41,360,363,440,459,458,457,456,399,412,343,277,355,429,279,358,423,327,326,305,97,98,99,100,47,114,188,122,351] },
  'Upper Lip':     { color: '#ec4899', wire: '#db2777', points: [61,185,40,39,37,0,267,269,270,409,291] },
  'Lower Lip':     { color: '#db2777', wire: '#be185d', points: [146,91,181,84,17,314,405,321,375,291] },
  'Inner Lips':    { color: '#f472b6', wire: '#ec4899', points: [78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95] },
  'Right Iris':    { color: '#8b5cf6', wire: '#7c3aed', points: [468,469,470,471,472] },
  'Left Iris':     { color: '#7c3aed', wire: '#6d28d9', points: [473,474,475,476,477] },
};

const POINT_INFO: Record<string, { group: string }> = {};
Object.entries(GROUPS).forEach(([group, { points }]) => {
  points.forEach(idx => { if (!POINT_INFO[idx]) POINT_INFO[idx] = { group }; });
});

const LANDMARK_NAMES: Record<number, string> = {
  0:'Lip Center Top',1:'Nose Bottom Center',2:'Nose Tip Lower',3:'Chin Above',4:'Nose Apex',
  5:'Nose Bridge Lower',6:'Nose Bridge Mid',7:'Right Eye Lower Inner',8:'Chin Center',
  9:'Forehead Upper Mid',10:'Forehead Top',13:'Inner Lip Upper',14:'Inner Lip Lower',
  17:'Chin-Lip Junction',19:'Nose Dorsum Upper',21:'Right Temporal',33:'Right Eye Outer Corner',
  37:'Upper Lip Right',39:'Upper Lip Right Mid',40:'Upper Lip Right Inner',
  46:'Right Brow Outer',52:'Right Brow Mid',53:'Right Brow Inner-Outer',54:'Right Cheek',
  55:'Right Brow Inner',58:'Right Jaw Lower',61:'Right Mouth Corner',
  133:'Right Eye Inner Corner',152:'Chin Center',168:'Nose Bridge Upper',
  263:'Left Eye Outer Corner',291:'Left Mouth Corner',362:'Left Eye Inner Lower',
  468:'Right Iris Center',473:'Left Iris Center',
};

// Analysis metrics that will cycle during scanning
const ANALYSIS_METRICS = [
  { label: 'Openness', icon: '◎' },
  { label: 'Extraversion', icon: '◇' },
  { label: 'Creativity', icon: '△' },
  { label: 'Loyalty', icon: '□' },
];

function getGroupColor(idx: number) {
  for (const [, { color, points }] of Object.entries(GROUPS)) {
    if (points.includes(idx)) return color;
  }
  return '#94a3b8';
}

function getGroupWire(idx: number) {
  for (const [, { wire, points }] of Object.entries(GROUPS)) {
    if (points.includes(idx)) return wire;
  }
  return '#94a3b8';
}

interface Landmark {
  x: number;
  y: number;
  z?: number;
}

declare global {
  interface Window {
    FaceMesh: any;
    Delaunator: any;
  }
}

const REGION_NAMES = Object.keys(GROUPS);

interface ScanResult {
  metric: string;
  icon: string;
  value: number;
  color: string;
}

const FaceMeshCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const landmarksRef = useRef<Landmark[]>([]);
  const trianglesRef = useRef<number[]>([]);
  const animFrameRef = useRef<number>(0);
  const isHoveringRef = useRef(false);
  const scanLineRef = useRef(0);
  const [status, setStatus] = useState<string>("⟳ INITIALIZING...");
  const [ready, setReady] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [stats, setStats] = useState({ points: 0, tris: 0 });
  const [scanResults, setScanResults] = useState<ScanResult[]>([]);
  const [isScanning, setIsScanning] = useState(true);

  // Generate random scan results
  const generateScanResults = () => {
    const colors = ['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
    const results = ANALYSIS_METRICS.slice(0, 4).map((m, i) => ({
      metric: m.label,
      icon: m.icon,
      value: Math.floor(Math.random() * 30) + 70, // 70-99%
      color: colors[i % colors.length],
    }));
    setScanResults(results);
  };

  function drawWireMesh(highlightIdx = -1, time = 0, scanY = -1) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const landmarks = landmarksRef.current;
    const triangles = trianglesRef.current;
    const W = canvas.width, H = canvas.height;

    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createRadialGradient(W / 2, H * 0.42, 30, W / 2, H * 0.42, H * 0.75);
    bg.addColorStop(0, 'rgba(59,130,246,0.04)');
    bg.addColorStop(1, 'rgba(236,72,153,0.02)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    if (!landmarks.length) return;

    // Compute bounding box and scale
    const padding = 0.12;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    landmarks.forEach(lm => {
      if (lm.x < minX) minX = lm.x;
      if (lm.x > maxX) maxX = lm.x;
      if (lm.y < minY) minY = lm.y;
      if (lm.y > maxY) maxY = lm.y;
    });
    const rangeX = maxX - minX || 1;
    const rangeY = maxY - minY || 1;
    const pts = landmarks.map(lm => {
      const nx = (lm.x - minX) / rangeX;
      const ny = (lm.y - minY) / rangeY;
      return [
        (padding + nx * (1 - 2 * padding)) * W,
        (padding + ny * (1 - 2 * padding)) * H
      ];
    });

    // Ambient animation: determine which region is "active"
    const cycleDuration = 8000; // ms per full cycle
    const regionIdx = Math.floor((time % (cycleDuration * REGION_NAMES.length)) / cycleDuration);
    const regionProgress = (time % cycleDuration) / cycleDuration;
    const activeRegion = REGION_NAMES[regionIdx % REGION_NAMES.length];
    const activePoints = GROUPS[activeRegion]?.points || [];
    // Glow intensity: fade in then fade out
    const glowIntensity = highlightIdx >= 0 ? 0 : Math.sin(regionProgress * Math.PI) * 0.6;

    // Draw scanner line effect when not hovering
    if (scanY >= 0 && highlightIdx < 0) {
      // Scanner line glow
      const scanGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      scanGrad.addColorStop(0, 'rgba(59, 130, 246, 0)');
      scanGrad.addColorStop(0.3, 'rgba(59, 130, 246, 0.1)');
      scanGrad.addColorStop(0.5, 'rgba(59, 130, 246, 0.4)');
      scanGrad.addColorStop(0.7, 'rgba(59, 130, 246, 0.1)');
      scanGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 40, W, 80);

      // Main scanner line
      ctx.beginPath();
      ctx.moveTo(W * 0.1, scanY);
      ctx.lineTo(W * 0.9, scanY);
      const lineGrad = ctx.createLinearGradient(W * 0.1, 0, W * 0.9, 0);
      lineGrad.addColorStop(0, 'rgba(59, 130, 246, 0)');
      lineGrad.addColorStop(0.2, 'rgba(59, 130, 246, 0.8)');
      lineGrad.addColorStop(0.5, 'rgba(139, 92, 246, 1)');
      lineGrad.addColorStop(0.8, 'rgba(236, 72, 153, 0.8)');
      lineGrad.addColorStop(1, 'rgba(236, 72, 153, 0)');
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Scanner edge markers
      ctx.beginPath();
      ctx.moveTo(W * 0.08, scanY - 8);
      ctx.lineTo(W * 0.08, scanY + 8);
      ctx.moveTo(W * 0.92, scanY - 8);
      ctx.lineTo(W * 0.92, scanY + 8);
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Draw soft region glow behind active area
    if (glowIntensity > 0 && activePoints.length > 0 && highlightIdx < 0) {
      let cx = 0, cy = 0, count = 0;
      activePoints.forEach(pi => {
        if (pi < pts.length) { cx += pts[pi][0]; cy += pts[pi][1]; count++; }
      });
      if (count > 0) {
        cx /= count; cy /= count;
        const glowGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 90);
        const gc = GROUPS[activeRegion]?.color || '#3b82f6';
        const r = parseInt(gc.slice(1, 3), 16);
        const g = parseInt(gc.slice(3, 5), 16);
        const b = parseInt(gc.slice(5, 7), 16);
        glowGrad.addColorStop(0, `rgba(${r},${g},${b},${glowIntensity * 0.15})`);
        glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(0, 0, W, H);
      }
    }

    // Draw triangles
    for (let t = 0; t < triangles.length; t += 3) {
      const i0 = triangles[t], i1 = triangles[t + 1], i2 = triangles[t + 2];
      if (i0 >= pts.length || i1 >= pts.length || i2 >= pts.length) continue;
      const [x0, y0] = pts[i0], [x1, y1] = pts[i1], [x2, y2] = pts[i2];
      const isHighlighted = highlightIdx >= 0 && (i0 === highlightIdx || i1 === highlightIdx || i2 === highlightIdx);
      const isActiveRegion = highlightIdx < 0 && (activePoints.includes(i0) || activePoints.includes(i1) || activePoints.includes(i2));
      
      // Check if triangle is near scanner line
      const triCenterY = (y0 + y1 + y2) / 3;
      const isNearScanner = scanY >= 0 && Math.abs(triCenterY - scanY) < 50;

      if (isHighlighted) {
        ctx.beginPath();
        ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.closePath();
        ctx.fillStyle = 'rgba(59,130,246,0.08)';
        ctx.fill();
      }

      const wc = isHighlighted ? 'rgba(59,130,246,0.6)' : getGroupWire(i0);
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.strokeStyle = wc;
      const activeBoost = isActiveRegion ? glowIntensity * 0.6 : 0;
      const scannerBoost = isNearScanner && highlightIdx < 0 ? 0.5 : 0;
      ctx.lineWidth = isHighlighted ? 1.4 : (0.9 + activeBoost + scannerBoost);
      ctx.globalAlpha = isHighlighted ? 1 : (0.9 + activeBoost * 0.15 + scannerBoost * 0.3);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Draw dots
    landmarks.forEach((lm, idx) => {
      const [x, y] = pts[idx];
      const isHov = idx === highlightIdx;
      const col = getGroupColor(idx);
      const isActiveDot = highlightIdx < 0 && activePoints.includes(idx);
      const isNearScanner = scanY >= 0 && Math.abs(y - scanY) < 30 && highlightIdx < 0;

      if (isHov) {
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.strokeStyle = col;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.3;
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = col;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (isNearScanner) {
        // Points near scanner line get highlighted
        const distFromScanner = Math.abs(y - scanY);
        const scanIntensity = 1 - (distFromScanner / 30);
        
        ctx.beginPath();
        ctx.arc(x, y, 5 + scanIntensity * 3, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.2 * scanIntensity;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(x, y, 3.5 + scanIntensity * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = col;
        ctx.shadowBlur = 8 * scanIntensity;
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (isActiveDot && glowIntensity > 0.1) {
        const dotGlow = glowIntensity;
        ctx.beginPath();
        ctx.arc(x, y, 3.5 + dotGlow * 2, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.15 * dotGlow;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = 6 * dotGlow;
        ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        ctx.beginPath();
        ctx.arc(x, y, highlightIdx >= 0 ? 2.2 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = highlightIdx >= 0 ? 0.4 : 1;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    });
  }

  function findNearest(mx: number, my: number) {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return -1;
    const landmarks = landmarksRef.current;
    if (!landmarks.length) return -1;
    const rect = wrap.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const padding = 0.12;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    landmarks.forEach(lm => {
      if (lm.x < minX) minX = lm.x;
      if (lm.x > maxX) maxX = lm.x;
      if (lm.y < minY) minY = lm.y;
      if (lm.y > maxY) maxY = lm.y;
    });
    const rangeX = maxX - minX || 1;
    const rangeY = maxY - minY || 1;
    let best = -1, bestD = 20 * 20;
    landmarks.forEach((lm, i) => {
      const nx = (lm.x - minX) / rangeX;
      const ny = (lm.y - minY) / rangeY;
      const cx = (padding + nx * (1 - 2 * padding)) * canvas.width / scaleX;
      const cy = (padding + ny * (1 - 2 * padding)) * canvas.height / scaleY;
      const d = (cx - mx) ** 2 + (cy - my) ** 2;
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }

  useEffect(() => {
    // Load external scripts
    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
        const script = document.createElement('script');
        script.src = src;
        script.onload = () => resolve();
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    const init = async () => {
      try {
        await Promise.all([
          loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4/face_mesh.js'),
          loadScript('https://cdn.jsdelivr.net/npm/delaunator@5.0.0/delaunator.min.js'),
        ]);

        const FaceMesh = (window as any).FaceMesh;
        const Delaunator = (window as any).Delaunator;

        if (!FaceMesh || !Delaunator) {
          setStatus('⚠ Failed to load libraries');
          return;
        }

        const faceMesh = new FaceMesh({
          locateFile: (f: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4/${f}`
        });

        faceMesh.setOptions({
          maxNumFaces: 1,
          refineLandmarks: true,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        faceMesh.onResults((results: any) => {
          if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
            landmarksRef.current = results.multiFaceLandmarks[0];
            const pts = landmarksRef.current.map(lm => [lm.x, lm.y]);
            const del = Delaunator.from(pts);
            trianglesRef.current = Array.from(del.triangles);
            setStats({ points: landmarksRef.current.length, tris: Math.floor(trianglesRef.current.length / 3) });
            setReady(true);

            const canvas = canvasRef.current;
            if (canvas) {
              canvas.width = 700;
              canvas.height = 780;
              drawWireMesh();
            }
          } else {
            setStatus('⚠ NO FACE DETECTED');
          }
        });

        setStatus('⟳ DETECTING LANDMARKS...');

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = async () => {
          await faceMesh.send({ image: img });
        };
        img.src = 'https://storage.googleapis.com/mediapipe-assets/portrait.jpg';
      } catch {
        setStatus('⚠ Failed to initialize');
      }
    };

    init();
  }, []);

  // Mouse events
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const tooltip = tooltipRef.current;
    if (!canvas || !wrap || !tooltip) return;

    const handleMove = (e: MouseEvent) => {
      isHoveringRef.current = true;
      setIsScanning(false);
      const rect = wrap.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const idx = findNearest(mx, my);
      if (idx >= 0 && landmarksRef.current.length > 0) {
        const info = POINT_INFO[idx];
        const name = LANDMARK_NAMES[idx] || `Landmark ${idx}`;
        const group = info?.group || 'Face Mesh';
        tooltip.innerHTML = `
          <div style="font-size:1rem;font-weight:700;color:hsl(214,80%,52%);margin-bottom:3px">#${idx}</div>
          <div style="color:hsl(152,60%,42%);font-size:0.72rem">${name}</div>
          <div style="color:hsl(220,10%,46%);font-size:0.6rem;text-transform:uppercase;letter-spacing:0.08em">${group}</div>
        `;
        tooltip.style.display = 'block';
        if (!hasInteracted) setHasInteracted(true);
        let tx = e.clientX + 16, ty = e.clientY - 16;
        if (tx + 200 > window.innerWidth) tx = e.clientX - 210;
        if (ty + 80 > window.innerHeight) ty = e.clientY - 90;
        tooltip.style.left = tx + 'px';
        tooltip.style.top = ty + 'px';
        drawWireMesh(idx, performance.now(), -1);
      } else {
        tooltip.style.display = 'none';
        drawWireMesh(-1, performance.now(), -1);
      }
    };

    const handleLeave = () => {
      isHoveringRef.current = false;
      setIsScanning(true);
      tooltip.style.display = 'none';
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);
    return () => {
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, [ready, hasInteracted]);

  // Scanner animation loop with results update
  useEffect(() => {
    if (!ready) return;
    
    const scanSpeed = 2.5; // pixels per frame
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const animate = (time: number) => {
      if (!isHoveringRef.current) {
        // Update scan line position
        scanLineRef.current += scanSpeed;
        if (scanLineRef.current > canvas.height + 40) {
          scanLineRef.current = -40;
          // Generate new results only when scanner completes a full pass
          generateScanResults();
        }
        
        drawWireMesh(-1, time, scanLineRef.current);
      }
      animFrameRef.current = requestAnimationFrame(animate);
    };
    
    generateScanResults();
    animFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [ready]);

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Canvas */}
      <div
        ref={wrapRef}
        className="relative cursor-crosshair w-full overflow-hidden"
      >
        {!ready && (
          <div className="flex items-center justify-center py-32 px-8 text-persoly-blue text-sm font-heading animate-pulse">
            {status}
          </div>
        )}
        <canvas
          ref={canvasRef}
          className={`block w-full h-auto ${!ready ? 'hidden' : ''}`}
        />

        {/* Scanner Results Panel */}
        <AnimatePresence>
          {ready && isScanning && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute top-6 left-4 md:left-6 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2 mb-1">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="w-2 h-2 rounded-full bg-persoly-blue"
                />
                <span className="text-xs font-heading font-bold text-persoly-blue tracking-wider uppercase">
                  Analyzing...
                </span>
              </div>
              {scanResults.map((result, i) => (
                <motion.div
                  key={result.metric}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-border/40 shadow-sm"
                >
                  <span className="text-xs" style={{ color: result.color }}>{result.icon}</span>
                  <span className="text-xs font-medium text-muted-foreground">{result.metric}</span>
                  <motion.span
                    key={result.value}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs font-bold font-heading ml-auto"
                    style={{ color: result.color }}
                  >
                    {result.value}%
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hint pill */}
        {ready && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: [0, -4, 0] }}
            transition={{
              opacity: { delay: 1.5, duration: 0.6 },
              y: { delay: 2.1, repeat: Infinity, duration: 3, ease: "easeInOut" },
            }}
            className="absolute bottom-8 right-4 flex items-center gap-2 md:gap-3 px-4 md:px-7 py-3 md:py-4 rounded-full bg-card/90 backdrop-blur-md border border-border/60 shadow-xl"
          >
            <div className="relative flex-shrink-0">
              <motion.div
                animate={{ scale: [1, 2.2, 1], opacity: [0.35, 0, 0.35] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="absolute inset-0 w-3.5 h-3.5 rounded-full bg-persoly-blue"
              />
              <motion.div
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="relative w-3.5 h-3.5 rounded-full bg-persoly-blue"
              />
            </div>
            <span className="text-base md:text-lg font-heading font-bold text-foreground whitespace-nowrap">
              Hover over the dots to explore
            </span>
            <motion.svg
              animate={{ x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="text-muted-foreground flex-shrink-0"
            >
              <path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
            </motion.svg>
          </motion.div>
        )}

        {/* Tooltip */}
        <div
          ref={tooltipRef}
          className="fixed hidden pointer-events-none z-50 bg-card/95 backdrop-blur-md border border-border/60 rounded-xl px-4 py-3 shadow-2xl min-w-[160px] font-body"
        />
      </div>

    </div>
  );
};

export default FaceMeshCanvas;