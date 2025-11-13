import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text3D, Center, Float, Stars, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function RisingSun() {
  const sunRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    sunRef.current.position.y = Math.sin(t * 0.3) * 0.5 + 2;
    sunRef.current.material.emissiveIntensity = Math.sin(t * 0.5) * 0.3 + 0.7;
  });

  return (
    <mesh ref={sunRef} position={[0, 2, -10]}>
      <sphereGeometry args={[3, 32, 32]} />
      <meshStandardMaterial 
        color="#ff7a00" 
        emissive="#ff7a00" 
        emissiveIntensity={1}
        toneMapped={false}
      />
    </mesh>
  );
}

function FloatingIcons() {
  const icons = [
    { position: [-4, 2, -2], color: '#ff7a00', type: 'lightbulb' },
    { position: [4, 1, -3], color: '#007bff', type: 'gear' },
    { position: [-3, -1, -1], color: '#28a745', type: 'laptop' },
    { position: [3, -2, -2], color: '#ff7a00', type: 'graph' },
  ];

  return (
    <>
      {icons.map((icon, i) => (
        <Float key={i} speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh position={icon.position}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial 
              color={icon.color} 
              emissive={icon.color}
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function RisingText() {
  const textRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (textRef.current) {
      textRef.current.position.y = Math.sin(t * 0.5) * 0.2;
      textRef.current.rotation.y = Math.sin(t * 0.3) * 0.1;
    }
  });

  return (
    <Center ref={textRef}>
      <Text3D
        font="/fonts/helvetiker_bold.typeface.json"
        size={1.2}
        height={0.3}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelOffset={0}
        bevelSegments={5}
      >
        YouthRise
        <meshStandardMaterial 
          color="#ff7a00"
          emissive="#ff7a00"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </Text3D>
    </Center>
  );
}

function ParticleField() {
  const count = 1000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const particlesRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ff7a00"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#007bff" intensity={0.5} />
      
      <RisingSun />
      <RisingText />
      <FloatingIcons />
      <ParticleField />
      <Sparkles count={100} scale={10} size={2} speed={0.4} color="#ff7a00" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        className="absolute inset-0"
      >
        <Scene />
      </Canvas>
      
      <motion.div 
        className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.h2 
          className="text-3xl md:text-5xl font-bold text-white mt-32 mb-8 text-center px-4"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Empowering Tunisian Futures
        </motion.h2>
        
        <motion.div 
          className="flex flex-wrap gap-4 justify-center pointer-events-auto px-4"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <button className="px-8 py-3 bg-youth-orange hover:bg-orange-600 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-youth-orange/50">
            Join Us
          </button>
          <button className="px-8 py-3 bg-youth-blue hover:bg-blue-600 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-youth-blue/50">
            Donate
          </button>
          <button className="px-8 py-3 bg-youth-green hover:bg-green-600 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-youth-green/50">
            Watch Our Story
          </button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <svg className="w-8 h-8 text-youth-orange" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>
  );
}
