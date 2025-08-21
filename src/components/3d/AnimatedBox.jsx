import { useFrame } from "@react-three/fiber";
import React, { useRef } from "react";

function AnimatedBox({ position = [0, 0, 0] }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta;
    meshRef.current.rotation.y += delta * 0.5;
  });

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry />
      <meshStandardMaterial color="green" />
    </mesh>
  );
}

export default AnimatedBox;
