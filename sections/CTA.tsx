const CTA = () => {
  return (
    <section className="w-full bg-[#838450] py-24 md:py-32 px-6 sm:px-12 md:px-16 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Heading */}
        <h2 className="text-5xl md:text-7xl font-medium text-white mb-8">
          Get started today.
        </h2>

        {/* Paragraph - max-width used to match the text wrapping in image */}
        <p className="text-white text-lg md:text-xl leading-relaxed max-w-2xl mb-12">
          Ready to take the first step towards a happier, healthier you? 
          Contact me to book your first session. I look forward to starting this 
          therapeutic journey with you.
        </p>

        {/* Centered Box Button */}
        <button className="px-10 py-3 border border-white/60 text-white text-xs tracking-[0.2em] hover:bg-white hover:text-[#838450] transition-all duration-300">
          GET IN TOUCH &rarr;
        </button>

      </div>
    </section>
  );
};

export default CTA;