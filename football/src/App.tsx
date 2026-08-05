import { useCallback, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import Field from "./components/Field";
import Ball, { type Shot, type ShotResult } from "./components/Ball";

// Marca do pênalti: 11 unidades antes da linha final do campo.
const INITIAL_BALL: [number, number, number] = [18.5, 0.46, 0];

function App() {
  const [shot, setShot] = useState<Shot | null>(null);
  const [score, setScore] = useState({ goals: 0, shots: 0 });
  const [dragging, setDragging] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const gesture = useRef<{ x: number; y: number } | null>(null);

  const kick = useCallback((targetZ = 0, targetY = 1.5, power = 1) => {
    if (shot) return;
    setShot({ id: Date.now(), targetZ, targetY, power });
  }, [shot]);

  const finishShot = useCallback((result: ShotResult) => {
    const goal = result === "goal";
    setScore((current) => ({
      goals: current.goals + (goal ? 1 : 0),
      shots: current.shots + 1,
    }));

    if (goal) {
      toast.success("⚽ GOOOOOL! Parabéns!");
      setCelebrating(true);
      window.setTimeout(() => setCelebrating(false), 2400);
    } else if (result === "post") {
      toast.warning("💥 Na trave! Foi por muito pouco!");
    } else {
      toast.error("🥅 Chutou pra fora! Tente ajustar a direção.");
    }

    window.setTimeout(() => setShot(null), 1200);
  }, []);

  const startGesture = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shot) return;
    gesture.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const endGesture = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    gesture.current = null;
    setDragging(false);
    if (!start || shot) return;

    const dx = event.clientX - start.x;
    const dy = start.y - event.clientY;
    const distance = Math.hypot(dx, dy);
    if (distance < 35) return;

    const targetZ = Math.max(-6.5, Math.min(6.5, dx / 28));
    const targetY = Math.max(0.7, Math.min(5.4, 0.8 + dy / 65));
    const power = Math.max(0.75, Math.min(1.35, distance / 150));
    kick(targetZ, targetY, power);
  };

  return (
    <main className="game-shell">
      <section className="game-stage" aria-label="Jogo de cobrança de pênalti em 3D">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [10.5, 3.1, 0], fov: 48 }}
          gl={{ antialias: true }}
          shadows
        >
          <color attach="background" args={["#071426"]} />
          <fog attach="fog" args={["#071426", 28, 62]} />
          <ambientLight intensity={0.75} />
          <directionalLight position={[8, 14, 8]} intensity={2.2} castShadow />
          <Field />
          <Ball shot={shot} position={INITIAL_BALL} onResult={finishShot} />
          <OrbitControls
            target={[29.5, 2, 0]}
            enablePan={false}
            enableZoom
            enableRotate={false}
            minDistance={10}
            maxDistance={28}
            minPolarAngle={0.75}
            maxPolarAngle={1.45}
          />
        </Canvas>

        <div className="hud">
          <div className="brand">PENALTY 3D</div>
          <div className="score"><strong>{score.goals}</strong> gols · {score.shots} chutes</div>
        </div>

        {celebrating && (
          <div className="confetti" aria-hidden="true">
            {Array.from({ length: 70 }, (_, index) => (
              <i
                key={index}
                style={{
                  "--x": `${(index * 37) % 100}vw`,
                  "--delay": `${(index % 14) * 0.035}s`,
                  "--duration": `${1.55 + (index % 8) * 0.12}s`,
                  "--drift": `${((index * 29) % 160) - 80}px`,
                  "--color": ["#5cff88", "#ffd43b", "#ff4d6d", "#4dabf7", "#ffffff"][index % 5],
                } as React.CSSProperties}
              />
            ))}
            <strong>GOOOOOL!</strong>
          </div>
        )}

        <div
          className={`swipe-zone ${dragging ? "is-dragging" : ""}`}
          onPointerDown={startGesture}
          onPointerUp={endGesture}
          onPointerCancel={() => { gesture.current = null; setDragging(false); }}
        >
          <span>{shot ? "Aguarde a bola voltar…" : dragging ? "Solte para chutar!" : "↟ Arraste para cima e mire para os lados"}</span>
        </div>

      </section>

      <ToastContainer position="top-center" autoClose={2200} theme="dark" newestOnTop />
    </main>
  );
}

export default App;
