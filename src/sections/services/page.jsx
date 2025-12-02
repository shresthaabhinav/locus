"use client"
import { motion } from "framer-motion"
import Card from "./card"

export default function Services(){
  return(
    <section id="services" className="bg-zinc-50 flex flex-col justify-center items-center">
      <motion.div
        className="mt-18 font-semibold text-4xl sm:text-5xl flex justify-center items-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        Our Services
      </motion.div>
      <motion.p
        className="mt-2 text-black text-sm sm:text-lg z-10 text-center"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Your growth journey starts with our exceptional services.
      </motion.p>

      <div className="mb-16">
        <Card/>
      </div>
    </section>
  )
}