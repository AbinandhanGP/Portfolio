import React from 'react'
import { color, motion } from 'framer-motion'
import { fadeIn, textVariant } from '../utils/motion'

const Contact = () => {
  return (
    <motion.section
      id='contact'
      className='relative z-0 px-6 sm:px-16 py-16 overflow-hidden'
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className='absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),transparent_45%),radial-gradient(circle_at_bottom,_rgba(168,85,247,0.18),transparent_35%)] pointer-events-none' />
      <motion.div
        variants={textVariant(0.2)}
        className='relative mx-auto max-w-3xl rounded-[32px] border border-white/10 bg-[#0b1321]/80 p-10 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl'
      >
        <p className='text-secondary uppercase tracking-[0.2em] text-sm'>Get in touch</p>
        <h2 className='text-white text-4xl sm:text-5xl font-bold mt-3'><span style={{ color: '#8f3bf6' }}>Contact</span></h2>
        <p className='mt-4 text-secondary leading-7'>I'm open to new opportunities, freelance work, and collaborations. Reach out if you want to build something together.</p>
        <motion.div variants={fadeIn('up', 'tween', 0.2, 0.75)} className='mt-10 space-y-6'>
          <div className='flex items-start gap-4'>
            <span className='text-2xl'>📧</span>
            <div>
              <p className='text-white font-semibold'>Email</p>
              <p className='text-secondary'>abinandhanprakash@gmail.com</p>
            </div>
          </div>
          <div className='flex items-start gap-4'>
            <span className='text-2xl'>📍</span>
            <div>
              <p className='text-white font-semibold'>Location</p>
              <p className='text-secondary'>Remote / Anywhere</p>
            </div>
          </div>
          <div className='flex items-start gap-4'>
            <span className='text-2xl'>💬</span>
            <div>
              <p className='text-white font-semibold'>Message</p>
              <p className='text-secondary'>Email me directly to discuss your project.</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default Contact