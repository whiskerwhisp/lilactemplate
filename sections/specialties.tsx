

import Image from "next/image";

const Specialties = () => {
  return (
    <section className="w-full bg-[#faf7f1] py-30 px-4 sm:px-12 md:px-7 lg:px-8 xl:px-14">

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl xl:text-5xl text-center  text-[#364841] mb-12 -mt-16 xl:-mt-3 font-medium font-gopher">
        My Specialties
      </h1>

      {/* Cards Container */}
      <div className="flex flex-col md:flex-row gap-4">

        {/* Card 1 */}
        <div className="md:w-1/3 md:mb-34 bg-[#e5e0da] border border-[#233714] p-5 flex flex-col justify-between font-gopher">
          <div>
            <h3 className="text-xl font-medium text-[#233714] mb-6 md:mb-4">
              Self-Esteem
            </h3>
            <p className="text-[#233714] text-sm xs:text-base xl:text-sm xl:mt-12">
         Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.
            </p>
          </div>

          <div className="mt-5 flex justify-center xl:mt-12">
            <div className="w-50 h-50 xs:w-58 xs:h-58 smx:w-64 smx:h-64 md:w-34 md:h-34 lg:w-48 lg:h-48 xl:w-75 xl:h-75  rounded-full overflow-hidden relative">
              <Image
                src="/specialties1.webp"
                alt="selfesteem"
                fill
                className="object-cover object-[10%_100%]"
              />
            </div> 
           

          </div>
        </div>

        {/* Card 2 */}
        <div className="md:w-1/3 md:mb-34 border bg-[#e5e0da] border-[#233714] p-5 flex flex-col justify-between font-gopher">
          <div>
            <h3 className="text-xl font-medium text-[#233714] mb-6  md:mb-4">
              Relationships
            </h3>
            <p className="text-[#233714] text-sm xs:text-base xl:text-sm xl:mt-12">
          Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.
            </p>
          </div>

          <div className="mt-5 flex justify-center xl:mt-12">
            <div className="w-50 h-50 xs:w-58 xs:h-58 smx:w-64 smx:h-64 md:w-34 md:h-34 lg:w-48 lg:h-48 xl:w-75 xl:h-75 rounded-full overflow-hidden relative">
              <Image
                src="/specialties2.webp"
                alt="relationships"
                fill
                className="object-cover object-[50%_100%]"
              />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className=" md:w-1/3 border md:mb-34 bg-[#e5e0da] border-[#233714] p-5 flex flex-col justify-between font-gopher">
          <div>
            <h3 className="text-xl font-medium text-[#233714] mb-6 md:mb-4">
            Burnout
            </h3>
            <p className="text-[#233714] text-sm xs:text-base xl:text-sm xl:mt-12">
        Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.
            </p>
          </div>

          <div className="mt-5 flex justify-center xl:mt-12">
            <div className=" w-50 h-50 xs:w-58 xs:h-58 smx:w-64 smx:h-64 md:w-34 md:h-34 lg:w-48 lg:h-48 xl:w-75 xl:h-75  rounded-full overflow-hidden relative">
              <Image
                src="/specialties3.webp"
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
