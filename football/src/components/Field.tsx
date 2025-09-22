import React, { useMemo } from "react";
import * as THREE from "three";

import Goal from "./Goal";

const Field: React.FC = () => {
  const texture = useMemo(() => {
    const sizeX = 800;
    const sizeY = 400;
    const canvas = document.createElement("canvas");
    canvas.width = sizeX;
    canvas.height = sizeY;
    const ctx = canvas.getContext("2d")!;

    // Fundo verde
    ctx.fillStyle = "#2c7a2c";
    ctx.fillRect(0, 0, sizeX, sizeY);

    // Linhas brancas
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 8;

    // Linha central
    ctx.beginPath();
    ctx.moveTo(sizeX / 2, 0);
    ctx.lineTo(sizeX / 2, sizeY);
    ctx.stroke();

    // Círculo central
    const centerRadius = 50;
    ctx.beginPath();
    ctx.arc(sizeX / 2, sizeY / 2, centerRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Área do gol (lado direito)
    const goalAreaWidth = 80;
    const goalAreaHeight = 140;
    ctx.strokeRect(
      sizeX - goalAreaWidth,
      (sizeY - goalAreaHeight) / 2,
      goalAreaWidth,
      goalAreaHeight
    );

    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <group>
      {/* Campo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 30]} />
        <meshStandardMaterial
          map={texture}
          side={THREE.DoubleSide}
          emissive="#28bb1aff"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Gol centralizado no fim do campo (lado direito) */}
      <group position={[21, 0.7, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <Goal />
      </group>

      {/* Bola posicionada na marca do pênalti */}
      <mesh position={[20, 0.3, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="white" metalness={0.3} roughness={0.2} />
      </mesh>
    </group>
  );
};

export default Field;
