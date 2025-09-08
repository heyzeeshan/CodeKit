#!/bin/bash

# ========================================================================
# CodeKit Advanced Development Workflow Script
# ========================================================================
# Purpose: This script provides multiple deployment and testing options
# 
# When to use: When you want more control over your deployment process
# How to use: ./scripts/workflow.sh [command]
#
# Available commands:
# - quick: Full deployment pipeline (build + deploy + cache invalidation)
# - build: Only build the application (useful for testing build process)
# - deploy: Deploy already built files (if you've built separately)
# - test: Build and run local preview server to test before deploying
# - status: Check the current status of your AWS deployment
# - rollback: Information about rollback procedures
#
# This is more advanced than update-app.sh and gives you step-by-step control
# ========================================================================

# ========================================================================
# CONFIGURATION SECTION
# ========================================================================
BUCKET_NAME="codekit-zeeshan"        # Your S3 bucket name
CLOUDFRONT_ID="E3JH35478NVI2W"      # Your CloudFront distribution ID

# ========================================================================
# HELP FUNCTION
# ========================================================================
# This function shows all available commands when user runs script without arguments
show_help() {
    echo "CodeKit Deployment Workflow"
    echo ""
    echo "Usage: ./workflow.sh [command]"
    echo ""
    echo "Commands:"
    echo "  quick     - Quick update (build + deploy + invalidate)"
    echo "  build     - Only build the application"
    echo "  deploy    - Deploy already built files"
    echo "  test      - Build and test locally before deploy"
    echo "  status    - Check deployment status"
    echo "  rollback  - Rollback to previous version (if versioning enabled)"
    echo ""
    echo "Examples:"
    echo "  ./workflow.sh quick    # Deploy changes quickly"
    echo "  ./workflow.sh test     # Test locally first"
    echo "  ./workflow.sh status   # Check deployment status"
}

# ========================================================================
# BUILD FUNCTION
# ========================================================================
# Builds the React application for production
# Creates optimized files in the 'dist' directory
build_app() {
    echo "📦 Building application..."
    # Change to project root directory
    cd "$(dirname "$0")/.."
    npm run build
    if [ $? -ne 0 ]; then
        echo "❌ Build failed!"
        echo "💡 Check for TypeScript errors or dependency issues"
        return 1
    fi
    echo "✅ Build completed!"
    return 0
}

# ========================================================================
# DEPLOY FUNCTION
# ========================================================================
# Uploads the built files from 'dist' directory to S3
# Uses optimized cache settings for different file types
deploy_app() {
    echo "⬆️  Deploying to S3..."
    
    # Create a timestamp for logging/backup purposes
    TIMESTAMP=$(date +%Y%m%d_%H%M%S)
    echo "💾 Deployment timestamp: $TIMESTAMP"
    
    # Upload assets (JS, CSS, images) with long cache time (1 year)
    # These files have unique hashes, so they can be cached indefinitely
    aws s3 sync ./dist s3://$BUCKET_NAME --delete \
        --cache-control "public, max-age=31536000" --exclude "*.html"
    
    # Upload HTML files with no cache (always fetch fresh)
    # HTML files need to be fresh so users get the latest app version
    aws s3 sync ./dist s3://$BUCKET_NAME --delete \
        --cache-control "public, max-age=0, must-revalidate" --exclude "*" --include "*.html"
    
    if [ $? -ne 0 ]; then
        echo "❌ Deployment failed!"
        echo "💡 Check AWS credentials and bucket permissions"
        return 1
    fi
    echo "✅ Deployment successful!"
    return 0
}

# ========================================================================
# CACHE INVALIDATION FUNCTION
# ========================================================================
# Tells CloudFront to clear its cache so users see updated content immediately
# Without this, users might see old cached versions for hours
invalidate_cache() {
    if [ ! -z "$CLOUDFRONT_ID" ]; then
        echo "🔄 Invalidating CloudFront cache..."
        
        # Request CloudFront to clear cache for all files (/*) 
        INVALIDATION_ID=$(aws cloudfront create-invalidation \
            --distribution-id $CLOUDFRONT_ID \
            --paths "/*" \
            --query 'Invalidation.Id' \
            --output text)
        
        echo "✅ Cache invalidation started (ID: $INVALIDATION_ID)"
        echo "⏱️  Changes will be live globally in 1-5 minutes"
        echo "💡 You can monitor this in AWS CloudFront console"
    else
        echo "⚠️  No CloudFront ID configured - cache invalidation skipped"
    fi
}

# ========================================================================
# LOCAL TESTING FUNCTION
# ========================================================================
# Starts a local preview server to test your built application
# This lets you see exactly how your app will look in production
test_local() {
    echo "🧪 Testing built application locally..."
    
    # Check if build files exist
    if [ ! -d "dist" ]; then
        echo "❌ No dist folder found. Run build first."
        echo "💡 Try: ./workflow.sh build"
        return 1
    fi
    
    echo "🌐 Starting local server on port 4173..."
    echo "👀 Open this URL to test: http://localhost:4173"
    echo "📝 This shows exactly how your app will look when deployed"
    echo "⏹️  Press Ctrl+C to stop the server"
    
    # Start Vite preview server (serves production build locally)
    npx vite preview --port 4173
}

# ========================================================================
# STATUS CHECK FUNCTION
# ========================================================================
# Provides detailed information about your AWS deployment
# Shows S3 bucket contents, CloudFront status, and recent invalidations
check_status() {
    echo "📊 Deployment Status Check"
    echo "=========================="
    
    # Check S3 bucket contents and size
    echo "🪣 S3 Bucket Status:"
    echo "   Checking bucket contents and total size..."
    aws s3 ls s3://$BUCKET_NAME --summarize | tail -2
    
    # Check CloudFront distribution status
    if [ ! -z "$CLOUDFRONT_ID" ]; then
        echo ""
        echo "☁️  CloudFront Distribution Status:"
        echo "   Current distribution state:"
        aws cloudfront get-distribution --id $CLOUDFRONT_ID \
            --query 'Distribution.Status' --output text
        
        echo ""
        echo "🔄 Recent Cache Invalidations:"
        echo "   Last 3 invalidation requests:"
        aws cloudfront list-invalidations --distribution-id $CLOUDFRONT_ID \
            --query 'InvalidationList.Items[0:3].[Id,Status,CreateTime]' \
            --output table
    else
        echo ""
        echo "⚠️  No CloudFront distribution configured"
    fi
    
    echo ""
    echo "🌐 Your live app: http://codekit-zeeshan.s3-website.eu-north-1.amazonaws.com"
    echo "💡 Tip: Use browser dev tools to check if latest changes are loaded"
}

# ========================================================================
# MAIN COMMAND ROUTER
# ========================================================================
# This section handles the command line argument and calls the appropriate function
# Based on what command the user provides, it executes different workflows

case "$1" in
    "quick")
        echo "🚀 Quick Update Workflow - Full deployment pipeline"
        echo "📝 Steps: Build → Deploy → Cache Invalidation"
        build_app && deploy_app && invalidate_cache
        ;;
    "build")
        echo "📦 Build Only - Just compile the application"
        build_app
        ;;
    "deploy")
        echo "🚀 Deploy Only - Upload existing build + invalidate cache"
        echo "⚠️  Make sure you have built the app first!"
        deploy_app && invalidate_cache
        ;;
    "test")
        echo "🧪 Test Workflow - Build and preview locally"
        echo "📝 Steps: Build → Start local server"
        build_app && test_local
        ;;
    "status")
        echo "📊 Status Check - View deployment information"
        check_status
        ;;
    "rollback")
        echo "🔄 Rollback Information"
        echo "===================="
        echo "Rollback requires S3 versioning to be enabled on your bucket."
        echo "💡 To enable rollback capability:"
        echo "   1. Enable versioning on your S3 bucket"
        echo "   2. Use AWS S3 console to restore previous object versions"
        echo "   3. Run cache invalidation afterward"
        echo ""
        echo "📚 For detailed instructions, see AWS S3 versioning documentation"
        ;;
    *)
        # Show help if no valid command provided
        echo "❌ Unknown command: $1"
        echo ""
        show_help
        ;;
esac
