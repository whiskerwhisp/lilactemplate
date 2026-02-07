

import Image from "next/image";

const Specialties = () => {
  return (
    <section className="w-full bg-[#fcf9f4] py-30 px-4 sm:px-12 md:px-7 lg:px-8 xl:px-14">

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl xl:text-5xl text-center  text-[#364841] mb-12 -mt-16 xl:-mt-3 font-medium font-libre">
        Areas of Focus
      </h1>

      {/* Cards Container */}
      <div className="flex flex-col md:flex-row gap-4">

        {/* Card 1 */}
        <div className="md:w-1/3 md:mb-34 bg-[#f4e4d8] border border-[#364841] p-5 flex flex-col justify-between font-libre rounded-xl">
          <div>
            <h3 className="text-xl font-medium text-[#364841] mb-6 md:mb-4">
              Anxiety & Panic
            </h3>
            <p className="text-[#364841] text-sm xs:text-base xl:text-sm xl:mt-12">
         Persistent worry, racing thoughts, and physical tension can feel exhausting. Together, we’ll build tools to help you feel calmer, steadier, and more in control.
            </p>
          </div>

          <div className="mt-5 flex justify-center xl:mt-12">
            <div className="w-50 h-50 xs:w-58 xs:h-58 smx:w-64 smx:h-64 md:w-34 md:h-34 lg:w-48 lg:h-48 xl:w-75 xl:h-75  rounded-full overflow-hidden relative">
              <Image
                src="/icon1.png"
                alt="anxiety&panic"
                fill
                className="object-cover"
              />
            </div> 
           

          </div>
        </div>

        {/* Card 2 */}
        <div className="md:w-1/3 md:mb-34 border bg-[#dce2dd] border-[#364841] p-5 flex flex-col justify-between font-libre rounded-xl">
          <div>
            <h3 className="text-xl font-medium text-[#364841] mb-6  md:mb-4">
              Trauma Recovery
            </h3>
            <p className="text-[#364841] text-sm xs:text-base xl:text-sm xl:mt-12">
           Past experiences can continue to affect your relationships and sense of safety. Using EMDR and evidence-based approaches, we’ll work gently toward healing and stability.
            </p>
          </div>

          <div className="mt-5 flex justify-center xl:mt-12">
            <div className="w-50 h-50 xs:w-58 xs:h-58 smx:w-64 smx:h-64 md:w-34 md:h-34 lg:w-48 lg:h-48 xl:w-75 xl:h-75 rounded-full overflow-hidden relative">
              <Image
                src="/icon2.png"
                alt="trauma recovery"
                fill
                className="object-cover object-[50%_100%]"
              />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className=" md:w-1/3 border md:mb-34 bg-[#f4e4d8] border-[#364841] p-5 flex flex-col justify-between font-libre rounded-xl">
          <div>
            <h3 className="text-xl font-medium text-[#364841] mb-6 md:mb-4">
            Burnout & Perfectionism
            </h3>
            <p className="text-[#233714] text-sm xs:text-base xl:text-sm xl:mt-12">
         High-achieving adults often push through stress until they feel depleted. Therapy helps you reconnect with yourself and create more sustainable ways of living and working.
            </p>
          </div>

          <div className="mt-5 flex justify-center xl:mt-12">
            <div className=" w-50 h-50 xs:w-58 xs:h-58 smx:w-64 smx:h-64 md:w-34 md:h-34 lg:w-48 lg:h-48 xl:w-75 xl:h-75  rounded-full overflow-hidden relative">
              <Image
                src="/icon3.png"
                alt="Burnout"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Specialties;
