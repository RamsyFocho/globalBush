// test-mail.ts
import nodemailer from "nodemailer";

async function testMail() {
  const transporter = nodemailer.createTransport({
    host: "mail.globalbushtratour.com",
    port: 465,
    secure: true,
    auth: {
      user: "infos@globalbushtratour.com",
      pass: "your_password",
    },
    tls: { rejectUnauthorized: false },
  });

  try {
    const info = await transporter.sendMail({
      from: "Global Bush <infos@globalbushtratour.com>",
      to: "nililo3784@wivstore.com",
      subject: "SMTP test",
      text: "If you received this, SMTP works ✅",
    });
    console.log("✅ Email sent:", info.messageId);
  } catch (error) {
    console.error("❌ SMTP Error:", error);
  }
}

testMail();
