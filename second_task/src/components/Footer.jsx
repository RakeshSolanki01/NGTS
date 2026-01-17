import React from "react";

function Footer() {
  return (
    <footer className="bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-6 pb-16 border-b border-white/10    ">
        <div className="grid md:grid-cols-2 items-center gap-10  ">
          <h2 className="text-4xl md:text-5xl font-bold ">
            Stay tuned & subscribe to our newsletter
          </h2>

          <div>
           <div className="flex sm:flex-row w-full max-w-md items-stretch sm:items-center rounded-2xl sm:rounded-full border border-white/20 overflow-hidden">

              <input
                type="text"
                placeholder="Enter email adress"
                className="bg-transparent flex-1 min-w-0 px-3 py-2 sm:px-6 sm:py-4  outline-none text-sm focus:ring-1 sm:focus:ring-2 focus:ring-inset focus:ring-lime-400 rounded-l-full"
              />
              <button
                className="bg-lime-600 text-black px-3 py-2 sm:px-6 sm:py-4  rounded-r-full  cursor-pointer
              hover:bg-lime-500 focus:outline-none focus:ring-1 sm:focus:ring-2 focus:ring-inset focus:ring-lime-400"
              >
                ↗
              </button>
            </div>

            <label className="flex items-center gap-2 text-sm text-white/70 mt-4">
              <input type="checkbox" className=" cursor-pointer" /> I agree to
              the Privacy Policy.
            </label>
          </div>
        </div>
      </div>

      <div className="md:max-w-7xl grid md:grid-cols-4 gap-16 px-6 pb-16 pt-16">
        {/* "text-white/70 text-sm mb-6*/}
        <div>
          <h3 className="font-medium  italic text-2xl mb-4">Artcraft</h3>
          <p className="text-white/70 text-sm mb-6">
            Suscipit turpis etiam pellentesque diam dignissim ultrices at id.
            Pulvinar nisl lorem pretium magna. Lacus nam at nec.
          </p>
          <div className="flex gap-4 text-2xl">
            <span>f</span>
            <span>X</span>
            <span>◎</span>
            <span>in</span>
            <span>▶</span>
          </div>
        </div>

        <div>
          <h4 className=" font-semibold text-xl mb-4 ">Our page</h4>
          <ul className="space-y-3  text-white/70">
            <li>Home</li>
            <li>About us</li>
            <li>Project</li>
            <li>Blog</li>
            <li>Contact us</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xl mb-4">Useful link</h4>
          <ul className="space-y-3 text-white/70">
            <li>Services</li>
            <li>Team</li>
            <li>Pricing plan</li>
            <li>Faq</li>
            <li>Contact us 2</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xl mb-4">Contact</h4>
          <ul className="text-white/70 space-y-3">
            <li>258-658-8511</li>
            <li>info@mysite.com</li>
            <li>058, Thorn ridge Cir, New York, South corner, IN 36001</li>
          </ul>
        </div>
      </div>
     
      <div className="border-t border-white/10 py-6 text-sm">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row  justify-between gap-4 text-white/60 ">
            <p>Copyright © 2025 designed by Themetechmount</p>
            <p>Changelog · Styleguide</p>
          </div>
        </div>
    </footer>
  );
}

export default Footer;
