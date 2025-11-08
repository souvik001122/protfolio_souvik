import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="py-12">
      <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
        <h1 className="text-4xl md:text-6xl font-bold">Hi, I’m Your Name.</h1>
        <p className="mt-4 text-lg max-w-2xl">I design and build modern web apps. I focus on performance, accessibility and delightful UX.</p>
      </motion.div>
    </section>
  )
}
