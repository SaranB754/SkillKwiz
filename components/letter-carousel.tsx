"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Abril_Fatface } from "next/font/google";

const bannerFont = Abril_Fatface({ subsets: ["latin"], weight: "400" });

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: CarouselSlide[] = [
    {
      letters: ["H", "I", "R", "E"],
      title: "The World\u2019s Largest Skill Assessment Library",
      description: "Hiring Simplified: connect verified skills with the right opportunities",
      backgroundImage: "/images/homepage/Carousel/web/skill-library.jpg",
    },
    {
      letters: ["S", "K", "I", "L", "L"],
      title: "Skill Assessment",
      description: "Evaluate your knowledge with our comprehensive skill tests",
      backgroundImage: "/images/homepage/Carousel/web/drivers-license.jpg",
    },
    {
      letters: ["Q", "U", "I", "Z"],
      title: "Quiz Excellence",
      description: "Master your skills with engaging quizzes: interactive, fun, and personalized learning designed to boost your knowledge effortlessly.",
      backgroundImage: "/images/homepage/Carousel/web/pick-candidate.jpg",
    },
    {
      letters: ["L", "E", "A", "R", "N"],
      title: "Learning Journey",
      description: "Assessments in Secure Centers",
      backgroundImage: "/images/homepage/Carousel/web/secure-center.jpg",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Restarts on every slide change, so a manual click gets a full 5 seconds
  useEffect(() => {
    const timer = setTimeout(nextSlide, 5000);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  return (
    <section className="w-full" aria-roledescription="carousel">
      <div className="relative overflow-hidden bg-white">
        <div className="relative h-[600px] w-full md:h-[calc(100vh-76px)] md:max-h-[640px] md:min-h-[440px]">
          {slides.map((slide, index) => {
            // Position relative to the current slide, so wrapping around
            // from the last slide to the first still slides one step
            const offset =
              (index - currentSlide + slides.length) % slides.length;
            const position =
              offset === 0
                ? "visible opacity-100 translate-x-0"
                : offset === slides.length - 1
                ? "invisible opacity-0 -translate-x-full"
                : "invisible opacity-0 translate-x-full";
            const Heading = index === 0 ? "h1" : "h2";

            return (
              <div
                key={index}
                className={`absolute inset-0 flex flex-col transition-all duration-500 ease-in-out md:flex-row ${position}`}
              >
                <div className="order-2 flex flex-1 flex-col items-center justify-center px-12 pb-14 text-center md:order-1 md:w-[45%] md:flex-none md:items-start md:pl-16 md:pr-4 md:text-left lg:pl-24">
                  <div className="mb-4 flex gap-2">
                    {slide.letters.map((letter, letterIndex) => (
                      <div
                        key={letterIndex}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#00418d] to-[#0066cc] text-xl font-bold text-white shadow-md transition-transform hover:scale-110 lg:h-11 lg:w-11 lg:text-2xl"
                      >
                        {letter}
                      </div>
                    ))}
                  </div>
                  <Heading
                    className={`${bannerFont.className} mb-3 text-3xl text-[#7b2d2d] lg:text-5xl`}
                  >
                    {slide.title}
                  </Heading>
                  <p className="mb-5 text-gray-700 lg:text-lg">
                    {slide.description}
                  </p>
                  <Link
                    href="/services"
                    className="rounded-full bg-[#f73e5d] px-8 py-3 font-medium text-white transition-all hover:bg-opacity-90"
                  >
                    Get Started
                  </Link>
                </div>

                <div className="relative order-1 h-[260px] md:order-2 md:h-full md:flex-1">
                  <Image
                    src={slide.backgroundImage}
                    alt={slide.title}
                    fill
                    className="object-contain p-4 md:py-10 md:pr-16"
                    priority={index === 0}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
