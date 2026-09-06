import { jsPDF } from 'jspdf'
import QRCode from 'qrcode'

const CARD_W = 85.6
const CARD_H = 54

function rgb(arr) { return arr }
function setFill(doc, c) { doc.setFillColor(c[0], c[1], c[2]) }
function setStroke(doc, c) { doc.setDrawColor(c[0], c[1], c[2]) }
function setTxt(doc, c) { doc.setTextColor(c[0], c[1], c[2]) }

function drawCardFront(doc, data) {
  // === BACKGROUND ===
  setFill(doc, [18, 18, 22])
  doc.rect(0, 0, CARD_W, CARD_H, 'F')

  // Subtle gradient at top
  for (let i = 0; i < 15; i++) {
    doc.setFillColor(18 + i, 18 + i, 22 + i)
    doc.rect(0, i, CARD_W, 1, 'F')
  }

  // === ACCENT STRIPE ===
  setFill(doc, [230, 57, 70])
  doc.rect(0, 0, CARD_W, 1.8, 'F')

  // === BRAND: Dumbbell badge ===
  doc.setFillColor(230, 57, 70)
  doc.roundedRect(3, 4.5, 7, 3, 0.8, 0.8, 'F')
  setTxt(doc, [255, 255, 255])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(5)
  doc.text('IF', 6.5, 6.8, { align: 'center' })

  // Brand name
  setTxt(doc, [255, 255, 255])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7)
  doc.text('IRONFORGE', 12, 6.2)
  doc.setFontSize(3.5)
  doc.setFont('helvetica', 'normal')
  setTxt(doc, [140, 140, 150])
  doc.text('YOUR FITNESS, YOUR DEN', 12, 8.8)

  // === MEMBERSHIP CARD badge ===
  doc.setFillColor(230, 57, 70)
  doc.roundedRect(CARD_W - 30, 3.5, 27, 4.5, 1, 1, 'F')
  setTxt(doc, [255, 255, 255])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(4)
  doc.text('MEMBERSHIP CARD', CARD_W - 16.5, 6.4, { align: 'center' })

  // === ACCENT LINE ===
  doc.setDrawColor(230, 57, 70)
  doc.setLineWidth(0.3)
  doc.line(3, 11, CARD_W - 3, 11)

  // === MEMBER NAME ===
  setTxt(doc, [255, 255, 255])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  const displayName = data.name.length > 22 ? data.name.substring(0, 20) + '...' : data.name
  doc.text(displayName, 3, 16)

  // Member ID box
  doc.setFillColor(28, 28, 35)
  doc.roundedRect(3, 18, 30, 5, 1, 1, 'F')
  doc.setDrawColor(230, 57, 70)
  doc.setLineWidth(0.15)
  doc.roundedRect(3, 18, 30, 5, 1, 1, 'S')
  setTxt(doc, [140, 140, 150])
  doc.setFontSize(3)
  doc.setFont('helvetica', 'normal')
  doc.text('MEMBER ID', 4.5, 19.8)
  setTxt(doc, [255, 255, 255])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(5.5)
  doc.text(data.memberId, 4.5, 22.3)

  // === PLAN badge ===
  const rx = 38
  doc.setFillColor(230, 57, 70)
  doc.roundedRect(rx, 18, 18, 5, 1, 1, 'F')
  setTxt(doc, [255, 255, 255])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(3)
  doc.text('PLAN', rx + 9, 19.8, { align: 'center' })
  doc.setFontSize(6)
  doc.text(data.plan.toUpperCase(), rx + 9, 22.3, { align: 'center' })

  // Duration box
  doc.setFillColor(28, 28, 35)
  doc.roundedRect(rx + 20, 18, 25, 5, 1, 1, 'F')
  setTxt(doc, [140, 140, 150])
  doc.setFontSize(3)
  doc.text('DURATION', rx + 21.5, 19.8)
  setTxt(doc, [255, 255, 255])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(5.5)
  doc.text(data.duration, rx + 21.5, 22.3)

  // === DASHED DIVIDER ===
  doc.setDrawColor(230, 57, 70)
  doc.setLineWidth(0.15)
  doc.setLineDashPattern([1, 0.5], 0)
  doc.line(3, 25.5, CARD_W - 3, 25.5)
  doc.setLineDashPattern([], 0)

  // === PAYMENT STATUS ===
  doc.setFillColor(28, 28, 35)
  doc.roundedRect(3, 27.5, 35, 7, 1, 1, 'F')
  doc.setDrawColor(234, 179, 8)
  doc.setLineWidth(0.15)
  doc.roundedRect(3, 27.5, 35, 7, 1, 1, 'S')
  setTxt(doc, [140, 140, 150])
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(3)
  doc.text('PAYMENT STATUS', 5, 29.5)
  setTxt(doc, [234, 179, 8])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(5.5)
  doc.text('PENDING', 5, 33)

  // === MEMBERSHIP STATUS ===
  doc.setFillColor(28, 28, 35)
  doc.roundedRect(41, 27.5, 35, 7, 1, 1, 'F')
  doc.setDrawColor(234, 179, 8)
  doc.setLineWidth(0.15)
  doc.roundedRect(41, 27.5, 35, 7, 1, 1, 'S')
  setTxt(doc, [140, 140, 150])
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(3)
  doc.text('MEMBERSHIP STATUS', 43, 29.5)
  setTxt(doc, [234, 179, 8])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(5.5)
  doc.text('PENDING', 43, 33)

  // === TRAINER INFO (if applicable) ===
  if (data.hasTrainer) {
    doc.setFillColor(28, 28, 35)
    doc.roundedRect(3, 36, 45, 5, 1, 1, 'F')
    doc.setDrawColor(34, 197, 94)
    doc.setLineWidth(0.15)
    doc.roundedRect(3, 36, 45, 5, 1, 1, 'S')
    setTxt(doc, [140, 140, 150])
    doc.setFontSize(3)
    doc.text('PERSONAL TRAINER', 5, 38)
    setTxt(doc, [34, 197, 94])
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(4.5)
    doc.text('YES \u2014 ' + data.trainerDuration, 5, 40)
  }

  // === BOTTOM ACCENT BAR ===
  doc.setFillColor(230, 57, 70)
  doc.rect(0, CARD_H - 1.5, CARD_W, 1.5, 'F')

  // === BOTTOM TEXT ===
  setTxt(doc, [140, 140, 150])
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(2.5)
  doc.text('IRONFORGE GYM \u2014 Your Fitness, Your Den', CARD_W / 2, CARD_H - 2.2, { align: 'center' })

  // === GEOMETRIC ACCENT ===
  doc.setFillColor(230, 57, 70)
  doc.setGState(new doc.GState({ opacity: 0.08 }))
  doc.triangle(CARD_W - 12, 0, CARD_W, 0, CARD_W, 12, 'F')
  doc.setGState(new doc.GState({ opacity: 1 }))
}

function drawCardBack(doc, data) {
  // === BACKGROUND ===
  doc.setFillColor(18, 18, 22)
  doc.rect(0, 0, CARD_W, CARD_H, 'F')

  // Top gradient
  for (let i = 0; i < 10; i++) {
    doc.setFillColor(18 + i, 18 + i, 22 + i)
    doc.rect(0, i, CARD_W, 1, 'F')
  }

  // === TOP ACCENT ===
  doc.setFillColor(230, 57, 70)
  doc.rect(0, 0, CARD_W, 1.2, 'F')

  // === BRAND HEADER ===
  setTxt(doc, [255, 255, 255])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(6.5)
  doc.text('IRONFORGE GYM', 3, 4.5)
  doc.setFontSize(3)
  doc.setFont('helvetica', 'normal')
  setTxt(doc, [140, 140, 150])
  doc.text('MEMBER INFORMATION', 3, 6.8)

  // === ACCENT LINE ===
  doc.setDrawColor(230, 57, 70)
  doc.setLineWidth(0.2)
  doc.line(3, 8, CARD_W - 3, 8)

  // === MEMBER DETAILS (left side) ===
  const fields = [
    ['Member ID', data.memberId],
    ['Name', data.name],
    ['Phone', data.phone || '\u2014'],
    ['Email', data.email || '\u2014'],
    ['Plan', data.plan],
    ['Duration', data.duration],
    ['Trainer', data.hasTrainer ? 'Yes (' + data.trainerDuration + ')' : 'No'],
  ]

  let y = 10.5
  fields.forEach(function (pair) {
    setTxt(doc, [140, 140, 150])
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(3)
    doc.text(pair[0], 3, y)
    setTxt(doc, [255, 255, 255])
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(3.5)
    var val = String(pair[1])
    if (val.length > 24) val = val.substring(0, 22) + '...'
    doc.text(val, 28, y)
    y += 3.2
  })

  // === DIVIDER ===
  doc.setDrawColor(230, 57, 70)
  doc.setLineWidth(0.15)
  doc.setLineDashPattern([1, 0.5], 0)
  doc.line(3, y + 0.5, CARD_W - 3, y + 0.5)
  doc.setLineDashPattern([], 0)

  // === IMPORTANT TEXT ===
  setTxt(doc, [140, 140, 150])
  doc.setFont('helvetica', 'italic')
  doc.setFontSize(2.2)
  var impY = y + 3
  doc.text('This digital membership card is issued by IronForge Gym.', 3, impY)
  doc.text('Please present your Member ID when contacting the gym.', 3, impY + 2.8)

  // === STATUS BOX ===
  doc.setFillColor(28, 28, 35)
  doc.roundedRect(3, CARD_H - 7, 50, 4.5, 1, 1, 'F')
  doc.setDrawColor(234, 179, 8)
  doc.setLineWidth(0.15)
  doc.roundedRect(3, CARD_H - 7, 50, 4.5, 1, 1, 'S')
  setTxt(doc, [140, 140, 150])
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(2.5)
  doc.text('STATUS:', 5, CARD_H - 4.8)
  setTxt(doc, [234, 179, 8])
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(4)
  doc.text(data.membershipStatus.toUpperCase(), 18, CARD_H - 4.5)

  // === BOTTOM ACCENT BAR ===
  doc.setFillColor(230, 57, 70)
  doc.rect(0, CARD_H - 1.2, CARD_W, 1.2, 'F')

  // === GEOMETRIC ACCENT ===
  doc.setFillColor(230, 57, 70)
  doc.setGState(new doc.GState({ opacity: 0.06 }))
  doc.triangle(0, CARD_H, 0, CARD_H - 10, 10, CARD_H, 'F')
  doc.setGState(new doc.GState({ opacity: 1 }))
}

export async function generateMembershipCard(data) {
  var doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [CARD_W, CARD_H],
  })

  // Generate QR code
  var qrDataUrl = null
  try {
    qrDataUrl = await QRCode.toDataURL(data.memberId, {
      width: 200,
      margin: 1,
      color: { dark: '#e63946', light: '#ffffff' },
    })
  } catch (e) {
    console.error('QR generation failed:', e)
  }

  // FRONT
  drawCardFront(doc, data)

  // BACK
  doc.addPage([CARD_W, CARD_H], 'landscape')
  drawCardBack(doc, data)

  // QR code on back
  if (qrDataUrl) {
    var qrSize = 18
    var qrX = CARD_W - qrSize - 3
    var qrY = 9.5
    doc.addImage(qrDataUrl, 'PNG', qrX, qrY, qrSize, qrSize)
    setTxt(doc, [140, 140, 150])
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(2.2)
    doc.text('SCAN FOR', qrX + qrSize / 2, qrY + qrSize + 2, { align: 'center' })
    doc.text('VERIFICATION', qrX + qrSize / 2, qrY + qrSize + 4, { align: 'center' })
  }

  // Save
  var safeName = data.memberId.replace(/[^a-zA-Z0-9-]/g, '')
  doc.save('IronForge-Membership-' + safeName + '.pdf')
}
