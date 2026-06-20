import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { useCarbonStore } from '@/store/carbonStore';
import { useChallengeStore } from '@/store/challengeStore';
import { getIslandState, calculateEnvironmentalHealth } from '@/lib/carbon/calculator';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, TreePine, Droplets, Wind, ShieldAlert, Sparkles, Heart } from 'lucide-react';
import type { IslandConfig, IslandState } from '@/types/carbon';

// ── Terrain ────────────────────────────────────────────────────────────────
function Terrain({ treeHealth }: { treeHealth: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(10, 10, 60, 60);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const dist = Math.sqrt(x * x + z * z);
      const h = Math.max(0, (1 - dist / 5)) * (Math.sin(x * 1.5) * 0.3 + Math.cos(z * 1.2) * 0.2 + 0.8);
      pos.setY(i, h);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const color = new THREE.Color(treeHealth > 0.5 ? '#2d5a27' : treeHealth > 0.2 ? '#4a5a1a' : '#3a2a10');

  return (
    <mesh ref={meshRef} geometry={geo} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <meshStandardMaterial color={color} roughness={0.9} metalness={0} />
    </mesh>
  );
}

// ── Water ──────────────────────────────────────────────────────────────────
function Water({ waterColor, waterClarity }: { waterColor: string; waterClarity: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(clock.elapsedTime * 0.5) * 0.02 - 0.1;
    }
  });
  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
      <planeGeometry args={[40, 40, 1, 1]} />
      <meshStandardMaterial
        color={waterColor}
        transparent opacity={0.5 + waterClarity * 0.3}
        roughness={0.1} metalness={0.2}
      />
    </mesh>
  );
}

// ── Tree ───────────────────────────────────────────────────────────────────
function Tree({ position, scale = 1, health = 1 }: { position: [number, number, number]; scale?: number; health?: number }) {
  const trunkColor = health > 0.3 ? '#5a3010' : '#2a1808';
  const leafColor = health > 0.7 ? '#22c55e' : health > 0.4 ? '#84a820' : health > 0.1 ? '#8b7355' : '#3a2010';
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 0.6, 6]} />
        <meshStandardMaterial color={trunkColor} />
      </mesh>
      <mesh position={[0, 0.9, 0]} castShadow>
        <coneGeometry args={[0.35, 0.8, 7]} />
        <meshStandardMaterial color={leafColor} />
      </mesh>
      <mesh position={[0, 1.3, 0]} castShadow>
        <coneGeometry args={[0.25, 0.65, 7]} />
        <meshStandardMaterial color={leafColor} />
      </mesh>
    </group>
  );
}

// ── Trees Field ────────────────────────────────────────────────────────────
function TreesField({ treeCount, treeHealth }: { treeCount: number; treeHealth: number }) {
  const positions = useMemo(() => {
    const pts: [number, number, number][] = [];
    const seed = treeCount;
    for (let i = 0; i < treeCount; i++) {
      const angle = (i / seed) * Math.PI * 2 * 3.7;
      const r = 0.8 + (i / seed) * 3.5;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const dist = Math.sqrt(x * x + z * z);
      if (dist < 4.5) pts.push([x, 0.6, z]);
    }
    return pts;
  }, [treeCount]);

  return (
    <>
      {positions.map((pos, i) => (
        <Tree
          key={i}
          position={pos}
          scale={0.7 + Math.sin(i * 2.3) * 0.2}
          health={treeHealth}
        />
      ))}
    </>
  );
}

// ── Smog Particles ─────────────────────────────────────────────────────────
function SmogParticles({ intensity }: { intensity: number }) {
  const particlesRef = useRef<THREE.Points>(null);
  const count = Math.floor(intensity * 300);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = Math.random() * 5 + 1;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.elapsedTime * 0.02;
    }
  });

  if (intensity < 0.1 || count === 0) return null;

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.15} color="#888866" transparent opacity={intensity * 0.4} sizeAttenuation />
    </points>
  );
}

// ── Birds ──────────────────────────────────────────────────────────────────
function Birds({ biodiversity }: { biodiversity: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const birdCount = Math.min(6, Math.max(1, Math.round((biodiversity / 100) * 6)));
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.elapsedTime * 0.3;
      groupRef.current.position.x = Math.sin(t) * 5;
      groupRef.current.position.z = Math.cos(t) * 5;
      groupRef.current.position.y = 3 + Math.sin(t * 2) * 0.3;
      groupRef.current.rotation.y = -t;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: birdCount }).map((_, i) => {
        const offset = i * 0.4;
        return (
          <mesh key={i} position={[offset - 0.4, 0, 0]} scale={[0.2, 0.04, 0.15]}>
            <boxGeometry />
            <meshStandardMaterial color="#1a1a2e" />
          </mesh>
        );
      })}
    </group>
  );
}

// ── Atmosphere / Sky ───────────────────────────────────────────────────────
function AtmosphereGlow({ skyColor, fogDensity }: { skyColor: string; fogDensity: number }) {
  const { scene } = useThree();
  useEffect(() => {
    scene.background = new THREE.Color(skyColor);
    scene.fog = fogDensity > 0
      ? new THREE.FogExp2(skyColor, fogDensity * 0.08)
      : null;
  }, [skyColor, fogDensity, scene]);
  return null;
}

// ── Scene ──────────────────────────────────────────────────────────────────
interface IslandSceneProps {
  treeCount: number;
  treeHealth: number;
  waterColor: string;
  waterClarity: number;
  smogIntensity: number;
  fogDensity: number;
  skyColor: string;
  ambientColor: string;
  hasBirds: boolean;
  biodiversity: number;
  state: IslandState;
}

function IslandScene({
  treeCount,
  treeHealth,
  waterColor,
  waterClarity,
  smogIntensity,
  fogDensity,
  skyColor,
  ambientColor,
  hasBirds,
  biodiversity,
  state
}: IslandSceneProps) {
  return (
    <>
      <AtmosphereGlow skyColor={skyColor} fogDensity={fogDensity} />
      <ambientLight intensity={0.6} color={ambientColor} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow color="#fff8e7" />
      <Terrain treeHealth={treeHealth} />
      <Water waterColor={waterColor} waterClarity={waterClarity} />
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <TreesField treeCount={treeCount} treeHealth={treeHealth} />
      </Float>
      {smogIntensity > 0 && <SmogParticles intensity={smogIntensity} />}
      {hasBirds && <Birds biodiversity={biodiversity} />}
      {state === 'paradise' || state === 'healthy'
        ? <Stars radius={50} depth={30} count={800} factor={3} saturation={0} fade />
        : null}
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={18}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────
export default function Island() {
  const { breakdown, hasCompletedAssessment } = useCarbonStore();
  const { completedIds } = useChallengeStore();
  const navigate = useNavigate();

  if (!hasCompletedAssessment || !breakdown) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
        <div className="text-6xl mb-6 animate-float">🏝️</div>
        <h2 className="font-display font-bold text-3xl text-white mb-4">Your island is waiting</h2>
        <p className="text-slate-400 mb-8">Complete your carbon assessment to unlock your Carbon Twin Island.</p>
        <button onClick={() => navigate('/assessment')} className="btn-primary">
          Start Assessment <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // Calculate environmental health dimensions
  const health = calculateEnvironmentalHealth(breakdown, Array.from(completedIds).length);
  const avgHealth = Math.round(
    (health.forestHealth + health.airQuality + health.waterQuality + health.biodiversity + health.climateStability) / 5
  );

  // Map to dynamic Three.js attributes
  const treeCount = Math.max(5, Math.round((health.forestHealth / 100) * 80));
  const treeHealth = health.forestHealth / 100;
  
  const cleanWater = new THREE.Color('#0ea5e9');
  const dirtyWater = new THREE.Color('#4a3b1a');
  const waterColor = '#' + dirtyWater.clone().lerp(cleanWater, health.waterQuality / 100).getHexString();
  const waterClarity = health.waterQuality / 100;

  const smogIntensity = (100 - health.airQuality) / 100;
  const fogDensity = (100 - health.airQuality) / 100;

  const cleanSky = new THREE.Color('#1a3a5c');
  const smogSky = new THREE.Color('#2d2d2a');
  const skyColor = '#' + smogSky.clone().lerp(cleanSky, health.airQuality / 100).getHexString();

  const cleanAmbient = new THREE.Color('#4ade80');
  const stressAmbient = new THREE.Color('#c43030');
  const ambientColor = '#' + stressAmbient.clone().lerp(cleanAmbient, health.climateStability / 100).getHexString();

  const hasBirds = health.biodiversity > 30;

  // Determine state label
  const state: IslandState = getIslandState(breakdown.total);

  return (
    <div className="h-screen flex flex-col relative overflow-hidden">
      {/* 3D Canvas */}
      <div className="flex-1 relative z-0">
        <Canvas shadows camera={{ position: [0, 8, 12], fov: 55 }}>
          <IslandScene
            treeCount={treeCount}
            treeHealth={treeHealth}
            waterColor={waterColor}
            waterClarity={waterClarity}
            smogIntensity={smogIntensity}
            fogDensity={fogDensity}
            skyColor={skyColor}
            ambientColor={ambientColor}
            hasBirds={hasBirds}
            biodiversity={health.biodiversity}
            state={state}
          />
        </Canvas>

        {/* Top left overlay - Summary health score */}
        <div className="absolute top-6 left-6 p-6 pointer-events-none z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-4 glass-card px-5 py-4 pointer-events-auto border border-white/10"
          >
            <div className="w-12 h-12 rounded-full bg-eco-500/10 border-2 border-eco-500 flex items-center justify-center text-eco-400 font-bold text-lg">
              {avgHealth}%
            </div>
            <div>
              <div className="font-display font-bold text-white text-base">Carbon Twin Health</div>
              <div className="text-xs text-slate-400">Living projection of your footprints</div>
            </div>
          </motion.div>
        </div>

        {/* Dynamic HUD - 5 Environmental Dimensions */}
        <div className="absolute top-6 right-6 p-6 pointer-events-none z-10 max-w-sm w-full">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6 pointer-events-auto border border-white/10 space-y-4"
          >
            <h3 className="text-sm font-bold text-white tracking-wider uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-eco-400" /> Environmental Status
            </h3>

            <div className="space-y-3">
              {/* Forest Health */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Forest Health</span>
                  <span className="text-eco-400 font-semibold">{health.forestHealth}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-eco-500 transition-all duration-500" style={{ width: `${health.forestHealth}%` }}></div>
                </div>
              </div>

              {/* Air Quality */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Air Quality</span>
                  <span className="text-sky-400 font-semibold">{health.airQuality}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-400 transition-all duration-500" style={{ width: `${health.airQuality}%` }}></div>
                </div>
              </div>

              {/* Water Quality */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Water Quality</span>
                  <span className="text-teal-400 font-semibold">{health.waterQuality}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-400 transition-all duration-500" style={{ width: `${health.waterQuality}%` }}></div>
                </div>
              </div>

              {/* Biodiversity */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Biodiversity</span>
                  <span className="text-amber-400 font-semibold">{health.biodiversity}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 transition-all duration-500" style={{ width: `${health.biodiversity}%` }}></div>
                </div>
              </div>

              {/* Climate Stability */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Climate Stability</span>
                  <span className="text-rose-400 font-semibold">{health.climateStability}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-400 transition-all duration-500" style={{ width: `${health.climateStability}%` }}></div>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 text-center italic mt-2">
              Complete daily challenges to restore environmental metrics.
            </p>
          </motion.div>
        </div>

        {/* Bottom Actions Overlay */}
        <div className="absolute bottom-6 left-6 right-6 pointer-events-none z-10 flex justify-between items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card px-5 py-4 pointer-events-auto max-w-sm flex items-center gap-3"
          >
            <div className="text-2xl">🌱</div>
            <div>
              <p className="text-white font-bold text-sm">Twin Island Status</p>
              <p className="text-xs text-slate-400 mt-0.5">Your daily actions trigger environmental growth or degradation.</p>
            </div>
          </motion.div>

          <div className="pointer-events-auto">
            <button
              onClick={() => navigate('/challenges')}
              className="btn-primary flex items-center gap-2"
            >
              Earn XP & Heal Island <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
