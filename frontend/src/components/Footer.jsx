import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-700 px-6 sm:px-10 md:px-20 py-12 mt-32 rounded-t-2xl shadow-inner">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        
        {/* Left section */}
        <div>
          <img
            className="mb-5 w-40"
            src="../../public/images/assets_frontend/logo.svg"
            alt="Prescripto Logo"
          />
          <p className="w-full sm:w-4/5 text-gray-600 leading-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Similique dolore doloribus error porro dolorem quisquam nisi 
            temporibus numquam nobis repellat.
          </p>
        </div>

        {/* Center section */}
        <div>
          <p className="text-lg font-semibold mb-5 text-gray-800">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-[#5f6FFF] cursor-pointer transition-all">Home</li>
            <li className="hover:text-[#5f6FFF] cursor-pointer transition-all">About Us</li>
            <li className="hover:text-[#5f6FFF] cursor-pointer transition-all">Contact Us</li>
            <li className="hover:text-[#5f6FFF] cursor-pointer transition-all">Privacy Policy</li>
          </ul>
        </div>

        {/* Right section */}
        <div>
          <p className="text-lg font-semibold mb-5 text-gray-800">Get in Touch</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>📞 +91 235-478-9631</li>
            <li>✉️ komal@gmail.com</li>
          </ul>
        </div>
      </div>

      {/* bottom line */}
      <div className="mt-10 border-t border-gray-300 pt-5 text-center text-sm text-gray-500">
        © 2025 Prescripto — All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
