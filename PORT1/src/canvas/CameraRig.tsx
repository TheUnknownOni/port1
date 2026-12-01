import { useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { sampleChoreo } from "./choreo";
import type { ScrollProgressRef } from "../hooks/useScrollProgress";

interface CameraRigProps {
  progressRef: React.RefObject<ScrollProgressRef>;
  reduced: boolean;
}

/**
 * Camera spline — glides along the choreography keyframes with damped,
 * eased motion and a subtle pointer parallax. Always looks at the prism.
 */
export function CameraRig({ progressRef, reduced }: CameraRigProps) {
  const camera = useThree((s) => s.camera);
  const pointer = useThree((s) => s.pointer);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);
  const desired = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const s = sampleChoreo(progressRef.current.value);
    const px = reduced ? 0 : pointer.x * 0.45;
    const py = reduced ? 0 : pointer.y * 0.3;

    desired.set(s.cam[0] + px, s.cam[1] + py, s.cam[2]);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desired.x, 2.6, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desired.y, 2.6, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desired.z, 2.6, delta);

    lookTarget.set(s.prism[0] * 0.85, s.prism[1] * 0.85, s.prism[2]);
    camera.lookAt(lookTarget);
  });

  return null;
}
