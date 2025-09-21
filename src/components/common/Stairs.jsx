import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLocation } from "react-router-dom";

const Stairs = ({children}) => {
  const currentpath = useLocation().pathname;
  const stairparentref = useRef(null);
  const pageref = useRef(null)

  useGSAP(
    function () {
      const tl = gsap.timeline();
      tl.to(stairparentref.current, {
        display: "block",
      });
      tl.from(".stair", {
        height: 0,
        stagger: {
          amount: -0.2,
        },
      });
      tl.to(".stair", {
        y: "100%",
        stagger: {
          amount: -0.25,
        },
      });
      tl.to(stairparentref.current, {
        display: "none",
      });
      tl.to(".stair", {
        y: "0%",
      });

      gsap.from(pageref.current, {
        opacity: 0,
        delay: 1,
        scale: 1.2
      })
    },
    [currentpath]
  );

  return (
    <div>
      <div ref={stairparentref} className="h-screen w-full fixed z-10">
        <div className="h-full w-full flex">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>

      <div ref={pageref}>
        {children}
      </div>
    </div>
  );
};

export default Stairs;
