# Full-Stack Developer Portfolio

A modern, professional portfolio website showcasing full-stack development skills with a beautiful React frontend and Node.js/Express backend.

## 🌟 Features

### Frontend
- ✨ Modern, responsive design with Tailwind CSS
- 🎨 Smooth animations with Framer Motion
- 📱 Mobile-first approach
- ⚡ Fast performance optimization
- 🎯 SEO-friendly
- 🌙 Dark theme with gradient accents
- 📊 Interactive skill visualization
- 💼 Project showcase with filtering
- 📝 Contact form with validation

### Backend
- 🚀 Robust REST API
- 📦 MongoDB database integration
- 🔐 Security best practices
- 📊 Request/response logging
- ✅ Input validation
- 🛡️ Rate limiting and CORS
- 📝 RESTful architecture

## 📂 Project Structure

```
portfolio_02/
├── portfolio_frontend/          # React frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Work.jsx
│   │   │   └── Contact.jsx
│   │   ├── components/         # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── ParticlesBackground.jsx
│   │   ├── data/               # Portfolio data
│   │   │   └── portfolioData.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
│
└── portfolio_backend/           # Node.js/Express backend
    ├── config/                 # Configuration files
    ├── models/                 # Mongoose schemas
    ├── routes/                 # API routes
    ├── server.js              # Main server file
    ├── package.json
    ├── .env.example
    └── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14.0.0+)
- MongoDB (Local or Atlas)
- npm or yarn
- Git

### Frontend Setup

```bash
cd portfolio_frontend

# Install dependencies
npm install

# Set up environment variables (if needed)
# Create .env file with API endpoint
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start development server
npm run dev
```

Frontend runs on: `http://localhost:5173`

### Backend Setup

```bash
cd portfolio_backend

# Install dependencies
npm install

# Copy and configure environment variables
cp .env.example .env

# Edit .env with your MongoDB URI and other config
# nano .env

# Start development server
npm run dev
```

Backend runs on: `http://localhost:5000`

## 🎯 Key Sections

### Home Page
- Hero section with typewriter effect
- Featured projects showcase
- Statistics display
- Call-to-action buttons
- Social media links

### About Page
- Professional bio
- Work experience timeline
- Education details
- Personal qualities/attributes

### Skills Page
- Frontend technologies with proficiency bars
- Backend technologies showcase
- Tools and DevOps skills
- Key competencies grid

### Work/Projects Page
- Project cards with images
- Technology stack display
- Feature highlights
- Live demo and GitHub links
- Project filtering by category

### Contact Page
- Contact form with validation
- Direct contact methods
- Areas of collaboration
- Social media connections

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Lucide React** - Icons
- **Typewriter Effect** - Text animations
- **Email JS** - Email service

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Helmet** - Security
- **Morgan** - Logging
- **express-validator** - Validation
- **CORS** - Cross-origin handling

## 📝 API Documentation

Detailed API documentation available in [portfolio_backend/README.md](./portfolio_backend/README.md)

### Main Endpoints
- `GET /api/projects` - Fetch all projects
- `POST /api/messages` - Send contact message
- `GET /api/testimonials` - Fetch testimonials

## 🔐 Environment Configuration

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
CORS_ORIGIN=http://localhost:5173
JWT_SECRET=your_jwt_secret
```

## 🚀 Deployment

### Deploy Frontend (Vercel)
```bash
cd portfolio_frontend
npm install -g vercel
vercel
```

### Deploy Backend (Heroku/Render)
```bash
cd portfolio_backend
# Follow service-specific instructions
```

## 📊 Performance Optimizations

- Code splitting with React.lazy
- Image optimization
- Lazy loading components
- CSS minification
- JavaScript minification
- Caching strategies

## 🧪 Testing

```bash
# Frontend tests
cd portfolio_frontend
npm test

# Backend tests
cd portfolio_backend
npm test
```

## 📚 Developer Guide

### Adding a New Project

1. Update `portfolio_frontend/src/data/portfolioData.js`:
```javascript
export const projects = [
  // ... existing projects
  {
    id: 5,
    title: "Your Project",
    description: "Project description",
    // ... other fields
  }
];
```

2. Or create via API:
```bash
POST /api/projects
{
  "title": "Your Project",
  "description": "...",
  // ... other fields
}
```

### Adding a New Page

1. Create page component in `src/pages/`
2. Add route in `App.jsx`
3. Update navigation in `Navbar.jsx`

### Customization

- **Colors**: Edit `tailwind.config.js`
- **Fonts**: Update `index.css`
- **Content**: Modify `portfolioData.js`
- **Components**: Update components in `src/components/`

## 🐛 Troubleshooting

### Frontend Issues
```bash
# Clear dependencies and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear cache
npm run dev -- --reset-cache
```

### Backend Issues
```bash
# Check MongoDB connection
# Ensure .env file is properly configured
# Check port availability (default 5000)
```

## 📞 Contact & Support

- 📧 Email: your-email@example.com
- 🔗 LinkedIn: your-linkedin-url
- 🐙 GitHub: your-github-url
- 🌐 Portfolio: your-portfolio-url

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Credits

- Built with React, Node.js, and modern web technologies
- Inspired by best practices in full-stack development
- Designed for portfolio and case study showcase

---

**Made with ❤️ by Vrushita Panchal**

Last Updated: March 2024
