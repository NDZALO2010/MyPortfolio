# Ndzalo Joe Mathebula - Professional Portfolio

A modern, responsive portfolio website built with **React.js** and **Tailwind CSS** showcasing professional experience, skills, projects, and achievements.

## 🌐 Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth scrolling and transitions
- **Component-Based Architecture**: Modular, reusable React components for maintainability
- **Fast Performance**: Optimized React application with minimal bundle size
- **Professional Sections**:
  - Hero section with call-to-action buttons
  - About/Professional Profile
  - Comprehensive skills showcase
  - Detailed project portfolio with live demos and GitHub links
  - Education and certifications
  - Contact information and references
  - Navigation and footer

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2.0
- **Styling**: Tailwind CSS 3.3.0
- **Build Tool**: React Scripts
- **CSS Processing**: PostCSS with Autoprefixer

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NdzaloPortfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

   The application will open at `http://localhost:3000`

## 🚀 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (⚠️ irreversible)

## 📁 Project Structure

```
NdzaloPortfolio/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── components/
│   │   ├── Header.js       # Navigation header
│   │   ├── Hero.js         # Hero/banner section
│   │   ├── About.js        # Professional profile
│   │   ├── Skills.js       # Skills showcase
│   │   ├── Projects.js     # Project portfolio
│   │   ├── Education.js    # Education & certifications
│   │   ├── Contact.js      # Contact & references
│   │   └── Footer.js       # Footer section
│   ├── App.js              # Main app component
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json            # Project dependencies
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── .gitignore              # Git ignore rules
```

## 🎨 Customization

### Update Personal Information

Edit the following components to personalize the portfolio:

- **Header.js** - Update name/branding
- **Hero.js** - Update headline and social links
- **About.js** - Update professional profile and contact info
- **Skills.js** - Update skill categories and technical skills
- **Projects.js** - Update project details, tech stack, and links
- **Education.js** - Update education and certifications
- **Contact.js** - Update contact information and references
- **Footer.js** - Update footer content

### Modify Styling

Colors and theme can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: "#1a1a1a",      // Dark background
  secondary: "#2d3748",    // Secondary background
  accent: "#4299e1",       // Primary accent color
  light: "#f7fafc",        // Light background
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (md breakpoint)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔗 External Links

- **GitHub**: https://github.com/NDZALO2010
- **LinkedIn**: https://www.linkedin.com/in/ndzalo-mathebula-03817a239
- **Email**: Ndzalomathebula1@gmail.com

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project" and import your repository
4. Vercel will automatically detect React and build settings
5. Click "Deploy"

### Deploy to Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub account and select the repository
5. Set build command: `npm run build`
6. Set publish directory: `build`
7. Click "Deploy site"

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💼 About

This portfolio was created to showcase professional experience, technical skills, and completed projects as a Computer Science student at Tshwane University of Technology seeking a Work Integrated Learning (WIL) placement opportunity.

---

**Last Updated**: 2026-06-18
