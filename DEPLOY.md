# 🚀 Deployment Guide

## GitHub Setup

1. **Initialize Git repository**
   ```bash
   cd multilingual-grammar-vercel
   git init
   git add .
   git commit -m "Initial commit: Multilingual Grammar Analyzer"
   ```

2. **Create GitHub repository**
   - Go to [github.com](https://github.com) and create a new repository
   - Name it `multilingual-grammar-analyzer` or similar
   - Don't initialize with README (we already have one)

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/multilingual-grammar-analyzer.git
   git branch -M main
   git push -u origin main
   ```

## Vercel Deployment

### Option 1: Vercel Dashboard (Recommended)

1. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign up/login with your GitHub account

2. **Import Project**
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose your `multilingual-grammar-analyzer` repository

3. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for build completion
   - Your app will be live at `https://your-project-name.vercel.app`

### Option 2: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login and Deploy**
   ```bash
   vercel login
   vercel --prod
   ```

## Post-Deployment

### Test Your Deployment

1. **Frontend**: Visit your Vercel URL
2. **API**: Test `https://your-app.vercel.app/api/languages`
3. **Full Flow**: 
   - Enter text: "The happy dog runs quickly"
   - Select language: English
   - Click "Analyze Text"
   - Verify POS highlighting and syntax tree appear

### Custom Domain (Optional)

1. **In Vercel Dashboard**
   - Go to your project settings
   - Click "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

## Automatic Deployments

- **Every push to `main`** triggers automatic deployment
- **Pull requests** create preview deployments
- **No manual intervention needed**

## Environment Variables

For production environment variables:
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add any needed variables (none required for this project)

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify API routes use correct export syntax

### API Not Working
- Check function logs in Vercel dashboard
- Verify `vercel.json` configuration
- Test API endpoints directly

### Styling Issues
- Ensure CSS modules are properly imported
- Check for missing style files
- Verify responsive design on different devices

## Success Checklist

- ✅ Repository pushed to GitHub
- ✅ Vercel project created and deployed
- ✅ Frontend loads without errors
- ✅ API endpoints respond correctly
- ✅ Text analysis works for all 4 languages
- ✅ D3.js syntax trees render properly
- ✅ Responsive design works on mobile

Your multilingual grammar analyzer is now live and ready for users! 🎉
