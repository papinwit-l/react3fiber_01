import { Image, ScrollControls, useScroll } from "@react-three/drei";
import { Canvas, useFrame, extend } from "@react-three/fiber";
import React, { useRef, useState } from "react";
import * as THREE from "three";
import { easing } from "maath";

// Create BentPlaneGeometry class
class BentPlaneGeometry extends THREE.PlaneGeometry {
  constructor(
    width = 1,
    height = 1,
    widthSegments = 1,
    heightSegments = 1,
    bend = 0.1
  ) {
    super(width, height, widthSegments, heightSegments);

    const position = this.attributes.position;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < position.count; i++) {
      vertex.fromBufferAttribute(position, i);
      // Apply bending effect
      const bendAmount = bend * Math.sin((vertex.x / width + 0.5) * Math.PI);
      vertex.z = bendAmount;
      position.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }

    position.needsUpdate = true;
    this.computeVertexNormals();
  }
}

// Extend the geometry so React Three Fiber can use it
extend({ BentPlaneGeometry });

function AnimatedCarousel() {
  return (
    <section className="w-[100%] h-[100vh] bg-black">
      <Canvas camera={{ position: [0, 0, 100], fov: 15 }}>
        <fog attach="fog" args={["#a79", 8.5, 12]} />
        <ScrollControls pages={4}>
          <Rig rotation={[0, 0, 0.15]}>
            <Carousel />
          </Rig>
        </ScrollControls>
      </Canvas>
    </section>
  );
}

export default AnimatedCarousel;

function Rig(props) {
  const ref = useRef();
  const scroll = useScroll();
  useFrame((state, delta) => {
    ref.current.rotation.y = -scroll.offset * (Math.PI * 2); // Rotate contents
    state.events.update(); // Raycasts every frame rather than on pointer-move
    easing.damp3(
      state.camera.position,
      [-state.pointer.x * 2, state.pointer.y + 1.5, 10],
      0.3,
      delta
    ); // Move camera
    state.camera.lookAt(0, 0, 0); // Look at center
  });
  return <group ref={ref} {...props} />;
}

function Carousel({ radius = 1.4, count = 5 }) {
  return Array.from({ length: count }, (_, i) => (
    <Card
      key={i}
      url={`/img${Math.floor(i % 10) + 1}_.jpg`}
      position={[
        Math.sin((i / count) * Math.PI * 2) * radius,
        0,
        Math.cos((i / count) * Math.PI * 2) * radius,
      ]}
      rotation={[0, Math.PI + (i / count) * Math.PI * 2, 0]}
    />
  ));
}

function Card({ url, ...props }) {
  const ref = useRef();
  const [hovered, hover] = useState(false);
  const pointerOver = (e) => (e.stopPropagation(), hover(true));
  const pointerOut = () => hover(false);
  useFrame((state, delta) => {
    easing.damp3(ref.current.scale, hovered ? 1.15 : 1, 0.1, delta);
    easing.damp(
      ref.current.material,
      "radius",
      hovered ? 0.25 : 0.1,
      0.2,
      delta
    );
    easing.damp(ref.current.material, "zoom", hovered ? 1 : 1.5, 0.2, delta);
  });
  return (
    <Image
      ref={ref}
      url={url}
      transparent
      side={THREE.DoubleSide}
      onPointerOver={pointerOver}
      onPointerOut={pointerOut}
      {...props}
    >
      <bentPlaneGeometry args={[1, 1, 1, 20, 20]} />
    </Image>
  );
}
