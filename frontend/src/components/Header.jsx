import React from "react";

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row flex-wrap bg-[#5f6FFF] rounded-lg px-5 pt-15 sm:px-10 md:px-16 lg:px-20s w-full">
      
      {/* Left side */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 md:py-[8vw]">
        <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight">
          Book Appointment <br /> With Trusted Doctors
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 text-white text-sm font-light">
          <img
            className="w-28"
            src="/images/assets_frontend/group_profiles.png"
            alt=""
          />
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            <br className="hidden sm:block" /> A provident odio, sequi pariatur
            recusandae nemo.
          </p>
        </div>

        <a
          href="#specialty"
          className="flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm hover:scale-105 transition-all duration-300"
        >
          Book appointment{" "}
          <img
            className="w-3 shadow-amber-100 shadow-2xl"
            src="/images/assets_frontend/arrow_icon.svg"
            alt=""
          />
        </a>
      </div>

      {/* Right side */}
      <div className="md:w-1/2 relative mt-6 md:mt-0">
        <img
          className="w-full md:absolute bottom-0 h-auto rounded-lg"
          src="/images/assets_frontend/header_img.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default Header;
