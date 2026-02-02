import Image from "next/image";
const Hero = () => {
  return (
    <section className="px-6 sm:px-8 md:px-16 xl:px-24 py-12 sm:py-16 lg:py-20">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

        {/* Image Side */}
        <div className="flex justify-center md:justify-start w-full lg:w-1/2">
          <div className="w-70 sm:w-90 lg:w-130 h-105 sm:h-130 lg:h-200 overflow-hidden rounded-t-full">
            <Image
              src="/icon.jpg"
              width={200}
              height={200}
              alt="Therapy session"
              className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#3d4a3a] leading-tight"> Live your life <br /> in full bloom </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#3d4a3a]"> Therapy for Adults in Minneapolis, MN. </p>
          <button className="mt-8 border border-[#3d4a3a] px-6 py-3 text-sm sm:text-base text-[#3d4a3a] hover:bg-[#3d4a3a] hover:text-white transition-all duration-300"> CONNECT WITH ME → </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
