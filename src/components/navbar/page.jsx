"use client";
import { useEffect, useRef, useState } from "react";
import OverlayMenu from "../overlayMenu/page";
import Image from "next/image";
import { FiMenu } from "react-icons/fi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [forceVisible, setForceVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const lastScrollY = useRef(0);
  const timerId = useRef(null);

  // Scroll observer for home section
  useEffect(() => {
    const homeSection = document.querySelector("#home");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setForceVisible(true);
          setVisible(true);
        } else {
          setForceVisible(false);
        }
      },
      { threshold: 0.1 }
    );
    if (homeSection) observer.observe(homeSection);
    return () => {
      if (homeSection) observer.unobserve(homeSection);
    };
  }, []);

  // Hide/show navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (forceVisible) {
        setVisible(true);
        return;
      }
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current) {
        setVisible(false);
      } else {
        setVisible(true);
        if (timerId.current) clearTimeout(timerId.current);
        timerId.current = setTimeout(() => setVisible(false), 3000);
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId.current) clearTimeout(timerId.current);
    };
  }, [forceVisible]);

  // Sections for navbar links
  const sections = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "aboutUs" },
    { name: "Services", id: "services" },
    { name: "Why Us", id: "whyUs" },
    { name: "Our Clients", id: "ourClients" },
    { name: "Contact", id: "contact" },
  ];

 useEffect(() => {
  const handleScroll = () => {
    let currentSection = "home";
    let closestDistance = Infinity;

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        const distance = Math.abs(rect.top); // distance from top
        if (rect.top <= 100 && distance < closestDistance) {
          closestDistance = distance;
          currentSection = section.id;
        }
      }
    });

    setActiveSection(currentSection);
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll(); // initial
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  // Smooth scroll function
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="w-full flex justify-center items-center">
        <nav
          className={`max-w-[1000px] fixed top-0 left-1/2 w-full bg-gradient-to-r from-[#fffefe] via-[#fffefe] to-[#fffefe] flex items-center justify-between
            px-4 py-1 z-50 transition-transform duration-300 rounded-sm shadow-xl
            transform -translate-x-1/2
            ${visible ? "translate-y-0" : "translate-y-2"}`}
        >
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div
              onClick={() => scrollToSection("home")}
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-16 relative cursor-pointer"
            >
              <Image
                src="/img2/logo_locus.jpg"
                alt="logo"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="block lg:hidden">
            <button
              onClick={() => setMenuOpen(true)}
              className="text-black text-3xl focus:outline-none"
              aria-label="open Menu"
            >
              <FiMenu />
            </button>
          </div>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center space-x-6 gap-6">
            {sections.slice(0, -1).map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-black font-medium transition-colors duration-300 ${
                  activeSection === item.id ? "text-blue-500 border-b-2 border-blue-500" : ""
                } hover:text-blue-500`}
              >
                {item.name}
              </button>
            ))}
          </div>
          {/* "Contact" as button with gradient */}
          <button
            onClick={() => scrollToSection("contact")}
            className="hidden md:inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-2 rounded-md font-medium shadow-lg hover:opacity-90 transition-opacity duration-300"
          >
            Get In Touch
          </button>
        </nav>

        {/* Mobile overlay menu */}
        <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </>
  );
}
