import Image from "next/image";

const SplitSection = () => {
  return (
    <section className="w-full flex flex-col md:flex-row min-h-175">
      
      {/* LEFT SIDE - Image */}
      <div className="w-full md:w-1/2 relative min-h-125 md:min-h-full">
        <Image
          src="/split.webp" // Update with your image path
          alt="Woman with eyes closed reflecting"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* RIGHT SIDE - Content */}
      <div className="w-full md:w-1/2 bg-[#c3bfca] flex flex-col justify-between font-gopher">
        
        {/* Main Text Content */}
        <div className="px-8 md:px-20 py-20 md:py-32">
          <h2 className="text-5xl md:text-5xl font-medium leading-tight text-[#233714] mb-12 md:leading-[1.15]">
            You don&apos;t have to do this all <span className="italic font-normal">alone.</span>
          </h2>

          <p className="text-[#233714] text-lg mb-8">
            If you are facing any of these, there&apos;s hope:
          </p>

          <ul className="space-y-3 text-[#233714] text-lg  mb-12">
            <li className="flex items-start">
              <span className="mr-3">•</span> Persistent feelings of sadness or hopelessness
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span> Trouble focusing or making decisions
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span> Difficulty maintaining relationships
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span> Feeling constantly exhausted or unmotivated
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span> A pervasive sense of being overwhelmed
            </li>
          </ul>

          <p className="text-[#233714] text-lg leading-relaxed max-w-md">
            With empathy and guidance, we&apos;ll work together to navigate the
            challenges life throws your way.
          </p>
        </div>

        {/* Bottom CTA Section */}
        <div className="group w-full border-t border-black/50 py-8 flex justify-center items-center hover:bg-[#233714] transition-all duration-700 ease-in-out">
  <button className="tracking-tight font-medium text-[#233714] group-hover:text-white transition-colors ">
    WORK WITH ME &rarr;
  </button>
</div>
      </div>

    </section>
  );
};

export default SplitSection;
