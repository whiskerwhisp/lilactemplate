import Image from "next/image";

const Specialties = () => {
  return (
    <section className="w-full bg-[#faf7f1] py-30 px-6 sm:px-12 md:px-16">

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl text-center  text-[#233714] mb-16 font-gopher">
        My Specialties
      </h1>

      {/* Cards Container */}
      <div className="flex flex-col md:flex-row gap-8 md:h-130">

        {/* Card 1 */}
        <div className="min-h-[400px] md:w-1/3 bg-[#e5e0da] border border-[#233714] p-5 flex flex-col justify-between font-gopher">
          <div>
            <h3 className="text-xl font-medium text-[#3d4a3a] mb-8">
              Self-Esteem
            </h3>
            <p className="text-[#233714]">
            Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.
            </p>
          </div>

          <div className="mt-5 flex justify-center">
            <div className="w-40 h-40 rounded-full overflow-hidden relative">
              <Image
                src="/specialties1.webp"
                alt="Self esteem"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="md:w-1/3 border bg-[#e5e0da] border-[#233714] p-5 flex flex-col justify-between font-gopher">
          <div>
            <h3 className="text-xl font-medium text-[#233714] mb-8 ">
              Relationships
            </h3>
            <p className="text-[#233714]">
             Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.
            </p>
          </div>

          <div className="mt-5 flex justify-center">
            <div className="w-40 h-40   rounded-full overflow-hidden relative">
              <Image
                src="/specialties2.webp"
                alt="Relationships"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className=" md:w-1/3 border bg-[#e5e0da] border-[#233714] p-5 flex flex-col justify-between font-gopher">
          <div>
            <h3 className="text-xl font-medium text-[#233714] mb-8">
              Burnout
            </h3>
            <p className="text-[#233714] ">
          Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.
            </p>
          </div>

          <div className="mt-5 flex justify-center">
            <div className="w-40 h-40  rounded-full overflow-hidden relative">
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

