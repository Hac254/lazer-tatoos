# Official Meta WhatsApp Cloud API Setup Guide for Arun Tattoos

This guide explains how to configure the **Official Meta WhatsApp Cloud API** in Google Apps Script to automatically send booking notification messages directly to Arun's WhatsApp (`917207202082`) whenever a customer submits the booking form on the website.

---

## 1. Overview of the Automated Flow

```
Customer Submits Website Form
             │
             ▼
Google Apps Script Web App
             │
             ├──► Step 1: Append row to Google Sheet (Status: "Pending")
             │
             └──► Step 2: Trigger Meta WhatsApp Cloud API
                                │
                                ▼
                       Arun's WhatsApp (917207202082)
                       Receives: 🔔 NEW TATTOO BOOKING Alert
```

---

## 2. Meta Developer Account & WhatsApp Setup

### Step 1: Create Meta Developer App
1. Go to [developers.facebook.com](https://developers.facebook.com/) and log in with your Facebook account.
2. Click **My Apps** > **Create App**.
3. Select **Other** as the use case > click **Next**.
4. Select **Business** as the app type > click **Next**.
5. Fill in:
   - **App Name:** `Arun Tattoos Booking Alerts`
   - **App Contact Email:** Your email
   - **Business Account:** Select your Meta Business Account (or create one).
6. Click **Create app**.

---

### Step 2: Add WhatsApp to Your Meta App
1. In your App Dashboard, scroll down to **WhatsApp** and click **Set up**.
2. Go to **WhatsApp** > **API Setup** in the left sidebar.
3. You will see:
   - **Phone number ID** (e.g. `102938475610293`)
   - **WhatsApp Business Account ID** (e.g. `987654321098765`)
   - **Temporary access token** (valid for 24 hours).

---

### Step 3: Create a Permanent System User Access Token
*(A temporary token expires in 24 hours. A System User token never expires).*

1. Go to [Meta Business Manager](https://business.facebook.com/settings/).
2. In the left menu, navigate to **Users** > **System users**.
3. Click **Add**, name the user `Arun Tattoos Bot`, and select role **Admin**.
4. Click **Add Assets** > assign your App (`Arun Tattoos Booking Alerts`) with **Full Control**.
5. Click **Generate New Token**:
   - Select your app.
   - Set Token Expiration: **Never**.
   - Select required permissions:
     - `whatsapp_business_messaging`
     - `whatsapp_business_management`
6. Click **Generate Token** and copy the permanent access token.

---

### Step 4: Create & Approve WhatsApp Message Template *(Recommended for Production)*
Meta requires business-initiated outbound alerts to use an approved message template:

1. In Meta WhatsApp Manager, go to **Account Tools** > **Message Templates**.
2. Click **Create Template**:
   - **Category:** `Utility`
   - **Name:** `arun_new_booking_alert`
   - **Language:** `English (en)`
3. Set the **Body** text:
   ```text
   🔔 NEW TATTOO BOOKING

   Booking ID: {{1}}

   Name: {{2}}
   Phone: {{3}}
   Style: {{4}}
   Placement: {{5}}
   Size: {{6}}
   Preferred Date: {{7}}
   Preferred Time: {{8}}

   Message:
   {{9}}

   Please contact the customer for availability.
   ```
4. Click **Submit** for review (approval usually takes 1–5 minutes).

---

## 3. Configure Google Apps Script

1. Open your **Google Sheet** > click **Extensions** > **Apps Script**.
2. Paste the updated `google-apps-script/Code.gs` code and save.
3. In the left menu of Apps Script, click **Project Settings** (gear icon ⚙️).
4. Scroll to **Script Properties** and click **Add script property**:

| Property Name | Value | Description |
| :--- | :--- | :--- |
| `WHATSAPP_TOKEN` | `EAA...` *(Your Permanent System User Token)* | Meta WhatsApp API Access Token |
| `WHATSAPP_PHONE_NUMBER_ID` | `102938475610293` | Your WhatsApp Sender Phone Number ID |
| `ARUN_WHATSAPP_NUMBER` | `917207202082` | Arun's WhatsApp Number (Recipient) |
| `WHATSAPP_TEMPLATE_NAME` | `arun_new_booking_alert` | Approved Template Name |

5. Click **Save script properties**.
6. Click **Deploy** > **Manage deployments** > edit and deploy as **New version**.

---

## 4. Required Credentials Checklist from You

To activate live WhatsApp automated messages, the following 3 values are needed:

1. **`WHATSAPP_PHONE_NUMBER_ID`**: Phone Number ID from Meta WhatsApp API Setup.
2. **`WHATSAPP_TOKEN`**: Permanent System User Access Token.
3. **`WHATSAPP_TEMPLATE_NAME`**: Template name (`arun_new_booking_alert`) once approved in Meta.

*(These credentials are kept 100% server-side inside Google Apps Script Script Properties and are NEVER placed in the frontend code).*
