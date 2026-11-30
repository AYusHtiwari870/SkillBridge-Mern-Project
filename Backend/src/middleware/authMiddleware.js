import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  const token = req.cookies?.token;

  //   Checking if there is no token
  if (!token) {
    res.status(404).send({ success: false, message: "Token Not Found" });
  }
  // decoding token
  const userPayload = jwt.verify(token, process.env.JWT_SECRET);

  if (!userPayload) {
    res.status(404).send({ success: false, message: "Token Not Found" });
  }

  //   storing userdata inside the user key of req
  req.user = userPayload;
  next();
};

export default authMiddleware;
