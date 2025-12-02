"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function CarouselScale() {
  const [api, setApi] = React.useState(null);
  const [current, setCurrent] = React.useState(0);

  // Original slides
  const slides = [
    {
      id: 1,
      title: "Commitment to Quality",
      img: "/img1/Commitment-to-Quality.png",
      desc: "In our IT company, quality is not just a goal; it's a standard we uphold in every aspect of our operations. From software development to client interactions, we strive for perfection, ensuring that our products and services meet the highest standards of excellence. Through rigorous assessment and continuous evolution, we constantly refine our processes and practices to deliver superior outcomes for our clients."   },
    {
      id: 2,
      title: "Culture of Innovation",
      img: "/img1/Culture-of-Innovation.png",
      desc: "At the heart of our IT company lies a deep-rooted passion for innovation. We embrace change and actively seek out opportunities to reinvent ourselves, pushing the boundaries of what's possible in the technology landscape. Whether it's exploring emerging technologies or pioneering novel solutions, our team is dedicated to staying at the forefront of innovation, driving positive change and transformation.",
    },
    {
      id: 3,
      title: "Collaborative Teamwork",
      img: "/img1/Collaborative-Teamwork.png",
      desc: "We understand that the most impactful achievements are often the result of collaborative effort. In our IT company, teamwork is not just encouraged; it's ingrained in our culture. We foster an environment where ideas are shared freely, and diverse perspectives are valued. By working together seamlessly and leveraging each other's strengths, we amplify our collective impact and deliver exceptional results for our clients.",
    },
    {
      id: 4,
      title: "Continuous Improvement",
      img: "/img1/Continuous-Improvement.png",
      desc: "Our commitment to excellence extends beyond the status quo. We believe in the power of continuous improvement, constantly seeking ways to refine our processes, enhance our skills, and adapt to evolving market trends. Through ongoing learning and development initiatives, we empower our team members to grow both personally and professionally, ensuring that we remain at the forefront of the industry and deliver unparalleled value to our clients.",
    },
    {
      id: 5,
      title: "Innovative Solutions",
      img: "/img1/Innovative-Solutions.png",
      desc: "In our IT company, innovation isn't just a buzzword; it's the driving force behind everything we do. We are relentless in our pursuit of groundbreaking solutions that address the unique challenges faced by our clients. By embracing creativity, curiosity, and forward-thinking, we develop innovative products and services that not only meet but exceed the expectations of our clients, positioning them for success in a rapidly evolving digital landscape.",
    },
    {
      id: 6,
      title: "Client-Centric Approach",
      img: "/img1/Client-Centric-Approach.png",
      desc: "Our clients are at the center of everything we do. We take the time to truly understand their needs, goals, and pain points, and tailor our solutions accordingly. By fostering open communication, transparency, and trust, we build strong partnerships with our clients, becoming their trusted advisors and strategic allies. Our unwavering dedication to client satisfaction drives us to go above and beyond.",
    },

  ];

  // Duplicate slides for infinite loop effect
  const loopedSlides = [...slides, ...slides, ...slides];
  const totalSlides = slides.length; // Only count original slides

  React.useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() % totalSlides);
    });
  }, [api, totalSlides]);

  return (
    <Carousel
      plugins={[Autoplay({ delay: 3000 })]}
      setApi={setApi}
      className="mx-auto w-full max-w-sm md:max-w-xl lg:max-w-6xl"
    >
      <CarouselContent>
        {loopedSlides.map((slide, index) => {
          // activeIndex only checks against original slides
          const activeIndex = (current + 1) % totalSlides;
          const isActive = index % totalSlides === activeIndex;

          return (
            <CarouselItem
              key={index} // use index since duplicated
              className="md:basis-1/1 lg:basis-1/3 transition-transform duration-300"
            >
              <div
                className={`p-1 transition-transform duration-300 ${
                  isActive ? "scale-100 10" : "scale-90 opacity-90"
                }`}
              >
                <Card className="shadow-lg">
                  <CardContent className="flex h-[480px] md:h-[480px] lg:h-[500px] hover:text-blue-500 delay:500 px-2 py-6">
                    <div className="w-full h-full flex flex-col gap-3">
                      {/* Title */}
                      <div className="flex items-center justify-center">
                        <span className="text-center text-lg sm:text-xl font-semibold px-1">
                          {slide.title}
                        </span>
                      </div>

                      {/* Image */}
                      <div className="flex justify-center items-center flex-grow">
                        <Image
                          src={slide.img}
                          alt={slide.title}
                          width={100}
                          height={100}
                          className="object-contain rounded-md max-h-[90%]"
                        />
                      </div>

                      {/* Description */}
                      <div className="flex justify-start px-4">
                        <span className="text-zinc-500 text-justify text-xs md:text-sm leading-relaxed">
                          {slide.desc}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                      <div className="w-full h-2 bg-green-400 rounded-b-[100px] mt-3"></div>
                </Card>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
