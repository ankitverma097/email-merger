import mongoose from "mongoose";

const mailSchema = new mongoose.Schema({
  name: String,
  email: String,
  status: String,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("MailLog", mailSchema);