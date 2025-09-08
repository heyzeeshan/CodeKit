# CodeKit Update & Deployment Workflow

## 🚀 Quick Reference

After making code changes, here are your options to deploy updates:

### Method 1: Super Quick Update (Recommended)
```bash
./update-app.sh
```
This will:
- Build your changes
- Upload to S3
- Invalidate CloudFront cache
- Make changes live in 1-5 minutes

### Method 2: Step-by-Step Workflow
```bash
# Build only
./workflow.sh build

# Test locally before deploying
./workflow.sh test

# Deploy when ready
./workflow.sh deploy

# Check status
./workflow.sh status
```

### Method 3: VS Code Tasks (GUI)
1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type "Tasks: Run Task"
3. Choose:
   - **"Quick Deploy to AWS"** - One-click deployment
   - **"Test Build Locally"** - Test before deploy
   - **"Check AWS Deployment Status"** - View deployment info

## 📋 Complete Update Process

### Step 1: Make Your Code Changes
- Edit any files in `src/` folder
- Test locally with: `npm run dev`

### Step 2: Deploy Changes
```bash
# Option A: One command
./update-app.sh

# Option B: Step by step
npm run build          # Build the app
./workflow.sh deploy    # Deploy to AWS
```

### Step 3: Verify Deployment
- Check your live app: https://d2x7z8jh2nvi2w.cloudfront.net
- Or run: `./workflow.sh status`

## ⚡ Development Workflow Examples

### Scenario 1: Quick Bug Fix
```bash
# 1. Fix the bug in your code
# 2. Deploy immediately
./update-app.sh
# ✅ Live in 1-5 minutes
```

### Scenario 2: Major Feature Addition
```bash
# 1. Develop and test locally
npm run dev

# 2. Build and test production version
./workflow.sh test

# 3. Deploy when satisfied  
./workflow.sh deploy

# 4. Monitor deployment
./workflow.sh status
```

### Scenario 3: Multiple Small Changes
```bash
# Make changes throughout the day
# Deploy once when done
./update-app.sh
```

## 🔧 Advanced Options

### Custom Build Commands
```bash
# Development build
npm run build -- --mode development

# Staging build  
npm run build -- --mode staging

# Production build (default)
npm run build
```

### Cache Management
```bash
# Force fresh deployment (ignores cache)
aws s3 sync ./dist s3://codekit-zeeshan --delete --exact-timestamps

# Check cache status
aws cloudfront get-invalidation --distribution-id E3JH35478NVI2W --id YOUR_INVALIDATION_ID
```

## 🚨 Troubleshooting

### Problem: Changes not showing up
**Solution**: 
```bash
# Clear browser cache or use incognito mode
# Or force cache invalidation:
aws cloudfront create-invalidation --distribution-id E3JH35478NVI2W --paths "/*"
```

### Problem: Build fails
**Solution**:
```bash
# Check for errors
npm run build

# Fix TypeScript errors
npm run type-check

# Clear node modules if needed
rm -rf node_modules package-lock.json
npm install
```

### Problem: Deploy script fails
**Solution**:
```bash
# Check AWS credentials
aws configure list

# Test AWS connection
aws s3 ls s3://codekit-zeeshan

# Verify permissions
aws sts get-caller-identity
```

## 📊 Monitoring Your App

### Check Live Status
- **Website**: https://d2x7z8jh2nvi2w.cloudfront.net
- **Status**: `./workflow.sh status`

### Performance Monitoring
```bash
# Check CloudFront metrics
aws cloudwatch get-metric-statistics --namespace AWS/CloudFront --metric-name Requests --start-time 2024-01-01T00:00:00Z --end-time 2024-01-02T00:00:00Z --period 3600 --statistics Sum --dimensions Name=DistributionId,Value=E3JH35478NVI2W
```

## 💡 Pro Tips

1. **Always test locally first**: `npm run dev` or `./workflow.sh test`
2. **Use version control**: Commit changes before deploying
3. **Monitor costs**: Check AWS billing regularly  
4. **Backup important versions**: Consider S3 versioning
5. **Use staging**: Deploy to staging environment first for major changes

## 🎯 Next Steps

Consider setting up:
- **GitHub Actions** for automatic deployment on push
- **Multiple environments** (staging, production)
- **Rollback capabilities** with S3 versioning
- **Monitoring and alerts** with CloudWatch
