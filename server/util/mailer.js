import nodemailer from "nodemailer";

let transporter;
// Det meste er kopieret direkte fra internettet
async function getTransporter() {
  if (!transporter) {
    const testAccount = await nodemailer.createTestAccount();

    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  }
  return transporter;
}

export async function sendWelcomeEmail(email) {
  try {
    const mailer = await getTransporter();

    const info = await mailer.sendMail({
      from: '"My MTG Favorites" <no-reply@mtg.dk>',
      to: email,
      subject: "Welcome!",
      text: `Welcome ${email}! Your account has been created.`,
      html: `<h1>Welcome!</h1><p>Your account <b>${email}</b> has been created.</p>`,
    });

    console.log("Welcome email preview:", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.log("Could not send welcome email", error);
  }
}
