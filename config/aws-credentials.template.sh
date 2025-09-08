#!/bin/bash

# ========================================================================
# AWS Credentials Configuration Template
# ========================================================================
# SETUP INSTRUCTIONS:
# 1. Copy this file to aws-credentials.sh: cp aws-credentials.template.sh aws-credentials.sh
# 2. Update aws-credentials.sh with your actual AWS values
# 3. Never commit aws-credentials.sh (it's in .gitignore)
# ========================================================================

# S3 Configuration
export AWS_S3_BUCKET_NAME="your-bucket-name-here"
export AWS_REGION="us-east-1"

# CloudFront Configuration  
export AWS_CLOUDFRONT_DISTRIBUTION_ID="your-cloudfront-id-here"

# Optional: AWS Profile (if you use named profiles instead of default)
# export AWS_PROFILE="your-profile-name"

# Optional: Explicit AWS Credentials (use AWS CLI 'aws configure' instead if possible)
# export AWS_ACCESS_KEY_ID="your-access-key"
# export AWS_SECRET_ACCESS_KEY="your-secret-key"

# ========================================================================
# VALIDATION
# ========================================================================
if [ -z "$AWS_S3_BUCKET_NAME" ] || [ -z "$AWS_REGION" ]; then
    echo "❌ Error: AWS credentials file is missing required values"
    echo "Please update config/aws-credentials.sh with your AWS configuration"
    exit 1
fi

echo "✅ AWS credentials loaded successfully"
echo "   - S3 Bucket: $AWS_S3_BUCKET_NAME"
echo "   - Region: $AWS_REGION"
if [ ! -z "$AWS_CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "   - CloudFront Distribution: $AWS_CLOUDFRONT_DISTRIBUTION_ID"
fi
