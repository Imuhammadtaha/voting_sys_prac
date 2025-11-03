import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cluster from "cluster";
import os from "os";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import votingRoutes from "./routes/votingRoutes.js";
import morgan from "morgan";

// Load environment variables
dotenv.config();

// Connect to the database
connectDB();

const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
  // Master process
  console.log(`Master process is running with PID: ${process.pid}`);

  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Listen for dying workers and restart them
  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
    cluster.fork();
  });
} else {
  // Worker processes
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(cors());
  app.use(morgan("dev"));

  // User Routes
  app.use("/api/v1/user", userRoutes);
  app.use("/api/v1/vote", votingRoutes);

  // Root Route
  app.get("/", (req, res) => {
    res.status(200).send({
      success: true,
      message: "HELLO FROM VOTING SYSTEM IN SHAA ALLAH",
    });
  });

  const PORT = process.env.PORT || 5500;

  app.listen(PORT, () => {
    console.log(`Worker ${process.pid} is listening on port ${PORT}`);
  });
}
