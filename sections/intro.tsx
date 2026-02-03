import Image from "next/image";

const Intro = () => {
  return (
    <section className="w-full bg-[#e5e0da] min-h-150 flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex flex-col justify-between order-2 md:order-1">
        <div className="px-8 md:px-20 py-20 md:py-50">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-5xl font-medium  text-[#233714] mb-10 font-gopher">
              Live a fulfilling life.
            </h2>
             <div className="space-y-6 text-[#233714] text-lg md:text-xl font-light leading-relaxed">
              <p>
                Life can be challenging—especially when you&apos;re trying to balance
                your personal and professional life.
              </p>
              <p>
                It&apos;s easy to feel like you&apos;re alone in facing these challenges, but I
                want you to know that I&apos;m here to help.
              </p>
            </div>
          </div>
        </div>
        <div className="group w-full border-t border-black/50 py-8 flex justify-center items-center hover:bg-[#233714] transition-all duration-700 ease-in-out">
  <button className="tracking-tight font-medium text-[#233714] group-hover:text-white transition-colors ">
    GET IN TOUCH &rarr;
  </button>
</div>

      </div>

       <div className="w-full md:w-1/2 relative min-h-150 md:min-h-full order-1 md:order-2">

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

