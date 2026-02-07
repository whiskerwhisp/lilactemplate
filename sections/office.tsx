
import Image from "next/image";

const Office = () => {
  return (
    <section className="py-24 bg-[#dce2dd]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
        {/* Left Images */}
        <div className="w-full md:w-1/2 relative space-y-6">
          <div className="relative h-64 md:h-80 w-full overflow-hidden rounded shadow-sm">
            <Image
              src="/office1.jpeg"
              alt="Comfortable therapy office seating with natural light"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
            />
          </div>
          <div className="flex gap-6">
            <div className="relative h-48 w-1/2 overflow-hidden rounded shadow-sm">
              <Image
                src="/office2.jpeg"
                alt="Calming office details"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
            <div className="relative h-48 w-1/2 overflow-hidden rounded shadow-sm">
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
        <div className="w-full md:w-1/2 flex flex-col items-start font-libre">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#364841] font-medium mb-6 leading-tight">
            A Calm Space for Healing
          </h2>

          <p className="text-[#364841]/80 text-lg leading-relaxed mb-6 ">
            Located in Santa Monica, my office offers a quiet, private space designed to feel calm and grounding. With natural light and a comfortable, uncluttered environment, the space helps clients feel more at ease from the moment they arrive.
          </p>

          <p className="text-[#364841]/80 text-lg leading-relaxed mb-8">
Whether you prefer in-person sessions or secure telehealth within California, I strive to provide a setting where you feel respected, supported, and safe.
          </p>

          {/* Subtle Divider */}
          <div className="w-20 h-0.5 bg-[#364841]/20 mb-8"></div>

          <p className="font-serif italic text-[#364841]/60">
            123th Street 45 W, Santa Monica, CA 90401
          </p>
        </div>
      </div>
    </section>
  );
};

export default Office;