# EmailJS Setup Guide for Your Portfolio

## Current Configuration in Code
- **Service ID**: `service_01`
- **Template ID**: `template_01`
- **Public Key**: `laqggiawvyollqq`
- **Recipient Email**: vrushita2366@gmail.com

## Form Fields Being Sent
Your contact form sends these fields:
- `user_name` - The sender's name
- `user_email` - The sender's email address
- `message` - The message content

## EmailJS Template Setup

### Step 1: Create the Template
1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/)
2. Click on **Email Templates** in the left sidebar
3. Click **Create New Template**
4. Name it exactly: `template_01`

### Step 2: Configure the Template Content

Use this template content:

**Subject:**
```
New Contact Form Message from {{user_name}}
```

**Body:**
```
You have received a new message from your portfolio website!

From: {{user_name}}
Email: {{user_email}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

### Step 3: Set the Recipient
- In the template settings, set **To Email** to: `vrushita2366@gmail.com`
- Make sure **From Name** is set (e.g., "Portfolio Contact Form")

### Step 4: Verify Service Connection
1. Go to **Email Services** in the sidebar
2. Make sure your service (likely named `service_01`) is connected to your Gmail account
3. If not connected, click **Add New Service** and connect your Gmail

### Step 5: Test
1. Save your template
2. Go back to your portfolio website
3. Fill out the contact form and click "Send Message"
4. Check your Gmail inbox for the message!

## Troubleshooting

If you still get errors:
1. **Check the browser console** (F12 > Console tab) for detailed error messages
2. **Verify IDs match exactly** - Service ID and Template ID are case-sensitive
3. **Check Public Key** - Make sure it's from Account > General > Public Key (not an app password)
4. **Template variables** - Ensure `{{user_name}}`, `{{user_email}}`, and `{{message}}` are used in your template

## Need Help?
If you're still having issues, check the browser console and share the exact error message!
