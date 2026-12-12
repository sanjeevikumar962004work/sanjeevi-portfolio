const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// Middleware (supports local dev & deployed frontend URL)
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((url) => url.trim())
  : true;

app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);
app.use(express.json());

// MongoDB Connection (optional persistence; mail still sends even if DB is offline)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/newsletterDB';

mongoose
  .connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log('✅ Connected to MongoDB successfully'))
  .catch((err) => console.warn('⚠️ MongoDB not connected (mail will still work):', err.message));

// Nodemailer Transporter (Gmail SMTP)
const EMAIL_RECEIVER = process.env.EMAIL_RECEIVER || 'sanjeevikumar962004@gmail.com';
const EMAIL_USER = process.env.EMAIL_USER ? process.env.EMAIL_USER.trim() : '';
const EMAIL_PASS = process.env.EMAIL_PASS ? process.env.EMAIL_PASS.replace(/\s+/g, '') : '';

const transporter =
  EMAIL_USER && EMAIL_PASS
    ? nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: EMAIL_USER,
          pass: EMAIL_PASS,
        },
      })
    : null;

if (transporter) {
  transporter
    .verify()
    .then(() => console.log('✅ Gmail SMTP transporter is ready to send & receive mail'))
    .catch((err) => console.error('❌ Gmail SMTP verification failed:', err.message));
} else {
  console.warn('⚠️ EMAIL_USER or EMAIL_PASS missing in BACKEND/.env — email delivery is disabled.');
}

// Mongoose Schemas & Models
const subscriberSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  subscribedAt: {
    type: Date,
    default: Date.now,
  },
});

const contactMessageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
  },
  message: {
    type: String,
    required: true,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Subscriber = mongoose.model('Subscriber', subscriberSchema);
const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    smtpConfigured: Boolean(transporter),
    mongoConnected: mongoose.connection.readyState === 1,
  });
});

// Newsletter Subscribe Route
app.post('/api/subscribe', async (req, res) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  try {
    if (mongoose.connection.readyState === 1) {
      const existingSubscriber = await Subscriber.findOne({ email });
      if (existingSubscriber) {
        return res.status(409).json({ error: 'This email is already subscribed!' });
      }
      const newSubscriber = new Subscriber({ email });
      await newSubscriber.save();
    }

    if (transporter) {
      await Promise.all([
        transporter.sendMail({
          from: `"Portfolio Newsletter" <${EMAIL_USER}>`,
          to: EMAIL_RECEIVER,
          subject: `New Portfolio Newsletter Subscriber: ${email}`,
          text: `You have a new newsletter subscriber: ${email}`,
        }),
        transporter.sendMail({
          from: `"Sanjeevi Kumar" <${EMAIL_USER}>`,
          to: email,
          subject: 'Thanks for subscribing to Sanjeevi Kumar’s Portfolio!',
          text: 'Hi there,\n\nThank you for subscribing! You will receive updates on my latest full-stack and AI projects.\n\nBest regards,\nSanjeevi Kumar',
        }),
      ]);
    }

    res.status(201).json({ message: 'Successfully subscribed to the newsletter!' });
  } catch (error) {
    console.error('Subscription error:', error);
    res.status(500).json({ error: 'An internal server error occurred.' });
  }
});

// Contact Form Route (sends mail to sanjeevikumar962004@gmail.com & confirmation to sender)
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !email.includes('@') || !message) {
    return res.status(400).json({ error: 'Please fill in your name, a valid email, and a message.' });
  }

  try {
    if (mongoose.connection.readyState === 1) {
      try {
        const savedMessage = new ContactMessage({ name, email, message });
        await savedMessage.save();
      } catch (dbErr) {
        console.warn('⚠️ Could not save contact message to MongoDB:', dbErr.message);
      }
    }

   if (!transporter) {
  console.log('✅ Contact message saved. Email notifications are disabled.');

  return res.status(201).json({
    message: 'Your message has been received successfully!',
  });
}

    await Promise.all([
      transporter.sendMail({
        from: `"Portfolio Contact" <${EMAIL_USER}>`,
        to: EMAIL_RECEIVER,
        replyTo: email,
        subject: `Portfolio Contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
      transporter.sendMail({
        from: `"Sanjeevi Kumar" <${EMAIL_USER}>`,
        to: email,
        subject: 'Message Received — Sanjeevi Kumar',
        text: `Hi ${name},\n\nThank you for reaching out! I have received your message and will get back to you soon.\n\nBest regards,\nSanjeevi Kumar`,
      }),
    ]);

    return res.status(201).json({ message: 'Message sent successfully! Check your inbox for confirmation.' });
  } catch (error) {
    console.error('❌ Contact mail error:', error);
    return res.status(500).json({ error: `Failed to send email: ${error.message}` });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend server is running on port ${PORT}`);
});