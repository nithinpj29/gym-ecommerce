import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const register = async (req, res) => {
  console.log("ssss")
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check existing email
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful. Please login.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const login = async (req, res) => {

   const {email,password}=req.body;

   const user=await User.findOne({email});

   if(!user){
      return res.status(400).json({
         success:false,
         message:"User not found"
      });
   }

   const isMatch=await bcrypt.compare(password,user.password);

   if(!isMatch){
      return res.status(400).json({
         success:false,
         message:"Invalid Credentials"
      });
   }

   // Access Token
   const accessToken=jwt.sign(
      {
         id:user._id,
         role:user.role
      },
      process.env.JWT_SECRET,
      {
         expiresIn:"15m"
      }
   );

   // Refresh Token
   const refreshToken=jwt.sign(
      {
         id:user._id
      },
      process.env.JWT_REFRESH_SECRET,
      {
         expiresIn:"7d"
      }
   );

   // Save refresh token in DB
   user.refreshToken=refreshToken;
   await user.save();

   res.cookie("refreshToken",refreshToken,{
      httpOnly:true,
      secure:process.env.NODE_ENV==="production",
      sameSite:"Strict",
      maxAge:7*24*60*60*1000
   });

   return res.status(200).json({
      success:true,
      accessToken,
      user:user
   });

};

export const refreshAccessToken = async (req, res) => {
  try {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token missing",
      });
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check token stored in DB
    if (user.refreshToken !== refreshToken) {
      return res.status(403).json({
        success: false,
        message: "Invalid refresh token",
      });
    }

    const accessToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      }
    );

    return res.status(200).json({
      success: true,
      accessToken,
      user
    });

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Refresh token expired",
    });

  }
};

// Logout User
export const logoutUser = async (req, res) => {
  const refreshToken=req.cookies.refreshToken;

   if(refreshToken){

      await User.findOneAndUpdate(
         {refreshToken},
         {
            refreshToken:null
         }
      );

   }

   res.clearCookie("refreshToken");

   return res.status(200).json({
      success:true,
      message:"Logout Successful"
   });

};


// Get Logged User
export const getProfile = async (req, res) => {};

// Update Profile
export const updateProfile = async (req, res) => {};

// Change Password
export const changePassword = async (req, res) => {};

// Forgot Password
export const forgotPassword = async (req, res) => {};

// Reset Password
export const resetPassword = async (req, res) => {};