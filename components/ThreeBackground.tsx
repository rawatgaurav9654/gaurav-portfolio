import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = (props: any) => {
  const ref = useRef<any>(null);
  
  // Generate random points in a box volume to cover the screen
  const sparks = useMemo(() => {
    const count = 8000;
    const temp = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      temp[i * 3] = (Math.random() - 0.5) * 10;     // X spreading wide
      temp[i * 3 + 1] = (Math.random() - 0.5) * 10; // Y spreading wide
      temp[i * 3 + 2] = (Math.random() - 0.5) * 5;  // Z depth
    }
    return temp;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
        // Continuous slow rotation
        ref.current.rotation.x -= delta / 15;
        ref.current.rotation.y -= delta / 20;

        // Mouse-based parallax/influence
        ref.current.rotation.x += (state.mouse.y * 0.1 - ref.current.rotation.x) * 0.05;
        ref.current.rotation.y += (state.mouse.x * 0.1 - ref.current.rotation.y) * 0.05;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sparks} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#22d3ee"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const ThreeBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] bg-black">
      <Canvas camera={{ position: [0, 0, 1] }} eventSource={document.body} eventPrefix="client">
        <ParticleField />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
