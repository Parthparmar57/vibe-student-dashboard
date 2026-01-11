
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedShapes = () => {
  const sphereRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    sphereRef.current.position.y = Math.sin(time * 0.5) * 0.2;
    sphereRef.current.rotation.x = time * 0.1;
    sphereRef.current.rotation.z = time * 0.15;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere ref={sphereRef} args={[1, 64, 64]} position={[-4, 2, -5]}>
          <MeshDistortMaterial
            color="#f97316"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0}
          />
        </Sphere>
      </Float>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
        <Sphere args={[0.8, 64, 64]} position={[4, -2, -6]}>
          <MeshDistortMaterial
            color="#fbbf24"
            attach="material"
            distort={0.5}
            speed={1.5}
            roughness={0.1}
          />
        </Sphere>
      </Float>
    </>
  );
};

export const Background3D: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none bg-slate-50">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <AnimatedShapes />
      </Canvas>
    </div>
  );
};
