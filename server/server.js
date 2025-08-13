const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { connectDB } = require("./configs/db");
const adminRouter = require("./routes/adminRoutes");
const blogRouter = require("./routes/blogRoute");

require('dotenv').config();


const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const app = express();

    app.use(cors());

    app.use(express.json());

    app.use('/api/admin', adminRouter);
    app.use('/api/blog', blogRouter); // ✅ separate prefix

    app.get("/", (req, res) => {
      res.send("API is working");
    });

    console.log("MONGODB_URI:", process.env.MONGODB_URI);

    app.listen(PORT, () => {
      console.log("Server is connected on port " + PORT);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

startServer();
