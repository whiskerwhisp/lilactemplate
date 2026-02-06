import Image from "next/image";

const Office = () => {
  return (
    <section className="py-24 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
        {/* Left Images */}
        <div className="w-full md:w-1/2 relative space-y-6">
          <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-2xl shadow-sm">
            <Image
              src="/office1.jpeg"
              alt="Comfortable therapy office seating with natural light"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
            />
          </div>
          <div className="flex gap-6">
            <div className="relative h-48 w-1/2 overflow-hidden rounded-2xl shadow-sm">
              <Image
                src="/office2.jpeg"
                alt="Calming office details"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
            <div className="relative h-48 w-1/2 overflow-hidden rounded-2xl shadow-sm">
              <Image
                src="/office-seating.png"
                alt="Wide view of therapy space"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
          </div>
        </div>

        {/* Right Text */}
        <div className="w-full md:w-1/2 flex flex-col items-start font-gopher">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#233714] font-medium mb-6 leading-tight">
            A Calm Space for Healing
          </h2>

          <p className="text-[#233714]/80 text-lg leading-relaxed mb-6">
            Located in the heart of Santa Monica, my office offers a quiet, private sanctuary away from the noise of daily life. The space is designed to feel grounded and safe, filled with natural light and free from clutter, allowing you to focus entirely on your healing journey.
          </p>

          <p className="text-[#233714]/80 text-lg leading-relaxed mb-8">
            Whether you prefer the tangible connection of in-person sessions or the convenience of secure telehealth from the comfort of your own home, I aim to provide an environment where you feel truly supported and heard.
          </p>

          {/* Subtle Divider */}
          <div className="w-20 h-0.5 bg-[#233714]/20 mb-8"></div>

          <p className="font-serif italic text-[#233714]/60">
            301 Ocean Park Blvd, Santa Monica, CA
          </p>
        </div>
      </div>
    </section>
  );
};

export default Office;
