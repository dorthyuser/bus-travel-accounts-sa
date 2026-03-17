import { v4 as uuidv4 } from "uuid";

export function correlationMiddleware(req, res, next) {
 // preserve incoming correlation id or set new
 const incoming = req.headers["x-correlation-id"] || req.headers["x_correlation_id"] || req.headers["customer_correlation_id"];
 const correlationId = (incoming && String(incoming).trim()) || uuidv4();
 req.headers["x-correlation-id"] = correlationId;
 res.setHeader("X-Correlation-Id", correlationId);
 next();
}
