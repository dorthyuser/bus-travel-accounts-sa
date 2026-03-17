import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";
import config from "../config/index.js";

// In-memory store to simulate Salesforce accounts
const accounts = new Map();

// Sample seed data to preserve some realistic behavior
(function seed() {
 const id1 = uuidv4();
 accounts.set(id1, {
 id: id1,
 salutation: "Mr",
 firstName: "John",
 lastName: "Doe",
 personBirthdate: "1980-01-01",
 phone: "+441234567890",
 mobilePhone: "+447700900000",
 personEmail: "john.doe@example.com",
 mailingStreet: "1 Main St",
 mailingPostalCode: "AB12 3CD",
 mailingCity: "London",
 mailingCountry: "UK",
 accountStatus: "Active",
 accountSource: "Legacy",
 hotlisted: false
 });
})();

function safeWriteErrorToS3Like(payload) {
 try {
 const outDir = path.dirname(config.s3ErrorsFile);
 if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
 const line = JSON.stringify({ timestamp: new Date().toISOString(), payload }) + "
";
 fs.appendFileSync(config.s3ErrorsFile, line, { encoding: "utf8" });
 } catch (e) {
 // swallow - best effort
 // eslint-disable-next-line no-console
 console.error("Failed to write error to s3-like log", e.message);
 }
}

const service = {
 async listByEmail(email) {
 if (!email) return [];
 const lower = email.trim().toLowerCase();
 const result = [];
 for (const acc of accounts.values()) {
 if (acc.personEmail && acc.personEmail.toLowerCase() === lower) {
 result.push(acc);
 }
 }
 return result;
 },

 async createAccount(payload) {
 // Basic business logic: ensure unique email
 const email = (payload.personEmail || "").trim().toLowerCase();
 if (!email) {
 const err = new Error("personEmail is required");
 err.status = 400;
 throw err;
 }

 // simple duplication check
 for (const acc of accounts.values()) {
 if (acc.personEmail && acc.personEmail.toLowerCase() === email) {
 const err = new Error("Account with email already exists");
 err.status = 400;
 throw err;
 }
 }

 const id = uuidv4();
 const newAcc = {
 id,
 salutation: (payload.salutation || "").trim(),
 firstName: (payload.firstName || "").trim(),
 lastName: (payload.lastName || "").trim(),
 personBirthdate: payload.personBirthdate || null,
 phone: payload.phone ? String(payload.phone).trim() : null,
 mobilePhone: payload.mobilePhone ? String(payload.mobilePhone).trim() : null,
 personEmail: email,
 mailingStreet: (payload.mailingStreet || "").trim(),
 mailingPostalCode: (payload.mailingPostalCode || "").trim(),
 mailingCity: (payload.mailingCity || "").trim(),
 mailingCountry: (payload.mailingCountry || "").trim(),
 accountStatus: (payload.accountStatus || "").trim(),
 accountSource: (payload.accountSource || "").trim(),
 hotlisted: !!payload.hotlisted
 };

 accounts.set(id, newAcc);
 return { id };
 },

 async updateAccount(id, payload) {
 if (!id) {
 const err = new Error("id is required");
 err.status = 400;
 throw err;
 }

 const existing = accounts.get(id);
 if (!existing) return null;

 // update fields, preserving those not provided
 const updated = { ...existing };
 if (payload.lastName !== undefined) updated.lastName = (payload.lastName || "").trim();
 if (payload.firstName !== undefined) updated.firstName = (payload.firstName || "").trim();
 if (payload.salutation !== undefined) updated.salutation = (payload.salutation || "").trim();
 if (payload.phone !== undefined) updated.phone = payload.phone ? String(payload.phone).trim() : null;
 if (payload.mobilePhone !== undefined) updated.mobilePhone = payload.mobilePhone ? String(payload.mobilePhone).trim() : null;
 if (payload.personEmail !== undefined) updated.personEmail = (payload.personEmail || "").trim();
 if (payload.personBirthdate !== undefined) updated.personBirthdate = payload.personBirthdate || null;
 if (payload.mailingStreet !== undefined) updated.mailingStreet = (payload.mailingStreet || "").trim();
 if (payload.mailingPostalCode !== undefined) updated.mailingPostalCode = (payload.mailingPostalCode || "").trim();
 if (payload.mailingCity !== undefined) updated.mailingCity = (payload.mailingCity || "").trim();
 if (payload.mailingCountry !== undefined) updated.mailingCountry = (payload.mailingCountry || "").trim();
 if (payload.accountStatus !== undefined) updated.accountStatus = (payload.accountStatus || "").trim();
 if (payload.accountSource !== undefined) updated.accountSource = (payload.accountSource || "").trim();
 if (payload.hotlisted !== undefined) updated.hotlisted = !!payload.hotlisted;

 accounts.set(id, updated);
 return { id };
 },

 async deleteAccount(id) {
 if (!id) return false;
 const existed = accounts.delete(id);
 return existed;
 },

 // Utility used by error handler to persist errors (legacy wrote to S3)
 async persistError(errPayload) {
 safeWriteErrorToS3Like(errPayload);
 }
};

export default service;
