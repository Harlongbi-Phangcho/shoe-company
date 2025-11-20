import React from "react";
import shoeImg from "../assets/images/about-shoe-company-img.png";

export default function About() {
  return (
    <>
      {/* About section */}
      <section
        id="about"
        className="section-container mt-28 text-white flex flex-col md:flex-row space-x-12 scroll-mt-32"
      >
        <h2 className="text-3xl text-center font-bold  md:hidden my-8 text-hover">
          About Us!
        </h2>
        <div className="bg-[url('./assets/images/about-us-background.png')] bg-no-repeat w-full self-center">
          <img src={shoeImg} alt="legs and shoe" className="" />
        </div>
        <div className="space-y-3 max-w-lg w-full mt-8 md:mt-0">
          <h2 className="text-6xl font-bold hidden-class red-blue-grad-hover">
            About Us!
          </h2>
          <p className="text-hover">
            For each one of those shoe sweethearts out there, THE SHOE COMPANY
            offer the one-stop goal to pick the correct match of footwear.
          </p>
          <p className="hidden-class gradients-hover">
            Gone are the days when you needed to go from store to store to
            locate the correct style and size for yourself.
          </p>
          <p className="text-hover">
            At THE SHOE COMPANY, you can locate a vast accumulation of dashing
            footwear in all sizes and styles, all inside a couple of snaps.
          </p>
          <p className="hidden-class gradients-hover">
            Simple right? Not just we are here to spare your time, we are
            putting forth you the most dazzling footwear alternatives from all
            the first-rate brands like DAVINCHI, PRINCESS, and SIGNATURE. At
            ‘Organization Name’, we offer men, ladies, and child’s shoes perfect
            for any and each event.
          </p>
        </div>
      </section>
    </>
  );
}
