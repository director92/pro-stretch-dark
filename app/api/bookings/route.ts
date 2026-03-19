import { NextRequest } from 'next/server'
import fs from 'fs'
import path from 'path'

const bookingsFile = path.join(process.cwd(), 'data', 'bookings.json')

function readBookings() {
  if (!fs.existsSync(bookingsFile)) return []
  try {
    return JSON.parse(fs.readFileSync(bookingsFile, 'utf-8'))
  } catch {
    return []
  }
}

function writeBookings(bookings: unknown[]) {
  fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2))
}

export async function GET() {
  const bookings = readBookings()
  return Response.json(bookings)
}

export async function POST(request: NextRequest) {
  let body: { action: string; id: string }

  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (body.action !== 'cancel' || !body.id) {
    return Response.json({ error: 'Invalid action' }, { status: 400 })
  }

  const bookings = readBookings()
  const index = bookings.findIndex((b: { id: string }) => b.id === body.id)

  if (index === -1) {
    return Response.json({ error: 'Booking not found' }, { status: 404 })
  }

  bookings[index] = { ...bookings[index], status: 'cancelled' }
  writeBookings(bookings)

  return Response.json(bookings[index])
}
