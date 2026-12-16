# Google Sheets Booking Integration Guide for Arun Tattoos

This guide walks you through connecting the **Arun Tattoos** booking form directly to your private Google Sheet without any paid databases or third-party webhooks.

---

## 1. Create Your Private Google Sheet

1. Go to [Google Sheets](https://sheets.google.com) and click **Blank spreadsheet**.
2. Name the spreadsheet: `Arun Tattoos - Booking Database`.
3. *(Optional)* Add the following header titles in Row 1 (the script can also auto-generate them on the first submission):
   - **A1:** `Timestamp`
   - **B1:** `Booking ID`
   - **C1:** `Customer Name`
   - **D1:** `Phone`
   - **E1:** `Tattoo Style`
   - **F1:** `Placement`
   - **G1:** `Size`
   - **H1:** `Preferred Date`
   - **I1:** `Preferred Time`
   - **J1:** `Message`
   - **K1:** `Status` (Default: `Pending`)

> [!IMPORTANT]
> **Privacy:** Never share the Google Sheet URL publicly. The website only interacts with the Web App Webhook URL.

---

## 2. Install the Google Apps Script Webhook

1. In your Google Sheet, click on **Extensions** in the top menu and select **Apps Script**.
2. Delete any default code in the editor.
3. Open `google-apps-script/Code.gs` from this project, copy the entire code, and paste it into the Apps Script editor.
4. Click the **Save project** icon (floppy disk) or press `Ctrl + S`.

---

## 3. Deploy as a Web App

1. In the Apps Script editor, click the blue **Deploy** button in the top-right corner and select **New deployment**.
2. Click the gear icon next to "Select type" and select **Web app**.
3. Configure the deployment settings:
   - **Description:** `Arun Tattoos Booking Webhook`
   - **Execute as:** `Me (your_google_account@gmail.com)`
   - **Who has access:** `Anyone` *(Required so client-side booking submissions from the website can post data)*
4. Click **Deploy**.
5. If prompted with "Authorization required", click **Authorize access**, select your Google account, click **Advanced**, and click **Go to Untitled project (unsafe)** to grant spreadsheet edit permissions to your script.
6. Copy the **Web app URL** provided (it will look like `https://script.google.com/macros/s/AKfycb.../exec`).

---

## 4. Add the Webhook URL to Your Project

1. In your project root directory, open or create `.env`:
   ```bash
   VITE_GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
   ```
2. Restart your local Vite dev server or rebuild for production:
   ```bash
   npm run build
   ```

---

## 5. Booking Workflow Sequence

```
Customer Submits Form
         │
         ▼
Client-Side Validation (Name, Phone, Date, Time, Style, Placement, Message ≥ 5 chars)
         │
         ▼
Generate Booking ID (e.g., AT-20260919-8392)
         │
         ▼
POST Payload to Google Apps Script Web App
         │
         ├──► Success: Row appended to Google Sheet (Status: "Pending")
         │         │
         │         ├──► Automatic Attempt to Open WhatsApp in New Tab (https://wa.me/917207202082)
         │         └──► Display "BOOKING REQUEST SAVED" Screen with Direct WhatsApp & Call Buttons
         │
         └──► Failure: Display "Something went wrong while saving your booking. Please try again or contact Arun directly."
                   (Preserves form data + provides TRY AGAIN, CALL ARUN, WHATSAPP ARUN buttons)
```

---

## 6. WhatsApp Message Template Sent to Arun (7207202082)

```
Hi Arun, I would like to book a tattoo.
Booking ID: AT-XXXXXXXX
Name: [customer name]
Phone: [customer phone]
Style: [tattoo style]
Placement: [placement]
Size: [size]
Preferred Date: [date]
Preferred Time: [time]
Message:
[additional message]
Please let me know the availability.
```
