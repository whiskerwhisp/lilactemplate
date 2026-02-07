const CTA = () => {
  return (
    <section className="w-full  bg-[#364841] py-6 md:py-10 md:pt-14  px-6 sm:px-12 md:px-16 text-center font-libre">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="sm:text-3xl text-3xl md:text-4xl  font-medium text-white mt-5">
         Begin Your Healing Today.
        </h2>
        <p className="text-white text-lg md:text-xl leading-relaxed max-w-[400px] md:max-w-[450px] mt-8">
          Ready to take the first step toward feeling calmer and more grounded? Reach out to schedule a consultation and start building a more sustainable, balanced life.
        </p>
    
        <button className="px-3 flex items-center justify-center gap-2 py-3 w-[30%] 
border mt-7 sm:mt-17 border-white/80 text-white text-sm  
hover:bg-white hover:text-[#7f7b47] 
transition-all duration-700 ease-in-out rounded-lg">
  GET IN TOUCH &rarr;
</button>

      </div>
    </section>
  );
};

export default CTA;