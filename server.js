import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const RECIPIENT_EMAIL = process.env.TO_EMAIL || 'atulraaz0101@gmail.com'

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Configure Nodemailer SMTP Transporter
const createTransporter = () => {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    })
  }
  return null
}

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    recipientEmail: RECIPIENT_EMAIL,
    smtpConfigured: !!(process.env.SMTP_USER && process.env.SMTP_PASS)
  })
})

// Main Form Submission Endpoint
app.post('/api/submit-form', async (req, res) => {
  try {
    const { type, data } = req.body

    if (!type || !data) {
      return res.status(400).json({ error: 'Invalid payload. "type" and "data" are required.' })
    }

    console.log(`\n========================================`)
    console.log(`📬 NEW ${type.toUpperCase()} SUBMISSION RECEIVED`)
    console.log(`Time: ${new Date().toLocaleString()}`)
    console.log(`Details:`, JSON.stringify(data, null, 2))
    console.log(`========================================\n`)

    let subject = ''
    let htmlContent = ''

    if (type === 'volunteer') {
      subject = `🟢 New Volunteer Registration - ${data.name || 'Anonymous'}`
      htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #10b981; border-radius: 8px; padding: 24px; background-color: #f0fdf4;">
          <h2 style="color: #059669; margin-top: 0;">💚 Robin Hood Army Agra - New Volunteer</h2>
          <p style="font-size: 16px; color: #374151;">A new volunteer has registered on the website!</p>
          <hr style="border: 0; border-top: 1px solid #a7f3d0; margin: 16px 0;" />
          <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
            <tr><td style="padding: 8px; font-weight: bold; width: 140px;">Full Name:</td><td style="padding: 8px;">${data.name}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Phone Number:</td><td style="padding: 8px;"><a href="tel:${data.phone}">${data.phone}</a></td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${data.email || 'N/A'}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Agra Locality:</td><td style="padding: 8px;">${data.area}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Availability:</td><td style="padding: 8px;">${data.availability}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Motivation / Note:</td><td style="padding: 8px;">${data.message || 'None provided'}</td></tr>
          </table>
          <hr style="border: 0; border-top: 1px solid #a7f3d0; margin: 16px 0;" />
          <p style="font-size: 12px; color: #6b7280; text-align: center;">Sent from Robin Hood Army Agra Web Backend</p>
        </div>
      `
    } else if (type === 'donor') {
      subject = `🍲 Surplus Food Donation Alert - ${data.name || 'Donor'}`
      htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #f59e0b; border-radius: 8px; padding: 24px; background-color: #fffbeb;">
          <h2 style="color: #d97706; margin-top: 0;">🍲 Robin Hood Army Agra - Food Pickup Request</h2>
          <p style="font-size: 16px; color: #374151;">Surplus food donation request received!</p>
          <hr style="border: 0; border-top: 1px solid #fde68a; margin: 16px 0;" />
          <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
            <tr><td style="padding: 8px; font-weight: bold; width: 160px;">Donor / Restaurant:</td><td style="padding: 8px;">${data.name}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Contact Phone:</td><td style="padding: 8px;"><a href="tel:${data.phone}">${data.phone}</a></td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Food Items:</td><td style="padding: 8px;">${data.foodType}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Servings / Plates:</td><td style="padding: 8px;">${data.quantity}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Pickup Address:</td><td style="padding: 8px;">${data.address}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Preferred Time:</td><td style="padding: 8px;">${data.pickupTime || 'As soon as possible'}</td></tr>
          </table>
          <hr style="border: 0; border-top: 1px solid #fde68a; margin: 16px 0;" />
          <p style="font-size: 12px; color: #6b7280; text-align: center;">Sent from Robin Hood Army Agra Web Backend</p>
        </div>
      `
    }

    const transporter = createTransporter()

    if (transporter) {
      await transporter.sendMail({
        from: `"RHA Agra Portal" <${process.env.SMTP_USER}>`,
        to: RECIPIENT_EMAIL,
        subject: subject,
        html: htmlContent
      })
      console.log(`✅ Email successfully dispatched via SMTP to ${RECIPIENT_EMAIL}`)
    } else {
      console.log(`ℹ️ SMTP credentials not set in .env. Form data logged above. Add SMTP_PASS in .env to deliver directly to inbox!`)
    }

    return res.json({
      success: true,
      message: `Form details received for ${RECIPIENT_EMAIL}!`,
      type
    })
  } catch (err) {
    console.error(`❌ Failed to process form submission:`, err)
    return res.status(500).json({ error: 'Server error processing request.' })
  }
})

app.listen(PORT, () => {
  console.log(`🚀 RHA Agra Backend Server running at http://localhost:${PORT}`)
  console.log(`📧 Form submissions set to target: ${RECIPIENT_EMAIL}`)
})
