
"use client";
import { useState } from "react";
import Image from "next/image";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do you take insurance?",
      answer: "Answer goes here."
    },
    {
      question: "What are your rates?",
      answer: "Answer goes here."
    },
    {
      question: "Do you have any openings?",
      answer: "Answer goes here."
    }
  ];

  return (
    <section className="w-full bg-[#faf7f1] px-8 md:px-24 py-24">
      <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32 max-w-7xl">
        
        {/* LEFT SIDE - Arched Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-start">
          <div className="relative ml-20 w-72 h-112.5 sm:w-80 sm:h-125 md:w-116 md:h-172 rounded-t-full overflow-hidden">
            <Image
              src="/FAQ.webp" 
              alt="Close up of purple textured plants"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* RIGHT SIDE - FAQ Content */}
        <div className="w-full font-gopher">
          <h2 className="text-5xl md:text-6xl font-medium text-[#233714] mb-20">FAQs</h2>
          <div className="border-t border-[#233714]">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-[#233714]">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)}
                  className="flex items-center w-full py-2 text-left group">
                  <span className="text-7xl font-thin  text-[#233714] mr-6 transition-transform duration-700 ease-in-out">
                    {openIndex === index ? "−" : "+"}
                  </span>
                  <span className="text-xl font-medium text-[#233714] md:text-5xl whitespace-nowrap">
                    {faq.question}
                  </span>
                </button>

               {/* answer here */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-40 pb-8" : "max-h-0"
                  }`}
                >
                  <p className="text-[#1a2e1a] text-lg leading-relaxed font-light">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;