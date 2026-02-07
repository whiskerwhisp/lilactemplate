import Image from "next/image";

const Intro = () => {
  return (
    <section className="w-full bg-[#e5e0da] flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex flex-col justify-between order-2 md:order-1">
        <div className="px-8 md:px-20 py-20 md:py-30">
          <div className="w-full">
            <h2 className="text-3xl lg:text-5xl xxs:whitespace-nowrap md:-ml-12 lg:-ml-7 xl:-ml-6 font-medium  text-[#233714] xxs:-mt-10 md:-mt-12 lg:mt-15 xl:mt-22 font-libre">
            Heal and Grow.
            </h2>
            <div className="space-y-4 text-[#233714] text-lg xl:text-xl font-libre leading-relaxed mt-6 md:-ml-12 lg:-ml-7 xl:-ml-6">
              <p>
                Life can feel overwhelming, especially when anxiety, stress, or burnout start to take over. You may seem “fine” on the outside while quietly struggling inside.
              </p>
              <p>
                Therapy offers a calm, supportive space to slow down, understand what’s happening, and begin feeling more grounded in your daily life.
              </p>
            </div>
          </div>
        </div>
        <div className="group w-full border-t border-[#233714] xxs:mt-6 xxs:py-4 md:py-3 xl:py-5 md:-mt-37 flex justify-center items-center hover:bg-[#233714] transition-all duration-700 ease-in-out">
          <button className="tracking-tight font-medium text-[#233714] group-hover:text-white transition-colors font-libre ">
            GET IN TOUCH &rarr;
          </button>
        </div>
      </div>

      <div className="w-full md:w-1/2  relative h-[280px] md:h-[525px] lg:h-[590px] xl:h-[690px] order-1 md:order-2">
        <Image
          src="/intro.jpeg"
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