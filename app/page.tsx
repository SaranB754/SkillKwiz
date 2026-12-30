"use client";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="bg-white">
      <div className="relative">
        {/* Four-slide banner */}
        <LetterCarousel />

        {/* SkillKwiz tag below the banner */}
        <div>
          <div className="bg-[#f6c648] text-[#00418d] py-4 px-6 inline-block max-w-[calc(100%-1rem)] transform skew-x-12 -ml-4">
            <div className="transform -skew-x-12">
              <h2 className="text-base font-bold sm:text-xl">
                SkillKwiz – Verified Skills, Simplified Hiring
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
