export const mailConfigured = () => Boolean(process.env.EMAIL_API_KEY && process.env.EMAIL_FROM && process.env.CONTACT_EMAIL);
