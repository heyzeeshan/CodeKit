#!/bin/bash

# ========================================================================
# CodeKit Initial AWS S3 Deployment Script  
# ========================================================================
# Purpose: This script sets up your CodeKit app on AWS from scratch
# 
# When to use: 
# - First time deploying your app to AWS
# - Setting up a new S3 bucket and CloudFront distribution
# - This is more comprehensive than update-app.sh
#
# What it does:
# 1. Builds your React application
# 2. Creates S3 bucket if it doesn't exist  
# 3. Configures bucket for website hosting
# 4. Sets up public access policy
# 5. Uploads all files
# 6. Invalidates CloudFront cache
#
# Prerequisites: 
# - AWS CLI installed and configured: aws configure
# - Appropriate AWS permissions for S3 and CloudFront
# ========================================================================

# ========================================================================
# LOAD AWS CREDENTIALS
# ========================================================================
# Load AWS credentials from secure configuration file
SCRIPT_DIR="$(dirname "$0")"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
CREDENTIALS_FILE="$PROJECT_ROOT/config/aws-credentials.sh"

if [ ! -f "$CREDENTIALS_FILE" ]; then
    echo "❌ Error: AWS credentials file not found!"
    echo "Expected location: $CREDENTIALS_FILE"
    echo ""
    echo "🔧 Setup instructions:"
    echo "1. Copy the template: cp config/aws-credentials.template.sh config/aws-credentials.sh"
    echo "2. Edit config/aws-credentials.sh with your AWS values"
    echo "3. Run this script again"
    exit 1
fi

# Source the credentials file
source "$CREDENTIALS_FILE"

# ========================================================================
# CONFIGURATION - LOADED FROM CREDENTIALS FILE
# ========================================================================
# AWS configuration is now loaded from aws-credentials.sh
# The following variables are available:
# - AWS_S3_BUCKET_NAME: Your S3 bucket name
# - AWS_REGION: AWS region for your bucket
# - AWS_CLOUDFRONT_DISTRIBUTION_ID: CloudFront distribution ID

echo "🚀 Starting CodeKit deployment to AWS S3..."

# ========================================================================
# BUILD PHASE
# ========================================================================
echo "📦 Building application..."

# Change to project root directory to run build
cd "$(dirname "$0")/.."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    echo "💡 Fix any build errors before deploying"
    exit 1
fi

echo "✅ Build completed successfully!"

# ========================================================================
# S3 BUCKET SETUP PHASE
# ========================================================================
# Check if bucket exists, create and configure if it doesn't
echo "🪣 Checking S3 bucket..."
if ! aws s3 ls "s3://$AWS_S3_BUCKET_NAME" 2>&1 | grep -q 'NoSuchBucket'; then
    echo "✅ Bucket $AWS_S3_BUCKET_NAME already exists"
else
    echo "📝 Creating new bucket: $AWS_S3_BUCKET_NAME..."
    aws s3 mb s3://$AWS_S3_BUCKET_NAME --region $AWS_REGION
    
    # ========================================================================
    # BUCKET CONFIGURATION
    # ========================================================================
    # Enable static website hosting (makes S3 work like a web server)
    # index.html = main page, error-document = fallback for React Router
    echo "🌐 Configuring bucket for static website hosting..."
    aws s3 website s3://$AWS_S3_BUCKET_NAME --index-document index.html --error-document index.html
    
    # ========================================================================
    # PUBLIC ACCESS POLICY
    # ========================================================================
    # Create and apply bucket policy to allow public read access
    # Without this, visitors would see "Access Denied" errors
    echo "🔓 Setting up public access policy..."
    cat > bucket-policy.json << EOF
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::$AWS_S3_BUCKET_NAME/*"
        }
    ]
}
EOF
    
    # Apply the policy to the bucket
    aws s3api put-bucket-policy --bucket $AWS_S3_BUCKET_NAME --policy file://bucket-policy.json
    
    # Clean up temporary policy file
    rm bucket-policy.json
    
    echo "✅ Bucket created and configured successfully!"
fi

# ========================================================================
# FILE UPLOAD PHASE
# ========================================================================
# Upload all built files to S3 with optimized caching
echo "⬆️  Uploading files to S3..."

# Upload static assets (JS, CSS, images) with long cache time (1 year)
# These files have unique hashes in names, so they can be cached forever
aws s3 sync ./dist s3://$AWS_S3_BUCKET_NAME --delete --cache-control "public, max-age=31536000" --exclude "*.html"

# Upload HTML files with no cache (always fetch fresh)
# HTML files need to be fresh so users get the latest app version
aws s3 sync ./dist s3://$AWS_S3_BUCKET_NAME --delete --cache-control "public, max-age=0, must-revalidate" --exclude "*" --include "*.html"

if [ $? -ne 0 ]; then
    echo "❌ Upload failed!"
    echo "💡 Check AWS credentials and bucket permissions"
    exit 1
fi

echo "✅ Files uploaded successfully!"

# ========================================================================
# CLOUDFRONT CACHE INVALIDATION
# ========================================================================
# If you have CloudFront, clear its cache so users see updates immediately
if [ ! -z "$AWS_CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "🔄 Invalidating CloudFront cache..."
    echo "💡 This ensures users see your latest changes immediately"
    aws cloudfront create-invalidation --distribution-id $AWS_CLOUDFRONT_DISTRIBUTION_ID --paths "/*"
    echo "✅ CloudFront cache invalidated!"
else
    echo "⚠️  No CloudFront ID provided - skipping cache invalidation"
fi

# ========================================================================
# SUCCESS MESSAGE & NEXT STEPS
# ========================================================================
WEBSITE_URL="http://$AWS_S3_BUCKET_NAME.s3-website.eu-north-1.amazonaws.com"
echo ""
echo "🎉 Deployment completed successfully!"
echo "🌐 Your CodeKit app is now live at: $WEBSITE_URL"
echo ""
echo "📝 What was set up:"
echo "   ✅ S3 bucket created and configured for web hosting"
echo "   ✅ Public access policy applied"
echo "   ✅ All application files uploaded"
echo "   ✅ CloudFront cache invalidated (if configured)"
echo ""
echo "🚀 Next steps to consider:"
echo "   1. Set up CloudFront for better performance and HTTPS"
echo "   2. Configure a custom domain name"
echo "   3. Set up Route 53 for DNS management"
echo "   4. Enable S3 access logging for analytics"
echo ""
echo "💡 For future updates, use: ./update-app.sh"
