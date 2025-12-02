"use client";
import Carousel from "@/components/carousel/page";
import { motion } from "framer-motion";

export default function WhyUs() {
  return (
    <div id="whyUs" className="overflow-hidden flex flex-col pb-1 items-center justify-center">
      <motion.div
        className="mt-20 font-semibold text-4xl sm:text-5xl flex justify-center items-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        Why Choose Us?
      </motion.div>
      <motion.p
        className="mt-2 text-black text-sm sm:text-lg z-10 text-center"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Experience the Locus Advantage — Crafted Differently, Designed for You
      </motion.p>

      <div className="my-16 flex justify-center items-center">
        <Carousel />
      </div>
    </div>
  );
}
