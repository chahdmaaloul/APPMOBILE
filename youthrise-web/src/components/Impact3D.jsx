import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls } from '@react-three/drei';
import { motion, useInView } from 'framer-motion';
import * as THREE from 'three';

function AnimatedBar({ position, targetHeight, color, label, value, delay }) {
  const meshRef = useRef();
  const [height, setHeight] = useState(0.1);

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0.1;
      const interval = setInterval(() => {
        current += (targetHeight - 0.1) / 50;
        if (current >= targetHeight) {
          current = targetHeight;
          clearInterval(interval);
        }
        setHeight(current);
      }, 20);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [targetHeight, delay]);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.position.y = height / 2 + Math.sin(t * 2 + delay) * 0.05;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, height / 2, 0]}>
        <boxGeometry args={[0.5, height, 0.5]} />
        <meshStandardMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      <Text
        position={[0, -0.3, 0]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        {label}
      </Text>
      <Text
        position={[0, height + 0.3, 0]}
        fontSize={0.2}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        {value}
      </Text>
    </group>
  );
}

function GridFloor() {
  return (
    <gridHelper args={[10, 10, '#333333', '#1a1a1a']} position={[0, 0, 0]} />
  );
}

function Scene3D() {
  const impactData = [
    { label: '2020', value: '50', height: 1, color: '#ff7a00', position: [-3, 0, 0], delay: 0 },
    { label: '2021', value: '250', height: 2, color: '#007bff', position: [-1, 0, 0], delay: 200 },
    { label: '2022', value: '600', height: 3, color: '#28a745', position: [1, 0, 0], delay: 400 },
    { label: '2023', value: '1000+', height: 4, color: '#ff7a00', position: [3, 0, 0], delay: 600 },
  ];

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, 5, -5]} color="#007bff" intensity={0.5} />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} castShadow />
      
      <GridFloor />
      {impactData.map((bar, i) => (
        <AnimatedBar key={i} {...bar} targetHeight={bar.height} />
      ))}
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export default function Impact3D() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { number: '1000+', label: 'Youth Empowered', color: 'youth-orange' },
    { number: '500+', label: 'Jobs Created', color: 'youth-blue' },
    { number: '200+', label: 'Startups Launched', color: 'youth-green' },
    { number: '50+', label: 'Partner Organizations', color: 'youth-orange' },
  ];

  return (
    <div ref={ref} className="relative min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 mb-12"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-4 text-youth-blue">
          Our Impact
        </h2>
        <p className="text-xl text-center text-gray-300 max-w-3xl mx-auto">
          Transforming youth unemployment into opportunity - see how we're making a difference
        </p>
      </motion.div>

      <div className="h-[500px] w-full mb-12">
        <Canvas camera={{ position: [0, 3, 8], fov: 60 }}>
          <Scene3D />
        </Canvas>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="container mx-auto px-4"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className={`bg-gradient-to-br from-${stat.color}/20 to-transparent p-6 rounded-lg border border-${stat.color}/30 text-center`}
            >
              <div className={`text-4xl md:text-5xl font-bold text-${stat.color} mb-2`}>
                {stat.number}
              </div>
              <div className="text-gray-300 text-sm md:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-youth-orange/10 via-youth-blue/10 to-youth-green/10 p-8 rounded-lg border border-youth-orange/30">
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 text-white">
              Success Stories
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-black/50 p-6 rounded-lg">
                <p className="text-gray-300 italic mb-4">
                  "YouthRise helped me launch my tech startup. Now I employ 5 people and we're growing!"
                </p>
                <p className="text-youth-orange font-semibold">- Amira, 24, Tech Entrepreneur</p>
              </div>
              <div className="bg-black/50 p-6 rounded-lg">
                <p className="text-gray-300 italic mb-4">
                  "The training program gave me the skills I needed. I found my dream job within 2 months!"
                </p>
                <p className="text-youth-blue font-semibold">- Karim, 22, Software Developer</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
