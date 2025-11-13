import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import { motion, useInView } from 'framer-motion';
import * as THREE from 'three';

function TeamCard({ position, name, role, color, index }) {
  const cardRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    cardRef.current.rotation.y = Math.sin(t * 0.5 + index) * 0.3;
    cardRef.current.position.y = Math.sin(t * 0.8 + index) * 0.2;
    
    if (hovered) {
      cardRef.current.scale.lerp(new THREE.Vector3(1.1, 1.1, 1.1), 0.1);
    } else {
      cardRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
    }
  });

  return (
    <group 
      ref={cardRef} 
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <RoundedBox args={[1.5, 2, 0.1]} radius={0.05} smoothness={4}>
        <meshStandardMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.5 : 0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </RoundedBox>
      
      <mesh position={[0, 0.4, 0.06]}>
        <circleGeometry args={[0.3, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      <Text
        position={[0, -0.2, 0.06]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.3}
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        {name}
      </Text>
      
      <Text
        position={[0, -0.5, 0.06]}
        fontSize={0.1}
        color="#cccccc"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.3}
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        {role}
      </Text>
    </group>
  );
}

function Scene3D() {
  const teamMembers = [
    { name: 'Fatima Ben Ali', role: 'Executive Director', color: '#ff7a00', position: [-3, 0, 0] },
    { name: 'Mohamed Trabelsi', role: 'Program Manager', color: '#007bff', position: [-1, 0, 0] },
    { name: 'Leila Mansour', role: 'Partnerships Lead', color: '#28a745', position: [1, 0, 0] },
    { name: 'Youssef Khediri', role: 'Training Coordinator', color: '#ff7a00', position: [3, 0, 0] },
  ];

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, 5, -10]} color="#007bff" intensity={0.5} />
      <spotLight position={[0, 10, 5]} angle={0.5} penumbra={1} intensity={1} />
      
      {teamMembers.map((member, i) => (
        <TeamCard key={i} {...member} index={i} />
      ))}
    </>
  );
}

export default function Team3D() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 mb-12"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-4 text-youth-green">
          Our Team
        </h2>
        <p className="text-xl text-center text-gray-300 max-w-3xl mx-auto">
          Meet the passionate individuals driving change and empowering Tunisian youth
        </p>
      </motion.div>

      <div className="h-[500px] w-full mb-12">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <Scene3D />
        </Canvas>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="container mx-auto px-4"
      >
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-youth-orange/10 via-youth-blue/10 to-youth-green/10 p-8 rounded-lg border border-youth-green/30">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 text-white">
            Join Our Team
          </h3>
          <p className="text-gray-300 text-center mb-6">
            We're always looking for passionate individuals who want to make a difference in the lives of Tunisian youth. 
            Whether you're interested in volunteering, internships, or full-time positions, we'd love to hear from you.
          </p>
          <div className="flex justify-center">
            <button className="px-8 py-3 bg-youth-green hover:bg-green-600 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-youth-green/50">
              View Open Positions
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
