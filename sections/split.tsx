import Image from "next/image";

const SplitSection = () => {
  return (
    <section className="w-full flex flex-col md:flex-row min-h-175">
      
      {/* LEFT SIDE - Image */}
      <div className="w-full md:w-1/2 relative min-h-125 md:min-h-full">
        <Image
          src="/icon.jpg" // Update with your image path
          alt="Woman with eyes closed reflecting"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* RIGHT SIDE - Content */}
      <div className="w-full md:w-1/2 bg-[#bcbac6] flex flex-col justify-between">
        
        {/* Main Text Content */}
        <div className="px-8 md:px-20 py-20 md:py-32">
          <h2 className="text-5xl md:text-6xl font-medium leading-tight text-[#1a2e1a] mb-12">
            You don&apos;t have to do this all <span className="italic font-normal">alone.</span>
          </h2>

          <p className="text-[#1a2e1a] text-lg mb-8">
            If you are facing any of these, there&apos;s hope:
          </p>

          <ul className="space-y-4 text-[#1a2e1a] text-lg font-light mb-12">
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

          <p className="text-[#1a2e1a] text-lg leading-relaxed max-w-md">
            With empathy and guidance, we&apos;ll work together to navigate the
            challenges life throws your way.
          </p>
        </div>

        {/* Bottom CTA Section */}
        <div className="w-full border-t border-black/20 py-8 flex justify-center items-center">
          <button className="text-[11px] tracking-[0.25em] font-medium text-[#1a2e1a] hover:opacity-70 transition-opacity">
            WORK WITH ME &rarr;
          </button>
        </div>
      </div>

    </section>
  );
};

export default SplitSection;
