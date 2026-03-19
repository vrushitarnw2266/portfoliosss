# Quick Start Guide

Get your portfolio up and running in minutes!

## ⚡ 5-Minute Setup

### 1️⃣ Clone or Download

```bash
# Navigate to the portfolio directory
cd portfolio_02
```

### 2️⃣ Frontend Setup (Terminal 1)

```bash
cd portfolio_frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend ready at: `http://localhost:5173`

### 3️⃣ Backend Setup (Terminal 2)

```bash
cd portfolio_backend

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Start development server
npm run dev
```

✅ Backend ready at: `http://localhost:5000`

## 🎨 Customizing Your Portfolio

### 1. Update Personal Information
Edit `portfolio_frontend/src/data/portfolioData.js`:
```javascript
export const personalInfo = {
  name: "Your Name",
  email: "your.email@example.com",
  // ... update other fields
};
```

### 2. Add Your Projects
Add projects to the `projects` array in `portfolioData.js`:
```javascript
{
  id: X,
  title: "Your Project",
  description: "Project description",
  tech: ["Tech1", "Tech2"],
  // ... other fields
}
```

### 3. Update Skills
Modify the `skills` object in `portfolioData.js`:
```javascript
export const skills = {
  frontend: [
    { name: "React", level: 95 },
    // ... add your skills
  ],
};
```

### 4. Add Experience
Update the `experience` array:
```javascript
{
  role: "Your Role",
  company: "Company Name",
  // ... other details
}
```

## 🚀 Deployment

### Deploy Frontend (Vercel)
```bash
cd portfolio_frontend
npm install -g vercel
vercel deploy
```

### Deploy Backend (Heroku)
```bash
cd portfolio_backend
heroku create your-app-name
heroku config:set MONGODB_ATLAS_URI=your_uri
git push heroku main
```

## 📧 Setup Email Service

### Using EmailJS

1. Sign up at [EmailJS.com](https://www.emailjs.com/)
2. Create an email service and template
3. Get your IDs and update `.env` file
4. Test the contact form

## 🎯 Next Steps

1. ✅ Update personal information
2. ✅ Add your projects
3. ✅ Update skills and experience
4. ✅ Configure email service
5. ✅ Test locally
6. ✅ Deploy to production
7. ✅ Share your portfolio!

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Frontend (change port)
npm run dev -- --port 3000

# Backend (update .env)
PORT=5001
```

### MongoDB Connection Error
- Check MongoDB is running
- Verify connection URI in .env
- Check firewall settings

### CORS Errors
- Ensure backend CORS origin matches frontend URL
- Check .env CORS_ORIGIN setting

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📚 Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)

## 🤝 Support

- Check README files in each directory
- Review existing code examples
- Check GitHub issues
- Contact maintainer

## 🎉 You're Ready!

Your portfolio is now customized and ready to showcase your skills! 

**Share it with the world and land your dream role!** 💼✨
