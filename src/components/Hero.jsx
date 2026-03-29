import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Environment, useGLTF } from '@react-three/drei'
import { technologies } from '../constants'

function RotatingAsteroid({ children }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime()
      const radius = 3.8
      const orbitX = Math.cos(t * 0.35) * radius
      const orbitY = Math.sin(t * 0.3) * 2

      ref.current.rotation.y += delta * 0.4
      ref.current.rotation.x += delta * 0.4
      ref.current.position.set(orbitX, orbitY, -0.2)
    }
  })

  return <group ref={ref}>{children}</group>
}

const Hero = () => {
  const { scene } = useGLTF('/meteorite.glb')

  return (
    <div id='about' className='w-screen h-screen relative flex flex-col items-center mx-auto'>
      <Canvas className='absolute inset-0' style={{ width: '100%', height: '100%', background: 'transparent' }} gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 8], fov: 50 }}>
        <fog attach='fog' args={['#020114', 8, 18]} />

        <ambientLight intensity={0.18} />
        <directionalLight position={[4, 6, 2]} intensity={1.2} color='#ffe4c4' />
        <pointLight position={[-3, 2, 5]} intensity={0.7} color='#7fc6ff' />
        <spotLight
          position={[5, 5, 5]}
          angle={0.4}
          penumbra={0.6}
          intensity={1}
          color='#a6d8ff'
        />

        <Environment preset='city' background={false} />

        <RotatingAsteroid>
          <primitive object={scene} scale={1.8} />
        </RotatingAsteroid>
        <OrbitControls
          enableRotate={true}
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>

      <div className='absolute top-60 md:top-1/4 left-1/2 z-40 -translate-x-1/2 h-auto w-[85vw] sm:w-[45vw] max-w-[680px] rounded-[32px] border border-white/10 bg-black/30 p-6 sm:p-8 text-center shadow-[0_0_60px_rgba(0,0,0,0.25)] backdrop-blur-xl'>
        <h1 className='text-3xl font-semibold leading-tight text-white'>Hi, I'm <span className='text-violet-400'>Abinandhan</span></h1>
        <p className='text-sm uppercase tracking-[0.35em] text-violet-200/90 mb-3'>Full Stack Developer</p>
        <p className='mt-6 text-sm leading-7 text-secondary max-w-xl mx-auto'>I am passionate about creating innovative web applications and solving complex problems with elegant code.</p>
        <p className='mt-4 text-sm leading-7 text-white/80 max-w-xl mx-auto'>Recently have been working on machine learning, cloud deployment, and building full-stack systems that feel fast, intuitive, and modern.</p>

        <div className='mt-8'>
          <p className='text-xs uppercase tracking-[0.35em] text-violet-200/70 mb-4'>Tech stack</p>
          <div className='grid grid-cols-4 gap-3 justify-items-center'>
            {technologies
              .filter((tech) => !['Redux Toolkit', 'MongoDB', 'figma', 'CSS 3', 'HTML 5'].includes(tech.name))
              .map((tech) => (
                <div key={tech.name} className='flex flex-col items-center gap-2'>
                <div className='flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-2'>
                  <img src={tech.icon} alt={tech.name} className='h-full w-full object-contain' />
                </div>
                <span className='text-[11px] text-secondary text-center'>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Hero