# CodeKit Deployment Files - Complete Guide

## 📁 File Overview

This directory contains all the files needed to deploy and update your CodeKit application on AWS. Here's what each file does:

### 🚀 Main Deployment Scripts

#### `update-app.sh` ⭐ **MOST USED**
- **Purpose**: Quick updates after making code changes
- **When to use**: Every time you want to deploy changes
- **What it does**: Build → Upload → Invalidate cache
- **Usage**: `./update-app.sh`

#### `deploy-s3.sh` 🏗️ **INITIAL SETUP**
- **Purpose**: First-time deployment and S3 bucket setup
- **When to use**: Setting up your app on AWS for the first time
- **What it does**: Creates bucket → Configures hosting → Deploys app
- **Usage**: `./deploy-s3.sh`

#### `workflow.sh` 🔧 **ADVANCED OPTIONS**
- **Purpose**: Advanced deployment workflow with multiple commands
- **When to use**: When you need more control over the process
- **Commands**: `quick`, `build`, `deploy`, `test`, `status`
- **Usage**: `./workflow.sh [command]`

### ⚙️ Configuration Files

#### `s3-bucket-policy.json` 🔐 **SECURITY POLICY**
- **Purpose**: Makes your S3 bucket publicly accessible for website hosting
- **Contains**: JSON policy that allows anyone to read your website files
- **Security**: Only allows reading, not writing or deleting

#### `amplify.yml` 🌐 **AMPLIFY CONFIG**
- **Purpose**: Configuration for AWS Amplify deployments
- **When to use**: If you choose Amplify over S3 direct deployment
- **Contains**: Build instructions and deployment settings

### 📋 VS Code Integration

#### `.vscode/tasks.json` 🖥️ **VS CODE TASKS**
- **Purpose**: Adds deployment tasks to VS Code
- **Usage**: Press `Ctrl+Shift+P` → "Tasks: Run Task"
- **Available tasks**: Build, Deploy, Test, Status Check

## 🎯 Quick Start Guide

### For First-Time Deployment:
```bash
# 1. Configure AWS credentials
aws configure

# 2. Run initial deployment
./deploy-s3.sh
```

### For Regular Updates:
```bash
# Make your code changes, then:
./update-app.sh
```

### For Advanced Control:
```bash
# Test locally first
./workflow.sh test

# Deploy when ready
./workflow.sh quick

# Check status
./workflow.sh status
```

## 🔧 Configuration Details

### AWS Resources Used:
- **S3 Bucket**: `codekit-zeeshan` (file storage)
- **CloudFront**: `E3JH35478NVI2W` (global CDN)
- **Region**: `eu-north-1` (primary location)

### Cache Strategy:
- **Static files** (JS, CSS): 1 year cache (they have unique names)
- **HTML files**: No cache (so users get updates immediately)
- **CloudFront**: Manual invalidation on each deploy

## 🛠️ How Each Script Works

### `update-app.sh` Flow:
1. **Build**: `npm run build` creates production files
2. **Upload**: Sync files to S3 with optimized caching
3. **Invalidate**: Clear CloudFront cache for immediate updates
4. **Report**: Show live URL and status

### `workflow.sh` Commands:
- **`quick`**: Full deployment (build + deploy + cache clear)
- **`build`**: Only build the app (no deployment)
- **`deploy`**: Deploy existing build + cache clear
- **`test`**: Build + start local preview server
- **`status`**: Check S3 and CloudFront status

### `deploy-s3.sh` Setup Process:
1. **Build**: Create production files
2. **Bucket Check**: Create S3 bucket if it doesn't exist
3. **Configure**: Enable website hosting and public access
4. **Upload**: Deploy all files with proper caching
5. **Report**: Provide live URL and next steps

## 🔍 Troubleshooting Guide

### Common Issues:

#### Build Fails:
```bash
# Check for TypeScript errors
npm run build

# Clear and reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

#### Upload Fails:
```bash
# Check AWS credentials
aws configure list

# Test bucket access
aws s3 ls s3://codekit-zeeshan
```

#### Changes Not Visible:
```bash
# Force cache invalidation
aws cloudfront create-invalidation --distribution-id E3JH35478NVI2W --paths "/*"

# Or clear browser cache
```

### File Permissions:
```bash
# Make scripts executable
chmod +x *.sh
```

## 💡 Best Practices

### Development Workflow:
1. **Develop locally**: `npm run dev`
2. **Test build locally**: `./workflow.sh test`
3. **Deploy**: `./update-app.sh`
4. **Verify**: Check live site

### File Management:
- **Keep scripts updated** with your AWS resource IDs
- **Version control** all deployment scripts
- **Backup** important configurations

### Cost Optimization:
- **Monitor AWS billing** regularly
- **Use CloudFront** for better performance and lower S3 costs
- **Enable S3 Intelligent Tiering** for long-term storage

## 🌐 Live URLs

- **Primary Site**: http://codekit-zeeshan.s3-website.eu-north-1.amazonaws.com/
- **CloudFront** (if configured): Based on your distribution settings

## 📚 Additional Resources

- **AWS S3 Documentation**: https://docs.aws.amazon.com/s3/
- **AWS CloudFront Guide**: https://docs.aws.amazon.com/cloudfront/
- **AWS Amplify Docs**: https://docs.amplify.aws/
- **Vite Build Guide**: https://vitejs.dev/guide/build.html

## 🔄 Update History

When you make changes and deploy, the scripts will:
- ✅ Build your updated code
- ✅ Upload only changed files
- ✅ Invalidate global cache
- ✅ Provide confirmation and live URLs

Your deployment system is now fully documented and ready for future development! 🚀
