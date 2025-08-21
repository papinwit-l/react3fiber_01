import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function FloatingBox({ position, color = "gray" }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Gentle up and down floating
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime) * 0.5;

      // Rotation
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export default FloatingBox;
