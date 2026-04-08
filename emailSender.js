require('dotenv').config();
const nodemailer = require('nodemailer');

// Values are loaded from a .env file or process environment.
const gmailUser = process.env.GMAIL_USER;
const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
const recipient = process.env.EMAIL_TO || gmailUser;

if (!gmailUser || !gmailAppPassword) {
  console.error('Missing environment variables: GMAIL_USER and GMAIL_APP_PASSWORD');
  console.error('Create a .env file with:');
  console.error('GMAIL_USER=youremail@gmail.com');
  console.error('GMAIL_APP_PASSWORD=your-16-char-app-password');
  console.error('EMAIL_TO=recipient@example.com');
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: gmailUser,
    pass: gmailAppPassword,
  },
});

const mailOptions = {
  from: gmailUser,
  to: recipient,
  subject: 'Test email from Node.js + Nodemailer',
  text: 'Hello! This email was sent using nodemailer in Node.js.',
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Error sending email:', error.message);
    return;
  }
  console.log('Email sent successfully!');
  console.log('Server response:', info.response);
});
