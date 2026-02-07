const Footer = () => {
  return (
    <footer className="w-full bg-[#faf7f1]">
      {/* Top Section */}
      <div className="px-6 md:px-24 py-20 flex flex-col md:flex-row justify-between items-start gap-12 text-[#233714] font-gopher">

        {/* Column 1: Brand & Address */}
        <div className="flex-1 max-[425px]:text-center max-[425px]:w-full">
          <h3 className="text-4xl md:text-5xl font-medium mb-10 tracking-tight">
            Lilac Template
          </h3>
          <address className="not-italic text-lg md:text-xl font-light leading-relaxed">
           123 Example Road <br />

Minneapolis, MN
          </address>
          <div className="mt-8 flex flex-col space-y-2">
            <span className="underline text-lg md:text-xl font-light">
            email@example.com
            </span>
            <span className="text-lg md:text-xl font-light">
              (555) 555-5555
            </span>
          </div>
        </div>

        {/* Column 2: Hours */}
        <div className="flex-1 md:text-center max-[425px]:text-center max-[425px]:w-full">
          <h4 className="text-2xl md:text-3xl font-medium mb-8">Hours</h4>
          <p className="text-lg md:text-xl font-light">Monday – Friday</p>
          <p className="text-lg md:text-xl font-light mt-2"> 10am – 6pm</p>
        </div>

        {/* Column 3: Find (Show only) */}
        <div className="flex-1 flex flex-col md:items-end max-[425px]:items-center max-[425px]:w-full">
          <h4 className="text-2xl md:text-3xl font-medium mb-8">Find</h4>
          <div className="flex flex-col space-y-3 md:items-end max-[425px]:items-center">
            <span className="underline text-lg md:text-xl font-light cursor-default">Home</span>
            <span className="underline text-lg md:text-xl font-light cursor-default">About</span>
            <span className="underline text-lg md:text-xl font-light cursor-default">Services</span>
            <span className="underline text-lg md:text-xl font-light cursor-default">Blog</span>
          </div>
        </div>
      </div>

      {/* Bottom Legal Section */}
      <div className="bg-[#e5e0da] py-12 px-8 text-center text-[#1a2e1a]">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[15px] font-medium mb-6">
          <span className="underline cursor-default">Privacy & Cookies Policy</span>
          <span className="underline cursor-default">Good Faith Estimate</span>
          <span className="underline cursor-default">Website Terms & Conditions</span>
          <span className="underline cursor-default">Disclaimer</span>
        </div>
        <p className="text-[13px] tracking-widest text-black">Website Template Credits: Go Bloom Creative</p>
        <p className="text-[13px] tracking-widest text-black">
          All Rights Reserved © 2026 Dr. Maya Reynolds, PsyD.
        </p>
      </div>
    </footer>
  );
};

export default Footer;