import React from "react";

function Contact() {
  return (
    <div>
      <div className="text-2xl pt-10 text-center">
        <p className="text-gray-700 text-2xl font-medium">CONTACT US</p>
      </div>

      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm">
        <img
        className="w-full md:max-w-[360px] rounded-sm"
          src="../../public/images/assets_frontend/contact_image.png"
          alt=""
        />

        <div className="flex flex-col  justify-center items-start gap-6">
          <p className="font-semibold text-lg text-gray-700">OUR OFFICE</p>
          <p className="text-gray-500">
            78912 Saradar Station <br /> Site 350, Delhi, India
          </p>
          <p className="text-gray-500">
            Tel: (452) 654-1230 <br />Email: komal@gmai.com
          </p>
          <p className="font-semibold text-lg text-gray-700">Careers at PRESCRIPTO</p>
          <p className="text-gray-500">Learn more about our teams and job Openings.</p>

          <button className="border border-black px-6 py-3 text-sm  hover:bg-black hover:text-white transition-all duration-3s cursor-pointer rounded-sm">Explore Jobs</button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
