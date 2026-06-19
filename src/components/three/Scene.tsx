import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, type MutableRefObject } from "react";
import EnergyCore from "./EnergyCore";
import type { MousePosition } from "../../hooks/useMouse";

interface SceneProps {
  scrollRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<MousePosition>;
}

const cameraSettings = { position: [0, 0, 7] as [number, number, number], fov: 45 };

const Scene = ({ scrollRef, mouseRef }: SceneProps): JSX.Element => {
  return (
    <Canvas camera={cameraSettings} dpr={[1, 2]}>
      {/* Latar gelap kosmik */}
      <color attach="background" args={["#05010f"]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 4, 6]} intensity={3} color="#22d3ee" />
      <pointLight position={[-6, -3, -4]} intensity={3} color="#a21caf" />

      <Suspense fallback={null}>
        <Stars radius={80} depth={50} count={4000} factor={4} saturation={0} fade speed={1} />
        <EnergyCore scrollRef={scrollRef} mouseRef={mouseRef} />

        {/* Post-processing: Bloom membuat objek emissive bersinar (efek "memukau") */}
        <EffectComposer>
          <Bloom intensity={1.2} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
};

export default Scene;
