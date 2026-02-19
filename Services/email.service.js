const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASSWORD
  }
});

exports.sendConfirmationEmail = async (email, username) => {
  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "Welcome to Our App",
    html: `<h2>Hello ${username}</h2><p>Account created successfully.</p>`
  });
};
