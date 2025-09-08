# CodeKit AWS Deployment Guide

## Prerequisites

1. **AWS Account**: Sign up at https://aws.amazon.com
2. **AWS CLI**: Install and configure with your credentials
   ```bash
   # Install AWS CLI
   pip install awscli
   
   # Configure with your credentials
   aws configure
   ```

## Deployment Options

### Option 1: AWS S3 + CloudFront (Recommended)

**Cost**: ~$1-5/month for most applications

**Steps**:
1. Update the bucket name in `deploy-s3.sh`
2. Make the script executable: `chmod +x deploy-s3.sh`
3. Run: `./deploy-s3.sh`

**Features**:
- ✅ Static website hosting
- ✅ Global CDN with CloudFront
- ✅ Automatic scaling
- ✅ HTTPS support
- ✅ Custom domain support

### Option 2: AWS Amplify (Easiest)

**Cost**: Free tier available, then ~$1-10/month

**Steps**:
1. Push your code to GitHub/GitLab
2. Go to AWS Amplify Console
3. Connect your repository
4. Amplify will automatically build and deploy

**Features**:
- ✅ Automatic deployments on code changes
- ✅ Built-in CI/CD pipeline
- ✅ Free SSL certificate
- ✅ Branch-based deployments
- ✅ Form handling and authentication

### Option 3: AWS EC2 (Advanced)

**Cost**: ~$5-20/month depending on instance size

**Use case**: When you need server-side functionality or more control

## Configuration Files

### For S3 Deployment:
- `deploy-s3.sh` - Automated deployment script
- Update bucket name and region in the script

### For CloudFront Setup:
1. Create CloudFront distribution pointing to S3 bucket
2. Set default root object to `index.html`
3. Add error page configuration: 404 -> `/index.html` (for React Router)
4. Update the CloudFront ID in deploy script

### For Custom Domain:
1. Purchase domain in Route 53 or external provider
2. Create hosted zone in Route 53
3. Add CNAME/ALIAS record pointing to CloudFront
4. Update CloudFront with custom domain and SSL certificate

## Environment-Specific Builds

If you need different configurations for staging/production:

```bash
# For staging
npm run build -- --mode staging

# For production  
npm run build -- --mode production
```

## Monitoring and Analytics

Consider adding:
- AWS CloudWatch for monitoring
- AWS X-Ray for performance tracking
- Google Analytics for user analytics

## Security Best Practices

1. **S3 Bucket**:
   - Enable versioning
   - Enable access logging
   - Use least privilege access policies

2. **CloudFront**:
   - Enable WAF for DDoS protection
   - Set up security headers
   - Use HTTPS only

3. **General**:
   - Enable AWS CloudTrail
   - Set up billing alerts
   - Use IAM roles with minimal permissions

## Troubleshooting

**Common Issues**:
- **404 errors on refresh**: Configure CloudFront error pages to serve `index.html`
- **Cache issues**: Use CloudFront invalidation or versioned assets
- **CORS errors**: Check S3 bucket CORS configuration
- **Build failures**: Check Node.js version compatibility

## Cost Optimization

1. **S3**: Use S3 Intelligent Tiering for older files
2. **CloudFront**: Set appropriate cache behaviors
3. **Monitoring**: Set up billing alerts
4. **Cleanup**: Regularly delete old deployment artifacts

## Next Steps After Deployment

1. Set up monitoring and alerts
2. Configure backup and disaster recovery
3. Implement CI/CD pipeline
4. Add performance monitoring
5. Set up staging environment
6. Configure custom domain and SSL
