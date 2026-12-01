import { useMemo } from "react";
import * as THREE from "three";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
  Noise,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

/**
 * Selective-feel post chain: bloom for the beams/prism highlights,
 * a whisper of chromatic aberration at the frame edges, fine film
 * grain and a soft vignette. Disabled entirely on weak devices.
 */
export function Effects({ lowPower }: { lowPower: boolean }) {
  const caOffset = useMemo(() => new THREE.Vector2(0.00045, 0.00045), []);

  if (lowPower) return null;

  return (
    <EffectComposer multisampling={4}>
      <Bloom intensity={0.55} luminanceThreshold={0.22} luminanceSmoothing={0.25} mipmapBlur />
      <ChromaticAberration offset={caOffset} />
      <Noise opacity={0.045} blendFunction={BlendFunction.OVERLAY} />
      <Vignette eskil={false} offset={0.2} darkness={0.72} />
    </EffectComposer>
  );
}
