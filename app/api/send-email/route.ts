export const dynamic = 'force-dynamic'
import nodemailer from 'nodemailer'
import { EmailService } from '@/lib/emailService'

interface EmailRequest {
  templateId: string // mailer_name from template
  templateData: Record<string, any> // data to replace in template
  to?: string // override template to if needed
}

export async function POST(req: Request) {
  let historyId: number | null = null

  try {
    const body: EmailRequest = await req.json()

    console.log('📥 Received Email Request:', body)

    if (!body.templateId || !body.templateData) {
      return new Response(
        JSON.stringify({ error: 'Missing templateId or templateData' }),
        { status: 400 }
      )
    }

    // Get template from database
    const template = await EmailService.getTemplate(body.templateId)
    if (!template) {
      return new Response(JSON.stringify({ error: 'Template not found' }), {
        status: 404,
      })
    }

    console.log('📧 Template found:', template.mailer_name)

    // Replace template variables
    const subject = EmailService.replaceTemplateVariables(
      template.subject,
      body.templateData
    )
    const htmlBody = EmailService.replaceTemplateVariables(
      template.body,
      body.templateData
    )
    const toEmail =
      body.to ||
      EmailService.replaceTemplateVariables(
        template.to_email,
        body.templateData
      )

    // Prepare email history data with proper null handling
    const emailHistoryData = {
      mailer_name: template.mailer_name,
      subject: subject,
      to_email: toEmail,
      cc: template.cc || null, // ✅ Ensure null instead of undefined
      bcc: template.bcc || null, // ✅ Ensure null instead of undefined
      reply_to: template.reply_to || null, // ✅ Ensure null instead of undefined
      body: htmlBody,
      mail_from: template.mail_from,
      exception: null,
      status_id: 0, // pending
      created_by: 'booking_system',
    }

    console.log('💾 Saving email to history...')

    // Save to email history with pending status
    historyId = await EmailService.saveEmailHistory(emailHistoryData)

    console.log('✅ Email saved to history with ID:', historyId)

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    console.log('📤 Sending email...')

    // Prepare email options with proper null handling
    const emailOptions: any = {
      from: `"Global Bush Travel" <${template.mail_from}>`,
      to: toEmail,
      subject: subject,
      html: htmlBody,
    }

    // Only add cc, bcc, replyTo if they have values
    if (template.cc) {
      emailOptions.cc = template.cc
    }
    if (template.bcc) {
      emailOptions.bcc = template.bcc
    }
    if (template.reply_to) {
      emailOptions.replyTo = template.reply_to
    }

    // Send email
    const info = await transporter.sendMail(emailOptions)

    console.log('✅ Email sent:', info.messageId)

    // Update status to sent
    await EmailService.updateEmailStatus(historyId, 1) // 1 = sent

    return new Response(
      JSON.stringify({
        success: true,
        messageId: info.messageId,
        historyId: historyId,
      }),
      { status: 200 }
    )
  } catch (error: any) {
    console.error('❌ Email sending failed:', error)

    // Update status to failed if we have historyId
    if (historyId) {
      try {
        await EmailService.updateEmailStatus(historyId, 2, error.message) // 2 = failed
      } catch (updateError) {
        console.error('Failed to update email status:', updateError)
      }
    }

    return new Response(
      JSON.stringify({
        error: error.message,
        details: 'Check server logs for more information',
      }),
      { status: 500 }
    )
  }
}
