import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import tasksRouter from "./routes/taskRoutes.js";

const app = express();
const PORT = 5000;
const MONGO_URI =  "mongodb://localhost:27017/tasktracker_app";

app.use(cors());
app.use(express.json());

// Root health check
app.get("/", (req, res) => {
  res.send("TaskTracker API is running");
});

app.use("/api/tasks", tasksRouter);

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ Database connected");
    app.listen(PORT, () => console.log(`🚀 API running at http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("❌ DB connection failed:", err.message);
  });
