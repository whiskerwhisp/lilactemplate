import Image from "next/image";
const Hero = () => {
  return (
    <section className="bg-[#faf7f1] px-6 sm:px-8 md:px-16 xl:px-24 py-12 sm:py-16 lg:py-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex justify-center md:justify-start w-full md:w-[45%]">
          <div className="w-46 sm:w-80 md:w-73 lg:w-100 xl:w-137 h-72 sm:h-96 md:h-108 lg:h-150 xl:h-210 overflow-hidden rounded-t-full md:-ml-9 lg:-ml-6">
            <Image
              src="/hero.webp"
              width={400}
              height={400}
              alt="Therapy session"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="w-full mx-auto md:w-[55%] text-center md:text-left flex flex-col items-center">
          <div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl
font-medium text-[#233714]
leading-[1.1] md:leading-[1.15] lg:leading-[1.2]
-mt-10 font-gopher text-center">
Live your life 
in full bloom
          </h1></div>
          <div>
          <p className="mt-6 w-[80%] md:[90%] min-[375px]:w-auto 
                        mx-auto md:mx-0 
                        text-base sm:text-lg md:text-xl 
                    text-[#233714] text-center font-gopher">
            Therapy for Adults in Minneapolis, MN.
          </p></div>
          <div>
<button className="mt-8 border border-[#233714] px-6 py-3 
                   text-sm sm:text-base text-[#233714]
                   hover:bg-[#233714] hover:text-white 
                   transition-all duration-700 ease-in-out 
                   font-gopher">CONNECT WITH ME →</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;