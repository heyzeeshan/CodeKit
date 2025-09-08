# AWS Credentials Setup Guide

## Overview

Your CodeKit project now uses a secure credentials management system to protect sensitive AWS information. This ensures your AWS credentials and resource IDs are never accidentally committed to version control.

## Quick Setup

1. **Copy the template file:**
   ```bash
   cp config/aws-credentials.template.sh config/aws-credentials.sh
   ```

2. **Edit your credentials:**
   ```bash
   nano config/aws-credentials.sh
   # or
   code config/aws-credentials.sh
   ```

3. **Update the following values:**
   - `AWS_S3_BUCKET_NAME`: Your S3 bucket name
   - `AWS_REGION`: Your AWS region (e.g., "us-east-1")
   - `AWS_CLOUDFRONT_DISTRIBUTION_ID`: Your CloudFront distribution ID

## File Structure

```
config/
├── aws-credentials.sh              # Your actual credentials (NEVER commit this)
├── aws-credentials.template.sh     # Template file (safe to commit)
└── s3-bucket-policy.json          # Bucket policy configuration
```

## Security Features

### ✅ What's Protected
- ✅ AWS S3 bucket names
- ✅ AWS region information  
- ✅ CloudFront distribution IDs
- ✅ Optional AWS access keys (if needed)
- ✅ File is automatically excluded from Git

### ✅ What's Included in Git
- ✅ Template file with placeholder values
- ✅ Setup instructions and documentation
- ✅ Updated deployment scripts that use the credentials
- ✅ Enhanced .gitignore for security

## How It Works

1. **Deployment scripts automatically load credentials:**
   - `scripts/update-app.sh`
   - `scripts/deploy-s3.sh` 
   - `scripts/workflow.sh`

2. **Scripts will fail safely if credentials are missing:**
   - Clear error messages
   - Step-by-step setup instructions
   - No accidental deployments with wrong values

3. **Environment variables are used throughout:**
   - `AWS_S3_BUCKET_NAME`
   - `AWS_REGION`
   - `AWS_CLOUDFRONT_DISTRIBUTION_ID`

## AWS Authentication Methods

### Option 1: AWS CLI (Recommended)
```bash
aws configure
# Enter your AWS Access Key ID and Secret Access Key
```

### Option 2: Environment Variables in Credentials File
Uncomment and set in `config/aws-credentials.sh`:
```bash
export AWS_ACCESS_KEY_ID="your-access-key"
export AWS_SECRET_ACCESS_KEY="your-secret-key"
```

### Option 3: Named AWS Profiles
```bash
export AWS_PROFILE="your-profile-name"
```

## Troubleshooting

### Error: "AWS credentials file not found"
- Run: `cp config/aws-credentials.template.sh config/aws-credentials.sh`
- Edit the new file with your actual AWS values

### Error: "Build failed" or "Upload failed"  
- Check AWS credentials: `aws configure list`
- Verify S3 bucket permissions
- Ensure bucket name is correct in credentials file

### Error: "Access Denied"
- Verify your AWS user has S3 and CloudFront permissions
- Check bucket policy in `config/s3-bucket-policy.json`

## Migration from Old System

If you're updating from the old hardcoded system:

1. **Your old values are preserved** in the new `aws-credentials.sh` file
2. **All scripts updated** to use the new secure system
3. **No functionality lost** - everything works the same
4. **Added security** - credentials no longer in version control

## Team Collaboration

When working with team members:

1. **Each developer creates their own** `config/aws-credentials.sh`
2. **Template file** helps new team members get started quickly
3. **No sharing of credentials** through Git
4. **Consistent deployment process** across all environments

## Best Practices

- ✅ **Never edit** `aws-credentials.template.sh` with real values
- ✅ **Always use** `aws-credentials.sh` for actual credentials  
- ✅ **Regularly rotate** AWS access keys for security
- ✅ **Use IAM roles** when possible instead of access keys
- ✅ **Test deployment** in staging environment first

---

**Need help?** Check the main README.md or AWS deployment guides in the `docs/` folder.
