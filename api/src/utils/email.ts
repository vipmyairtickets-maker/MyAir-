import nodemailer from "nodemailer";

export async function sendEmailWithAttachment({
  to,
  subject,
  text,
  attachment,
}: {
  to: string;
  subject: string;
  text: string;
  attachment: { filename: string; content: Buffer };
}) {
  const testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  const info = await transporter.sendMail({
    from: `"MyAir Test" <noreply@myair.com>`,
    to,
    subject,
    text,
    attachments: [attachment],
  });

  console.log("✅ Email sent (ethereal)");
  console.log("🔗 Preview URL:", nodemailer.getTestMessageUrl(info));
}
