"use client";
import React from "react";
import { navbar_utills } from "./navbar.utill";
import SplitText from "../../components/SplitText";
import GlitchText from "../GlitchText";

const navbar = () => {
  return (
    <div className="flex items-center p-4 pt-6 bg-black-900 border-b border-white/10 animate-in slide-in-from-top">
      <div className="flex-1 px-8">
        <div
          className="cursor-pointer flex flex-col animate-pulse"
          onClick={() =>
            window.open(
              "https://www.linkedin.com/in/waqas-ahmad-apsacs/",
              "_blank"
            )
          }
        >
          <div className=" text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(96,165,250,0.8)] hover:drop-shadow-[0_0_30px_rgba(96,165,250,1)] transition-all duration-900">
            WAQAS AHMAD
          </div>
        </div>
      </div>

      <div className="flex gap-6 flex-1 justify-center">
        {navbar_utills.map((item, index) => (
          <button key={index}>
            <SplitText
              text={item.title}
              className="text-base"
              delay={100 + index * 50}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
            />
          </button>
        ))}
      </div>
      <div className="flex gap-4 flex-1 justify-end px-4">
        <button>Resume</button>
        <button>Contact</button>
      </div>
    </div>
  );
};

export default navbar;
