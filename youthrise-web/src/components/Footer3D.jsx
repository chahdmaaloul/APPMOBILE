import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function NeonIcon({ position, color, index }) {
  const iconRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    iconRef.current.rotation.y = t * 0.5 + index;
    iconRef.current.material.emissiveIntensity = Math.sin(t * 2 + index) * 0.3 + 0.7;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={iconRef} position={position}>
        <torusGeometry args={[0.3, 0.1, 16, 32]} />
        <meshStandardMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={1}
          toneMapped={false}
        />
      </mesh>
    </Float>
  );
}

function Scene3D() {
  const icons = [
    { position: [-3, 0, 0], color: '#ff7a00' },
    { position: [-1, 0, 0], color: '#007bff' },
    { position: [1, 0, 0], color: '#28a745' },
    { position: [3, 0, 0], color: '#ff7a00' },
  ];

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 5]} intensity={1} />
      
      {icons.map((icon, i) => (
        <NeonIcon key={i} {...icon} index={i} />
      ))}
    </>
  );
}

export default function Footer3D() {
  const socialLinks = [
    { name: 'Facebook', icon: '📘', color: 'youth-blue' },
    { name: 'Twitter', icon: '🐦', color: 'youth-blue' },
    { name: 'LinkedIn', icon: '💼', color: 'youth-blue' },
    { name: 'Instagram', icon: '📷', color: 'youth-orange' },
  ];

  return (
    <footer className="relative w-full bg-black border-t border-youth-orange/30">
      <div className="h-[200px] w-full">
        <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
          <Scene3D />
        </Canvas>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-youth-orange mb-4">YouthRise</h3>
            <p className="text-gray-400">
              Empowering Tunisian youth through decent work and entrepreneurship.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-youth-orange transition-colors">About Us</a></li>
              <li><a href="#programs" className="text-gray-400 hover:text-youth-orange transition-colors">Programs</a></li>
              <li><a href="#impact" className="text-gray-400 hover:text-youth-orange transition-colors">Impact</a></li>
              <li><a href="#team" className="text-gray-400 hover:text-youth-orange transition-colors">Team</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Get Involved</h4>
            <ul className="space-y-2">
              <li><a href="#donate" className="text-gray-400 hover:text-youth-green transition-colors">Donate</a></li>
              <li><a href="#volunteer" className="text-gray-400 hover:text-youth-green transition-colors">Volunteer</a></li>
              <li><a href="#partner" className="text-gray-400 hover:text-youth-green transition-colors">Partner</a></li>
              <li><a href="#careers" className="text-gray-400 hover:text-youth-green transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 Tunis, Tunisia</li>
              <li>📧 info@youthrise.tn</li>
              <li>📞 +216 XX XXX XXX</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className={`text-3xl hover:scale-110 transition-transform`}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            <div className="text-gray-400 text-center md:text-right">
              <p className="mb-2">© 2023 YouthRise NGO. All rights reserved.</p>
              <div className="flex space-x-4 justify-center md:justify-end">
                <a href="#privacy" className="hover:text-youth-orange transition-colors">Privacy Policy</a>
                <span>|</span>
                <a href="#terms" className="hover:text-youth-orange transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="inline-flex items-center space-x-2 text-gray-400"
          >
            <span>Aligned with</span>
            <span className="px-3 py-1 bg-youth-green/20 border border-youth-green/30 rounded-full text-youth-green font-semibold">
              SDG 8
            </span>
            <span>Decent Work and Economic Growth</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
