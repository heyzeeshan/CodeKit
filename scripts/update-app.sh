#!/bin/bash

# ========================================================================
# CodeKit Quick Update Script
# ========================================================================
# Purpose: This is your main script for deploying code changes to AWS
# 
# When to use: After making any changes to your React application
# How to use: Simply run "./scripts/update-app.sh" from the project root
#
# What it does:
# 1. Builds your React app for production (creates optimized files)
# 2. Uploads the built files to your S3 bucket 
# 3. Invalidates CloudFront cache so changes appear immediately
# 4. Shows you the live URL where changes will be visible
#
# Prerequisites:
# - AWS CLI must be installed and configured with your credentials
# - You must have permissions to access S3 bucket and CloudFront
# ========================================================================

echo "🔄 Quick update deployment for CodeKit..."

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
# CONFIGURATION SECTION
# ========================================================================
# AWS configuration is now loaded from aws-credentials.sh
# The following variables are available:
# - AWS_S3_BUCKET_NAME: Your S3 bucket name
# - AWS_REGION: AWS region for your bucket
# - AWS_CLOUDFRONT_DISTRIBUTION_ID: CloudFront distribution ID

# ========================================================================
# BUILD PHASE
# ========================================================================
# This section builds your React application for production
# It runs "npm run build" which creates optimized files in the "dist" folder
echo "📦 Building updated application..."

# Change to project root directory to run build
cd "$(dirname "$0")/.."
npm run build

# Check if build was successful
# If build fails (exit code != 0), stop the script and show error
if [ $? -ne 0 ]; then
    echo "❌ Build failed! Please fix errors and try again."
    echo "💡 Common fixes:"
    echo "   - Check for TypeScript errors in your code"
    echo "   - Run 'npm install' if dependencies are missing"
    echo "   - Make sure all imports are correct"
    exit 1
fi

echo "✅ Build completed successfully!"

# ========================================================================
# UPLOAD PHASE  
# ========================================================================
# This section uploads your built files to Amazon S3
# We use two separate sync commands with different cache settings:
# 1. CSS/JS files: Long cache (1 year) because they have unique names
# 2. HTML files: No cache so users always get the latest version
echo "⬆️  Uploading changes to S3..."

# Upload assets (CSS, JS, images) with long cache time (1 year = 31536000 seconds)
# These files have unique hashes in their names, so we can cache them forever
aws s3 sync ./dist s3://$AWS_S3_BUCKET_NAME --delete --cache-control "public, max-age=31536000" --exclude "*.html"

# Upload HTML files with no cache (max-age=0) so users get updates immediately
# HTML files don't have hashes, so we need users to always fetch the latest version
aws s3 sync ./dist s3://$AWS_S3_BUCKET_NAME --delete --cache-control "public, max-age=0, must-revalidate" --exclude "*" --include "*.html"

# Check if upload was successful
if [ $? -ne 0 ]; then
    echo "❌ Upload failed!"
    echo "💡 Common fixes:"
    echo "   - Check your AWS credentials: aws configure list"
    echo "   - Verify bucket permissions"
    echo "   - Make sure bucket name is correct"
    exit 1
fi

echo "✅ Files uploaded successfully!"

# ========================================================================
# CACHE INVALIDATION PHASE
# ========================================================================
# CloudFront caches files globally for performance
# When we update files, we need to tell CloudFront to clear its cache
# This ensures users see the new version immediately instead of cached old version
if [ ! -z "$AWS_CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "🔄 Invalidating CloudFront cache for immediate updates..."
    
    # Create invalidation request for all files (/*) 
    # This tells CloudFront: "Clear your cache, fetch fresh files from S3"
    INVALIDATION_ID=$(aws cloudfront create-invalidation --distribution-id $AWS_CLOUDFRONT_DISTRIBUTION_ID --paths "/*" --query 'Invalidation.Id' --output text)
    
    echo "✅ CloudFront invalidation started (ID: $INVALIDATION_ID)"
    echo "⏱️  Changes will be live globally within 1-5 minutes"
    echo "💡 Tip: You can track invalidation status in AWS CloudFront console"
else
    echo "⚠️  No CloudFront ID configured - changes live immediately on S3"
    echo "💡 Consider setting up CloudFront for faster global delivery"
fi

# ========================================================================
# SUCCESS MESSAGE
# ========================================================================
# Show the user where they can view their updated application
WEBSITE_URL="https://d38t8cdg2kfju6.cloudfront.net"
echo ""
echo "🎉 Update deployed successfully!"
echo "🌐 Your updated CodeKit app: $WEBSITE_URL"
echo ""
echo "📝 Changes deployed:"
echo "   - Code changes built and uploaded to S3"
echo "   - CloudFront cache invalidated for immediate updates"
echo "   - Application will be live globally within 1-5 minutes"
echo ""
echo "🔍 Next steps:"
echo "   - Visit your website to verify changes"
echo "   - Check browser console for any errors"
echo "   - Run './workflow.sh status' to monitor deployment"
