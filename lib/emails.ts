export interface BookingEmailData {
  name: string
  email: string
  service: string
  instructor: string
  date: string
  time: string
  phone?: string
}

export function clientConfirmationEmail(data: BookingEmailData): { subject: string; html: string } {
  const subject = 'Your booking is confirmed â€” Pro Stretch Studio'

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#faf8f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#faf8f5;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background-color:#7c9a7e;padding:36px 40px;border-radius:16px 16px 0 0;text-align:center;">
              <p style="margin:0 0 4px 0;color:rgba(255,255,255,0.75);font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:600;">Wellness Studio</p>
              <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:700;letter-spacing:-0.5px;">Pro Stretch Studio</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background-color:#ffffff;padding:40px 40px 32px 40px;">
              <h2 style="margin:0 0 8px 0;color:#2d2d2d;font-size:24px;font-weight:700;">You're confirmed, ${data.name}!</h2>
              <p style="margin:0 0 32px 0;color:#6b7280;font-size:16px;line-height:1.6;">Your session has been booked. We can't wait to see you.</p>

              <!-- Booking Details Card -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#faf8f5;border-radius:12px;border:1px solid #e8e3db;margin-bottom:32px;">
                <tr>
                  <td style="padding:20px 24px 8px 24px;">
                    <p style="margin:0 0 16px 0;color:#9ca3af;font-size:11px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;">Booking Details</p>
                  </td>
                </tr>
                ${[
                  ['Service', data.service],
                  ['Instructor', data.instructor],
                  ['Date', data.date],
                  ['Time', data.time],
                ].map(([label, value], i, arr) => `
                <tr>
                  <td style="padding:10px 24px ${i === arr.length - 1 ? '20px' : '0'} 24px;border-top:1px solid #e8e3db;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td style="color:#6b7280;font-size:14px;">${label}</td>
                        <td align="right" style="color:#2d2d2d;font-size:14px;font-weight:600;">${value}</td>
                      </tr>
                    </table>
                  </td>
                </tr>`).join('')}
              </table>

              <!-- What to Expect -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:32px;">
                <tr>
                  <td>
                    <h3 style="margin:0 0 12px 0;color:#2d2d2d;font-size:16px;font-weight:700;">What to bring &amp; expect</h3>
                    <ul style="margin:0;padding:0 0 0 18px;color:#6b7280;font-size:14px;line-height:1.8;">
                      <li>Arrive 5â€“10 minutes early to settle in</li>
                      <li>Wear comfortable, form-fitting clothing</li>
                      <li>Bring a water bottle â€” hydration is key</li>
                      <li>A yoga mat (we have extras available)</li>
                      <li>Let your instructor know about any injuries beforehand</li>
                    </ul>
                  </td>
                </tr>
              </table>

              <!-- Reschedule -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#faf8f5;border-left:3px solid #7c9a7e;padding:0;margin-bottom:32px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0 0 4px 0;color:#2d2d2d;font-size:14px;font-weight:600;">Need to reschedule?</p>
                    <p style="margin:0;color:#6b7280;font-size:14px;line-height:1.6;">Free cancellation up to 12 hours before your session. Reply to this email or call us at (438) 828-1829.</p>
                  </td>
                </tr>
              </table>

              <p style="margin:0;color:#6b7280;font-size:14px;line-height:1.6;">We look forward to seeing you soon. If you have any questions, just reply to this email.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#faf8f5;border:1px solid #e8e3db;border-top:none;padding:24px 40px;border-radius:0 0 16px 16px;text-align:center;">
              <p style="margin:0 0 4px 0;color:#2d2d2d;font-size:13px;font-weight:600;">Pro Stretch Studio</p>
              <p style="margin:0 0 4px 0;color:#9ca3af;font-size:12px;">4865 Rue Jean-Talon O #224, San Francisco, CA 94102</p>
              <p style="margin:0;color:#9ca3af;font-size:12px;">(438) 828-1829 &nbsp;Â·&nbsp; hello@prostretch.mtl.com</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  return { subject, html }
}

export function ownerNotificationEmail(data: BookingEmailData): { subject: string; html: string } {
  const subject = `New booking: ${data.service} â€” ${data.name}`

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background-color:#faf8f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;width:100%;">
          <tr>
            <td style="background-color:#ffffff;border:1px solid #e8e3db;border-radius:12px;padding:32px 36px;">
              <p style="margin:0 0 4px 0;color:#7c9a7e;font-size:11px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;">New Booking</p>
              <h2 style="margin:0 0 24px 0;color:#2d2d2d;font-size:22px;font-weight:700;">${data.service}</h2>

              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#faf8f5;border-radius:10px;margin-bottom:24px;">
                <tr><td style="padding:20px 24px;">
                  ${[
                    ['Client', data.name],
                    ['Email', data.email],
                    ...(data.phone ? [['Phone', data.phone]] : []),
                    ['Service', data.service],
                    ['Instructor', data.instructor],
                    ['Date', data.date],
                    ['Time', data.time],
                  ].map(([label, value]) => `
                  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:10px;">
                    <tr>
                      <td width="100" style="color:#9ca3af;font-size:13px;vertical-align:top;">${label}</td>
                      <td style="color:#2d2d2d;font-size:13px;font-weight:600;">${value}</td>
                    </tr>
                  </table>`).join('')}
                </td></tr>
              </table>

              <p style="margin:0;color:#9ca3af;font-size:12px;">Pro Stretch Studio Â· Internal notification</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  return { subject, html }
}



