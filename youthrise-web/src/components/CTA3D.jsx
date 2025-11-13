import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Text, Float } from '@react-three/drei';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

function PulsingButton() {
  const buttonRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scale = 1 + Math.sin(t * 2) * 0.1;
    buttonRef.current.scale.set(scale, scale, scale);
    buttonRef.current.rotation.y = t * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={buttonRef}>
        <RoundedBox args={[2, 0.8, 0.3]} radius={0.1} smoothness={4}>
          <meshStandardMaterial 
            color="#ff7a00"
            emissive="#ff7a00"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </RoundedBox>
        <Text
          position={[0, 0, 0.16]}
          fontSize={0.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
        >
          Take Action
        </Text>
      </group>
    </Float>
  );
}

function FloatingParticles() {
  const particlesRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    particlesRef.current.rotation.y = t * 0.1;
  });

  const particles = [];
  for (let i = 0; i < 50; i++) {
    const angle = (i / 50) * Math.PI * 2;
    const radius = 3 + Math.random();
    particles.push({
      position: [
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 2,
        Math.sin(angle) * radius
      ],
      color: ['#ff7a00', '#007bff', '#28a745'][i % 3]
    });
  }

  return (
    <group ref={particlesRef}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial 
            color={particle.color}
            emissive={particle.color}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, 0, -10]} color="#007bff" intensity={0.5} />
      <spotLight position={[0, 5, 5]} angle={0.5} penumbra={1} intensity={1} />
      
      <PulsingButton />
      <FloatingParticles />
    </>
  );
}

export default function CTA3D() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <div ref={ref} className="relative min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black py-20 flex items-center justify-center">
      <div className="absolute inset-0 h-[600px]">
        <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
          <Scene3D />
        </Canvas>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10 container mx-auto px-4 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
          Ready to Make a Difference?
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Join us in empowering Tunisian youth. Every contribution, big or small, creates lasting impact.
        </p>

        <motion.button
          onClick={() => setExpanded(!expanded)}
          className="px-12 py-4 bg-youth-orange hover:bg-orange-600 text-white text-xl font-bold rounded-full transition-all transform hover:scale-105 shadow-2xl hover:shadow-youth-orange/50 mb-8"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {expanded ? 'Choose Your Action' : 'Get Involved'}
        </motion.button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 20, height: 0 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-youth-orange/20 to-transparent p-8 rounded-lg border border-youth-orange/30 hover:border-youth-orange/60 transition-all cursor-pointer group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">💰</div>
                <h3 className="text-2xl font-bold text-youth-orange mb-3">Donate</h3>
                <p className="text-gray-300 mb-4">
                  Support our programs and help us reach more youth across Tunisia.
                </p>
                <button className="px-6 py-2 bg-youth-orange hover:bg-orange-600 text-white font-semibold rounded-full transition-all">
                  Donate Now
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-youth-blue/20 to-transparent p-8 rounded-lg border border-youth-blue/30 hover:border-youth-blue/60 transition-all cursor-pointer group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🤝</div>
                <h3 className="text-2xl font-bold text-youth-blue mb-3">Volunteer</h3>
                <p className="text-gray-300 mb-4">
                  Share your skills and time to mentor and train young Tunisians.
                </p>
                <button className="px-6 py-2 bg-youth-blue hover:bg-blue-600 text-white font-semibold rounded-full transition-all">
                  Join Us
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-youth-green/20 to-transparent p-8 rounded-lg border border-youth-green/30 hover:border-youth-green/60 transition-all cursor-pointer group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🤝</div>
                <h3 className="text-2xl font-bold text-youth-green mb-3">Partner</h3>
                <p className="text-gray-300 mb-4">
                  Collaborate with us to create employment opportunities for youth.
                </p>
                <button className="px-6 py-2 bg-youth-green hover:bg-green-600 text-white font-semibold rounded-full transition-all">
                  Partner With Us
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
