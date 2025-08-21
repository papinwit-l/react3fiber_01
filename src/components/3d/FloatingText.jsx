import { Text } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function FloatingText({ position, scrollProgress = 0 }) {
  const textRef = useRef();

  useFrame((state) => {
    if (textRef.current) {
      const time = state.clock.elapsedTime;
      textRef.current.position.y = position[1] + Math.sin(time * 1.5) * 0.2;
      textRef.current.rotation.y = scrollProgress * Math.PI * 0.5;
    }
  });

  return (
    <Text
      ref={textRef}
      position={position}
      fontSize={1}
      color="black"
      anchorX="center"
      anchorY="middle"
    >
      Hello World
    </Text>
  );
}

export default FloatingText;
