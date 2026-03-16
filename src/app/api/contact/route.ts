import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { name, email, phone, subject, message } = await req.json();

    // Basic validation
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Name, email, phone, and message are required fields.' },
        { status: 400 }
      );
    }

    // Configure the Nodemailer transporter for Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Setup email data
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.RECEIVER_EMAIL || process.env.GMAIL_USER, // Fallback to sending to itself if no specific receiver is set
      replyTo: email,
      subject: `New Clinic Enquiry: ${subject || 'General Enquiry'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <h2 style="color: #1e3a8a; border-bottom: 2px solid #1e3a8a; padding-bottom: 10px;">New Consultation Request</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eeeeee; width: 120px; font-weight: bold; color: #555;">Patient Name:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eeeeee; color: #111;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold; color: #555;">Phone Number:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eeeeee; color: #111;">
                <a href="tel:${phone}" style="color: #1e3a8a; text-decoration: none;">${phone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold; color: #555;">Email Address:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eeeeee; color: #111;">
                <a href="mailto:${email}" style="color: #1e3a8a; text-decoration: none;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eeeeee; font-weight: bold; color: #555;">Treatment:</td>
              <td style="padding: 10px; border-bottom: 1px solid #eeeeee; color: #111;">${subject || 'Not specified'}</td>
            </tr>
          </table>
          
          <div style="margin-top: 30px; background-color: #f9f9f9; padding: 15px; border-left: 4px solid #1e3a8a; border-radius: 4px;">
            <p style="margin-top: 0; font-weight: bold; color: #555; margin-bottom: 10px;">Message details:</p>
            <p style="white-space: pre-wrap; color: #333; line-height: 1.6;">${message}</p>
          </div>
          
          <p style="margin-top: 30px; font-size: 12px; color: #888; text-align: center;">
            This email was automatically sent from the Core Health Physiotherapy website contact form.
          </p>
        </div>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Email sent successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}
