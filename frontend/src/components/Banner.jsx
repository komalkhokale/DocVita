import React from "react";
import { useNavigate } from "react-router-dom";

export const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col md:flex-row bg-[#5f6FFF] rounded-lg px-6 sm:px-10 md:px-14 lg:px-20 my-20 items-center md:items-stretch md:w-[80%] ml-30">
      
      {/* Left side */}
      <div className="flex-1 py-10 sm:py-12 md:py-16 lg:py-24 text-center md:text-left">
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-snug mb-6">
          <p>Book Appointment</p>
          <p>With 100+ Trusted Doctors</p>
        </div>

        <button 
          onClick={() => { navigate('/login'); scrollTo(0, 0); }}
          className="flex cursor-pointer items-center justify-center md:justify-start gap-2 bg-white px-8 py-3 rounded-full text-gray-700 text-sm font-medium hover:scale-105 transition-all duration-300"
        >
          Create account
        </button>
      </div>

      {/* Right side image (hidden on small screens) */}
      <div className="hidden lg:block lg:w-[370px] relative ">
        <img
          className="w-full absolute bottom-0 right-0 max-w-md"
          src="../../public/images/assets_frontend/appointment_img.png"
          alt="Appointment Banner"
        />
      </div>

    </div>
  );
};
