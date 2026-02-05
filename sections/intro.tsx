import Image from "next/image";

const Intro = () => {
  return (
    <section className="w-full bg-[#e5e0da] flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex flex-col justify-between order-2 md:order-1">
        <div className="px-8 md:px-20 py-20 md:py-30">
          <div className="w-full">
            <h2 className="text-3xl lg:text-5xl xxs:whitespace-nowrap md:-ml-12 lg:-ml-7 xl:-ml-6 font-medium  text-[#233714] xxs:-mt-10 md:mt-4 lg:mt-15 xl:mt-22 font-gopher">
              Live a fulfilling life.
            </h2>
            <div className="space-y-4 text-[#233714] text-lg xl:text-xl leading-relaxed mt-6 font-gopher md:-ml-12 lg:-ml-7 xl:-ml-6">
              <p>
                Life can be challenging-especially when you&apos;re trying to balance
                your personal and professional life.
              </p>
              <p>
                It&apos;s easy to feel like you&apos;re alone in facing these challenges, but I
                want you to know that I&apos;m here to help.
              </p>
            </div>
          </div>
        </div>
        <div className="group w-full border-t border-[#233714] xxs:mt-6 xxs:py-4 md:py-3 xl:py-5 md:-mt-37 flex justify-center items-center hover:bg-[#233714] transition-all duration-700 ease-in-out">
          <button className="tracking-tight font-medium text-[#233714] group-hover:text-white transition-colors ">
            GET IN TOUCH &rarr;
          </button>
        </div>
      </div>

      <div className="w-full md:w-1/2  relative h-[280px] md:h-[525px] lg:h-[590px] xl:h-[690px] order-1 md:order-2">
        <Image
          src="/intro.webp"
          alt="Calm setting with flowers, coffee, and a notebook"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
};

export default Intro;
