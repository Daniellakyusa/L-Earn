# EmailJS Setup — 5 minutes, free, no server needed

## Step 1 — Create a free account
Go to: https://www.emailjs.com
Click **Sign Up Free** → use your Gmail (infoslearn26@gmail.com)

---

## Step 2 — Add your Gmail as an Email Service
1. In the dashboard, click **Email Services** → **Add New Service**
2. Choose **Gmail**
3. Click **Connect Account** → sign in with infoslearn26@gmail.com
4. Give it the Service ID: `service_learnemail`  ← copy this exactly
5. Click **Create Service**

---

## Step 3 — Create an Email Template
1. Click **Email Templates** → **Create New Template**
2. Set the Template ID to: `template_learncontact`
3. Fill in the template like this:

**To email:** `infoslearn26@gmail.com`  
**From name:** `{{from_name}}`  
**Reply To:** `{{from_email}}`  
**Subject:** `L-Earn Contact: {{subject}}`  
**Body (HTML):**
```
<p>New message from the L-Earn contact form:</p>
<p><strong>Name:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Subject:</strong> {{subject}}</p>
<p><strong>Message:</strong><br>{{message}}</p>
```
4. Click **Save**

---

## Step 4 — Get your Public Key
1. Click your account icon (top right) → **Account**
2. Under **API Keys**, copy your **Public Key**
   It looks like: `abc123XYZdef456`

---

## Step 5 — Paste it into script.js
Open `script.js`, find this line near the top of `initContactForm`:

```js
const EMAILJS_PUBLIC_KEY  = 'YOUR_EMAILJS_PUBLIC_KEY';
```

Replace `YOUR_EMAILJS_PUBLIC_KEY` with the key you copied.

**Example:**
```js
const EMAILJS_PUBLIC_KEY  = 'abc123XYZdef456';
```

---

## Done!
Open `index.html` in your browser, go to the Contact page, fill the form, and submit.
The message will arrive in infoslearn26@gmail.com within seconds.

Free plan allows 200 emails/month — plenty for a contact form.
