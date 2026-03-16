import jwt from 'jsonwebtoken'

// admin authentication middleware

const authAdmin = async (req, res, next) => {


    try {

        const {atoken} = req.headers

        if(!atoken){
            return res.json({success: false, message: "Not Authorizes Login again"})
        }

        const token_decode = jwt.verify(atoken,process.env.JWT_SECRET)

        if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.json({success: false, message: "Not Authorizes Login again"})
        }

        next()
        
    } catch (error) {
        console.error("Error adding doctor:", error);
        res.status(500).json({
          success: false,
          message: error.message || "Server error",
        });
        
    }
}

export default authAdmin