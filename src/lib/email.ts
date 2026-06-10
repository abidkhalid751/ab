import nodemailer from "nodemailer";

type ContactEmailPayload = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
};

function getEmailConfig() {
  const contactEmail = process.env.CONTACT_EMAIL;
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT ?? "587");
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_PASSWORD;
  const emailFrom = process.env.EMAIL_FROM ?? contactEmail;
  const emailFromName = process.env.EMAIL_FROM_NAME ?? "Abhoster Website";

  if (!contactEmail || !smtpHost || !smtpUser || !smtpPassword) {
    throw new Error("Email environment variables are not configured.");
  }

  return {
    contactEmail,
    smtpHost,
    smtpPort,
    smtpSecure: process.env.SMTP_SECURE === "true",
    smtpUser,
    smtpPassword,
    emailFrom,
    emailFromName,
  };
}

export async function sendContactEmail(payload: ContactEmailPayload) {
  const config = getEmailConfig();

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: config.smtpSecure,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPassword,
    },
  });

  const lines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.service ? `Service: ${payload.service}` : null,
    "",
    "Message:",
    payload.message,
  ].filter(Boolean);

  await transporter.sendMail({
    from: `"${config.emailFromName}" <${config.emailFrom}>`,
    to: config.contactEmail,
    replyTo: payload.email,
    subject: `New contact form message from ${payload.name}`,
    text: lines.join("\n"),
    html: lines.map((line) => `<p>${line || "&nbsp;"}</p>`).join(""),
  });
}
