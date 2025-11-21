import React, { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html, useTexture, Box, Plane, Environment } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, ZoomIn, ZoomOut, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';
import { disposeThreeObject, getViewportInfo } from '../utils/performance';

// 3D Room Component
const Room3D = ({ room }) => {
  const meshRef = useRef()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  // Load textures for room images
  const textures = useTexture(room.images)
  
  useFrame((state) => {
    // Gentle floating animation
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
  })

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % room.images.length)
  }

  return (
    <group ref={meshRef}>
      {/* Room Walls */}
      <Box args={[8, 4, 8]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#f8fafc" 
          transparent 
          opacity={0.1}
          wireframe={true}
        />
      </Box>
      
      {/* Floor */}
      <Plane 
        args={[8, 8]} 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -2, 0]}
      >
        <meshStandardMaterial color="#e2e8f0" />
      </Plane>
      
      {/* Image Display Planes */}
      {room.images.map((image, index) => {
        const angle = (index / room.images.length) * Math.PI * 2
        const radius = 3
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        
        return (
          <group key={index} position={[x, 0, z]}>
            <Plane 
              args={[2.5, 1.8]} 
              rotation={[0, -angle + Math.PI, 0]}
            >
              <meshStandardMaterial 
                map={textures[index]} 
                transparent
                opacity={index === currentImageIndex ? 1 : 0.7}
              />
            </Plane>
            
            {/* Image Frame */}
            <Box 
              args={[2.6, 1.9, 0.1]} 
              position={[0, 0, -0.05]}
              rotation={[0, -angle + Math.PI, 0]}
            >
              <meshStandardMaterial color="#374151" />
            </Box>
          </group>
        )
      })}
      
      {/* Room Title */}
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.5}
        color="#1e293b"
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter-bold.woff"
      >
        {room.name}
      </Text>
      
      {/* Room Features */}
      {room.features.map((feature, index) => (
        <Text
          key={index}
          position={[0, 1.8 - index * 0.3, 0]}
          fontSize={0.2}
          color="#64748b"
          anchorX="center"
          anchorY="middle"
        >
          • {feature}
        </Text>
      ))}
      
      {/* Interactive Elements */}
      <Box 
        args={[0.5, 0.5, 0.5]} 
        position={[2, -1, 2]}
        onClick={nextImage}
      >
        <meshStandardMaterial color="#3b82f6" />
      </Box>
    </group>
  )
}

// Loading Component
const LoadingRoom = () => (
  <Box args={[1, 1, 1]}>
    <meshStandardMaterial color="#60a5fa" wireframe />
  </Box>
)

// Main 3D Modal Component
const Room3DModal = ({ room, isOpen, onClose }) => {
  const [showInfo, setShowInfo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const canvasRef = useRef();
  const viewport = getViewportInfo();

  useEffect(() => {
    // Cleanup Three.js objects when component unmounts
    const canvas = canvasRef.current;
    return () => {
      if (canvas) {
        const scene = canvas.scene;
        if (scene) {
          scene.traverse((child) => {
            disposeThreeObject(child);
          });
        }
      }
    };
  }, []);

  if (!isOpen || !room) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-6xl h-[80vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-white/95 backdrop-blur-sm border-b p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{room.name}</h2>
              <p className="text-gray-600">3D Interactive Tour</p>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowInfo(!showInfo)}
                className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
              >
                <Info className="w-5 h-5" />
              </button>
              
              <button
                onClick={onClose}
                className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 3D Canvas */}
        <div className="w-full h-full pt-20 pb-16">
          <Canvas
          ref={canvasRef}
          camera={{ 
            position: [0, 2, 5], 
            fov: viewport.isMobile ? 60 : 50 
          }}
          gl={{ 
            antialias: !viewport.isMobile,
            pixelRatio: Math.min(viewport.pixelRatio, 2)
          }}
          onCreated={() => setIsLoading(false)}
        >
            <Suspense fallback={<LoadingRoom />}>
              {/* Lighting */}
              <ambientLight intensity={0.6} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <pointLight position={[-10, -10, -5]} intensity={0.5} />
              
              {/* Environment */}
              <Environment preset="apartment" />
              
              {/* Room Component */}
              <Room3D room={room} />
              
              {/* Controls */}
              <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                minDistance={3}
                maxDistance={15}
                maxPolarAngle={Math.PI / 2}
              />
            </Suspense>
          </Canvas>
        </div>

        {/* Controls Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <RotateCcw className="w-4 h-4" />
                <span>Drag to rotate</span>
              </div>
              <div className="flex items-center space-x-1">
                <ZoomIn className="w-4 h-4" />
                <span>Scroll to zoom</span>
              </div>
            </div>
            
            <div className="text-sm text-gray-500">
              {room.images.length} photos • {room.size}
            </div>
          </div>
        </div>

        {/* Info Panel */}
        {showInfo && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="absolute top-20 right-4 bottom-16 w-80 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border p-6 overflow-y-auto"
          >
            <h3 className="text-lg font-bold mb-4">Room Details</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                <p className="text-sm text-gray-600">{room.description}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Features</h4>
                <ul className="space-y-1">
                  {room.features.map((feature, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Size</h4>
                <p className="text-sm text-gray-600">{room.size}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/90 flex items-center justify-center">
            <div className="text-center">
              <div className="loading mb-4"></div>
              <p className="text-gray-600">Loading 3D room tour...</p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default Room3DModal