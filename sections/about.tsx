import Image from "next/image";

const About = () => {
  return (
    <section className="w-full bg-[#fcf9f4] xxs:px-6 xxs:py-6 md:px-15 md:py-16">
      <div className="flex flex-col mt-5 md:flex-row items-center gap-16 md:gap-24 max-w-7xl mx-auto">

        {/* LEFT TEXT CONTENT */}
        <div className="w-full md:w-1/2 flex flex-col items-start font-libre order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl xl:text-5xl text-[#364841] font-medium xxs:-mt-4 xxs:mb-7 xxs-ml-2 md:mt-18 leading-tight">
            Hi, I&apos;m Dr. Maya.
          </h2>

          <p className="text-[#233714] text-lg xxs-ml-2 leading-relaxed">
I&apos;m a licensed clinical psychologist based in Santa Monica, California, specializing in anxiety, trauma, and burnout. I offer a warm, collaborative space where we can explore what&apos;s beneath the surface and build practical tools for lasting change. My approach integrates evidence-based methods like CBT, EMDR, and mindfulness to support both emotional and physical healing.
          </p>
        
          <button className="xxs:px-7 xxs:py-2 mt-18 mb-10 md:mt-14 md:px-5 xl:mt-30 
border mx-auto border-[#364841] text-base tracking-tight
font-medium text-[#364841] hover:bg-[#364841] hover:text-white 
transition-all duration-700 ease-in-out rounded-md">
  Work With Me &rarr;
</button>

        </div>

        {/* roght image content */}
        <div className="w-full md:w-1/2 relative flex justify-center xl:mb-8  order-1 md:order-2">

          {/* Main Arched Image */}
          <div className="relative xl:mr-24 w-44 h-66 md:mb-22 smx:w-46 md:w-75 md:h-120 xl:w-110 xl:h-165 rounded-t-full overflow-hidden shadow-sm">
            <Image
              src="/about.png"
              alt="pfp"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
