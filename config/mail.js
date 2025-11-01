import nodemailer from "nodemailer";

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  secure: false,
  auth: {
    user: "396472932d0a53",
    pass: "5df4ee1ed73260",
  },
});

export const sendMail = async (data) => {
  let { email, subject, content } = data;
  const info = await transporter.sendMail({
    from: '"BUG REVEAL" <contact@bugreveal.com>',
    to: email,
    subject: subject,
    html: content,
  });

  console.log("Message envoyé:", info.messageId);
};
