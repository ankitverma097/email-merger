import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import mailRoutes from "./src/routes/mailRoutes.js";
import dns from "dns"



dns.setServers(["1.1.1.1","8.8.8.8"])
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/mail", mailRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));