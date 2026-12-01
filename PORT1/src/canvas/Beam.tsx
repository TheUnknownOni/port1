import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { sampleChoreo } from "./choreo";
import type { ScrollProgressRef } from "../hooks/useScrollProgress";

const SPECTRUM = ["#F87171", "#FB923C", "#FBBF24", "#4ADE80", "#22D3EE", "#A78BFA"];

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    // Soft lateral edges + length falloff — volumetric feel, never flat
    float edge = smoothstep(0.0, 0.4, vUv.y) * smoothstep(1.0, 0.6, vUv.y);
    float len = pow(1.0 - vUv.x, 1.7);
    float core = pow(edge, 2.2) * 1.6;
    float a = (edge * 0.35 + core) * len * uIntensity;
    gl_FragColor = vec4(uColor * (1.0 + a * 2.4), a);
  }
`;

function makeBeamMaterial(color: string, intensity: number) {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uIntensity: { value: intensity },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

interface BeamRigProps {
  progressRef: React.RefObject<ScrollProgressRef>;
}

/**
 * Spectral light beam system.
 * White light enters the prism from the left; the outgoing fan splits
 * into six spectral bands whose spread follows the choreography.
 * At the contact chapter the fan collapses and a single pure-white
 * beam re-forms — the spectrum re-converging.
 */
export function BeamRig({ progressRef }: BeamRigProps) {
  const group = useRef<THREE.Group>(null!);
  const fanRef = useRef<THREE.Group>(null!);

  const incoming = useMemo(() => makeBeamMaterial("#FFFFFF", 0.85), []);
  const converged = useMemo(() => makeBeamMaterial("#FFFFFF", 1.4), []);
  const bands = useMemo(() => SPECTRUM.map((c) => makeBeamMaterial(c, 0.9)), []);

  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const s = sampleChoreo(progressRef.current.value);
    target.set(s.prism[0], s.prism[1], s.prism[2]);
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, target.x, 3.2, delta);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, target.y, 3.2, delta);
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, target.z, 3.2, delta);

    // Fan spread + per-band intensity follow the choreography
    const spread = 0.02 + s.fan * 0.085;
    const pulse = 0.92 + Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
    bands.forEach((mat, i) => {
      const band = fanRef.current.children[i];
      if (band) band.rotation.z = (i - (SPECTRUM.length - 1) / 2) * spread;
      mat.uniforms.uIntensity.value = (1 - s.converge) * 0.9 * pulse * (0.35 + s.fan * 0.65);
    });

    incoming.uniforms.uIntensity.value = 0.85 * (1 - s.converge * 0.55) * pulse;
    converged.uniforms.uIntensity.value = s.converge * 1.5 * pulse;
  });

  return (
    <group ref={group}>
      {/* Incoming white beam — enters from the left */}
      <mesh material={incoming} position={[-3.6, 0.15, 0]} rotation={[0, 0, 0.03]}>
        <planeGeometry args={[5.6, 0.1]} />
      </mesh>

      {/* Dispersed spectral fan — exits to the right */}
      <group ref={fanRef} position={[0.95, 0.05, 0]}>
        {bands.map((mat, i) => (
          <mesh
            key={SPECTRUM[i]}
            material={mat}
            position={[2.6, 0, 0]}
            rotation={[0, 0, (i - 2.5) * 0.05]}
          >
            <planeGeometry args={[5.2, 0.055]} />
          </mesh>
        ))}
      </group>

      {/* Re-converged pure white beam (contact chapter) */}
      <mesh material={converged} position={[3.4, 0.05, 0]}>
        <planeGeometry args={[6.4, 0.14]} />
      </mesh>
    </group>
  );
}
