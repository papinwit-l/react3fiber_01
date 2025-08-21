import { Canvas } from "@react-three/fiber";
import React from "react";
import RotatingCube from "./components/3d/RotatingCube";
import AnimatedBox from "./components/3d/AnimatedBox";
import InteractiveCube from "./components/3d/InteractiveCube";
import HoverCube from "./components/3d/HoverCube";
import { Environment, OrbitControls } from "@react-three/drei";

function App() {
  const [directionalLightPosition, setDirectionalLightPosition] =
    React.useState([0, 0, 0]);
  return (
    <div className="w-screen h-screen bg-black text-white relative">
      <Canvas shadows>
        {/* <Environment preset="studio" background /> */}
        <ambientLight intensity={1} />
        <directionalLight
          position={directionalLightPosition}
          intensity={1}
          castShadow
        />
        {/* <pointLight position={[10, 10, 5]} /> */}
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
        {/* <RotatingCube /> */}
        <AnimatedBox />
        {/* <InteractiveCube /> */}
        {/* <HoverCube /> */}
      </Canvas>
      <div className="fixed bg-white top-[20%] bottom-[20%] right-2 w-[200px] rounded-3xl opacity-45">
        <p>Lighting</p>
        {/* directionalLightPosition x y z by bar */}
        <input
          type="range"
          min="-10"
          max="10"
          step="0.1"
          value={directionalLightPosition[0]}
          onChange={(e) =>
            setDirectionalLightPosition([
              e.target.value,
              directionalLightPosition[1],
              directionalLightPosition[2],
            ])
          }
        />
        <input
          type="range"
          min="-10"
          max="10"
          step="0.1"
          value={directionalLightPosition[1]}
          onChange={(e) =>
            setDirectionalLightPosition([
              directionalLightPosition[0],
              e.target.value,
              directionalLightPosition[2],
            ])
          }
        />
        <input
          type="range"
          min="-10"
          max="10"
          step="0.1"
          value={directionalLightPosition[2]}
          onChange={(e) =>
            setDirectionalLightPosition([
              directionalLightPosition[0],
              directionalLightPosition[1],
              e.target.value,
            ])
          }
        />
      </div>
    </div>
  );
}

export default App;
