import React from "react";
import LetsTalkButton from "./LetsTalkButton";
import RotatingHeading from "../pages/RotatingHeading";
import IntroText from "../pages/IntroText";
import CurvedImageCarousel from "../pages/CurvedImageAnimation";
import TrustMarquee from "./TrustMarquee";
function Hero() {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-9xl my-6 mx-6 gap-6">
        <div className="hidden md:flex flex-col gap-1 items-center justify-center md:items-start mt-10">
          <h2 className="font-semibold text-xl">✳ Let’s build your future</h2>
          <p className="text-black/60  ">
            Amet lectus sagittis blandit egestas pellentesque molestie odio et
            massa. Facilisis facilisis ac vestibulum tincidunt nunc.
          </p>
        </div>
        <div className="flex justify-center md:justify-start md:col-start-2 md:row-start-1 mt-10">
          <h1 className="text-6xl md:text-9xl font-medium md:ml-12 font-sans">Creative</h1>
        </div>

        <div className="flex items-center justify-center  md:justify-start md:col-span-2 md:row-start-2">
          <h1 className="text-6xl md:text-9xl font-medium font-sans text-center md:text-left">
            Brands digital
          </h1>
        </div>

        <div className="flex items-center justify-center md:col-start-3 md:row-start-2">
          <LetsTalkButton />
        </div>
      </div>
       <div className="hidden md:flex">
        <CurvedImageCarousel />
      </div>
       <TrustMarquee />
    
     
     

     
    </section>
  );
}

export default Hero;
