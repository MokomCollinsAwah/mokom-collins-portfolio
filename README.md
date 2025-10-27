# 🚀 Mokom Collins Awah Portfolio

A modern, responsive portfolio website showcasing my work as a Software Developer, University Lecturer, Vice Principal, and EdTech Founder.

![Portfolio Preview](src/assets/profile.jpg)

## 👨‍💻 About Me

I'm Mokom Collins Awah—a software developer, lecturer, research expert, and Vice Principal dedicated to improving how schools operate through technology. I lecture at **St. Louis University Institute Douala** and **Gracious University Institute of Excellence Buea**, and serve as Vice Principal of **Bernice High School (BHS) Buea**.

### 🎯 AcademiEase

Founder of **AcademiEase** (also known as **Academic Ease**), a comprehensive school management system that simplifies records, automates routine workflows, and empowers data-driven decisions for educational institutions.

🌐 Visit: [academiease.com](https://academiease.com)

## ✨ Features

- 🎨 **Modern UI/UX** - Clean and professional design
- 🌓 **Dark/Light Mode** - Theme toggle with localStorage persistence
- 📱 **Fully Responsive** - Works on all devices
- ⚡ **Performance Optimized** - Lazy loading and code splitting
- 🔒 **Secure** - Environment variables for sensitive data
- ♿ **Accessible** - ARIA labels and semantic HTML
- 📧 **Contact Form** - EmailJS integration with validation
- 🎯 **SEO Optimized** - Meta tags, Open Graph, and structured data

## 🛠️ Built With

- **React 18** - UI Framework
- **Create React App** - Build tooling
- **EmailJS** - Contact form functionality
- **CSS3** - Styling with custom properties
- **Boxicons & Unicons** - Icon libraries

### 🔧 Tech Stack
- **Frontend:** React.js, Next.js, TypeScript, Tailwind CSS
- **Backend:** Node.js, Python Flask, Express.js
- **Databases:** MongoDB, MySQL
- **Tools:** Git, GitHub, Vercel

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MokomCollinsAwah/mokom-collins-portfolio.git
   cd mokom-collins-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_EMAILJS_SERVICE_ID=your_service_id
   REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
   REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
   ```
   
   Get your EmailJS credentials from [emailjs.com](https://www.emailjs.com/)

4. **Start development server**
   ```bash
   npm start
   ```
   
   Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🧪 Running Tests

```bash
npm test
```

## 📂 Project Structure

```
mokom-collins-portfolio/
├── public/
│   ├── index.html
│   ├── sitemap.xml
│   └── robots.txt
├── src/
│   ├── assets/          # Images and static files
│   ├── components/      # React components
│   │   ├── about/
│   │   ├── contact/
│   │   ├── footer/
│   │   ├── header/
│   │   ├── home/
│   │   ├── portfolio/
│   │   └── skills/
│   ├── App.js          # Main app component
│   ├── App.css         # Global styles
│   └── index.js        # Entry point
├── .env.example        # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🎨 Customization

### Update Personal Information

1. **About Section** - Edit `src/components/about/Info.jsx`
2. **Skills** - Update `src/components/skills/Frontend.jsx` and `Backend.jsx`
3. **Projects** - Modify `src/components/portfolio/Portfolio.jsx`
4. **Contact Info** - Change details in `src/components/contact/Contact.jsx`
5. **Social Links** - Update `src/components/home/Socials.jsx` and `src/components/footer/Footer.jsx`

### Change Theme Colors

Edit CSS variables in `src/App.css`:
```css
:root {
  --color-bg: #FAFAFA;
  --color-bg-variant: #3366ff;
  /* ... other variables */
}
```

## 📱 Sections

- **Home** - Hero section with dynamic role display
- **About** - Professional background, roles, and values
- **Skills** - Frontend and backend technologies
- **Portfolio** - Featured projects including AcademiEase
- **Contact** - Contact form and social links
- **Footer** - Navigation and copyright

## 🎓 Professional Roles

- 💻 **Software Developer** - Building scalable web applications
- 👨‍🏫 **University Lecturer** - Teaching at St. Louis University & Gracious University
- 🏫 **Vice Principal** - Bernice High School (BHS) Buea
- 🚀 **EdTech Founder** - Creator of AcademiEase
- 🔬 **Research Expert** - Academic research and innovation

## 💡 Core Values

**Integrity • Discipline • Excellence • Purpose • Courage**

## 🔐 Security

- Environment variables for sensitive data
- No hardcoded credentials
- Secure form validation
- HTTPS recommended for deployment

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Add environment variables
6. Deploy!

## 📈 Performance

- Lazy loading for below-the-fold components
- Code splitting with React.lazy()
- Optimized images
- Minified production build
- React.memo for expensive components

## 🐛 Known Issues

- Some vulnerabilities in react-scripts (require major version update)
- Consider migrating to Vite for better performance

## 🔄 Updates & Maintenance

Last updated: October 27, 2025

### Recent Updates
- ✅ Updated dependencies to latest versions
- ✅ Added environment variables for security
- ✅ Implemented loading states and error handling
- ✅ Added comprehensive SEO meta tags
- ✅ Improved accessibility with ARIA labels
- ✅ Added lazy loading and performance optimizations
- ✅ Enhanced portfolio section with tags
- ✅ Fixed social media links and typos

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Mokom Collins Awah**

- 🌐 Website: [mokomcollinsawah.vercel.app](https://mokomcollinsawah.vercel.app)
- 💼 GitHub: [@MokomCollinsAwah](https://github.com/MokomCollinsAwah)
- 🔗 LinkedIn: [mokomcollinsawah](https://www.linkedin.com/in/mokomcollinsawah)
- 🐦 Twitter: [@mokomcollins](https://twitter.com/mokomcollins)
- 📸 Instagram: [@mokomcollinsawah](https://instagram.com/mokomcollinsawah)
- 📘 Facebook: [mokomcollinsawah](https://facebook.com/mokomcollinsawah)
- 🎥 YouTube: [AcademiEase](https://youtube.com/@academiease)

### 🏢 Organizations
- 📚 St. Louis University Institute Douala - Lecturer
- 🎓 Gracious University Institute of Excellence Buea - Lecturer
- 🏫 Bernice High School (BHS) Buea - Vice Principal
- 🚀 AcademiEase - Founder & CEO ([academiease.com](https://academiease.com))

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⭐ Show your support

Give a ⭐️ if you like this project!

## 📞 Contact

For collaborations, EdTech partnerships, or industry-academia projects:
- 📧 Personal Email: mokomcollinsawah@gmail.com
- 📧 AcademiEase Email: academiease@gmail.com
- 📱 WhatsApp: +237 672 648 987
- 🏫 Interested in AcademiEase? Visit [academiease.com](https://academiease.com) or let's discuss pilots with schools!

---

Made with ❤️ by Mokom Collins Awah

