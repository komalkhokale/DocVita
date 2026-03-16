import validator from "validator";
import bcrypt from "bcrypt";
import userModel from "../models/User.Model.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/Doctor.Model.js";
import appointmentModel from "../models/Appointment.model.js";
import razorpay from 'razorpay'


// ======================== REGISTER USER ========================
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ success: false, message: "Missing Details!" });
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter a valid email!" });
    }

    if (password.length < 8) {
      return res.json({ success: false, message: "Enter a Strong Password!" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({ name, email, password: hashedPassword });
    const user = await newUser.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== LOGIN USER ========================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== GET PROFILE ========================
export const getProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    return res.json({ success: true, userData: user });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== UPDATE PROFILE ========================
const updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, phone, address, dob, gender } = req.body;

    const imageFile = req.file;

    if (!name || !phone || !dob || !gender) {
      return res.json({ success: false, message: "Data Missing" });
    }

    await userModel.findByIdAndUpdate(userId, {
      name,
      phone,
      address: JSON.parse(address),
      dob,
      gender,
    });

    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: "image",
      });

      await userModel.findByIdAndUpdate(userId, {
        image: imageUpload.secure_url,
      });
    }

    res.json({ success: true, message: "Profile updated successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== Book appointment ========================

const bookAppointment = async (req, res) => {
  try {
    const { userId, docId, slotDate, slotTime } = req.body;

    if (!userId || !docId || !slotDate || !slotTime) {
      return res.json({ success: false, message: "Missing fields" });
    }

    // Fetch doctor
    const docData = await doctorModel.findById(docId).select("-password");

    if (!docData) {
      return res.json({ success: false, message: "Doctor not found" });
    }

    if (!docData.available) {
      return res.json({ success: false, message: "Doctor not available" });
    }

    let slots_booked = docData.slots_booked || {};

    if (!slots_booked[slotDate]) {
      slots_booked[slotDate] = [];
    }

    if (slots_booked[slotDate].includes(slotTime)) {
      return res.json({ success: false, message: "Slot already booked" });
    }

    slots_booked[slotDate].push(slotTime);

    // Fetch user
    const userData = await userModel.findById(userId).select("-password");

    // delete docData.slots_booked; // clean doctor data

    const appointmentData = {
      userId,
      docId,
      userData,
      docData,
      amount: docData.fees,
      slotDate,
      slotTime,
      date: Date.now(),
    };

    const newAppointment = new appointmentModel(appointmentData);
    await newAppointment.save();

    // Save updated slot booking
    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment Booked" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== Get user appointment ========================

const listAppointment = async (req, res) => {
  try {
    const userId = req.userId; // 👈 pehle ye sahi karo

    // console.log("USER ID FROM TOKEN:", userId);   // 👈 Yahin console lagao

    const appointments = await appointmentModel.find({ userId });

    res.json({ success: true, appointments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== Cancel appointment ========================
// const cancelAppointment = async (req, res) => {
//   try {
//     const { userId, appointmentId } = req.body;

//     const appointmentData = await appointmentModel.findById(appointmentId);

//     //  verify appointment user
//     if (!appointmentData.userId !== userId) {
//       return res.json({ success: false, message: "Unauthorized action" });
//     }

//     await appointmentModel.findByIdAndUpdate(appointmentId, {
//       cancelled: true,
//     });

//     //  releasing doctor slot

//     const { docId, slotDate, slotTime } = appointmentData;

//     const doctorData = await doctorModel.findById(docId);

//     let slots_booked = doctorData.slots_booked;

//     slots_booked[slotDate] = slots_booked[slotDate].filter(
//       (e) => e !== slotTime
//     );

//     await doctorModel.findByIdAndUpdate(docId,{slots_booked})

//     res.json({success: true, message: "Appoinment camcelled"})


//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: "Error cancelling appointment" });
//   }
// };

const cancelAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const userId = req.userId; // From authUser middleware

    // console.log("REQ USER ID:", userId);

    const appointmentData = await appointmentModel.findById(appointmentId);

    if (!appointmentData) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    // FIXED CONDITION 👇
    if (appointmentData.userId.toString() !== userId) {
      return res.json({ success: false, message: "Unauthorized action" });
    }

    // Cancel appointment
    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });

    // Release doctor slot
    const { docId, slotDate, slotTime } = appointmentData;

    const doctorData = await doctorModel.findById(docId);

    if (!doctorData.slots_booked[slotDate]) {
      doctorData.slots_booked[slotDate] = [];
    }

    doctorData.slots_booked[slotDate] =
      doctorData.slots_booked[slotDate].filter((t) => t !== slotTime);

    await doctorModel.findByIdAndUpdate(docId, {
      slots_booked: doctorData.slots_booked,
    });

    res.json({
      success: true,
      message: "Appointment Cancelled",
    });
  } catch (error) {
    console.log("🔥 BACKEND ERROR:", error);
    res.json({
      success: false,
      message: "Error cancelling appointment",
      error: error.message,
    });
  }
};

// ======================== Make Payment appointment ========================
// const razorpayInstance = new razorpay({
//   key_id: '',
//   key_secret: '',
// })
// const paymentRazorpay = async (req, res) => {

// }

export {
  registerUser,
  loginUser,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment,
};
