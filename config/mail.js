import nodemailer from "nodemailer";
import { configDotenv } from "dotenv";
configDotenv();

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendMail = async (data) => {
  try {
    let { email, subject, content } = data;
    console.log("Envoi de l'email à:", email, "content:", content);
    console.log(
      "smtp port : ",
      parseInt(process.env.SMTP_PORT),
      process.env.SMTP_HOST,
    );

    const info = await transporter.sendMail({
      from: `"${process.env.SMTP_FROM_USER}" <${process.env.SMTP_FROM_EMAIL}>`,
      to: email,
      subject: subject,
      html: content,
    });

    console.log("Message envoyé:", info.messageId);
  } catch (err) {
    console.error("Erreur lors de l'envoi de l'email:", err);
  }
};
