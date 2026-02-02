"use client";
import { useState } from "react";

const PersonalBG = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = [
    {
      title: "Education",
      content: "PsyD in Clinical Psychology."
    },
    {
      title: "Licensure",
      content: "Licensed Clinical Psychologist."
    },
    {
      title: "Certifications",
      content: "Trained in evidence-based therapy approaches."
    }
  ];

  return (
    <section className="w-full px-6 sm:px-12 md:px-16 py-20">

      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-semibold text-[#3d4a3a] mb-12">
          Professional Background
        </h2>

        {/* Accordion */}
        <div className="space-y-6 text-left">
          {items.map((item, index) => (
            <div key={index} className="border-b border-[#3d4a3a] pb-4">

              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex justify-between w-full text-lg text-[#3d4a3a]"
              >
                {item.title}
                <span>{openIndex === index ? "−" : "+"}</span>
              </button>

              {openIndex === index && (
                <p className="mt-4 text-[#3d4a3a]">
                  {item.content}
                </p>
              )}

            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default PersonalBG;
