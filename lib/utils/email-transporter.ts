import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "mail.globalbushtratour.com",
  port: 465,
  secure: true,
  auth: {
    user: "tkts@globalbushtratour.com",
    pass: "b6}k8dm&y-EP",
  },
  tls: {
    rejectUnauthorized: false, // Important for o2switch shared certs
  },
  logger: true,
  debug: true,
});


// const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.GLOBAL_BUSH_BACK_OFFICE_EMAIL,
//       pass: process.env.GLOBAL_BUSH_BACK_OFFICE_PASSWORD,
//     },
//   });
// Verify transporter on startup
transporter.verify(function (error, success) {
  if (error) {
    console.error("❌ SMTP connection verification failed:", error);
  } else {
    console.log("✅ SMTP transporter is ready to send emails");
  }
});

export default transporter;
