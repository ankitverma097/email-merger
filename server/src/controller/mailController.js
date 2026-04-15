import mailSchema from "../models/mail.model.js";
import { sendMail } from "../utils/sendMail.js";

const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const sendBulkEmails = async (req, res) => {
  const { users, subject, template } = req.body;

  for (let user of users) {
    try {
      await sendMail(user, subject, template);

      await mailSchema.create({
        name: user.name,
        email: user.email,
        status: "sent"
      });

      await delay(4000); // 4 sec delay
    } catch (err) {
      await mailSchema.create({
        name: user.name,
        email: user.email,
        status: "failed"
      });
    }
  }

  res.json({ message: "Emails processed" });
};