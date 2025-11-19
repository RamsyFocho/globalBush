import pool from './db'
import { RowDataPacket, ResultSetHeader } from 'mysql2'

export interface MailTemplate {
  id: number
  mailer_name: string
  subject: string
  to_email: string
  cc?: string | null
  bcc?: string | null
  reply_to?: string | null
  body: string
  mail_from: string
}

export interface EmailHistory {
  id?: number
  mailer_name: string
  subject: string
  to_email: string
  cc?: string | null
  bcc?: string | null
  reply_to?: string | null
  body: string
  mail_from: string
  exception?: string | null
  status_id: number // 0: pending, 1: sent, 2: failed
  history_on?: Date
  created_by?: string | null
}

export class EmailService {
  // Get mail template by mailer name
  static async getTemplate(mailerName: string): Promise<MailTemplate | null> {
    try {
      const [rows] = await pool.execute<RowDataPacket[]>(
        'SELECT * FROM mail_template WHERE mailer_name = ?',
        [mailerName]
      )

      return rows.length > 0 ? (rows[0] as MailTemplate) : null
    } catch (error) {
      console.error('Error fetching template:', error)
      throw error
    }
  }

  // Replace template variables with actual data
  static replaceTemplateVariables(
    template: string,
    data: Record<string, any>
  ): string {
    let result = template

    Object.keys(data).forEach((key) => {
      const regex = new RegExp(`{{${key}}}`, 'g')
      result = result.replace(regex, data[key] || '')
    })

    return result
  }

  // Save email to history
  static async saveEmailHistory(emailData: EmailHistory): Promise<number> {
    try {
      const [result] = await pool.execute<ResultSetHeader>(
        `INSERT INTO email_history 
         (mailer_name, subject, to_email, cc, bcc, reply_to, body, mail_from, exception, status_id, history_on, created_by) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)`,
        [
          emailData.mailer_name,
          emailData.subject,
          emailData.to_email,
          emailData.cc || null, // ✅ Convert undefined to null
          emailData.bcc || null, // ✅ Convert undefined to null
          emailData.reply_to || null, // ✅ Convert undefined to null
          emailData.body,
          emailData.mail_from,
          emailData.exception || null, // ✅ Convert undefined to null
          emailData.status_id,
          emailData.created_by || 'system',
        ]
      )

      return result.insertId
    } catch (error) {
      console.error('Error saving email history:', error)
      throw error
    }
  }

  // Update email status
  static async updateEmailStatus(
    historyId: number,
    statusId: number,
    exception?: string
  ): Promise<void> {
    try {
      await pool.execute(
        'UPDATE email_history SET status_id = ?, exception = ?, modified_on = NOW() WHERE id = ?',
        [statusId, exception || null, historyId] // ✅ Convert undefined to null
      )
    } catch (error) {
      console.error('Error updating email status:', error)
      throw error
    }
  }

  // Get email history
  static async getEmailHistory(limit: number = 50): Promise<EmailHistory[]> {
    try {
      const [rows] = await pool.execute<RowDataPacket[]>(
        'SELECT * FROM email_history ORDER BY history_on DESC LIMIT ?',
        [limit]
      )

      return rows as EmailHistory[]
    } catch (error) {
      console.error('Error fetching email history:', error)
      throw error
    }
  }
}
