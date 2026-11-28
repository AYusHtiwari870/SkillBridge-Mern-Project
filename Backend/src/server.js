import dotenv from "dotenv";
dotenv.config();
import express from "express";

const app = express();
app.get("/health", (req, res) => {
  res.send({ success: true, message: "Server is running perfectly" });
});

const PORT = process.env.PORT||4400;
app.listen(PORT, () => {
  console.log(`Server started Access at
        : http://localhost:${PORT}/health`);
});
