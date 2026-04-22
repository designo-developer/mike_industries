# Mike Industries | Joint Portfolio

A premium joint portfolio website for NikBuilds, DesignoTech Studio, and Engine Tunes. Built with HTML, CSS, and vanilla JavaScript featuring authentication, responsive design, and professional service showcases.

## Features

- **Responsive Design** - Mobile-first approach with modern UI
- **Authentication System** - Gmail-based sign up and login with verification codes
- **Multiple Sections**:
  - Hero Section with call-to-action
  - Partner Network showcase
  - Professional Services display
  - User Dashboard
  - Contact Section
  - About page
  
- **SQL-themed Login** - Database query animations in background
- **Account Security** - Duplicate account detection
- **Smooth Navigation** - Hash-based routing for seamless page transitions

## Project Structure

```
MikeIndustriesPortfolio/
├── index.html                  # Main HTML file
├── styles.css                  # Global styles and animations
├── script.js                   # Authentication and navigation logic
├── vercel.json                 # Vercel deployment configuration
├── .gitignore                  # Git ignore rules
├── README.md                   # This file
├── mike_industries_logo.png    # Mike Industries logo
├── logo@NikBuilds.png          # NikBuilds partner logo
├── logo_dts.png                # DesignoTech Studio logo
└── logo_enginetunes.jpg        # Engine Tunes partner logo
```

## Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/MikeIndustriesPortfolio.git
   cd MikeIndustriesPortfolio
   ```

2. **Open in browser**:
   - Option 1: Double-click `index.html`
   - Option 2: Use a local server (recommended for development):
     ```bash
     python -m http.server 8000
     # or
     npx http-server
     ```
   - Then visit: `http://localhost:8000`

## Deployment to Vercel

### Method 1: Using Vercel CLI (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```
   - Follow the prompts to link your project
   - Select the project directory
   - Vercel will automatically detect it's a static site

3. **Future deployments**:
   ```bash
   vercel --prod
   ```

### Method 2: Using Git Integration (GitHub/GitLab)

1. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/yourusername/MikeIndustriesPortfolio.git
   git branch -M main
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect configuration
   - Click Deploy

3. **Auto-deployment**:
   - Every push to `main` branch triggers automatic deployment

## Configuration

### Vercel Settings

The `vercel.json` file handles:
- Static file routing (no 404 errors for SPA navigation)
- All routes redirect to `index.html` for client-side routing
- Proper caching headers for assets

### Environment Variables

No environment variables required for deployment. Data is stored in browser's localStorage.

## Git Setup

1. **Initialize repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Mike Industries Portfolio"
   ```

2. **Connect to remote**:
   ```bash
   git remote add origin https://github.com/yourusername/repo.git
   git branch -M main
   git push -u origin main
   ```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Authentication Details

- **Sign Up**: Email verification required (Gmail recommended)
- **Login**: Email and password validation
- **Session**: Stored in browser localStorage (persists across sessions)
- **Logout**: Clears session data from localStorage

## File Paths

All file references use relative paths to ensure compatibility across all environments:
- Images: `./filename.png`
- Stylesheets: `href="styles.css"`
- Scripts: `src="script.js"`

## Troubleshooting

### 404 Errors on Vercel

✅ **Fixed by `vercel.json`** - All routes now redirect to index.html for client-side routing

### Images Not Loading

- Ensure image files are in the root directory
- Check file names match exactly (case-sensitive on Linux servers)
- Use relative paths: `src="filename.png"`

### Authentication Not Working

- Clear browser cache and localStorage
- Check browser console for JavaScript errors
- Ensure cookies/storage are enabled

## Support

For issues or questions:
- Check the browser console (F12) for error messages
- Verify all image files are in the root directory
- Ensure vercel.json is present for Vercel deployments

## License

© 2026 Mike Industries. All rights reserved.

## Service Partners

- **NikBuilds**: [nikbuilds.vercel.app](https://nikbuilds.vercel.app)
- **DesignoTech Studio**: [designotech.vercel.app](https://designotech.vercel.app)
- **Engine Tunes**: [engine-tunes.vercel.app](https://engine-tunes.vercel.app)
