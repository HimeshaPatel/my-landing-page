# EmailJS Setup Guide

## Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Create Email Service
1. Go to Email Services in your dashboard
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your provider
5. Copy your **Service ID** (starts with `service_`)

## Step 3: Create Email Template
1. Go to Email Templates in your dashboard
2. Click "Create New Template"
3. Use this template:

```
Subject: New Contact Form Submission from {{from_name}}

From: {{from_name}} ({{from_email}})
Message: {{message}}

Reply to: {{from_email}}
```

4. Save and copy your **Template ID** (starts with `template_`)

## Step 4: Get Public Key
1. Go to Account → API Keys
2. Copy your **Public Key**

## Step 5: Update Modal Component
Replace these values in `src/components/Modal.jsx`:

```javascript
const serviceId = 'your_service_id_here'; // Replace with your service ID
const templateId = 'your_template_id_here'; // Replace with your template ID  
const publicKey = 'your_public_key_here'; // Replace with your public key
```

## Step 6: Uncomment EmailJS Code
In the `handleSubmit` function, uncomment these lines:

```javascript
const templateParams = {
  from_name: formData.name,
  from_email: formData.email,
  message: formData.message,
  to_name: 'Product Style Team'
};

await emailjs.send(serviceId, templateId, templateParams, publicKey);
```

And remove or comment out the simulation code:

```javascript
// Remove this line:
// await new Promise(resolve => setTimeout(resolve, 2000));
```

## Step 7: Test
1. Fill out the contact form
2. Submit the form
3. Check your email inbox
4. You should receive the contact form submission

## Free Plan Limits
- 200 emails per month
- Perfect for most websites
- No credit card required

## Troubleshooting
- Make sure all IDs are correct
- Check that your email service is properly connected
- Verify your template variables match the code
- Check browser console for any errors
