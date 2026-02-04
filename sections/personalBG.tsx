"use client";
import { useState } from "react";

const PersonalBG = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = [
    {
      title: "Education",
      content: "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."
    },
    {
      title: "Licensure",
      content: "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."
    },
    {
      title: "Certifications",
      content: "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea."
    }
  ];

  return (
    <section className="w-full px-6 sm:px-12 md:px-16 py-20 bg-[#e5e0da] font-gopher">

      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl  text-[#233714] mb-12">
         My Professional Background
        </h2>

        {/* Accordion */}
        <div className="space-y-6 text-left">
          {items.map((item, index) => (
            <div key={index} className="border-b border-[#233714] pb-2">
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex justify-between w-full text-xl text-[#233714]"
              >
                {item.title}
                <span className="text-3xl font-thin  text-[#233714] mr-2 transition-transform duration-700 ease-in-out">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <p className="mt-4 text-[#233714] text-center">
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
