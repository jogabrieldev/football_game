import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface Shot {
  id: number;
  targetZ: number;
  targetY: number;
  power: number;
}

interface BallProps {
  shot: Shot | null;
  position: [number, number, number];
  onResult: (result: ShotResult) => void;
}

export type ShotResult = "goal" | "post" | "miss";

// A linha final do campo está em X = 30; o centro das traves fica logo dentro dela.
const GOAL_X = 29.5;
const POST_CENTER = 4;
const CROSSBAR_CENTER = 4.1;
const POST_RADIUS = 0.13;
const BALL_RADIUS = 0.46;

export default function Ball({ shot, position, onResult }: BallProps) {
  const ref = useRef<THREE.Mesh>(null);
  const progress = useRef(0);
  const reported = useRef(false);

  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#f4f1e8";
    ctx.fillRect(0, 0, 512, 512);
    const patches = [[64, 68], [256, 56], [448, 84], [156, 208], [360, 224], [56, 360], [256, 388], [452, 356]];
    const pentagon = (cx: number, cy: number, radius: number) => {
      ctx.beginPath();
      for (let side = 0; side < 5; side++) {
        const angle = -Math.PI / 2 + side * Math.PI * 0.4;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        if (side === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "#111827";
      ctx.fill();
      ctx.strokeStyle = "#6b7280";
      ctx.lineWidth = 2;
      ctx.stroke();
    };
    ctx.strokeStyle = "#9ca3af";
    ctx.lineWidth = 2;
    patches.forEach(([x, y]) => {
      pentagon(x, y, 36);
      ctx.beginPath();
      ctx.arc(x, y, 70, 0, Math.PI * 2);
      ctx.stroke();
    });
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    result.anisotropy = 8;
    return result;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);

  useEffect(() => {
    progress.current = 0;
    reported.current = false;
    if (!shot && ref.current) {
      ref.current.position.set(...position);
      ref.current.rotation.set(0, 0, 0);
    }
  }, [shot, position]);

  useFrame((_, delta) => {
    const ball = ref.current;
    if (!ball || !shot) return;

    progress.current += delta * (0.72 + shot.power * 0.32);
    const t = Math.min(progress.current, 1.22);
    const flight = Math.min(t, 1);
    ball.position.x = THREE.MathUtils.lerp(position[0], GOAL_X + 2.4, flight);
    ball.position.z = THREE.MathUtils.lerp(position[2], shot.targetZ, flight);
    ball.position.y = THREE.MathUtils.lerp(position[1], shot.targetY, flight) + Math.sin(flight * Math.PI) * 1.25;
    if (t > 1) ball.position.y = Math.max(0.32, ball.position.y - delta * 5);
    ball.rotation.z -= delta * 12;
    ball.rotation.x += delta * 4;

    if (ball.position.x >= GOAL_X && !reported.current) {
      reported.current = true;
      const goalFlight = (GOAL_X - position[0]) / (GOAL_X + 2.4 - position[0]);
      const impactZ = THREE.MathUtils.lerp(position[2], shot.targetZ, goalFlight);
      const impactY =
        THREE.MathUtils.lerp(position[1], shot.targetY, goalFlight) +
        Math.sin(goalFlight * Math.PI) * 1.25;
      const collisionRadius = BALL_RADIUS + POST_RADIUS;
      const distanceToSidePost = Math.abs(Math.abs(impactZ) - POST_CENTER);
      const touchesSidePost =
        distanceToSidePost <= collisionRadius &&
        impactY <= CROSSBAR_CENTER + BALL_RADIUS;
      const touchesCrossbar =
        Math.abs(impactY - CROSSBAR_CENTER) <= collisionRadius &&
        Math.abs(impactZ) <= POST_CENTER + BALL_RADIUS;

      if (touchesSidePost || touchesCrossbar) {
        onResult("post");
        return;
      }

      const completelyInsideGoal =
        Math.abs(impactZ) + BALL_RADIUS < POST_CENTER - POST_RADIUS &&
        impactY + BALL_RADIUS < CROSSBAR_CENTER - POST_RADIUS &&
        impactY - BALL_RADIUS > 0;

      onResult(completelyInsideGoal ? "goal" : "miss");
    }
  });

  return (
    <mesh ref={ref} position={position} castShadow>
      <sphereGeometry args={[BALL_RADIUS, 64, 64]} />
      <meshPhysicalMaterial
        map={texture}
        bumpMap={texture}
        bumpScale={0.012}
        roughness={0.46}
        clearcoat={0.22}
        clearcoatRoughness={0.55}
      />
    </mesh>
  );
}
