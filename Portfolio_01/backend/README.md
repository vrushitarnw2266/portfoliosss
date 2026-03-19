backend/
├── server.js       # Express server with Nodemailer
├── package.json    # Dependencies
├── .env           # Your Gmail credentials
└── .env.example   # Template for environment variables


## 🚀 How to Run

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
The `.env` file is already configured with your Gmail:
- `EMAIL_USER`: vrushita2366@gmail.com
- `EMAIL_PASS`: Your Gmail App Password
- `PORT`: 5000

### 3. Start the Backend Server
```bash
npm start
```

You should see:
```
✅ Server is running on http://localhost:5000
📧 Email service configured for: vrushita2366@gmail.com
```

### 4. Start the Frontend (in a new terminal)
```bash
cd ..
npm run dev
```

## 📧 How It Works

1. User fills out the contact form on your portfolio
2. Frontend sends a POST request to `http://localhost:5000/api/contact`
3. Backend receives the data and sends an email using Nodemailer
4. Email arrives in your Gmail inbox (vrushita2366@gmail.com)

## ✅ Testing

1. Make sure both servers are running:
   - Backend: `http://localhost:5000`
   - Frontend: `http://localhost:5174`

2. Fill out the contact form and click "Send Message"
3. Check your Gmail for the message!

## 🔧 API Endpoint

**POST** `/api/contact`

Request Body:
```json
{
  "user_name": "John Doe",
  "user_email": "john@example.com",
  "message": "Hello, I'd like to work with you!"
}
```

Response (Success):
```json
{
  "success": true,
  "message": "Email sent successfully!"
}
```

## 🛠️ Troubleshooting

If emails aren't sending:
1. Make sure your Gmail App Password is correct in `.env`
2. Check that the backend server is running on port 5000
3. Look for errors in the backend terminal
4. Verify your Gmail allows "Less secure app access" or use an App Password

## 📝 Notes

- The backend uses **ES6 modules** (`import/export`)
- CORS is configured for `localhost:5173` and `localhost:5174`
- Emails are sent with HTML formatting for better presentation
