import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BallProps {
  shoot: boolean | number;
  position?: [number, number, number]; // <- nova prop para definir posição inicial
  onGoal?:()=> void
}

const Ball: React.FC<BallProps> = ({ shoot, position = [0, 0.5, 0] , onGoal }) => {
  const ref = useRef<THREE.Mesh>(null);

  // Criando textura de hexágonos preta e branca
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const size = 64;

  for (let y = 0; y < canvas.height; y += size) {
    for (let x = 0; x < canvas.width; x += size) {
      ctx.fillStyle =
        (Math.floor(x / size) + Math.floor(y / size)) % 2 === 0
          ? "#fff"
          : "#000";
      ctx.fillRect(x, y, size, size);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);

   const GOAL_X = 21; // mesmo valor usado para o gol em Field
  const BALL_SPEED = 0.25;

  useFrame(() => {
    if (ref.current) {
      if (shoot) {
        // Movimento da bola
        ref.current.position.x += BALL_SPEED;

        // Verifica se chegou ao gol
        if (ref.current.position.x >= GOAL_X) {
          if (onGoal) onGoal();
          ref.current.position.x = GOAL_X; // mantém a bola dentro do gol
        }
      }

      // Rotação leve para efeito realista
      ref.current.rotation.x += 0.1;
      ref.current.rotation.y += 0.1;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.3, 64, 64]} />
      <meshStandardMaterial map={texture} metalness={0.4} roughness={0.3} />
    </mesh>
  );
};

export default Ball;
