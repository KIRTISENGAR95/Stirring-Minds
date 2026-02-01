'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import { motion } from 'framer-motion'

export default function Hero3D() {
  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -90 }}
      animate={{ opacity: 1, rotateY: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="w-full h-[500px] relative"
    >
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        
        <Sphere args={[1, 100, 200]} scale={2}>
          <MeshDistortMaterial
            color="#60a5fa"
            attach="material"
            distort={0.5}
            speed={2}
            roughness={0}
          />
        </Sphere>
        
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={2}
        />
      </Canvas>
    </motion.div>
  )
}
