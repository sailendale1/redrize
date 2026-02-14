# Standalone HTML/CSS/JavaScript Website

This is a production-ready, standalone version of the Design Influencer Marketing website that doesn't require React, Node.js, or any build tools to run.

## 📁 Files

- **`index-standalone.html`** - Complete HTML landing page
- **`styles-standalone.css`** - Comprehensive CSS styling
- **`script-standalone.js`** - Interactive JavaScript functionality

## 🚀 Quick Start

### Option 1: Open Directly in Browser
Simply open `index-standalone.html` in any modern web browser (Chrome, Firefox, Safari, Edge).

### Option 2: Local Development Server
For a better development experience with proper MIME types:

```bash
# Using Python 3
python3 -m http.server 8080

# Using Python 2
python -m SimpleHTTPServer 8080

# Using Node.js http-server
npx http-server -p 8080

# Using PHP
php -S localhost:8080
```

Then visit: `http://localhost:8080/index-standalone.html`

## ✨ Features

### 🎨 Design & Styling
- ✅ Modern, professional design matching Figma mockup
- ✅ Full responsive design (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Glassmorphism effects on navigation
- ✅ Dark mode support (via system preferences)
- ✅ Professional color palette and typography

### 📱 Sections
- ✅ Responsive navigation bar with mobile menu
- ✅ Hero section with call-to-action buttons
- ✅ What We Do section with service cards
- ✅ For Creators section with benefits
- ✅ For Brands section
- ✅ Services section with comprehensive list
- ✅ Why Us section with trust indicators
- ✅ How It Works section with step-by-step process
- ✅ Testimonials carousel with 6 testimonials
- ✅ Footer with quick links and contact info
- ✅ Chatbot widget

### 🎮 Interactivity
- ✅ Mobile menu toggle functionality
- ✅ Smooth scrolling for navigation links
- ✅ Chatbot widget interactions
- ✅ Testimonials carousel/slider (auto-rotate + manual controls)
- ✅ Language switcher (English/Marathi)
- ✅ Lazy loading for images
- ✅ Scroll animations
- ✅ Newsletter popup
- ✅ Keyboard navigation support
- ✅ Touch/swipe support for testimonials

### ♿ Accessibility
- ✅ Semantic HTML structure
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Screen reader announcements
- ✅ Skip to content link
- ✅ Focus visible indicators

### 🔍 SEO & Meta
- ✅ SEO-friendly HTML structure
- ✅ Open Graph meta tags
- ✅ Twitter Card meta tags
- ✅ Descriptive meta tags
- ✅ Proper heading hierarchy

### ⚡ Performance
- ✅ Lazy loading for images
- ✅ Optimized CSS (no unused rules)
- ✅ Minimal JavaScript dependencies
- ✅ Content visibility optimizations
- ✅ Will-change hints for animations

## 🎯 Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Opera | 76+ |

## 🌐 Language Support

The website supports two languages:
- **English (EN)** - Default
- **Marathi (मराठी)** - Regional language

Toggle between languages using the language switcher in the navigation bar or footer.

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 Color Palette

- **Primary**: Rose (#e11d48) to Orange (#ea580c) gradient
- **Secondary**: Purple, Blue, Teal accents
- **Text**: Gray scale (#111827 to #f9fafb)
- **Background**: White with gradient overlays

## 🔧 Customization

### Colors
Edit the CSS variables in `styles-standalone.css`:

```css
:root {
    --color-rose-600: #e11d48;
    --color-orange-600: #ea580c;
    /* ... other colors */
}
```

### Content
Edit the HTML directly in `index-standalone.html`. All text content has bilingual support with `data-en` and `data-mr` attributes.

### JavaScript Features
Modify `script-standalone.js` to customize:
- Testimonial auto-rotate interval (default: 6 seconds)
- Newsletter popup timing (default: 30 seconds)
- Animation timings and effects

## 📦 Deployment

### Static Hosting (Recommended)
Deploy to any static hosting service:

- **Netlify**: Drag and drop the files or connect to Git
- **Vercel**: Import the repository or use CLI
- **GitHub Pages**: Enable in repository settings
- **Cloudflare Pages**: Connect to Git repository
- **AWS S3**: Upload files and enable static website hosting
- **Firebase Hosting**: Use Firebase CLI to deploy

### CDN
For best performance, serve through a CDN:
- Cloudflare
- AWS CloudFront
- Azure CDN
- Google Cloud CDN

### Example: Netlify Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=.
```

### Example: GitHub Pages

1. Push files to GitHub repository
2. Go to repository Settings > Pages
3. Select branch and folder
4. Save and wait for deployment

## 🔒 Security

- ✅ No inline JavaScript or styles (CSP-friendly)
- ✅ External links open with `noopener noreferrer`
- ✅ No sensitive data in frontend code
- ✅ Form validation on client-side
- ✅ HTTPS recommended for production

## 🧪 Testing

### Manual Testing Checklist

- [ ] Navigation menu works on desktop
- [ ] Mobile menu toggles correctly
- [ ] All sections scroll smoothly
- [ ] Chatbot opens and closes
- [ ] Testimonials carousel rotates
- [ ] Language switcher works
- [ ] All buttons link correctly
- [ ] Images load properly
- [ ] Forms validate input
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop

### Cross-browser Testing
Test on multiple browsers and devices to ensure compatibility.

## 📊 Performance Tips

1. **Optimize Images**: Use compressed images (WebP format recommended)
2. **Enable Compression**: Use gzip/brotli on server
3. **Cache Headers**: Set appropriate cache headers
4. **CDN**: Serve static assets through CDN
5. **Minify**: Minify CSS and JS for production (optional)

## 🐛 Troubleshooting

### Images Not Loading
- Check image URLs are correct
- Ensure images are accessible (not blocked by CORS)
- Verify network connection

### JavaScript Not Working
- Check browser console for errors
- Ensure JavaScript is enabled
- Verify browser compatibility

### Styling Issues
- Clear browser cache
- Check for CSS conflicts
- Verify viewport meta tag is present

## 📝 License

This project is created for redroze.media. All rights reserved.

## 🤝 Support

For issues or questions:
- Email: contact@redroze.media
- Instagram: [@redroze.media](https://www.instagram.com/redroze.media)

## 🎉 Credits

- Design: Based on Figma mockup for Design Influencer Marketing
- Icons: Font Awesome 6.5.1
- Fonts: System fonts for optimal performance

---

Made with ❤️ for redroze.media
