"use client";
import { motion, useMotionValue } from "framer-motion";
import Image from "next/image";
import emblem from "../../../public/img2/Emblem_of_Nepal.png";
import police from "../../../public/img2/nepal_police.png";
import prime from "../../../public/img2/prime.png";
import { useEffect, useRef, useState } from "react";

export default function OurClients() {
  const clients = [
    {
      image: emblem,
      name1: "नेपाल सरकार",
      name2: "सङघीय मामिला तथा सामान्य प्रशासन मन्‍त्रालय",
      name3: "राष्ट्रिय किताबखाना",
    },
    {
      image: prime,
      name1: "Prime Bank",
      name2: "Commercial",
      name3: "Prime Commercial Bank Ltd.",
    },
    {
      image: emblem,
      name1: "नेपाल सरकार",
      name2: "भौतिक पूर्वाधार तथा यातायात मन्त्रालय",
      name3: "सडक बिभाग",
    },
    {
      image: police,
      name1: "नेपाल प्रहरी",
      name2: "उत्कृष्टताको लागी केन्द्र",
      name3: "राष्ट्रिय प्रहरी प्रशिक्षण प्रतिष्ठान",
    },
    {
      image: emblem,
      name1: "नेपाल सरकार",
      name2: "Nepal Sarkar",
      name3: "Nepal Sarkar",
    },
  ];
  const repeated = [...clients, ...clients, ...clients];

  const [dir, setDir] = useState(-1);
  const [active, setActive] = useState(false);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const touchY = useRef(null);
  const x = useMotionValue(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting && entry.intersectionRatio > 0.1);
      },
      {
        threshold: [0.1],
      }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;

    const onWheel = (e) => setDir(e.deltaY > 0 ? -1 : 1);
    const onTouchStart = (e) => (touchY.current = e.touches[0].clientY);
    const onTouchMove = (e) => {
      if (touchY.current == null) return;
      const delta = e.touches[0].clientY - touchY.current;
      setDir(delta > 0 ? 1 : -1);
      touchY.current = e.touches[0].clientY;
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () =>{
        window.removeEventListener('wheel', onWheel);
        window.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchmove', onTouchMove);
    }
  },[active]);

  useEffect(()=>{
    let id;
    let last = performance.now();
    const speed = 80;

    const tick = (now) =>{
        const dt = (now-last)/1000;
        last = now;
        let next = x.get() + speed*dir*dt;
        const loop = trackRef.current?.scrollWidth/2 || 0;

        if(loop){
            if(next <= -loop) next += loop;
            if(next >= 0) next -= loop;
        }
        x.set(next)
        id = requestAnimationFrame(tick)
    }
        id = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(id);
  },[dir, x]);

  return (
    <section
      id="ourClients"
      ref={sectionRef}
      className="bg-zinc-50 w-full h-1/2 py-14 flex flex-col items-center justify-center text-black"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]
        opacity-20 blur-[120px] animate-pulse"
        />
        <div
          className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]
        opacity-20 blur-[120px] animate-pulse delay-500"
        />
      </div>

      <motion.h2
        className="text-4xl mt-5 sm:text-5xl font-semibold bg-clip-text text-transparent bg-black z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Our Clients
      </motion.h2>

      <motion.p
        className="mt-2 mb-8 text-black text-base sm:text-lg z-10"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Pleasure to work with
      </motion.p>

      <div className="relative w-full overflow-hidden mt-4">
        <motion.div
          ref={trackRef}
          className="flex gap-30 text-6xl text-[#1cd8d2]"
          style={{x, whiteSpace: 'nowrap', willChange: "transform"}}
        >
          {repeated.map((s, i) => (
            <div key={i} className="bg-white px-2 py-6 border border-zinc-300 min-w-[300px] rounded">
              <div
                className="flex flex-col items-center min-w-[120px]"
                aria-label={s.name}
                title={s.name}
              >
                <Image
                  src={s.image}
                  alt={s.name1}
                  width={100}
                  height={100}
                  className="object-contain hover:scale-[1.20] transition-transform duration-300"
                />
                <div className="mt-4 flex flex-col items-center">
                  <p className="text-blue-400 text-base">{s.name1}</p>
                  <p className="text-red-700 text-xs">{s.name2}</p>
                  <p className="mt-1 text-black text-sm">{s.name3}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
