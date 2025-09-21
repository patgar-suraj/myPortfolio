import React from "react";
import { Link } from "react-router-dom";

const HomeBtmText = () => {
  return (
    <div className="font-[font300] flex items-center justify-center gap-5">
      <div className="h-24 flex items-center justify-center uppercase border-3 px-7 pt-3 bg-white/10 border-white/80 rounded-full hover:text-[#D3FD50]  hover:border-[#D3FD50]">
        <Link to="/project" className="text-[3vw]">
          projects
        </Link>
      </div>

      <div className="h-24 flex items-center justify-center uppercase border-3 px-7 pt-3 bg-white/10 border-white/80 rounded-full hover:text-[#D3FD50]  hover:border-[#D3FD50]">
        <Link to="/skills" className="text-[3vw]">
          skills
        </Link>
      </div>
    </div>
  );
};

export default HomeBtmText;
