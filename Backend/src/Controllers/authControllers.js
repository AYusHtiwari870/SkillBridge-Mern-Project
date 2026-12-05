import userModel from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .send({ success: false, message: "Required Data is Not found" });
  }

  // Checking if the email is already registeres
  const userData = await userModel.findOne({ email: email });
  if (userData) {
    return res
      .status(400)
      .send({ success: false, message: "User already Exists" });
  }

  //   Hashing user password

  const hashPassword = await bcrypt.hash(password, 10);

  //  Add This new user to database
  const newUser = new userModel({
    name: name,
    email: email,
    password: hashPassword,
    role: "client",
  });

  const newUserData = await newUser.save();

  return res.send({
    success: true,
    message: "User Registered Successfully",
    data: newUserData,
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const userData = await userModel.findOne({ email: email });

  // Check if there is some user with that email
  if (!userData) {
    return res
      .status(400)
      .send({ success: false, message: "Email or Password is Invalid " });
  }

  const dbUserPassword = userData.password;
  const isPasswordMatch = await bcrypt.compare(password, dbUserPassword);

  if (!isPasswordMatch) {
    return res
      .status(400)
      .send({ success: false, message: "Email or Password is Invalid " });
  }

  //  Generate token
  const userPayload = {
    name: userData.name,
    email: userData.email,
    userId: userData._id,
    role: userData.role,
  };
  const token = jwt.sign(userPayload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRY,
  });

  //   Send token in cookies
  const isProduction = process.env.MODE == "production";
  res.cookie("token", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    httpOnly: true,
  });

  return res.send({
    success: true,
    message: "Login Successfully",
    data: userPayload,
  });
};
const logout = async (req, res) => {
  res.clearCookie("token");
  return res.send({ success: true, message: "Logout Successfully" });
};
const getme = async (req, res) => {
  return res.send({ success: true, message: "Success", data: req.user });
};

export { register, login, logout, getme };
