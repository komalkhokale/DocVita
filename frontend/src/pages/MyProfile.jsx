import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(null);

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();
  
      formData.append("userId", userData._id); // 🚀 IMPORTANT FIX
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(userData.address));
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);
  
      if (image) {
        formData.append("image", image);
      }
  
      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        {
          headers: { token },
        }
      );
  
      if (data.success) {
        toast.success(data.message);
  
        await loadUserProfileData(); // 🚀 FUNCTION CALL FIXED
  
        setIsEdit(false);
        setImage(null);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Something went wrong...");
    }
  };
  

  if (!userData) return null;

  return (
    <div className="w-[80%] ml-30 p-10 border rounded-lg border-zinc-400 flex flex-col gap-4 text-sm">

      {/* ---------------- PROFILE IMAGE ---------------- */}
      {isEdit ? (
        <label htmlFor="image" className="cursor-pointer self-start">
          <div className="w-36 h-36 bg-zinc-200 rounded-2xl relative overflow-hidden flex items-center justify-center">

            <img
              className="w-full h-full object-cover"
              src={image ? URL.createObjectURL(image) : userData.image}
              alt=""
            />

            {!image && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                <p className="text-white text-sm px-3 py-1 rounded-lg bg-black bg-opacity-30">
                  Upload Image
                </p>
              </div>
            )}
          </div>

          <input
            type="file"
            id="image"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>
      ) : (
        <img
          className="w-28 h-28 object-cover rounded-xl"
          src={userData.image}
          alt=""
        />
      )}

      {/* ---------------- NAME ---------------- */}
      {isEdit ? (
        <input
          className="bg-zinc-100 text-xl p-1 px-2 rounded-sm w-fit"
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
      ) : (
        <p className="text-2xl font-semibold">{userData.name}</p>
      )}

      <hr className="bg-zinc-400 h-[1px] border-none my-3" />

      {/* ---------------- CONTACT SECTION ---------------- */}
      <div className="text-left max-w-lg">
        <p className="text-lg mb-4">CONTACT INFORMATION</p>

        <div className="flex flex-col gap-3">

          <p className="font-semibold">Email:</p>
          <p className="border border-zinc-400 p-2 rounded-sm text-blue-600">
            {userData.email}
          </p>

          <p className="font-semibold">Phone:</p>
          {isEdit ? (
            <input
              className="border bg-zinc-100 border-zinc-400 p-2 rounded-sm"
              type="text"
              value={userData.phone}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
          ) : (
            <p className="border border-zinc-400 p-2 rounded-sm text-blue-600">
              {userData.phone}
            </p>
          )}

          <p className="font-semibold">Address:</p>

          {isEdit ? (
            <div className="flex flex-col gap-2">
              <input
                className="border bg-zinc-100 border-zinc-400 p-2 rounded-sm"
                type="text"
                value={userData.address.line1}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
              />

              <input
                className="border bg-zinc-100 border-zinc-400 p-2 rounded-sm"
                type="text"
                value={userData.address.line2}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
              />
            </div>
          ) : (
            <p className="border border-zinc-400 p-2 rounded-sm">
              {userData.address.line1}
              <br />
              {userData.address.line2}
            </p>
          )}
        </div>
      </div>

      {/* ---------------- BASIC INFO SECTION ---------------- */}
      <div className="mt-5 max-w-lg">
        <p className="font-semibold">BASIC INFORMATION</p>

        <div className="mt-3 flex flex-col gap-3">
          <p className="font-semibold">Gender:</p>

          {isEdit ? (
            <select
              className="border border-zinc-400 p-2 rounded-sm bg-zinc-100"
              value={userData.gender}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, gender: e.target.value }))
              }
            >
              <option>Male</option>
              <option>Female</option>
            </select>
          ) : (
            <p className="border border-zinc-400 p-2 rounded-sm">
              {userData.gender}
            </p>
          )}

          <p className="font-semibold">Birthday:</p>

          {isEdit ? (
            <input
              className="border bg-zinc-100 border-zinc-400 p-2 rounded-sm"
              type="date"
              value={userData.dob}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, dob: e.target.value }))
              }
            />
          ) : (
            <p className="border border-zinc-400 p-2 rounded-sm">
              {userData.dob}
            </p>
          )}
        </div>

        {/* ---------------- SAVE / EDIT BUTTON ---------------- */}
        <div className="mt-5">
          {isEdit ? (
            <button
              onClick={updateUserProfileData}
              className="cursor-pointer border border-zinc-700 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition hover:border-blue-600"
            >
              Save Information
            </button>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className="cursor-pointer border border-zinc-700 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition hover:border-blue-600"
            >
              Edit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
