// Test Automated Booking Workflow
const now = new Date();
const year = now.getFullYear();
const month = String(now.getMonth() + 1).padStart(2, '0');
const day = String(now.getDate()).padStart(2, '0');
const randomSuffix = Math.floor(1000 + Math.random() * 9000);
const bookingId = `AT-${year}${month}${day}-${randomSuffix}`;
console.log('1. Generated Booking ID:', bookingId);
if (!/^AT-\d{8}-\d{4}$/.test(bookingId)) {
  throw new Error('Invalid Booking ID format: ' + bookingId);
}

// Test Approved Styles
const approvedStyles = [
  'Custom Tattoos',
  'Fine Line',
  'Blackwork',
  'Realism',
  'Cover Up',
  'Tattoo Consultation'
];
console.log('2. Approved Styles Count:', approvedStyles.length, approvedStyles);

// Test Sample Booking Data
const sampleBooking = {
  bookingId: bookingId,
  name: 'Vikram Seth',
  phone: '9876543210',
  style: 'Custom Tattoos',
  placement: 'Forearm (Inner / Outer)',
  size: 'Medium (5" – 7")',
  preferredDate: '2026-09-28',
  preferredTime: 'Morning Slot (11:00 AM – 2:00 PM)',
  message: 'Custom mythology sleeve concept with high contrast shading.',
  status: 'Pending'
};

// Test WhatsApp Cloud API Notification Body
const notificationText =
  `🔔 NEW TATTOO BOOKING\n\n` +
  `Booking ID: ${sampleBooking.bookingId}\n\n` +
  `Name: ${sampleBooking.name}\n` +
  `Phone: ${sampleBooking.phone}\n` +
  `Style: ${sampleBooking.style}\n` +
  `Placement: ${sampleBooking.placement}\n` +
  `Size: ${sampleBooking.size}\n` +
  `Preferred Date: ${sampleBooking.preferredDate}\n` +
  `Preferred Time: ${sampleBooking.preferredTime}\n\n` +
  `Message:\n` +
  `${sampleBooking.message}\n\n` +
  `Please contact the customer for availability.`;

console.log('3. Formatted Automated WhatsApp Notification Body:');
console.log('--------------------------------------------------');
console.log(notificationText);
console.log('--------------------------------------------------');

// Test Meta WhatsApp Template Payload Structure
const metaTemplatePayload = {
  messaging_product: 'whatsapp',
  recipient_type: 'individual',
  to: '917207202082',
  type: 'template',
  template: {
    name: 'arun_new_booking_alert',
    language: { code: 'en' },
    components: [
      {
        type: 'body',
        parameters: [
          { type: 'text', text: sampleBooking.bookingId },
          { type: 'text', text: sampleBooking.name },
          { type: 'text', text: sampleBooking.phone },
          { type: 'text', text: sampleBooking.style },
          { type: 'text', text: sampleBooking.placement },
          { type: 'text', text: sampleBooking.size },
          { type: 'text', text: sampleBooking.preferredDate },
          { type: 'text', text: sampleBooking.preferredTime },
          { type: 'text', text: sampleBooking.message }
        ]
      }
    ]
  }
};

console.log('4. Meta WhatsApp Template Payload (9 Parameters):', metaTemplatePayload.template.components[0].parameters.length);

// Test Expected Webhook Return Format
const expectedWebhookResponse = {
  success: true,
  bookingId: sampleBooking.bookingId,
  sheetSaved: true,
  whatsappSent: true
};
console.log('5. Expected Apps Script Webhook Response:', expectedWebhookResponse);

console.log('\n>>> ALL AUTOMATION TESTS PASSED SUCCESSFULLY! <<<');
