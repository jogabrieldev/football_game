
import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GoalProps {
  onGoal?: () => void;
}

const Goal: React.FC<GoalProps> = ({onGoal}) => {
    const netRef = useRef<THREE.Mesh>(null);
  const [swing, setSwing] = useState(0); // valor da oscilação
  const [active, setActive] = useState(false);

  // Trigger para balançar a rede
  const triggerNet = () => {
    setSwing(0.5);
    setActive(true);
    if (onGoal) onGoal();
  };

  useFrame((state, delta) => {
    if (active && netRef.current) {
      // decresce a oscilação gradualmente
      setSwing((prev) => Math.max(prev - delta * 2, 0));

      // aplica o balanço
      netRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 10) * swing;

      if (swing <= 0) setActive(false);
    }
  });
  return (
    <group>
      {/* Trave superior */}
      <mesh position={[0, 4, 0]}>
        <boxGeometry args={[8, 0.2, 0.2]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Traves laterais (base no chão) */}
      <mesh position={[-4, 2, 0]}>
        <boxGeometry args={[0.2, 4, 0.2]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[4, 2, 0]}>
        <boxGeometry args={[0.2, 4, 0.2]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Rede alinhada ao chão */}
      <mesh position={[0, 2, -0.25]}>
        <planeGeometry args={[8, 4, 16, 8]} />
        <meshStandardMaterial
          color="white"
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
          <mesh onClick={triggerNet}></mesh>
    </group>
  );
};
 export default Goal

