import nodemailer from 'nodemailer';

export async function POST(req) {
  const { name, email, phone, message } = await req.json();

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_TO,
    subject: `Yeni iletişim formu mesajı: ${name}`,
    text: `
      İsim: ${name}
      Email: ${email}
      Telefon: ${phone}
      Mesaj: ${message}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error('Mail gönderim hatası:', error);
    return new Response(JSON.stringify({ success: false }), { status: 500 });
  }
}
