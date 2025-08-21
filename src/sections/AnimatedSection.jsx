import { Canvas } from "@react-three/fiber";
import React, { useState, useEffect } from "react";
import FloatingBox from "../components/3d/FloatingBox";
import Text3D from "../components/3d/FloatingText";
import FloatingText from "../components/3d/FloatingText";

function AnimatedSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Convert scroll to a normalized value (0-1)
  const scrollProgress = Math.min(scrollY / window.innerHeight, 1);

  // Calculate box position based on scroll
  const boxYUp = -2 + scrollProgress * 12; // Moves from -2 to 2
  const boxYDown = 2 - scrollProgress * 16; // Moves from 2 to -2
  const boxYMiddleUp = scrollProgress * 12; // Moves from -2 to 2

  return (
    <section className="w-[100%] h-[100vh]">
      <Canvas>
        <ambientLight />
        <directionalLight position={[0, 10, 10]} />
        <pointLight position={[10, 10, 10]} />
        <FloatingBox
          position={[0, boxYUp, 0]}
          color="orange"
          scrollProgress={scrollProgress}
        />
        <FloatingBox
          position={[4, boxYDown, 0]}
          color="red"
          scrollProgress={scrollProgress}
        />
        <FloatingBox
          position={[-4, boxYDown, 0]}
          color="blue"
          scrollProgress={scrollProgress}
        />
        <FloatingText
          position={[0, boxYMiddleUp, 0]}
          scrollProgress={scrollProgress}
        />
      </Canvas>
    </section>
  );
}

export default AnimatedSection;
