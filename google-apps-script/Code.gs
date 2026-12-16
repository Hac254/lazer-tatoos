/**
 * ==============================================================================
 * ARUN TATTOOS - GOOGLE APPS SCRIPT BOOKING & WHATSAPP AUTOMATION WEBHOOK
 * ==============================================================================
 * 
 * 1. Receives booking JSON from the Arun Tattoos website.
 * 2. Appends booking row to Google Sheet (Status: "Pending") with duplicate prevention.
 * 3. Automatically triggers official Meta WhatsApp Cloud API notification to Arun (917207202082).
 * 4. Returns JSON confirmation:
 *    { "success": true, "bookingId": "...", "sheetSaved": true, "whatsappSent": true/false }
 * 
 * SCRIPT PROPERTIES CONFIGURATION (Project Settings > Script Properties):
 * - WHATSAPP_TOKEN: Meta Permanent System User Access Token
 * - WHATSAPP_PHONE_NUMBER_ID: Meta WhatsApp Business Phone Number ID
 * - ARUN_WHATSAPP_NUMBER: 917207202082 (Default recipient)
 * - WHATSAPP_TEMPLATE_NAME: (Optional) Template name e.g. "arun_new_booking_alert"
 * ==============================================================================
 */

var SHEET_HEADERS = [
  "Timestamp",
  "Booking ID",
  "Customer Name",
  "Phone",
  "Tattoo Style",
  "Placement",
  "Size",
  "Preferred Date",
  "Preferred Time",
  "Message",
  "Status"
];

var DEFAULT_RECIPIENT = "917207202082";

function setupSheetHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SHEET_HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, SHEET_HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#18181b");
    headerRange.setFontColor("#d4af37");
    sheet.setFrozenRows(1);
  }
}

/**
 * Check if Booking ID already exists to prevent duplicate rows.
 */
function isDuplicateBooking(sheet, bookingId) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;
  
  var bookingIdRange = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  for (var i = 0; i < bookingIdRange.length; i++) {
    if (bookingIdRange[i][0] === bookingId) {
      return true;
    }
  }
  return false;
}

/**
 * Send Automated Notification via Meta WhatsApp Cloud API
 */
function sendWhatsAppNotification(bookingData) {
  try {
    var props = PropertiesService.getScriptProperties();
    var token = props.getProperty("WHATSAPP_TOKEN");
    var phoneNumberId = props.getProperty("WHATSAPP_PHONE_NUMBER_ID");
    var recipientPhone = props.getProperty("ARUN_WHATSAPP_NUMBER") || DEFAULT_RECIPIENT;
    var templateName = props.getProperty("WHATSAPP_TEMPLATE_NAME");

    if (!token || !phoneNumberId) {
      console.warn("WhatsApp credentials not configured in Script Properties (WHATSAPP_TOKEN or WHATSAPP_PHONE_NUMBER_ID missing).");
      return { sent: false, reason: "WhatsApp credentials not configured" };
    }

    var cleanRecipient = recipientPhone.replace(/[^0-9]/g, "");
    var url = "https://graph.facebook.com/v19.0/" + phoneNumberId + "/messages";

    var formattedMessageText =
      "🔔 NEW TATTOO BOOKING\n\n" +
      "Booking ID: " + bookingData.bookingId + "\n\n" +
      "Name: " + bookingData.name + "\n" +
      "Phone: " + bookingData.phone + "\n" +
      "Style: " + bookingData.style + "\n" +
      "Placement: " + bookingData.placement + "\n" +
      "Size: " + bookingData.size + "\n" +
      "Preferred Date: " + bookingData.preferredDate + "\n" +
      "Preferred Time: " + bookingData.preferredTime + "\n\n" +
      "Message:\n" +
      bookingData.message + "\n\n" +
      "Please contact the customer for availability.";

    var payload;

    if (templateName && templateName.trim().length > 0) {
      // Template Payload for Meta WhatsApp Business
      payload = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: cleanRecipient,
        type: "template",
        template: {
          name: templateName.trim(),
          language: { code: "en" },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: bookingData.bookingId },
                { type: "text", text: bookingData.name },
                { type: "text", text: bookingData.phone },
                { type: "text", text: bookingData.style },
                { type: "text", text: bookingData.placement },
                { type: "text", text: bookingData.size },
                { type: "text", text: bookingData.preferredDate },
                { type: "text", text: bookingData.preferredTime },
                { type: "text", text: bookingData.message }
              ]
            }
          ]
        }
      };
    } else {
      // Direct Text Message Payload
      payload = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: cleanRecipient,
        type: "text",
        text: {
          preview_url: false,
          body: formattedMessageText
        }
      };
    }

    var options = {
      method: "post",
      contentType: "application/json",
      headers: {
        "Authorization": "Bearer " + token
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };

    var response = UrlFetchApp.fetch(url, options);
    var responseCode = response.getResponseCode();
    var responseText = response.getContentText();

    console.log("WhatsApp Cloud API response code:", responseCode);

    if (responseCode >= 200 && responseCode < 300) {
      return { sent: true, response: responseText };
    } else {
      console.error("WhatsApp Cloud API error response:", responseText);
      return { sent: false, error: responseText, code: responseCode };
    }

  } catch (err) {
    console.error("WhatsApp notification dispatch exception:", err.toString());
    return { sent: false, error: err.toString() };
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  
  try {
    lock.waitLock(10000);

    var data = {};

    // 1. Parse JSON from postData
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    // 2. Validate essential fields
    var bookingId = data.bookingId || "AT-" + Utilities.formatDate(new Date(), "GMT+5:30", "yyyyMMdd") + "-" + Math.floor(1000 + Math.random() * 9000);
    var name = (data.name || data.customerName || "").toString().trim();
    var phone = (data.phone || "").toString().trim();
    var style = (data.style || data.tattooStyle || data.tattooType || "Custom Tattoos").toString().trim();
    var placement = (data.placement || "").toString().trim();
    var size = (data.size || data.tattooSize || "").toString().trim();
    var preferredDate = (data.preferredDate || "").toString().trim();
    var preferredTime = (data.preferredTime || "").toString().trim();
    var message = (data.message || data.description || "").toString().trim();
    var status = (data.status || "Pending").toString().trim();

    if (!name || !phone) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: "Missing required fields: name and phone are required.",
        sheetSaved: false,
        whatsappSent: false
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 3. Save to Google Sheet (Step 1 Database)
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getActiveSheet();

    setupSheetHeaders(sheet);

    var isDuplicate = isDuplicateBooking(sheet, bookingId);
    var timestamp = Utilities.formatDate(new Date(), "GMT+5:30", "yyyy-MM-dd HH:mm:ss");

    if (!isDuplicate) {
      var rowData = [
        timestamp,
        bookingId,
        name,
        phone,
        style,
        placement,
        size,
        preferredDate,
        preferredTime,
        message,
        status
      ];
      sheet.appendRow(rowData);
    } else {
      console.log("Duplicate booking detected for ID: " + bookingId + " - skipping row insertion.");
    }

    var sheetSaved = true;

    // 4. Send Automatic WhatsApp Notification (Step 2 Notification)
    var bookingRecord = {
      bookingId: bookingId,
      name: name,
      phone: phone,
      style: style,
      placement: placement,
      size: size,
      preferredDate: preferredDate,
      preferredTime: preferredTime,
      message: message
    };

    var waResult = sendWhatsAppNotification(bookingRecord);
    var whatsappSent = waResult.sent === true;

    console.log("Booking ID: " + bookingId + " | Google Sheet Saved: " + sheetSaved + " | WhatsApp Sent: " + whatsappSent);

    // 5. Return JSON Response
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      bookingId: bookingId,
      timestamp: timestamp,
      sheetSaved: sheetSaved,
      whatsappSent: whatsappSent
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    console.error("Booking handler error:", err.toString());
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: err.toString(),
      sheetSaved: false,
      whatsappSent: false
    })).setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "ok",
    service: "Arun Tattoos Booking & WhatsApp Automation Webhook",
    timestamp: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}
