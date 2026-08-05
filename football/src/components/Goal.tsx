import * as THREE from "three";

const Tube = ({ position, height, rotation = [0, 0, 0] }: {
  position: [number, number, number];
  height: number;
  rotation?: [number, number, number];
}) => (
  <mesh position={position} rotation={rotation} castShadow>
    <cylinderGeometry args={[0.13, 0.13, height, 24]} />
    <meshPhysicalMaterial color="#fff" roughness={0.22} metalness={0.05} clearcoat={0.8} />
  </mesh>
);

const NetMaterial = () => (
  <meshStandardMaterial color="#eaf4ff" wireframe transparent opacity={0.5} side={THREE.DoubleSide} />
);

export default function Goal() {
  return (
    <group>
      <Tube position={[0, 4, 0]} height={8} rotation={[0, 0, Math.PI / 2]} />
      <Tube position={[-4, 2, 0]} height={4} />
      <Tube position={[4, 2, 0]} height={4} />
      <Tube position={[-4, 0.12, -1.1]} height={2.2} rotation={[Math.PI / 2, 0, 0]} />
      <Tube position={[4, 0.12, -1.1]} height={2.2} rotation={[Math.PI / 2, 0, 0]} />
      <Tube position={[-4, 2, -2.2]} height={4} />
      <Tube position={[4, 2, -2.2]} height={4} />

      <mesh position={[0, 2, -2.2]}>
        <planeGeometry args={[8, 4, 24, 14]} />
        <NetMaterial />
      </mesh>
      <mesh position={[0, 0.08, -1.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 2.2, 24, 8]} />
        <NetMaterial />
      </mesh>
      <mesh position={[0, 4, -1.1]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 2.2, 24, 8]} />
        <NetMaterial />
      </mesh>
      <mesh position={[-4, 2, -1.1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.2, 4, 8, 14]} />
        <NetMaterial />
      </mesh>
      <mesh position={[4, 2, -1.1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.2, 4, 8, 14]} />
        <NetMaterial />
      </mesh>
    </group>
  );
}
