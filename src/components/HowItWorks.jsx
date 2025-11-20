import React from "react";
import heroImg from "../assets/images/hero.png";
import arrow1 from "../assets/images/arrow-1.png";
import arrow2 from "../assets/images/arrow-2.png";
import arrow3 from "../assets/images/arrow-3.png";

export default function HowItWorks() {
  return (
    <>
      {/* how it works section */}
      <section
        id="how-it-works"
        className="section-container text-white pt-16 scroll-mt-10"
      >
        <h2 className=" text-center text-3xl font-bold max-w-md mx-auto -mb-24 media440:mb-1 gradients-hover">
          Have they finally made the perfect workout shoe?
        </h2>
        <div className="max-w-2xl mx-auto pt-60  xl:pt-12 relative m-3 sm:mt-20">
          <img
            className="w-full max-w-lg media440:max-w-xl mx-auto rotate-8 media440:rotate-6 xl:rotate-0 p-6 media440:p-0"
            src={heroImg}
            alt="hero image"
          />
          <div className="w-[150px] media440:w-[200px] xl:w-2xs absolute top-40 media440:top-20 sm:top-10 xl:-translate-x-56">
            <h2 className="text-lg sm:text-2xl font-bold text-hover">
              THE HEEL
            </h2>
            <p className="text-xs sm:text-lg gradients-hover">
              The heel is well-built, has appropriate elevation and is not too
              rigid.
            </p>
            <img
              className=" xl:ml-auto max-w-20 media440:max-w-28 sm:max-w-32 xl:max-w-[150px] rotate-64 sm:rotate-45 xl:rotate-0"
              src={arrow1}
              alt="arrow 1"
            />
          </div>
          <div className="w-[150px] media440:w-[200px] xl:w-2xs absolute top-50 media440:top-36  sm:top-20 lg:top-28 xl:top-20 -right-3 sm:right-9 xl:-right-40 ">
            <img
              className="ml-9 xl:-ml-32 max-w-20 media440:max-w-28 sm:max-w-32  translate-y-20 media440:translate-y-full sm:translate-y-44 xl:translate-y-0 rotate-120 xl:rotate-0"
              src={arrow2}
              alt="arrow 2"
            />
            <h2 className="text-lg sm:text-2xl font-bold -mt-20 text-hover">
              THE FRONT
            </h2>
            <p className="text-xs sm:text-lg gradients-hover">
              The front is comfortable and adjusts well to the shape of your
              foot.
            </p>
          </div>
          <div className="w-[150px] media440:w-[200px] xl:w-2xs absolute bottom-4 media440:-bottom-5 xl:bottom-16 left-0 xl:-left-32">
            <img
              className="ml-40 media440:ml-44 xl:ml-56  max-w-20 media440:max-w-28 sm:max-w-32   rotate-341 xl:rotate-0"
              src={arrow3}
              alt="arrow 3"
            />
            <h2 className="text-lg sm:text-2xl font-bold -mt-24 sm:-mt-28 text-hover">
              TRACTION
            </h2>
            <p className="text-xs sm:text-lg gradients-hover">
              The shoe has good traction and doesn't slip easily.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
