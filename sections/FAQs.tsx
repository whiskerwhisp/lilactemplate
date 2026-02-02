
"use client";
import { useState } from "react";
import Image from "next/image";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do you take insurance?",
      answer: "I am an out-of-network provider. I can provide you with a monthly superbill that you can submit to your insurance company for potential reimbursement."
    },
    {
      question: "What are your rates?",
      answer: "My standard rate is $200 per 50-minute session. I also reserve a limited number of sliding scale spots based on financial need."
    },
    {
      question: "Do you have any openings?",
      answer: "Availability changes weekly. Please reach out via the contact form to inquire about current openings or to be added to the waitlist."
    }
  ];

  return (
    <section className="w-full bg-[#f9f7f2] px-8 md:px-24 py-24">
      <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32 max-w-7xl mx-auto">
        
        {/* LEFT SIDE - Arched Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-start">
          <div className="relative w-72 h-112.5 sm:w-80 sm:h-125 md:w-112.5 md:h-150 rounded-t-full overflow-hidden shadow-sm">
            <Image
              src="/icon.jpg" // Image of the purple fuzzy plants/flowers
              alt="Close up of purple textured plants"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* RIGHT SIDE - FAQ Content */}
        <div className="w-full md:w-1/2">
          <h2 className="text-5xl md:text-6xl font-medium text-[#1a2e1a] mb-12">
            FAQs
          </h2>

          <div className="border-t border-black/20">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-black/20">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="flex items-center w-full py-8 text-left group"
                >
                  <span className="text-2xl font-light text-[#1a2e1a] mr-6 transition-transform duration-300">
                    {openIndex === index ? "−" : "+"}
                  </span>
                  <span className="text-xl md:text-2xl font-medium text-[#1a2e1a] tracking-tight">
                    {faq.question}
                  </span>
                </button>

                {/* Animated Answer Section */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-40 pb-8" : "max-h-0"
                  }`}
                >
                  <p className="text-[#1a2e1a] text-lg leading-relaxed font-light pl-11">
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