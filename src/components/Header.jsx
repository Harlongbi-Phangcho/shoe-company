import React, { useState } from "react";
import logo from "../assets/images/company-logo.png";
export default function Header() {
  const [isHidden, setHidden] = useState(true);
  return (
    <header className="text-white px-6 md:px-12 flex items-center justify-between fixed z-10 w-full max-w-[1440px] left-[50%] -translate-x-[50%] bg-black/70 md:bg-transparent backdrop-blur-sm">
      <a href="#" className="">
        <img className="w-24 md:w-30" src={logo} alt="company logo" />
        <p className="-mt-6 md:-mt-7  text-xs md:text-sm text-hover">
          The Shoe Company
        </p>
      </a>
      <nav
        className={`md:block space-x-6 lg:space-x-8 lg:text-2xl font-bold ${
          isHidden ? "-right-48" : "right-6"
        } absolute md:static  bg-gray-200/70 md:bg-transparent flex flex-col space-y-6 md:space-y-0 md:flex-row  top-8 py-8 px-8 text-gray-700 md:text-white  transition-all 3.3s rounded-2xl`}
      >
        <span
          className={`${
            isHidden ? "hidden" : "block"
          } md:hidden absolute top-0 -right-4 text-3xl cursor-pointer red-blue-grad-hover`}
          onClick={() => setHidden(!isHidden)}
        >
          &times;
        </span>
        <a href="#" className="text-hover" onClick={() => setHidden(!isHidden)}>
          Home
        </a>
        <a
          href="#how-it-works"
          className="text-hover"
          onClick={() => setHidden(!isHidden)}
        >
          How it works
        </a>
        <a
          href="#about"
          className="text-hover"
          onClick={() => setHidden(!isHidden)}
        >
          About
        </a>
        <a
          href="#testimonials"
          className="text-hover"
          onClick={() => setHidden(!isHidden)}
        >
          Testimonials
        </a>
        <a
          href="#contact"
          className="text-hover"
          onClick={() => setHidden(!isHidden)}
        >
          Contact Us
        </a>
      </nav>
      <button
        className="text-3xl md:hidden cursor-pointer red-blue-grad-hover"
        onClick={() => setHidden(!isHidden)}
      >
        {isHidden ? "☰" : ""}{" "}
      </button>
    </header>
  );
}
