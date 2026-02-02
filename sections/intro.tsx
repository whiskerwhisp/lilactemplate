import Image from "next/image";

const Intro = () => {
  return (
    <section className="w-full bg-[#e7e3db] min-h-150 flex flex-col md:flex-row">
      
  
      <div className="w-full md:w-1/2 flex flex-col justify-between">
      
        <div className="px-8 md:px-20 py-20 md:py-32">
          <div className="max-w-md">
            <h2 className="text-5xl md:text-5xl font-medium  text-[#1a2e1a] mb-10">
              Live a fulfilling life.
            </h2>

            <div className="space-y-6 text-[#1a2e1a] text-lg md:text-xl font-light leading-relaxed">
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

        <div className="w-full border-t border-black/20 py-8 flex justify-center items-center">
          <button className="text-xs tracking-[0.2em] font-medium text-[#1a2e1a] hover:opacity-70 transition-opacity">
            GET IN TOUCH &rarr;
          </button>
        </div>
      </div>

    
      <div className="w-full md:w-1/2 relative min-h-150 md:min-h-full">
        <Image
          src="/icon.jpg" 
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