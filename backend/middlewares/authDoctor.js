import jwt from "jsonwebtoken";

const authDoctor = async (req, res, next) => {
  try {
    const { dtoken } = req.headers.token; // <-- correct

    if (!dtoken) {
      return res.status(401).json({ success: false, message: "Not Authorized! Please login again" });
    }

    const token_decoded = jwt.verify(dtoken, process.env.JWT_SECRET);

    req.body.docId = token_decoded.id; // <-- correct way to pass ID

  
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export default authDoctor;
