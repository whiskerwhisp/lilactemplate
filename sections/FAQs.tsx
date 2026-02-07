"use client";
import { useState } from "react";
import Image from "next/image";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Who Do You Work With?",
      answer: "Adults experiencing anxiety, trauma, burnout."
    },
    {
      question: "Do You Offer Telehealth?",
      answer: "Yes, across California via secure sessions."
    },
    {
      question: "What Is Your Approach?",
      answer: "Collaborative, evidence-based, trauma-informed care."
    }
  ];

  return (
    <section className="w-full -mb-5 bg-[#f9f7f2] px-8 md:px-24 lg:px-14 py-24 md:py-48 xl:py-24 3xl:scale-150  ">
      <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-20  xl:gap-32 max-w-7xl 3xl:w-full mx-auto">

        {/* LEFT */}
        <div className="w-full -mt-14 md:w-1/2 flex justify-center md:justify-start ">
          <div className="relative  lg:ml-14 w-35 h-52 sm:w-80 sm:h-125 lg:w-77 lg:h-118  md:w-56 md:h-86 xl:w-116 xl:h-172 rounded-t-full overflow-hidden">
            <Image
              src="/FAQ.jpeg"
              alt="Close up of purple textured plants"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full font-libre sm:-mt-36 md:-mt-28 xl:-mt-36">
          <h2 className="text-3xl sm:text-5xl md:text-4xl xl:text-5xl  font-medium text-[#364841] mb-20">
            FAQs
          </h2>

          <div className="border-t -mt-8 xs-mt-8 sm:-mt-6 md:-mt-10 xl:-mt-6 border-[#364841]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={index} className="border-b  border-[#364841]">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex items-center w-full py-3 sm:py-4 text-left"
                  >
                    {/* ICON */}
                    <span className="relative mr-6 h-8 w-8 flex items-center justify-center">

                      {/* horizontal line (static) */}
                      <span className="absolute h-px w-full bg-[#364841]" />

                      {/* vertical line (rotates & hides behind) */}
                      <span
                        className={`absolute h-[90%] w-px bg-gray-600 transition-transform duration-500 ease-in-out ${isOpen ? "rotate-90" : "rotate-180"
                          }`}
                        style={{
                          transformOrigin: "center",
                          zIndex: isOpen ? 0 : 1
                        }}
                      />
                    </span>

                    {/* QUESTION */}
                    <span className="text-[27px] leading-[1.2] font-medium text-[#364841] md:text-3xl lg:text-[33px] xl:text-[43px] xl:whitespace-nowrap">
                      {faq.question}
                    </span>
                  </button>

                  {/* ANSWER */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-40 pb-8" : "max-h-0"
                      }`}
                  >
                    <p className="text-[#364841] text-lg leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;