'use client';

/**
 * HeroSceneImpl — scene WebGL "Living Sculpture" sebagai latar global.
 * Konsep: pahat partikel yang terus-menerus berubah bentuk —
 * bola fibonacci → simpul torus (trefoil) → heliks ganda →
 * kubus → bidang gelombang — lalu berulang. Menggantikan konsep
 * orbit (yang terlalu umum dipakai portofolio web).
 *
 * - Morphing partikel: 3200 titik berpindah antar bentuk dengan
 *   easing cubic + jeda acak per partikel (terasa organik)
 * - Saat bentuk diam, partikel "bernafas" halus agar tetap hidup
 * - Rotasi pelan + parallax pointer (damp) via Rig
 * - Mengikuti tema: gradasi warna accent, additive glow di dark
 * - Latar pendukung: medan partikel ambient + lantai grid blueprint
 *
 * Dimuat lazy dari Hero3D.tsx (dirender fixed di LayoutClient)
 * supaya three.js tidak membebani bundle awal.
 */

import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type Theme = 'dark' | 'light';

interface Palette {
  primary: string;
  tertiary: string;
  particles: string;
  particleOpacity: number;
  particleBlending: THREE.Blending;
  grid: string;
  gridCenter: string;
}

/* Palet mengikuti token warna desain (lihat app/styles/global.css) */
const PALETTES: Record<Theme, Palette> = {
  dark: {
    primary: '#3b82f6', // --accent-primary
    tertiary: '#38bdf8',
    particles: '#7dd3fc',
    particleOpacity: 0.5,
    particleBlending: THREE.AdditiveBlending,
    grid: '#1c2a47',
    gridCenter: '#33507e',
  },
  light: {
    primary: '#2563eb',
    tertiary: '#0284c7',
    particles: '#2563eb',
    particleOpacity: 0.35,
    particleBlending: THREE.NormalBlending,
    grid: '#dbe4f5',
    gridCenter: '#9db6e6',
  },
};

const COUNT = 3200;
const MORPH_DURATION = 2.4; // detik per transisi
const HOLD_DURATION = 3.4; // detik tiap bentuk diam
const MAX_DELAY = 0.35; // jeda acak maksimum per partikel

type Sampler = (i: number, out: Float32Array) => void;

function jitter(scale: number): [number, number, number] {
  return [
    (Math.random() - 0.5) * scale,
    (Math.random() - 0.5) * scale,
    (Math.random() - 0.5) * scale,
  ];
}

/* Bentuk 1 — bola fibonacci (distribusi merata di permukaan) */
function sampleSphere(i: number, out: Float32Array) {
  const t = i / (COUNT - 1);
  const y = 1 - t * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = Math.PI * (3 - Math.sqrt(5)) * i;
  const R = 1.55;
  out[i * 3] = Math.cos(theta) * r * R;
  out[i * 3 + 1] = y * R;
  out[i * 3 + 2] = Math.sin(theta) * r * R;
}

/* Bentuk 2 — simpul torus / trefoil knot */
function sampleKnot(i: number, out: Float32Array) {
  const u = (i / COUNT) * Math.PI * 2;
  const s = 0.62;
  const j = jitter(0.3);
  out[i * 3] = (Math.sin(u) + 2 * Math.sin(2 * u)) * s + j[0];
  out[i * 3 + 1] = (Math.cos(u) - 2 * Math.cos(2 * u)) * s + j[1];
  out[i * 3 + 2] = -Math.sin(3 * u) * s + j[2];
}

/* Bentuk 3 — heliks ganda */
function sampleHelix(i: number, out: Float32Array) {
  const t = i / COUNT;
  const strand = i % 2;
  const angle = t * Math.PI * 6 + strand * Math.PI;
  const r = 0.78;
  const j = jitter(0.22);
  out[i * 3] = Math.cos(angle) * r + j[0];
  out[i * 3 + 1] = (t - 0.5) * 3.6 + j[1];
  out[i * 3 + 2] = Math.sin(angle) * r + j[2];
}

/* Bentuk 4 — kubus (titik tersebar di keenam permukaan) */
function sampleCube(i: number, out: Float32Array) {
  const s = 1.35;
  const face = i % 6;
  const u = (Math.random() * 2 - 1) * s;
  const v = (Math.random() * 2 - 1) * s;
  switch (face) {
    case 0: out[i * 3] = s; out[i * 3 + 1] = u; out[i * 3 + 2] = v; break;
    case 1: out[i * 3] = -s; out[i * 3 + 1] = u; out[i * 3 + 2] = v; break;
    case 2: out[i * 3] = u; out[i * 3 + 1] = s; out[i * 3 + 2] = v; break;
    case 3: out[i * 3] = u; out[i * 3 + 1] = -s; out[i * 3 + 2] = v; break;
    case 4: out[i * 3] = u; out[i * 3 + 1] = v; out[i * 3 + 2] = s; break;
    default: out[i * 3] = u; out[i * 3 + 1] = v; out[i * 3 + 2] = -s; break;
  }
}

/* Bentuk 5 — bidang gelombang (terrain mini) */
function sampleWave(i: number, out: Float32Array) {
  const x = (Math.random() * 2 - 1) * 1.9;
  const z = (Math.random() * 2 - 1) * 1.9;
  const y =
    Math.sin(x * 2.1) * Math.cos(z * 1.9) * 0.55 +
    Math.sin((x + z) * 1.2) * 0.2;
  out[i * 3] = x;
  out[i * 3 + 1] = y;
  out[i * 3 + 2] = z;
}

const SHAPES: Sampler[] = [sampleSphere, sampleKnot, sampleHelix, sampleCube, sampleWave];

function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

const colorHelper = new THREE.Color();

/* ------------------------------------------------------------------ */
/* Pahat partikel — objek 3D yang terus berubah bentuk                 */
/* ------------------------------------------------------------------ */
function MorphSculpture({ palette }: { palette: Palette }) {
  const group = useRef<THREE.Group>(null);

  const data = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const to = new Float32Array(COUNT * 3);
    const from = new Float32Array(COUNT * 3);
    const delays = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i += 1) {
      SHAPES[0](i, to);
      delays[i] = Math.random() * (MAX_DELAY - 0.05);
    }
    positions.set(to);
    return { positions, colors, to, from, delays, shapeIndex: 0 };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(data.colors, 3));
    return geo;
  }, [data]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  /* Warna partikel: gradasi primary → tertiary, diperbarui saat tema berganti */
  useEffect(() => {
    const c1 = new THREE.Color(palette.primary);
    const c2 = new THREE.Color(palette.tertiary);
    for (let i = 0; i < COUNT; i += 1) {
      colorHelper.copy(c1).lerp(c2, i / COUNT);
      data.colors[i * 3] = colorHelper.r;
      data.colors[i * 3 + 1] = colorHelper.g;
      data.colors[i * 3 + 2] = colorHelper.b;
    }
    (geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
  }, [palette, data, geometry]);

  const phase = useRef<{ mode: 'hold' | 'morph'; start: number }>({
    mode: 'hold',
    start: 0,
  });

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (group.current) {
      group.current.rotation.y += delta * 0.14;
      group.current.rotation.x = Math.sin(t * 0.18) * 0.1;
    }

    const st = phase.current;
    const elapsed = t - st.start;

    if (st.mode === 'hold' && elapsed > HOLD_DURATION) {
      // Mulai transisi ke bentuk berikutnya: snapshot posisi kini sebagai asal
      data.from.set(data.positions);
      data.shapeIndex = (data.shapeIndex + 1) % SHAPES.length;
      const sampler = SHAPES[data.shapeIndex];
      for (let i = 0; i < COUNT; i += 1) sampler(i, data.to);
      st.mode = 'morph';
      st.start = t;
    } else if (st.mode === 'morph' && elapsed > MORPH_DURATION + MAX_DELAY) {
      st.mode = 'hold';
      st.start = t;
    }

    const p = data.positions;
    const from = data.from;
    const to = data.to;

    if (st.mode === 'morph') {
      for (let i = 0; i < COUNT; i += 1) {
        const local = Math.min(1, Math.max(0, (elapsed - data.delays[i]) / MORPH_DURATION));
        const e = easeInOutCubic(local);
        const o = i * 3;
        p[o] = from[o] + (to[o] - from[o]) * e;
        p[o + 1] = from[o + 1] + (to[o + 1] - from[o + 1]) * e;
        p[o + 2] = from[o + 2] + (to[o + 2] - from[o + 2]) * e;
      }
    } else {
      // Bentuk diam — partikel "bernapas" halus agar tetap hidup
      const b = 0.02;
      for (let i = 0; i < COUNT; i += 1) {
        const o = i * 3;
        p[o] = to[o] + Math.sin(t * 1.3 + i * 0.7) * b;
        p[o + 1] = to[o + 1] + Math.cos(t * 1.1 + i * 1.3) * b;
        p[o + 2] = to[o + 2] + Math.sin(t * 1.5 + i * 0.4) * b;
      }
    }

    (geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <group ref={group} scale={1.15}>
      <points geometry={geometry}>
        <pointsMaterial
          vertexColors
          size={0.034}
          sizeAttenuation
          transparent
          opacity={0.85}
          blending={palette.particleBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Medan titik ambient — partikel tersebar di cangkang bola            */
/* ------------------------------------------------------------------ */
function DataField({ palette, count = 340 }: { palette: Palette; count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 4.2 + Math.random() * 3.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) * 0.8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.018;
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color={palette.particles}
        size={0.032}
        sizeAttenuation
        transparent
        opacity={palette.particleOpacity}
        blending={palette.particleBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Lantai grid blueprint — jangkar ruang di bawah pahat               */
/* ------------------------------------------------------------------ */
function BlueprintGrid({ palette }: { palette: Palette }) {
  const ref = useRef<THREE.GridHelper>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const material = grid.material as THREE.Material;
    material.transparent = true;
    material.opacity = 0.4;
    material.depthWrite = false;
  }, []);

  return (
    <gridHelper ref={ref} args={[30, 60, palette.gridCenter, palette.grid]} position={[0, -3, 0]} />
  );
}

/* ------------------------------------------------------------------ */
/* Rig — parallax pointer + float halus untuk seluruh scene            */
/* ------------------------------------------------------------------ */
function Rig({
  children,
  offset,
}: {
  children: ReactNode;
  offset: [number, number, number];
}) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.current.x * 0.32, 1.8, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.current.y * 0.2, 1.8, delta);
    g.position.y = offset[1] + Math.sin(t * 0.45) * 0.16;
  });

  return (
    <group ref={group} position={offset}>
      {children}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Scene utama                                                          */
/* ------------------------------------------------------------------ */
export default function HeroSceneImpl({ theme }: { theme: Theme }) {
  const palette = PALETTES[theme] ?? PALETTES.dark;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.6, 9], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Rig offset={[1.6, 0.1, 0]}>
        <MorphSculpture palette={palette} />
        <DataField palette={palette} />
        <BlueprintGrid palette={palette} />
      </Rig>
    </Canvas>
  );
}
