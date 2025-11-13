import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

function TimelineNode({ position, year, title, color }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group position={position}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial 
            color={color} 
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <Text
          position={[0, 0.6, 0]}
          fontSize={0.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
        >
          {year}
        </Text>
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.15}
          color="#cccccc"
          anchorX="center"
          anchorY="middle"
          maxWidth={2}
          textAlign="center"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
        >
          {title}
        </Text>
      </group>
    </Float>
  );
}

function TimelineLine() {
  const points = [];
  for (let i = 0; i < 4; i++) {
    points.push(new THREE.Vector3(i * 2 - 3, 0, 0));
  }
  const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);

  return (
    <line geometry={lineGeometry}>
      <lineBasicMaterial color="#ff7a00" linewidth={2} />
    </line>
  );
}

function Scene3D() {
  const timelineData = [
    { year: '2020', title: 'NGO Founded', color: '#ff7a00', position: [-3, 0, 0] },
    { year: '2021', title: 'First Programs', color: '#007bff', position: [-1, 0, 0] },
    { year: '2022', title: 'SDG 8 Partnership', color: '#28a745', position: [1, 0, 0] },
    { year: '2023', title: '1000+ Youth Empowered', color: '#ff7a00', position: [3, 0, 0] },
  ];

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, 0, -10]} color="#007bff" intensity={0.5} />
      
      <TimelineLine />
      {timelineData.map((node, i) => (
        <TimelineNode key={i} {...node} />
      ))}
      
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
}

export default function About3D() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-4 text-youth-orange">
          Our Journey
        </h2>
        <p className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto">
          From humble beginnings to empowering thousands of Tunisian youth through decent work and entrepreneurship
        </p>
      </motion.div>

      <div className="h-[500px] w-full">
        <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
          <Scene3D />
        </Canvas>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="container mx-auto px-4 mt-12"
      >
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-youth-orange/20 to-transparent p-6 rounded-lg border border-youth-orange/30">
            <h3 className="text-2xl font-bold text-youth-orange mb-3">Our Mission</h3>
            <p className="text-gray-300">
              Empowering Tunisian youth through sustainable employment opportunities and entrepreneurship programs aligned with SDG 8.
            </p>
          </div>
          <div className="bg-gradient-to-br from-youth-blue/20 to-transparent p-6 rounded-lg border border-youth-blue/30">
            <h3 className="text-2xl font-bold text-youth-blue mb-3">Our Vision</h3>
            <p className="text-gray-300">
              A Tunisia where every young person has access to decent work and the tools to build their own future.
            </p>
          </div>
          <div className="bg-gradient-to-br from-youth-green/20 to-transparent p-6 rounded-lg border border-youth-green/30">
            <h3 className="text-2xl font-bold text-youth-green mb-3">SDG 8 Commitment</h3>
            <p className="text-gray-300">
              Promoting sustained, inclusive economic growth, full employment, and decent work for all young Tunisians.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
