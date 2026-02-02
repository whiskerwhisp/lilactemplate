// const Footer = () => {
//   return (
//     <footer className="w-full bg-[#f3efe9] px-6 sm:px-12 md:px-16 py-16">

//       <div className="flex flex-col md:flex-row justify-between gap-12 text-[#3d4a3a]">

//         {/* Column 1 */}
//         <div className="md:w-1/3">
//           <h3 className="text-xl font-semibold mb-4">
//             Lilac Template
//           </h3>
//           <p>
//             123 Main Street <br />
//             Minneapolis, MN 55401
//           </p>
//         </div>

//         {/* Column 2 */}
//         <div className="md:w-1/3">
//           <h3 className="text-lg font-semibold mb-4">
//             Contact
//           </h3>
//           <p>hello@email.com</p>
//           <p>(123) 456-7890</p>
//         </div>

//         {/* Column 3 */}
//         <div className="md:w-1/3">
//           <h3 className="text-lg font-semibold mb-4">
//             Office Hours
//           </h3>
//           <p>Monday – Friday</p>
//           <p>9am – 5pm</p>
//         </div>

//       </div>
// {/* Bottom Legal Section */}
// <div className="mt-16 pt-10 border-t border-[#d6d1cb] text-center text-sm text-[#3d4a3a] space-y-6">

//   <div className="flex flex-wrap justify-center gap-6">
//     <a href="#" className="underline hover:opacity-70">Privacy & Cookies Policy</a>
//     <a href="#" className="underline hover:opacity-70">Good Faith Estimate</a>
//     <a href="#" className="underline hover:opacity-70">Website Terms & Conditions</a>
//     <a href="#" className="underline hover:opacity-70">Disclaimer</a>
//   </div>

//   <p>
//     Website Template Credits: 
//     <a href="#" className="underline hover:opacity-70 ml-1">
//       Go Bloom Creative
//     </a>
//   </p>

//   <p>
//     All Rights Reserved © 2024 Your Business Name Here, LLC.
//   </p>

// </div>

//     </footer>
//   );
// };

// export default Footer;

const Footer = () => {
  return (
    <footer className="w-full bg-[#f9f7f2]">
      {/* Top Section */}
      <div className="px-8 md:px-24 py-20 flex flex-col md:flex-row justify-between items-start gap-12 text-[#1a2e1a]">
        
        {/* Column 1: Brand & Address */}
        <div className="flex-1">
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
        <div className="flex-1 md:text-center">
          <h4 className="text-2xl md:text-3xl font-medium mb-8">Hours</h4>
          <p className="text-lg md:text-xl font-light">Monday – Friday</p>
          <p className="text-lg md:text-xl font-light mt-1">10am – 6pm</p>
        </div>

        {/* Column 3: Find (Show only) */}
        <div className="flex-1 flex flex-col md:items-end">
          <h4 className="text-2xl md:text-3xl font-medium mb-8">Find</h4>
          <div className="flex flex-col space-y-3 md:items-end">
            <span className="underline text-lg md:text-xl font-light cursor-default">Home</span>
            <span className="underline text-lg md:text-xl font-light cursor-default">Contact</span>
            <span className="underline text-lg md:text-xl font-light cursor-default">Blog</span>
          </div>
        </div>
      </div>

      {/* Bottom Legal Section */}
      <div className="bg-[#e2dfd5] py-12 px-8 text-center text-[#1a2e1a]">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[15px] font-medium mb-6">
          <span className="underline cursor-default">Privacy & Cookies Policy</span>
          <span className="underline cursor-default">Good Faith Estimate</span>
          <span className="underline cursor-default">Website Terms & Conditions</span>
          <span className="underline cursor-default">Disclaimer</span>
        </div>

        <p className="text-[15px] mb-8">
          Website Template Credits: 
          <span className="underline ml-1 cursor-default">Go Bloom Creative</span>
        </p>

        <p className="text-[13px] tracking-widest text-black/50 uppercase">
          All Rights Reserved © 2024 Your Business Name Here, LLC.
        </p>
      </div>
    </footer>
  );
};

export default Footer;