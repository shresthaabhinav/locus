"use client";
import ParticlesBackground from "@/components/particlesBackground/page";
import { motion } from "framer-motion";
import Image from "next/image";
import contact from "../../../public/img2/contactus.jpg";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.service) newErrors.service = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    alert(`Hello, ${formData.name}! Form submitted.`);
    setFormData({ name: "", email: "", service: "" });
  };

  return (
    <section
      id="contact"
      className="w-full max-w-[1440px] mx-auto min-h-screen relative overflow-hidden text-white py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-center gap-10"
    >

      {/* Left: Image */}
      <motion.div
        className="w-full md:w-1/2 flex justify-center items-center"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="w-full max-w-md md:max-w-lg rounded-2xl shadow-lg overflow-hidden relative"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={contact}
            alt="contact"
            className="object-cover w-full h-80 md:h-[400px]"
          />
        </motion.div>
      </motion.div>

      {/* Right: Form */}
      <motion.div
        className="w-full md:w-1/2 bg-white/10 p-6 md:p-10 rounded-2xl shadow-lg border border-white/20 flex flex-col"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="flex justify-center items-center text-3xl font-light mb-6 text-blue-500">Get In Touch</h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col">
            <label className="mb-1 text-black">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className={`p-2 rounded-md bg-white/10 border ${
                errors.name ? "border-red-500" : "border-gray-400"
              } text-black focus:outline-none focus:border-blue-500`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs">{errors.name}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-black">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className={`p-2 rounded-md bg-white/10 border ${
                errors.email ? "border-red-500" : "border-gray-400"
              } text-black focus:outline-none focus:border-blue-500`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-black">Message</label>
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className={`p-3 text-black rounded-md bg-white/10 border border-gray-400 focus:outline-none focus:border-blue-500`}
              rows={3}
            />
          </div>

            {/* captcha */}
            <div className="w-full">
               <div className="w-[200px] md:w-[300px] px-10 py-2 flex justify-between text-black bg-zinc-100">
               <p>captcha</p>
               </div>
            </div>


          <button
            type="submit"
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors"
          >
            Submit
          </button>
        </form>
      </motion.div>
    </section>
  );
}
