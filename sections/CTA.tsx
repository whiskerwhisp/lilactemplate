const CTA = () => {
  return (
    <section className="w-full  bg-[#7f7b47] py-6 md:py-10 md:pt-14  px-6 sm:px-12 md:px-16 text-center font-gopher">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="sm:text-3xl text-3xl md:text-4xl  font-medium text-white mt-5">
          Get started today.
        </h2>
        <p className="text-white text-lg md:text-xl leading-relaxed max-w-[400px] md:max-w-[450px] mt-8">
          Ready to take the first step towards a happier, healthier you? <br/> 
          Contact me to book your first session. I look forward to starting this 
          therapeutic journey with you.
        </p>
        <button className="px-3 flex items-center justify-center gap-2 py-3 w-[30%] border mt-7 sm:mt-17 border-white/80 text-white text-sm  hover:bg-white hover:text-[#7f7b47] transition-all duration-700 ease-in-out">
          GET IN TOUCH 

          <svg className="flex justify-center items-center" width="32" height="12" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path
    d="M2 12 H26 M26 12 L19 5 M26 12 L19 19"
    stroke="white"
    stroke-width="1"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
        </button>
      </div>
    </section>
  );
};

export default CTA;