import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { PrismRig } from "./Prism";
import { BeamRig } from "./Beam";
import { CameraRig } from "./CameraRig";
import { GlassShards } from "./GlassShards";
import { Effects } from "./Effects";
import type { ScrollProgressRef } from "../hooks/useScrollProgress";

interface SceneProps {
  progressRef: React.RefObject<ScrollProgressRef>;
  reduced: boolean;
  lowPower: boolean;
}

/**
 * The single persistent WebGL canvas — fixed behind the DOM for the
 * entire site. Procedural Lightformer environment (no network HDR),
 * so the glass always has believable spectral reflections.
 */
export function Scene({ progressRef, reduced, lowPower }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: !lowPower, powerPreference: "high-performance", alpha: true }}
      camera={{ fov: 42, position: [0, 0.15, 8.4], near: 0.1, far: 60 }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 6, 6]} intensity={0.6} color="#EAF2FF" />

        {/* Procedural spectral environment — cyan / violet / magenta lightformers */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="circle"
              intensity={4}
              position={[0, 5, -9]}
              scale={2}
              color="#EAF2FF"
            />
            <Lightformer
              intensity={2.2}
              rotation-y={Math.PI / 2}
              position={[-5, 1, -1]}
              scale={[20, 0.6, 1]}
              color="#22D3EE"
            />
            <Lightformer
              intensity={2.2}
              rotation-y={-Math.PI / 2}
              position={[10, 1, 0]}
              scale={[20, 1, 1]}
              color="#8B5CF6"
            />
            <Lightformer intensity={1.6} position={[0, 5, 9]} scale={[10, 1, 1]} color="#E879F9" />
            <Lightformer
              intensity={1.2}
              rotation-y={Math.PI / 2}
              position={[-5, -1, -1]}
              scale={[20, 1, 1]}
              color="#FBBF24"
            />
          </group>
        </Environment>

        <PrismRig progressRef={progressRef} lowPower={lowPower} />
        <BeamRig progressRef={progressRef} />
        <GlassShards lowPower={lowPower} />
        <CameraRig progressRef={progressRef} reduced={reduced} />
        <Effects lowPower={lowPower} />
      </Suspense>
    </Canvas>
  );
}
