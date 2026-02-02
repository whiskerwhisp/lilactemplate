import Image from "next/image";

const About = () => {
  return (
    <section className="w-full bg-[#e7e3db] px-8 md:px-24 py-24">
      <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24 max-w-7xl mx-auto">
        
        {/* LEFT TEXT CONTENT */}
        <div className="w-full md:w-1/2 flex flex-col items-start">
          <h2 className="text-5xl md:text-7xl font-medium text-[#1a2e1a] mb-10">
            Hi, I&apos;m Lilac.
          </h2>

          <p className="text-[#1a2e1a] text-lg md:text-xl leading-relaxed mb-12 max-w-lg">
            I&apos;m committed to providing a safe and supportive environment 
            where we can explore your thoughts, feelings, and behaviors. With 
            empathy and guidance, we&apos;ll work together to navigate the 
            challenges life throws your way.
          </p>

          {/* Styled Button - Boxed style as per image */}
          <button className="px-10 py-3 border border-[#1a2e1a] text-xs tracking-[0.2em] text-[#1a2e1a]  hover:bg-[#1a2e1a] hover:text-white transition-all duration-300">
            LET&apos;S CHAT &rarr;
          </button>
        </div>

        {/* RIGHT IMAGE COMPOSITION */}
        <div className="w-full md:w-1/2 relative flex justify-center md:justify-end">
          
          {/* Main Arched Image */}
          <div className="relative w-72 h-96 sm:w-80 sm:h-112.5 md:w-100 md:h-137.5 rounded-t-full overflow-hidden shadow-sm">
            <Image
              src="/icon.jpg" // Main image of person holding flowers
              alt="Lilac holding a bouquet of purple flowers"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Small Overlapping Circle - Positioned Bottom Right */}
          <div className="absolute -bottom-10 -right-4 md:right-0 w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-12 border-[#e7e3db]">
            <Image
              src="/icon.jpg" // Detail shot of white flowers
              alt="Detail of white flowers"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;

