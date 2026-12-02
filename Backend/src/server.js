import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import express from "express";

import connectToDB from "./config/db/connectToDB.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import freelancerRouter from "./routes/freelancerRoutes.js";
import projectRoutes from "./routes/projectRoutes.js"
const app = express();

connectToDB(); // connecting to database

// adding global middlewares
app.use(express.json());
app.use(cookieParser());
app.use(errorMiddleware);
app.get("/health", (req, res) => {
  res.send({ success: true, message: "Server is running perfectly" });
});

app.use("/api/v1/auth", authRoutes); // http://
app.use("/api/v1/freelancer", freelancerRouter);
app.use("/api/v1/projects", projectRoutes);



const PORT = process.env.PORT || 4400;
app.listen(PORT, () => {
  console.log(`Server started 
Access at: http://localhost:${PORT}/health`);
});
