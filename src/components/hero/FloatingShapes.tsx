import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Octahedron, Box } from '@react-three/drei';
import * as THREE from 'three';

interface ShapeProps {
  position: [number, number, number];
  color: string;
  speed?: number;
  distort?: number;
  scale?: number;
}

const FloatingSphere = ({ position, color, speed = 1, distort = 0.3, scale = 1 }: ShapeProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} position={position} scale={scale}>
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.8}
          distort={distort}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const FloatingTorus = ({ position, color, speed = 1, scale = 1 }: ShapeProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3 * speed;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2 * speed;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
      <Torus ref={meshRef} args={[1, 0.3, 32, 64]} position={position} scale={scale}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.7}
          roughness={0.1}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </Torus>
    </Float>
  );
};

const FloatingOctahedron = ({ position, color, speed = 1, scale = 1 }: ShapeProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2.5}>
      <Octahedron ref={meshRef} args={[1]} position={position} scale={scale}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.6}
          roughness={0.15}
          metalness={0.85}
          wireframe
        />
      </Octahedron>
    </Float>
  );
};

const FloatingCube = ({ position, color, speed = 1, scale = 1 }: ShapeProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.25 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.35 * speed;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.8}>
      <Box ref={meshRef} args={[1, 1, 1]} position={position} scale={scale}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.5}
          roughness={0.2}
          metalness={0.8}
        />
      </Box>
    </Float>
  );
};

const MouseFollower = () => {
  const { viewport, mouse } = useThree();
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x = (mouse.x * viewport.width) / 2;
      lightRef.current.position.y = (mouse.y * viewport.height) / 2;
    }
  });

  return (
    <pointLight
      ref={lightRef}
      color="#00d4ff"
      intensity={2}
      distance={10}
      position={[0, 0, 3]}
    />
  );
};

const Scene = () => {
  const shapes = useMemo(() => [
    { type: 'sphere', position: [-4, 2, -2] as [number, number, number], color: '#00d4ff', scale: 0.8, speed: 0.8 },
    { type: 'torus', position: [4, -1, -3] as [number, number, number], color: '#ff00ff', scale: 0.6, speed: 1.2 },
    { type: 'octahedron', position: [-3, -2, -1] as [number, number, number], color: '#8b5cf6', scale: 0.7, speed: 1 },
    { type: 'sphere', position: [3, 2.5, -4] as [number, number, number], color: '#ff00ff', scale: 0.5, speed: 1.1 },
    { type: 'cube', position: [5, -2, -2] as [number, number, number], color: '#00d4ff', scale: 0.4, speed: 0.9 },
    { type: 'torus', position: [-5, 0, -3] as [number, number, number], color: '#8b5cf6', scale: 0.5, speed: 0.7 },
    { type: 'octahedron', position: [0, 3, -5] as [number, number, number], color: '#00d4ff', scale: 0.6, speed: 1.3 },
    { type: 'cube', position: [-2, -3, -2] as [number, number, number], color: '#ff00ff', scale: 0.35, speed: 1 },
  ], []);

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#ff00ff" />
      <MouseFollower />
      
      {shapes.map((shape, index) => {
        switch (shape.type) {
          case 'sphere':
            return <FloatingSphere key={index} {...shape} />;
          case 'torus':
            return <FloatingTorus key={index} {...shape} />;
          case 'octahedron':
            return <FloatingOctahedron key={index} {...shape} />;
          case 'cube':
            return <FloatingCube key={index} {...shape} />;
          default:
            return null;
        }
      })}
    </>
  );
};

const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default FloatingShapes;
