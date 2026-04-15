import express from "express";
import { sendBulkEmails } from "../controller/mailController.js";

const router = express.Router();

router.post("/send", sendBulkEmails);

export default router;