import accountService from "../services/accountService.js";
import metrics from "../utils/metrics.js";

export async function listAccounts(req, res, next) {
 try {
 const email = (req.query.email || "").trim();
 // Log BEFORE request (legacy had logger) - we send metric
 metrics.send("BEFORE_REQUEST", { method: req.method, email });

 const results = await accountService.listByEmail(email);

 metrics.send("AFTER_REQUEST", { method: req.method, returned: results.length });

 if (!results || results.length === 0) {
 // Legacy sets HTTP 204 and payload ["[]"] - to be pragmatic we return 204 and empty array
 return res.status(204).json([]);
 }

 return res.json(results);
 } catch (err) {
 next(err);
 }
}

export async function createAccount(req, res, next) {
 try {
 const payload = req.body;
 metrics.send("BEFORE_REQUEST", { method: req.method, payload });

 const created = await accountService.createAccount(payload);

 metrics.send("AFTER_REQUEST", { method: req.method, id: created.id });

 return res.status(201).json({ id: created.id });
 } catch (err) {
 next(err);
 }
}

export async function updateAccount(req, res, next) {
 try {
 const id = req.params.id;
 const payload = req.body;
 metrics.send("BEFORE_REQUEST", { method: req.method, id, payload });

 const updated = await accountService.updateAccount(id, payload);

 metrics.send("AFTER_REQUEST", { method: req.method, id: updated?.id });

 if (!updated) {
 // if nothing updated, emulate legacy: respond 204
 return res.status(204).json([]);
 }

 return res.json({ id: updated.id });
 } catch (err) {
 next(err);
 }
}

export async function deleteAccount(req, res, next) {
 try {
 const id = (req.body?.id || req.query?.id || "").toString().trim();
 metrics.send("BEFORE_REQUEST", { method: req.method, id });

 const deleted = await accountService.deleteAccount(id);

 metrics.send("AFTER_REQUEST", { method: req.method, id: deleted ? id : null });

 if (!deleted) {
 return res.status(204).json([]);
 }

 return res.json({ id });
 } catch (err) {
 next(err);
 }
}
