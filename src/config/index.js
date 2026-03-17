const config = {
 port: process.env.PORT ? Number(process.env.PORT) : 8092,
 apiVersion: process.env.API_VERSION || "v1",
 host: process.env.HOST || "0.0.0.0",
 s3ErrorsFile: process.env.S3_ERRORS_FILE || "logs/s3-errors.log",
 appName: process.env.APP_NAME || "bus-travel-accounts-sa"
};

export default config;
