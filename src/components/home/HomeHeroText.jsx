import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="pt-5 text-center">
      <div className="flex items-center justify-center text-[6vw] leading-[8vw] uppercase font-[font500]">
        suraj patger
      </div>
      <div className="flex items-center justify-center text-[4vw] leading-[8vw] uppercase font-[font300]">
        frontend
        <div className="h-[4vw] w-[8vw] rounded-full overflow-hidden -mt-3">
          {" "}
          <video autoPlay loop muted className='h-full w-full object-cover rounded-full border-4 border-white/10' src="/video/bgsmallvideo.mp4"></video>{" "}
        </div>
        developer
      </div>
    </div>
  );
};

export default HomeHeroText;
