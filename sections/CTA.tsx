const CTA = () => {
  return (
    <section className="w-full h-145 bg-[#7f7b47] py-24 md:py-32 px-6 sm:px-12 md:px-16 text-center font-gopher">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-5xl  font-medium text-white mt-5">
          Get started today.
        </h2>
        <p className="text-white text-lg md:text-xl leading-relaxed max-w-2xl mt-8">
          Ready to take the first step towards a happier, healthier you? 
          Contact me to book your first session. I look forward to starting this 
          therapeutic journey with you.
        </p>
        <button className="px-10 py-3 border mt-20 border-white/80 text-white text-sm  hover:bg-white hover:text-[#7f7b47] transition-all duration-700 ease-in-out">
          GET IN TOUCH &rarr;
        </button>
      </div>
    </section>
  );
};

export default CTA;