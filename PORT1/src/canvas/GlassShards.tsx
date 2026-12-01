import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";

interface ShardSpec {
  position: [number, number, number];
  size: [number, number, number];
  rotation: [number, number, number];
  phase: number;
  speed: number;
}

/**
 * Refractive glass panels floating at depth — intentional optical
 * surfaces that catch the spectral environment light and parallax
 * against the prism. Slow, weightless drift; never random clutter.
 */
const SHARDS: ShardSpec[] = [
  {
    position: [-3.4, 1.4, -3.2],
    size: [2.7, 1.7, 0.06],
    rotation: [0.15, -0.5, 0.06],
    phase: 0,
    speed: 0.5,
  },
  {
    position: [3.6, -1.5, -4.2],
    size: [3.1, 1.9, 0.06],
    rotation: [-0.1, 0.55, -0.05],
    phase: 2.1,
    speed: 0.4,
  },
  {
    position: [-2.8, -2.0, -5.2],
    size: [2.2, 1.4, 0.06],
    rotation: [0.2, 0.35, 0.1],
    phase: 4.2,
    speed: 0.35,
  },
  {
    position: [2.6, 2.2, -5.8],
    size: [2.4, 1.5, 0.06],
    rotation: [-0.18, -0.4, 0.04],
    phase: 1.2,
    speed: 0.45,
  },
];

export function GlassShards({ lowPower }: { lowPower: boolean }) {
  const group = useRef<THREE.Group>(null!);

  const geometries = useMemo(() => SHARDS.map((s) => new THREE.BoxGeometry(...s.size)), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const spec = SHARDS[i];
      child.position.y = spec.position[1] + Math.sin(t * spec.speed + spec.phase) * 0.18;
      child.rotation.z = spec.rotation[2] + Math.sin(t * spec.speed * 0.6 + spec.phase) * 0.03;
    });
  });

  return (
    <group ref={group}>
      {SHARDS.map((spec, i) => (
        <mesh key={i} geometry={geometries[i]} position={spec.position} rotation={spec.rotation}>
          <MeshTransmissionMaterial
            transmission={0.92}
            thickness={0.4}
            roughness={0.08}
            ior={1.5}
            chromaticAberration={0.05}
            samples={lowPower ? 4 : 6}
            resolution={lowPower ? 256 : 512}
            color="#DCEBFF"
            attenuationColor="#8B5CF6"
            attenuationDistance={3.5}
          />
        </mesh>
      ))}
    </group>
  );
}
