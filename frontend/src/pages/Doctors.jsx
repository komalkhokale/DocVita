import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function Doctors() {
  const { speciality } = useParams();
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext);

  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  return (
    <div className="mt-6 sm:mt-10 px-4 sm:px-8 md:px-16 lg:px-24">
      <p className="text-gray-600 text-center sm:text-left">
        Browse through the doctor specialists.
      </p>

      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        {/* Filter Button for Mobile */}
        <button
          className={`py-2 px-4 border rounded text-sm sm:hidden transition-all duration-300 ${
            showFilter ? "bg-[#5f6FFF] text-white" : "bg-white text-gray-700"
          }`}
          onClick={() => setShowFilter((prev) => !prev)}
        >
          Filters
        </button>

        {/* Filter Sidebar */}
        <div
          className={`flex-col text-sm text-gray-600 ${
            showFilter ? "flex" : "hidden sm:flex"
          } w-full sm:w-64`}
        >
          {[
            "General physician",
            "Gynecologist",
            "Dermatologist",
            "Pediatricians",
            "Neurologist",
            "Gastroenterologist",
          ].map((spec, i) => (
            <p
              key={i}
              onClick={() =>
                speciality === spec
                  ? navigate("/doctors")
                  : navigate(`/doctors/${spec}`)
              }
              className={`pl-3 py-2 pr-4 border border-gray-300 rounded cursor-pointer mb-3 text-center sm:text-left transition-all duration-300 ${
                speciality === spec
                  ? "bg-indigo-100 text-black border-indigo-300"
                  : "hover:bg-gray-100"
              }`}
            >
              {spec}
            </p>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filterDoc.map((item, index) => (
            <div
              key={index}
              onClick={() => navigate(`/appointment/${item._id}`)}
              className="border border-blue-400 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-all duration-300 bg-white"
            >
              <img
                className="bg-blue-50 w-full h-80 md:h-55 object-cover"
                src={item.image}
                alt=""
              />
              <div className="p-4 flex flex-col justify-center text-center">
                <div className="flex items-center gap-2 text-sm text-green-500 justify-center mb-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <p>Available</p>
                </div>
                <p className="text-gray-900 text-lg font-medium">{item.name}</p>
                <p className="text-gray-600 text-sm">{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Doctors;
