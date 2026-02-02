import Image from "next/image";

const Specialties = () => {
  return (
    <section className="w-full bg-white py-20 px-6 sm:px-12 md:px-16">

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl text-center font-semibold text-[#3d4a3a] mb-16">
        My Specialties
      </h1>

      {/* Cards Container */}
      <div className="flex flex-col md:flex-row gap-8 md:h-130">

        {/* Card 1 */}
        <div className="md:w-1/3  border border-[#3d4a3a] p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-medium text-[#3d4a3a] mb-4">
              Self-Esteem
            </h3>
            <p className="text-[#3d4a3a]">
              Building a strong sense of self-worth is key to living a fulfilled life.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="w-40 h-40 rounded-full overflow-hidden relative">
              <Image
                src="/icon.jpg"
                alt="Self esteem"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="md:w-1/3 border border-[#3d4a3a] p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-medium text-[#3d4a3a] mb-4">
              Relationships
            </h3>
            <p className="text-[#3d4a3a]">
              Navigate relationship complexities and build healthier connections.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="w-40 h-40 rounded-full overflow-hidden relative">
              <Image
                src="/icon.jpg"
                alt="Relationships"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="md:w-1/3 border border-[#3d4a3a] p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-medium text-[#3d4a3a] mb-4">
              Burnout
            </h3>
            <p className="text-[#3d4a3a]">
              Identify strategies to manage stress and prevent burnout.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="w-40 h-40 rounded-full overflow-hidden relative">
              <Image
                src="/icon.jpg"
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

