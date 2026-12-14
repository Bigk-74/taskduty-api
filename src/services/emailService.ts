import axios from 'axios';

export const sendEmail = async (to: string, subject: string, html: string) => {
  const apiKey = process.env.BREVO_API_KEY;
  const emailFrom = process.env.EMAIL_FROM || 'trinityegbukwu1@gmail.com';

  if (!apiKey) {
    throw new Error('BREVO_API_KEY is not configured in environment variables');
  }

  try {
    const response = await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender: { email: emailFrom },
        to: [{ email: to }],
        subject,
        htmlContent: html,
      },
      {
        headers: {
          'api-key': apiKey,
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      }
    );
    return response.data;
  } catch (error) {
    console.error('Brevo email error:', error);
    throw error;
  }
};