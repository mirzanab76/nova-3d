import { useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import type { MousePosition } from "../../hooks/useMouse";

interface CoreProps {
  scrollRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<MousePosition>;
}

const EnergyCore = ({ scrollRef, mouseRef }: CoreProps): JSX.Element => {
  const groupRef = useRef<THREE.Group>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const s = THREE.MathUtils.clamp(scrollRef.current, 0, 1);
    const { x: mx, y: my } = mouseRef.current;

    // Parallax mengikuti kursor (memudar perlahan saat scroll)
    const influence = 1 - s * 0.6;
    const targetRotY = state.clock.elapsedTime * 0.15 + mx * 0.5 * influence;
    const targetRotX = my * 0.3 * influence;
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 3, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 3, delta);

    // Inti membesar mulus saat scroll menuju Showcase
    const targetScale = THREE.MathUtils.lerp(1, 1.35, s);
    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 3, delta);
    group.scale.setScalar(nextScale);

    // Cincin orbit berputar berlawanan arah
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.4;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.25;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* Inti energi terdistorsi yang berdenyut */}
        <mesh castShadow>
          <icosahedronGeometry args={[1.4, 12]} />
          <MeshDistortMaterial
            color="#22d3ee"
            emissive="#6d28d9"
            emissiveIntensity={1.2}
            roughness={0.1}
            metalness={0.4}
            distort={0.45}
            speed={2.2}
          />
        </mesh>

        {/* Cincin orbit 1 */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[2.3, 0.025, 16, 140]} />
          <meshStandardMaterial color="#f472b6" emissive="#f472b6" emissiveIntensity={2.2} />
        </mesh>

        {/* Cincin orbit 2 */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 1.6, 0.5, 0]}>
          <torusGeometry args={[2.75, 0.02, 16, 140]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.2} />
        </mesh>

        {/* Partikel berkilau mengelilingi inti */}
        <Sparkles count={70} scale={6} size={3} speed={0.4} color="#a5b4fc" />
      </Float>
    </group>
  );
};

export default EnergyCore;
