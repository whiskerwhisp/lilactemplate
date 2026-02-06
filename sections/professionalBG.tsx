"use client";
import { useState } from "react";

const ProfessionalBG = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = [
    {
      title: "Education",
      content:
        "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."
    },
    {
      title: "Licensure",
      content:
        "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."
    },
    {
      title: "Certifications",
      content:
        "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."
    }
  ];

  return (
    <section className="w-full 3xl:min-h-200 3xl:scale-150 3xl:mt-106 3xl:pt-30 flex justify-center items-center   px-6 sm:px-12 md:px-16 py-16 sm:py-20 lg:py-36 bg-[#e5e0da] font-gopher">
      <div className="w-full md:w-[60%] 3xl:w-[10%] mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl xxs:text-[26px] md:text-4xl lg:w-[70%]  lg:mx-auto font-medium text-[#233714] mb-12">
          My Professional Background
        </h2>

        {/* Accordion */}
        <div className="space-y-3 text-left border-t border-[#233714] pt-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="border-b border-[#233714] pb-2">
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex justify-between items-center w-full text-xl text-[#233714]"
                >
                  {item.title}

                  {/* ICON */}
                  <span className="relative mr-4 h-6 w-6 flex items-center justify-center">
                    {/* horizontal line */}
                    <span className="absolute h-px w-full bg-[#233714]" />

                    {/* vertical line */}
                    <span
                      className={`absolute h-full w-px bg-[#233714] transition-transform duration-300 ease-in-out ${isOpen ? "rotate-90" : "rotate-180"
                        }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-2 mb-2 pl-2 text-[#233714] text-start">
                    {item.content}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProfessionalBG;
