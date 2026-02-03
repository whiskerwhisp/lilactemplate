import Image from "next/image";

const Hero = () => {
  return (
    <section className="bg-[#faf7f1] px-6 sm:px-8 md:px-16 xl:px-24 py-12 sm:py-16 lg:py-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex justify-center md:justify-start w-full md:w-[45%]">
          <div className="w-48 sm:w-80 md:w-73 lg:w-100 xl:w-130 2xl:w-215 h-74 sm:h-96 md:h-108 lg:h-150 xl:h-200 2xl:h-315 overflow-hidden rounded-t-full md:-ml-9 lg:-ml-6 2xl:ml-14">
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
         <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-9xl
font-medium text-[#233714]
leading-[1.1] md:leading-[1.15] lg:leading-[1.2]
-mt-10 font-gopher text-center">
  Live your life <br /> in full bloom
</h1>
          <p className="mt-6 w-[80%] md:[90%] min-[375px]:w-auto 
                        mx-auto md:mx-0 
                        text-base sm:text-lg md:text-xl 
                    text-[#233714] text-center">
            Therapy for Adults Minneapolis, MN.
          </p>
            
          <button className="mt-8 border border-[#3d4a3a] px-6 py-3 
                             text-sm sm:text-base text-[#233714]
                             hover:bg-[#233714] hover:text-white 
                             transition-all duration-300 ">
            CONNECT WITH ME →
          </button>

        </div>
      </div>
    </section>
  );
};

export default Hero;
