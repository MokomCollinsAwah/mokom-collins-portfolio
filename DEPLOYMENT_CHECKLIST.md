# 🚀 Deployment Checklist

Before deploying your portfolio to production, complete this checklist:

## 📋 Pre-Deployment

### Environment Setup
- [ ] Copy `.env.example` to `.env` and fill in your EmailJS credentials
- [ ] Test contact form locally with your actual email
- [ ] Verify all environment variables are working

### Content Updates
- [ ] Update CV file (`src/assets/mokom-cv.pdf`) with latest version
- [ ] Replace placeholder project images with actual screenshots
- [ ] Update project descriptions in `Portfolio.jsx` with your real projects
- [ ] Update social media links if any have changed
- [ ] Verify all external links work (GitHub, LinkedIn, etc.)
- [ ] Update copyright year in Footer if needed

### Testing
- [ ] Run `npm start` and test all features
- [ ] Test dark/light mode toggle
- [ ] Test mobile responsiveness (use browser DevTools)
- [ ] Test contact form submission
- [ ] Verify loading states appear
- [ ] Check error handling (try submitting empty form)
- [ ] Test all navigation links
- [ ] Test CV download button
- [ ] Check all images load properly
- [ ] Verify no console errors

### SEO & Meta
- [ ] Update meta description in `public/index.html` if needed
- [ ] Add your actual website URL to meta tags (replace mokomcollins.com)
- [ ] Update sitemap.xml URLs with your actual domain
- [ ] Verify robots.txt allows search engines
- [ ] Add Google Analytics ID (if you have one)

### Performance
- [ ] Run `npm run build` successfully
- [ ] Check build size (should be under 500KB gzipped)
- [ ] Test production build locally: `npx serve -s build`
- [ ] Run Lighthouse audit (aim for 90+ scores)

### Security
- [ ] Ensure `.env` is in `.gitignore`
- [ ] Don't commit any sensitive data
- [ ] Verify environment variables work in production
- [ ] Check that all external links use HTTPS

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

1. **Prepare Repository**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Add environment variables:
     - `REACT_APP_EMAILJS_SERVICE_ID`
     - `REACT_APP_EMAILJS_TEMPLATE_ID`
     - `REACT_APP_EMAILJS_PUBLIC_KEY`
   - Click "Deploy"

3. **Post-Deployment**
   - [ ] Test the live site
   - [ ] Test contact form on production
   - [ ] Verify environment variables work
   - [ ] Check mobile view
   - [ ] Submit sitemap to Google Search Console

### Option 2: Netlify

1. **Prepare Repository**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy on Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `build`
   - Add environment variables in Site Settings > Build & Deploy > Environment
   - Deploy site

3. **Post-Deployment**
   - [ ] Test the live site
   - [ ] Test contact form
   - [ ] Set up custom domain (if you have one)

### Option 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these lines:
   ```json
   "homepage": "https://yourusername.github.io/mokom-collins-portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Configure GitHub**
   - Go to repository Settings > Pages
   - Select `gh-pages` branch
   - Save

## 📊 Post-Deployment Tasks

### Immediate (Day 1)
- [ ] Test all functionality on live site
- [ ] Share your portfolio link on social media
- [ ] Update LinkedIn profile with portfolio link
- [ ] Update GitHub profile README with portfolio link
- [ ] Test on different devices (phone, tablet, desktop)
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)

### Week 1
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Set up Google Analytics (if not done already)
- [ ] Monitor for any errors or issues
- [ ] Ask friends/colleagues for feedback

### Month 1
- [ ] Check Google Analytics data
- [ ] Review performance metrics
- [ ] Update content if needed
- [ ] Add more projects if available
- [ ] Consider adding a blog section

## 🔧 Custom Domain Setup (Optional)

If you have a custom domain:

### For Vercel:
1. Go to Project Settings > Domains
2. Add your custom domain
3. Update DNS records with your domain provider
4. Wait for DNS propagation (can take 24-48 hours)

### For Netlify:
1. Go to Site Settings > Domain Management
2. Add custom domain
3. Configure DNS with your provider
4. Enable HTTPS (automatic with Netlify)

## 🐛 Common Issues & Solutions

### Issue: Environment variables not working in production
**Solution:** Make sure you've added them in your hosting platform's dashboard (not just in .env)

### Issue: Contact form not sending emails
**Solution:** 
1. Verify EmailJS credentials are correct
2. Check EmailJS dashboard for API limits
3. Test EmailJS template separately
4. Check browser console for errors

### Issue: 404 on page refresh
**Solution:** Configure rewrites in your hosting platform:
- Vercel: Add `vercel.json` with rewrites
- Netlify: Add `_redirects` file in public folder

### Issue: Slow loading
**Solution:**
1. Optimize images (compress/resize)
2. Check bundle size with `npm run build`
3. Enable lazy loading (already implemented)
4. Use CDN for assets

## 📈 Performance Monitoring

After deployment, monitor:
- [ ] Google Analytics traffic
- [ ] Page load times
- [ ] Bounce rate
- [ ] Contact form submissions
- [ ] Most visited sections
- [ ] Mobile vs desktop traffic

## 🔄 Continuous Improvement

Schedule regular updates:
- **Weekly:** Check analytics, respond to messages
- **Monthly:** Update projects, add blog posts
- **Quarterly:** Review and update skills, experience
- **Yearly:** Major redesign/technology update

## ✅ Final Checklist

Before marking as complete:
- [ ] Site is live and accessible
- [ ] All features work correctly
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Contact form tested
- [ ] SEO meta tags verified
- [ ] Social links work
- [ ] Performance score > 90
- [ ] Accessibility score > 90
- [ ] All images load
- [ ] Dark mode works
- [ ] Shared on social media

---

## 🎉 Congratulations!

Once you've completed this checklist, your portfolio is production-ready!

### Next Steps:
1. Share your portfolio with potential employers/clients
2. Add it to your email signature
3. Include it in job applications
4. Keep it updated with new projects
5. Monitor analytics and make improvements

### Need Help?
- Review the README.md for detailed documentation
- Check IMPLEMENTATION_SUMMARY.md for all changes made
- Consult the .env.example for environment setup

---

**Good luck with your portfolio! 🚀**
