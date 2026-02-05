import Image from "next/image";

const About = () => {
  return (
    <section className="w-full h-[1000px] bg-[#e7e3db] xxs:px-6 xxs:py-6 md:px-15 md:py-16">
      <div className="flex flex-col mt-5 md:flex-row items-center gap-16 md:gap-24 max-w-7xl mx-auto">

        {/* LEFT TEXT CONTENT */}
        <div className="w-full md:w-1/2 flex flex-col items-start font-gopher order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl xl:text-5xl text-[#233714] font-medium xxs:-mt-4 xxs:mb-7 xxs-ml-2 md:mt-18 leading-tight">
            Hi, I&apos;m Lilac.
          </h2>

          <p className="text-[#233714] text-lg xxs-ml-2 leading-relaxed">
            I&apos;m committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With
            empathy and guidance, we&apos;ll work together to navigate the
            challenges life throws your way.
          </p>
          <button className="xxs:px-7 xxs:py-2 mt-18 mb-10 md:mt-14 md:px-5 xl:mt-30 border mx-auto border-[#233714] text-base tracking-tight
 font-medium text-[#233714] hover:bg-[#233714] hover:text-white transition-all duration-700 ease-in-out">
            LET&apos;S CHAT &rarr;
          </button>

        </div>

        {/* roght image content */}
        <div className="w-full md:w-1/2 relative flex justify-center xl:mb-8  order-1 md:order-2">

          {/* Main Arched Image */}
          <div className="relative xl:mr-24 w-44 h-66 md:mb-22 smx:w-46 md:w-75 md:h-120 xl:w-110 xl:h-165 rounded-t-full overflow-hidden shadow-sm">
            <Image
              src="/about1.webp"
              alt="Lilac holding a bouquet of purple flowers"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Small Overlapping Circle */}
          <div className="absolute xl:-bottom-20 xl:-mr-15 mt-38 xs:mt-36 xs:ml-30 smx:mt-35 md:mt-94 md:-mr-20 smx:ml-34  ml-28  w-24 h-24 xs:w-28 xs:h-28 smx:w-32 smx:h-32 md:w-42 md:h-42 xl:w-48 xl:h-48  xl:w-80 xl:h-80 rounded-full overflow-hidden">
            <Image
              src="/about2.webp"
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

