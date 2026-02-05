import Image from "next/image";

const About = () => {
  return (
    <section className="w-full h-240 bg-[#e7e3db] px-8 md:px-24 py-24">
      <div className="flex flex-col mt-5 md:flex-row items-center gap-16 md:gap-24 max-w-7xl mx-auto">
        
        {/* LEFT TEXT CONTENT */}
        <div className="w-full md:w-1/2 flex flex-col items-start font-gopher order-2 md:order-1">
          <h2 className="text-5xl md:text-6xl text-[#233714] mb-8 leading-tight">
            Hi, I&apos;m Lilac.
          </h2>

          <p className="text-[#233714] text-lg ">
            I&apos;m committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With 
            empathy and guidance, we&apos;ll work together to navigate the 
            challenges life throws your way.
          </p>

          <button className="px-10 py-3 mt-32 border mx-auto border-[#233714] text-xs tracking-[0.2em] text-[#233714] hover:bg-[#233714] hover:text-white transition-all duration-700 ease-in-out ">
            LET&apos;S CHAT &rarr;
          </button>
          
        </div>

        {/* roght image content */}
        <div className="w-full md:w-1/2 relative flex justify-center md:justify-end order-1 md:order-2">
          
          {/* Main Arched Image */}
          <div className="relative mr-24 w-72 h-96 sm:w-80 sm:h-112.5 md:w-100 md:h-137.5 xl:w-110 xl:h-165 rounded-t-full overflow-hidden shadow-sm">
            <Image
              src="/about1.webp"
              alt="Lilac holding a bouquet of purple flowers"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Small Overlapping Circle */}
          <div className="absolute -bottom-20 -mr-15 w-48 h-48 md:w-64 md:h-64 xl:w-80 xl:h-80 rounded-full overflow-hidden">
            <Image
              src="/about2.webp" 
              alt="Detail of white flowers"
              fill
              className="object-cover"
            /> </div>
          </div>

      </div>
    </section>
  );
};

export default About;

