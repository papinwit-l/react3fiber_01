import { Canvas } from "@react-three/fiber";
import React from "react";
import AnimatedBox from "./components/3d/AnimatedBox";
import FloatingBox from "./components/3d/FloatingBox";
import AnimatedSection from "./sections/AnimatedSection";

function App() {
  return (
    <main>
      <AnimatedSection />
      <div className="h-screen w-[100%] bg-black"></div>
    </main>
  );
}

export default App;
