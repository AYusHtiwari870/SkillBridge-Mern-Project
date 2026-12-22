import jwt from "jsonwebtoken";

const refreshToken = (jwtPayload, res) => {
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
};

export default refreshToken;
