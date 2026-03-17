export default {
  salesforce: {
    username: process.env.SALESFORCE_USERNAME,
    password: process.env.SALESFORCE_PASSWORD,
    token: process.env.SALESFORCE_TOKEN,
    url: process.env.SALESFORCE_URL
  },
  s3: {
    accessKey: process.env.AMAZON_S3_ACCESS_KEY,
    secretKey: process.env.AMAZON_S3_SECRET_KEY,
    region: process.env.AMAZON_S3_REGION,
    bucket: process.env.AMAZON_S3_BUCKET
  }
};
