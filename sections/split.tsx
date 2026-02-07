import Image from "next/image";

const SplitSection = () => {
  return (
    <section className="w-full flex flex-col md:flex-row min-h-175">
      
      {/* LEFT SIDE - Image */}
      <div className="w-full md:w-1/2 relative h-68 md:h-auto">
        <Image
          src="/split.jpeg"
          alt="Woman with eyes closed reflecting"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* RIGHT SIDE - Content */}
      <div className="w-full md:w-1/2 bg-[#f4e4d8] flex flex-col justify-between font-libre">
        
        {/* Main Text Content */}
        <div className="px-5 md:px-8 lg:px-12 py-12 md:py-26 lg:py-32 xl:py-42 ">
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-medium leading-tight text-[#364841] mb-12 md:leading-[1.15]">
            You don&apos;t have to carry this <span className="italic font-medium">alone.</span>
          </h2>

          <p className="text-[#364841] text-lg xl:text-xl -mt-5">
            If any of this feels familiar, support is available:
          </p>

          <ul className="space-y-3 text-[#364841] text-lg xl:text-xl xl:mt-4 pt-6 mb-12 pl-5 md:pl-3 lg:pl-8 ">
            <li className="flex items-start">
              <span className="mr-3">•</span>Constant worry or racing thoughts
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span>Feeling tense, on edge, or unable to relax
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span> Difficulty in sleeping or shutting your mind off
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span> Emotional exhaustion from chronic stress
            </li>
            <li className="flex items-start">
              <span className="mr-3">•</span> Lingering effects of past experiences
            </li>
          </ul>

          <p className="text-[#364841] text-lg xl:text-xl -mt-4 md:-mt-8 lg:pl-6 lg:-ml-6 xl:mt-5">
            With a warm, collaborative approach, we&apos;ll work at a pace that feels safe and supportive for you.
          </p>
        </div>

        {/* Bottom CTA Section */}
        <div className="group w-full border-t border-[#364841]/70 py-5 md:py-2 lg:py-4 xl:py-5 md:-mt-10 lg:-mt-15 flex justify-center items-center hover:bg-[#233714] transition-all duration-700 ease-in-out">
  <button className="tracking-tight font-medium text-[#364841] group-hover:text-white transition-colors font-libre">
    Schedule a Consultation &rarr;
  </button>
</div>
      </div>

    </section>
  );
};

export default SplitSection;