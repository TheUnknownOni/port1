import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import { sampleChoreo } from "./choreo";
import type { ScrollProgressRef } from "../hooks/useScrollProgress";

interface PrismRigProps {
  progressRef: React.RefObject<ScrollProgressRef>;
  /** Lower transmission samples on weak devices */
  lowPower: boolean;
}

/**
 * The signature object — a precision triangular optical prism with
 * micro-bevelled edges, real refraction + dispersion via
 * MeshTransmissionMaterial, iridescent thin-film response and a
 * spectral edge trace. Tilts toward the cursor with damped inertia.
 */
export function PrismRig({ progressRef, lowPower }: PrismRigProps) {
  const group = useRef<THREE.Group>(null!);
  const pointer = useThree((s) => s.pointer);
  const target = useMemo(() => new THREE.Vector3(), []);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.2);
    shape.lineTo(-1.05, -0.8);
    shape.lineTo(1.05, -0.8);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.7,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.07,
      bevelSegments: 4,
      steps: 1,
    });
    geo.center();
    return geo;
  }, []);

  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 12), [geometry]);

  useFrame((state, delta) => {
    const s = sampleChoreo(progressRef.current.value);
    target.set(s.prism[0], s.prism[1], s.prism[2]);
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, target.x, 3.2, delta);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, target.y, 3.2, delta);
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, target.z, 3.2, delta);

    // Slow idle rotation + damped pointer tilt
    const idle = state.clock.elapsedTime * 0.12;
    const targetRotY = s.rotY + idle * 0.25 + pointer.x * 0.35;
    const targetRotX = 0.08 + pointer.y * -0.22;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetRotY,
      2.4,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetRotX,
      2.4,
      delta,
    );
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <MeshTransmissionMaterial
          transmission={1}
          thickness={2.1}
          roughness={0.05}
          ior={1.52}
          chromaticAberration={0.09}
          anisotropy={0.6}
          iridescence={0.55}
          iridescenceIOR={1.3}
          samples={lowPower ? 4 : 8}
          resolution={lowPower ? 256 : 512}
          color="#EAF2FF"
          attenuationColor="#B8C9FF"
          attenuationDistance={2.4}
        />
      </mesh>

      {/* Spectral edge trace */}
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#A5F3FC" transparent opacity={0.55} />
      </lineSegments>

      {/* Inner light — gives the glass a living core */}
      <pointLight color="#8B5CF6" intensity={14} distance={7} decay={2} />
      <pointLight
        color="#22D3EE"
        intensity={8}
        distance={6}
        decay={2}
        position={[1.4, -0.6, 1.2]}
      />
    </group>
  );
}
