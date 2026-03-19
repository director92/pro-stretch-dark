import { NextRequest } from 'next/server'
import { resend } from '@/lib/resend'
import { clientConfirmationEmail, ownerNotificationEmail, BookingEmailData } from '@/lib/emails'
import fs from 'fs'
import path from 'path'

interface BookingRequest {
  name: string
  email: string
  phone?: string
  service: string
  instructor: string
  date: string
  time: string
}

const bookingsFile = path.join(process.cwd(), 'data', 'bookings.json')

function readBookings() {
  if (!fs.existsSync(bookingsFile)) return []
  try {
    return JSON.parse(fs.readFileSync(bookingsFile, 'utf-8'))
  } catch {
    return []
  }
}

export async function POST(request: NextRequest) {
  let body: BookingRequest

  try {
    body = await request.json()
  } catch {
    return Response.json({ success: false, error: 'Invalid request body' }, { status: 400 })
  }

  const { name, email, phone, service, instructor, date, time } = body

  if (!name || !email || !service || !instructor || !date || !time) {
    return Response.json({ success: false, error: 'Missing required fields' }, { status: 400 })
  }

  const bookingId = `booking-${Date.now()}`

  const newBooking = {
    id: bookingId,
    name,
    email,
    phone: phone ?? '',
    service,
    instructor,
    date,
    time,
    createdAt: new Date().toISOString(),
    status: 'confirmed' as const,
  }

  const bookings = readBookings()
  bookings.push(newBooking)
  fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2))

  const emailData: BookingEmailData = { name, email, phone, service, instructor, date, time }

  const fromEmail = process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'
  const studioName = process.env.STUDIO_NAME ?? 'Pro Stretch Studio'

  const clientTemplate = clientConfirmationEmail(emailData)
  const ownerTemplate = ownerNotificationEmail(emailData)

  const [clientResult, ownerResult] = await Promise.allSettled([
    resend.emails.send({
      from: `${studioName} <${fromEmail}>`,
      to: email,
      subject: clientTemplate.subject,
      html: clientTemplate.html,
    }),
    resend.emails.send({
      from: `${studioName} <${fromEmail}>`,
      to: 'hello@prostretch.mtl.com',
      subject: ownerTemplate.subject,
      html: ownerTemplate.html,
    }),
  ])

  if (clientResult.status === 'rejected') {
    console.error('Failed to send client confirmation email:', clientResult.reason)
    return Response.json(
      { success: false, error: 'Failed to send confirmation email. Please try again.' },
      { status: 500 }
    )
  }

  if (ownerResult.status === 'rejected') {
    console.error('Failed to send owner notification email:', ownerResult.reason)
  }

  return Response.json({ success: true, bookingId }, { status: 200 })
}


