import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    const {token} = req.headers.token; // <-- correct

    if (!token) {
      return res.status(401).json({ success: false, message: "Not Authorized! Please login again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id; // <-- correct way to pass ID

    // console.log("TOKEN USER ID:", decoded.id)


    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export default authUser;
