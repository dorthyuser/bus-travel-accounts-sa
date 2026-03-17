import accountService from "../services/accountService.js";

export default async function errorHandler(err, req, res, next) {
 // Build legacy style error structure
 const status = err.status || err.statusCode || 500;
 const errorMessage = err.message || "INTERNAL ERROR";
 const errorDescription = err.details || err.stack || err.info || null;

 const errorPayload = {
 error: {
 errorCode: status,
 errorDateTime: new Date().toISOString(),
 errorMessage: errorMessage,
 errorDescription: typeof errorDescription === "string" ? errorDescription : (errorDescription ? JSON.stringify(errorDescription) : null)
 }
 };

 // Try to persist as legacy did to S3 (here a local append)
 try {
 await accountService.persistError({
 httpMethod: req.method,
 endpoint: req.originalUrl,
 correlationId: req.headers["x-correlation-id"] || null,
 error: errorPayload
 });
 } catch (e) {
 // swallow
 // eslint-disable-next-line no-console
 console.error("Failed to persist error", e.message);
 }

 // Log to console with correlation id
 // eslint-disable-next-line no-console
 console.error("Error: ", err);

 res.status(status).json(errorPayload);
}
