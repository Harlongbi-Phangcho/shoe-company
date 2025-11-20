import React from "react";
import hero from "../assets/images/hero-img.png";

export default function Hero() {
  return (
    <>
      <section className="bg-[url('./assets/images/hero-background.png')] md:bg-contain bg-cover  bg-no-repeat bg-right px-12 pt-28 section-containerF">
        <div className="md:items-center flex flex-col md:flex-row  justify-between  text-white max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-7xl font-bold leading-[48px] md:leading-[70px] px-12 text-hover">
            THE <br /> SHOE <br /> COMPANY
          </h1>
          <div>
            <img
              className="w-full max-w-lg pb-6"
              src={hero}
              alt="white shoe image"
            />
          </div>
        </div>
      </section>
    </>
  );
}
