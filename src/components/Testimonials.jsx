import React from "react";
import testimonial1 from "../assets/images/testimonial1.png";
import testimonial2 from "../assets/images/testimonial2.png";
import testimonial3 from "../assets/images/testimonial3.png";

export default function Testimonials() {
  return (
    <>
      {/* Testimonial section */}
      <section
        id="testimonials"
        className="section-container text-white mt-16 pt-16 bg-[url('./assets/images/testimonial-background.png')] bg-cover bg-no-repeat scroll-mt-16"
      >
        <h2 className="text-3xl md:text-6xl font-bold text-center gradients-hover">
          What People are saying about THE SHOE COMPANY?
        </h2>
        <div className="text-center flex flex-col md:flex-row items-center md:items-start gap-16 justify-between mt-16 max-w-5xl mx-auto pb-14">
          <div className="w-60">
            <img
              src={testimonial1}
              alt="testimonial1"
              className="w-full mb-4 shadow-hover rounded-full"
            />
            <p className="text-hover">
              “Looking for shoes that are built just for you? THE SHOE COMPANY
              is the way to go. Love the design and build quality.”
            </p>
          </div>
          <div className="w-60">
            <img
              src={testimonial2}
              alt="testimonial2"
              className="w-full mb-4 shadow-hover rounded-full"
            />
            <p className="gradients-hover">
              “I love the shoes, the quality, and everything. They are worth the
              investment!”
            </p>
          </div>
          <div className="w-60">
            <img
              src={testimonial3}
              alt="testimonial3"
              className="w-full mb-4 shadow-hover rounded-full"
            />
            <p className="text-hover">
              “They make the best and forever lasting shoes. Superb fit and
              comfort is literally the next level. Much recommended!”
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
