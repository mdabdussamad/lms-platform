// // lib/email.ts - for the production-ready email sending utility
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// interface EmailOptions {
//   to: string;
//   subject: string;
//   html: string;
//   from?: string;
// }

// export async function sendEmail(options: EmailOptions) {
//   const { to, subject, html, from = "noreply@yourlms.com" } = options;

//   try {
//     await resend.emails.send({
//       from,
//       to,
//       subject,
//       html,
//     });
//   } catch (error) {
//     console.error("Email sending error:", error);
//     throw error;
//   }
// }

// lib/email.ts - TEMPORARY TEST VERSION
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(options: EmailOptions) {
  const { to, subject, html, from = "LMS Platform <onboarding@resend.dev>" } = options;

  // FORCE send to your Resend email only (for testing)
  const testRecipient = "mdabdussamad33@gmail.com"; // ← Change to your Resend email

  console.log("📧 TEST EMAIL WOULD BE SENT TO:", testRecipient);
  console.log("Subject:", subject);
  console.log("Preview URL will appear in Resend dashboard");

  try {
    const { data, error } = await resend.emails.send({
      from: "LMS Test <onboarding@resend.dev>", // Resend allows this in sandbox
      to: testRecipient, // Force your email
      subject,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return { error };
    }

    console.log("✅ Email sent! Check: https://resend.com/emails");
    return data;
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}