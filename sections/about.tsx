import Image from "next/image";

const About = () => {
  return (
    <section className="w-full bg-[#e5e0da] xxs:px-6 xxs:py-6 md:px-15 md:py-16">
      <div className="flex flex-col mt-5 md:flex-row items-center gap-16 md:gap-24 max-w-7xl mx-auto">

        {/* LEFT TEXT CONTENT */}
        <div className="w-full md:w-1/2 flex flex-col items-start font-gopher order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl xl:text-5xl text-[#233714] font-medium xxs:-mt-4 xxs:mb-7 xxs-ml-2 md:mt-18 leading-tight">
            Hi, I’m Lilac.
          </h2>

          <p className="text-[#233714] text-lg xxs-ml-2 leading-relaxed">
I'm committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With empathy and guidance, we'll work together to navigate the challenges life throws your way.
          </p>
        
          <button className="xxs:px-7 xxs:py-2 mt-18 mb-10 md:mt-14 md:px-5 xl:mt-30 
border mx-auto border-[#233714] text-base tracking-tight
font-medium text-[#233714] hover:bg-[#233714] hover:text-white 
transition-all duration-700 ease-in-out">
  Work With Me &rarr;
</button>

        </div>

        {/* roght image content */}
        <div className="w-full md:w-1/2 relative flex justify-center xl:mb-8  order-1 md:order-2">

          {/* Main Arched Image */}
          <div className="relative xl:mr-24 w-44 h-66 md:mb-22 smx:w-46 md:w-75 md:h-120 xl:w-110 xl:h-165 rounded-t-full overflow-hidden">
            <Image
              src="/about1.webp"
              alt="pfp"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-10 -right-4 xxs:w-25 xxs:h-25 xxs:mr-10 xxs:mb-15 xs:w-30 xs:h-30 xs:mb-12 smx:w-32 smx:h-32 smx:mb-10 smx:mr-15  md:w-42 md:h-42 md:-mr-2 md:mb-18 lg:w-54 lg:h-54 xl:w-80 xl:h-80 rounded-full overflow-hidden">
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
