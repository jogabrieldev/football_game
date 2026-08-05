import { useEffect, useMemo } from "react";
import * as THREE from "three";
import Goal from "./Goal";

export default function Field() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 600;
    const ctx = canvas.getContext("2d")!;

    const grass = ctx.createLinearGradient(0, 0, 0, 600);
    grass.addColorStop(0, "#25783a");
    grass.addColorStop(0.5, "#319447");
    grass.addColorStop(1, "#216c35");
    ctx.fillStyle = grass;
    ctx.fillRect(0, 0, 1200, 600);

    for (let stripe = 0; stripe < 12; stripe++) {
      ctx.fillStyle = stripe % 2 === 0 ? "#ffffff09" : "#001f0b0d";
      ctx.fillRect(stripe * 100, 0, 100, 600);
    }

    // Pequenas variações dão ao gramado uma aparência orgânica.
    for (let index = 0; index < 4200; index++) {
      const x = (index * 73) % 1200;
      const y = (index * 151) % 600;
      ctx.fillStyle = index % 3 === 0 ? "#b8e6a00d" : "#052b120d";
      ctx.fillRect(x, y, 1, 3);
    }

    ctx.strokeStyle = "#f4f7ed";
    ctx.fillStyle = "#f4f7ed";
    ctx.lineWidth = 7;
    ctx.strokeRect(7, 7, 1186, 586);
    ctx.beginPath();
    ctx.moveTo(600, 7);
    ctx.lineTo(600, 593);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(600, 300, 92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(600, 300, 6, 0, Math.PI * 2);
    ctx.fill();

    // Áreas, pequenas áreas e marcas do pênalti nos dois lados.
    ctx.strokeRect(7, 145, 200, 310);
    ctx.strokeRect(7, 220, 76, 160);
    ctx.strokeRect(993, 145, 200, 310);
    ctx.strokeRect(1117, 220, 76, 160);
    ctx.beginPath();
    ctx.arc(150, 300, 6, 0, Math.PI * 2);
    ctx.arc(1050, 300, 6, 0, Math.PI * 2);
    ctx.fill();

    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = 8;
    return result;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 30, 1, 1]} />
        <meshStandardMaterial map={texture} roughness={0.96} metalness={0} />
      </mesh>
      <group position={[29.5, 0.1, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <Goal />
      </group>
    </group>
  );
}
