# Deepak Kumar Behera - Portfolio Website

A modern, responsive portfolio website built with React, featuring a hero section with animated social media links and professional styling.

![Portfolio Preview](https://img.shields.io/badge/Status-Ready%20to%20Deploy-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Features

- **Modern Hero Section**: Large typography with elegant serif fonts
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Animated Social Links**: Floating animation effects with hover interactions
- **Live Development**: Real-time JSX transpilation in browser
- **Professional Styling**: Gradient backgrounds with image overlays
- **Accessibility**: ARIA labels and reduced-motion support

## 📁 Project Structure

```
React-App-Accenture/
├── index.html              # Main HTML entry point with React CDN
├── src/
│   ├── App.jsx             # Main React component
│   └── style.css           # Styles and animations
├── static/
│   └── background.jpg      # Hero background image (add your own)
├── README.md               # Project documentation
├── LICENSE                 # MIT License
└── .gitignore             # Git ignore rules
```

## 🛠️ Requirements

### System Requirements

- **Modern Web Browser** (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Local Server** (Python 3, Node.js, or VS Code Live Server)
- **Internet Connection** (for CDN resources)

### No Installation Required

- Uses CDN for React, ReactDOM, and Babel
- No build process or package manager needed
- Pure client-side application

### Dependencies (CDN)

- React 18.3.1
- ReactDOM 18
- Babel Standalone 7.23.6
- Google Fonts (Playfair Display, Montserrat)

## 🚀 How to Run

### Option 1: Python HTTP Server (Recommended)

```bash
# Navigate to project directory
cd "C:\Users\Deepak\Desktop\React-App-Accenture"

# Start Python server
python -m http.server 3000

# Open in browser: http://localhost:3000
```

### Option 2: Node.js HTTP Server

```bash
# If you have Node.js installed
npx http-server -p 3000

# Open in browser: http://localhost:3000
```

### Option 3: VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

### Option 4: Direct File (May have limitations)

```bash
# Open directly in browser (may have CORS issues)
start index.html
```

## 🎨 Customization

### 1. Add Background Image

- Place your background image in `static/background.jpg`
- Recommended size: 1920x1080 or larger
- Supported formats: JPG, PNG, WebP

### 2. Update Personal Information

Edit `src/App.jsx` and modify the `siteProps` object:

```javascript
const siteProps = {
  name: "Your Full Name",
  title: "Your Professional Title",
  email: "your.email@example.com",
  phone: "+1-234-567-8900",
  location: "Your City, Country",
  bio: "Your professional summary",
  socialMedia: [
    { platform: "LinkedIn", url: "https://linkedin.com/in/yourprofile" },
    { platform: "GitHub", url: "https://github.com/yourusername" },
  ],
};
```

### 3. Modify Styling

Edit `src/style.css` to customize:

- Colors and gradients
- Typography and spacing
- Animation timings
- Responsive breakpoints

## 🌐 Free Background Image Sources

- [Unsplash](https://unsplash.com) - High-quality professional photos
- [Pexels](https://pexels.com) - Free stock photography
- [Pixabay](https://pixabay.com) - Royalty-free images

## 🔧 Development

### Live Reloading

- Changes to `src/App.jsx` are automatically reflected (refresh browser)
- CSS changes require browser refresh
- No build step required

### Browser Compatibility

- **Modern Browsers**: Full support with all features
- **Legacy Browsers**: Limited support (IE not supported)
- **Mobile**: Fully responsive design

## 📱 Mobile Responsiveness

- Responsive typography using `clamp()` functions
- Touch-friendly interaction targets
- Optimized for portrait and landscape orientations
- Reduced animations on mobile for battery life

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Reduced motion support for users with vestibular disorders
- High contrast ratios for text readability

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

**Deepak Kumar Behera**

- Email: deepak.k.behera@example.com
- Phone: +91-9876543210
- Location: Bhubaneswar, India

---

⭐ **Star this repository if you found it helpful!**
