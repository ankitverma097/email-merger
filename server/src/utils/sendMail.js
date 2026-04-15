import nodemailer from "nodemailer";
import path from "path";
import dotenv from "dotenv"

const resumePath = path.resolve("resume/Ankit_Resume_@2+_React.pdf");

dotenv.config();
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.APP_PASSWORD
  }
});

// ✅ AUTO FORMAT FUNCTION
function formatTemplate(template) {
  const lines = template.split("\n");

  let formatted = "";
  let inList = false;

  lines.forEach((line) => {
    const trimmed = line.trim();

    // bullet handling
    if (trimmed.startsWith("•")) {
      if (!inList) {
        formatted += "<ul>";
        inList = true;
      }
      formatted += `<li>${trimmed.replace("•", "").trim()}</li>`;
    } else {
      if (inList) {
        formatted += "</ul>";
        inList = false;
      }
      formatted += `${trimmed}<br/>`;
    }
  });

  if (inList) formatted += "</ul>";

  return formatted;
}

export const sendMail = async (user, subject, template) => {
  try {
    let message = template;

    // ✅ DYNAMIC VARIABLES (ALL FIELDS)
    Object.keys(user).forEach((key) => {
      const regex = new RegExp(`{{${key}}}`, "g");
      message = message.replace(regex, user[key]);
    });

    // ✅ FORMAT TEXT → HTML
    message = formatTemplate(message);

    // ✅ WRAP IN PROFESSIONAL STYLE
    message = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; font-size: 14px;">
        ${message}
      </div>
    `;

    console.log("📤 Sending email to:", user.email);

    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: user.email,
      subject,
      html: message,
      attachments: [
        {
          filename: "Ankit_Resume.pdf",
          path: resumePath
        }
      ]
    });

    console.log("✅ Email sent:", info.response);

  } catch (error) {
    console.log("❌ Email failed:", error.message);
    throw error;
  }
};