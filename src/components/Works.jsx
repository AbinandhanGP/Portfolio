import React from 'react'
import { motion } from 'framer-motion'
import { projects } from '../constants'
import { fadeIn, staggerContainer, textVariant } from '../utils/motion'

const Works = () => {
  return (
    <section id='work' className='relative z-0 px-6 sm:px-16 py-16 overflow-hidden'>
      <div className='relative mx-auto max-w-7xl flex flex-col justify-center items-center'>
        <motion.div
          variants={textVariant(0.2)}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.2 }}
          className='mb-10'
        >
          <p className='text-secondary uppercase tracking-[0.2em] text-sm'>Projects</p>
          <h2 className='text-purple-600 text-4xl sm:text-5xl font-bold mt-3'>My Work</h2>
          <p className='mt-4 max-w-2xl text-secondary'>A collection of recent projects and case studies, built with modern web technologies and user-first design.</p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.15, 0)}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.2 }}
          className='grid gap-8 place-items-center'
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              variants={fadeIn('up', 'tween', index * 0.15, 0.75)}
              className='relative w-full max-w-[480px] rounded-[30px] border border-white/10 bg-[#0b1321]/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-transform hover:-translate-y-2'
            >
              <div onClick={() => window.open("https://abinsight.online",'_blank')}>
                <img
                  src={project.image}
                  alt={project.name}
                  className='h-48 w-full rounded-3xl object-cover mb-5 cursor-pointer'
                />
              </div>
              <div className='flex items-center justify-between gap-4 mb-4'>
                <h3 className='text-white text-xl font-semibold'>{project.name}</h3>
                <a
                  href={project.source_code_link}
                  target='_blank'
                  rel='noreferrer'
                  className='text-sm text-violet-300 hover:text-violet-100'
                >
                  Source
                </a>
              </div>
              <p className='text-secondary text-sm leading-6'>{project.description}</p>
              <div className='mt-5 flex flex-wrap gap-2'>
                {project.tags.map((tag) => (
                  <span key={tag.name} className={`rounded-full border border-white/10 px-3 py-1 text-xs ${tag.color}`}>
                    #{tag.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Works