"use client";
import Image from "next/image";
import React from "react";

export default function Card() {
  const cards = [
    {
      id: 1,
      title: "Technical Consultation and Application Development",
      img: "/img2/Applications.jpg",
      description:
        "In our IT company, quality is not just a goal; it's a standard we uphold in every aspect of our operations. From software development to client interactions, we strive for perfection, ensuring that our products and services meet the highest standards of excellence. Through rigorous assessment and continuous evolution, we constantly refine our processes and practices to deliver superior outcomes for our clients.",
    },
    {
      id: 2,
      title: "System Integration and Custom Software Solutions",
      img: "/img2/monitors.jpg",
      description:
        "At the heart of our IT company lies a deep-rooted passion for innovation. We embrace change and actively seek out opportunities to reinvent ourselves, pushing the boundaries of what's possible in the technology landscape. Whether it's exploring emerging technologies or pioneering novel solutions, our team is dedicated to staying at the forefront of innovation, driving positive change and transformation.",
    },
    {
      id: 3,
      title: "E-Services and Workflow-Based Portals",
      img: "/img2/e-services3.jpg",
      description:
        "We understand that the most impactful achievements are often the result of collaborative effort. In our IT company, teamwork is not just encouraged; it's ingrained in our culture. We foster an environment where ideas are shared freely, and diverse perspectives are valued. By working together seamlessly and leveraging each other's strengths, we amplify our collective impact and deliver exceptional results for our clients.",
    },
    {
      id: 4,
      title: "Technology Provision and IT Consulting",
      img: "/img2/technology.jpg",
      description:
        "Our commitment to excellence extends beyond the status quo. We believe in the power of continuous improvement, constantly seeking ways to refine our processes, enhance our skills, and adapt to evolving market trends. Through ongoing learning and development initiatives, we empower our team members to grow both personally and professionally, ensuring that we remain at the forefront of the industry and deliver unparalleled value to our clients.",
    },
    {
      id: 5,
      title: "Research Programs and Participation",
      img: "/img2/research1.jpg",
      description:
        "In our IT company, innovation isn't just a buzzword; it's the driving force behind everything we do. We are relentless in our pursuit of groundbreaking solutions that address the unique challenges faced by our clients. By embracing creativity, curiosity, and forward-thinking, we develop innovative products and services that not only meet but exceed the expectations of our clients, positioning them for success in a rapidly evolving digital landscape.",
    },
    {
      id: 6,
      title: "R&D Capacity Enhancement",
      img: "/img2/R&D.jpg",
      description:
        "Our clients are at the center of everything we do. We take the time to truly understand their needs, goals, and pain points, and tailor our solutions accordingly. By fostering open communication, transparency, and trust, we build strong partnerships with our clients, becoming their trusted advisors and strategic allies. Our unwavering dedication to client satisfaction drives us to go above and beyond.",
    },
  ];

  return (
    <div className="mt-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white shadow-2xl rounded flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105"
          >
            {/* Image */}
            <div className="relative w-full h-64 sm:h-72 md:h-80 group overflow-hidden">
              <Image
                src={card.img}
                alt={card.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay only for description */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-500 flex flex-col justify-center items-center opacity-0 group-hover:opacity-90 transition-opacity duration-500 text-center p-6">
                <p className="text-white text-xs md:text-sm">
                  {card.description}
                </p>
              </div>
            </div>

            {/* Title below image */}
            <div className="p-6 text-center">
              <h2 className="text-sm sm:text-lg md:text-xl font-semibold text-gray-800">
                {card.title}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
