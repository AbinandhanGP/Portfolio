import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'

const SpaceBackground = () => {
  return (
    <div className='fixed inset-0 -z-10 pointer-events-none bg-[#020114]'>
      <Canvas className='absolute inset-0' style={{ width: '100%', height: '100%' }} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0, 15], fov: 45 }}>
        <color attach='background' args={['#020114']} />
        <fog attach='fog' args={['#020114', 10, 25]} />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.2} />
        <Stars radius={180} depth={220} count={16000} factor={6} saturation={0} fade speed={1.2} />
      </Canvas>
    </div>
  )
}

export default SpaceBackground
