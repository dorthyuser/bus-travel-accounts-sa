/*
 This module defines the account model shape used across the service.
 It's intentionally lightweight since we use an in-memory store to simulate Salesforce.
*/

export function sanitizeIncoming(payload = {}) {
 return {
 salutation: payload.salutation || null,
 firstName: payload.firstName || null,
 lastName: payload.lastName || null,
 personBirthdate: payload.personBirthdate || null,
 phone: payload.phone || null,
 mobilePhone: payload.mobilePhone || null,
 personEmail: payload.personEmail || null,
 mailingStreet: payload.mailingStreet || null,
 mailingPostalCode: payload.mailingPostalCode || null,
 mailingCity: payload.mailingCity || null,
 mailingCountry: payload.mailingCountry || null,
 accountStatus: payload.accountStatus || null,
 accountSource: payload.accountSource || null,
 hotlisted: !!payload.hotlisted
 };
}
