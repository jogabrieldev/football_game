import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import "./App.css"
import "bootstrap/dist/css/bootstrap.min.css";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify'
import Field from "./components/Field";
import Ball from "./components/Ball";
import { toast } from 'react-toastify';

function App() {
  const [shoot, setShoot] = useState<boolean>(false);
    const [ballPosition, setBallPosition] = useState<[number, number, number]>([0, 0.5, 0]);
  const handleShoot = () => {
    setShoot(true);
  };

   const handleGoal = () => {
    toast.success("⚽ GOOOOOL!!! 🎉")

    // Reseta a bola
    setShoot(false);
    setBallPosition([0, 0.5, 0]);
  };

  return (
    <div className=" container container_canvas">
      
      <Canvas className="mt-3" style={{ height: "600px", width: "1100px" }}>
     
        <ambientLight intensity={0.1} />
        <directionalLight position={[10, 10, 10]} />

      
        <OrbitControls />

      
        <Field />
        <Ball shoot={shoot} position={ballPosition} onGoal={handleGoal} />
      </Canvas>
        <ToastContainer
        position="top-right" 
        autoClose={3000}    
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <button className="btn btn-primary mt-2" onClick={handleShoot}>
        Chutar!
      </button>
    </div>
  );
}

export default App;

