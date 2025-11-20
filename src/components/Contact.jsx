import React from "react";
import facebook from "../assets/images/facebook.svg";
import instagram from "../assets/images/instagram.svg";
import youtube from "../assets/images/youtube.svg";
import twitch from "../assets/images/twitch.svg";

export default function Contact() {
  return (
    <>
      {/* Contact section */}
      <section
        id="contact"
        className="text-white flex justify-between flex-col lg:flex-row section-container items-center p-16 scroll-mt-20"
      >
        <div className="mb-10 lg:mb-0 shrink-0 self-start md:self-center">
          <h2 className="text-3xl md:text-6xl font-bold gradients-hover">
            Contact us
          </h2>
          <p className="max-w-[180px] my-6 text-hover">
            THE SHOE COMPANY, Dallas, Texas, USA +1 5590 1120 9910
          </p>
          <div className="flex space-x-4">
            <a href="#">
              <img
                src={facebook}
                alt="facebook"
                className="background-hover rounded-lg"
              />
            </a>
            <a href="#">
              <img
                src={instagram}
                alt="instagram"
                className="background-hover rounded-lg"
              />
            </a>
            <a href="#">
              <img
                src={youtube}
                alt="youtube"
                className="background-hover rounded-lg"
              />
            </a>
            <a href="#">
              <img
                src={twitch}
                alt="twitch"
                className="background-hover rounded-lg"
              />
            </a>
          </div>
        </div>
        <div className="w-full pt-8">
          <iframe
            className="w-full max-w-2xl mx-auto lg:ml-auto"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d429184.5590119627!2d-97.0617613413357!3d32.81864925609236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c19f77b45974b%3A0xb9ec9ba4f647678f!2sDallas%2C%20TX%2C%20USA!5e0!3m2!1sen!2sin!4v1762755792998!5m2!1sen!2sin"
            height="650"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </>
  );
}
