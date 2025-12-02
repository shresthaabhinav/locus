"use client";
import { motion } from "framer-motion";

export default function About() {
  const glows = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px]",
    "bottom-0 right-10 w-[420px] h-[420px] opacity-15 blur-[140px] delay-300",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-10 blur-[100px]",
  ];
  return (
    <section
      id="aboutUs"
      className="w-full items-center justify-center relative text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        {/* {glows.map((c, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse ${c}`}
          />
        ))} */}
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 lg:px-12 py-20 flex flex-col gap-12">
        <motion.div
          className="flex flex-col md:flex-row items-center md:items-stretch gap-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay:0.3 }}
          // viewport={{ once: true, amount: 0.4 }}
        >
          

          <div className="flex-1 flex flex-col justify-center text-center md:text-left">
            <h2
              className="bg-black text-4xl sm:text-5xl font-semibold tracking-tight bg-clip-text text-transparent"
            >
              About Us
            </h2>
            <p className="mt-4 text-base sm:text-md max-w-2xl md:max-w-3xl text-gray-700 leading-relaxed text-justify">
              Locus Enterprises, a leading software house, systems integrator,
              and technology provider, epitomizes innovation and excellence in
              delivering intelligent technical solutions and consulting services
              to businesses, organizations, and government entities. With a
              primary focus on enabling efficient and secure access and
              communication with diverse information resources and services, the
              company cultivates a challenging environment that encourages
              initiative and fosters commitment to clients' business objectives.
             
            </p>
          </div>
          <motion.div
            className="relative w-[220px] h-[180px] md:w-[220px] h-[220px]
            rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#1cd8d2]/20 to-[#302b63]/20
            border-[#1cd8d2]/25"
          >
            <img
              src="/img2/artificial.gif"
              alt="about"
              className="absolute inset-0"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
