import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, MeshWobbleMaterial } from '@react-three/drei';

export default function ThreeScene() {
  return (
    <div className="w-full h-[500px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Float floatIntensity={0.5} rotationIntensity={0.5}>
          <mesh>
            <torusKnotGeometry args={[1, 0.4, 128, 32]} />
            <MeshWobbleMaterial color="#0ff" speed={2} factor={0.5} />
          </mesh>
        </Float>
        <OrbitControls enableZoom={true} />
      </Canvas>
    </div>
  );
}
