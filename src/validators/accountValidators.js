import Joi from "joi";

const createSchema = Joi.object({
 salutation: Joi.string().allow(null, ""),
 firstName: Joi.string().required(),
 lastName: Joi.string().required(),
 personBirthdate: Joi.date().iso().allow(null),
 phone: Joi.string().allow(null, ""),
 mobilePhone: Joi.string().allow(null, ""),
 personEmail: Joi.string().email().required(),
 mailingStreet: Joi.string().allow(null, ""),
 mailingPostalCode: Joi.string().allow(null, ""),
 mailingCity: Joi.string().allow(null, ""),
 mailingCountry: Joi.string().allow(null, ""),
 accountStatus: Joi.string().allow(null, ""),
 accountSource: Joi.string().allow(null, ""),
 hotlisted: Joi.boolean().optional()
});

const updateSchema = Joi.object({
 salutation: Joi.string().allow(null, ""),
 firstName: Joi.string().optional(),
 lastName: Joi.string().optional(),
 personBirthdate: Joi.date().iso().allow(null),
 phone: Joi.string().allow(null, ""),
 mobilePhone: Joi.string().allow(null, ""),
 personEmail: Joi.string().email().optional(),
 mailingStreet: Joi.string().allow(null, ""),
 mailingPostalCode: Joi.string().allow(null, ""),
 mailingCity: Joi.string().allow(null, ""),
 mailingCountry: Joi.string().allow(null, ""),
 accountStatus: Joi.string().allow(null, ""),
 accountSource: Joi.string().allow(null, ""),
 hotlisted: Joi.boolean().optional()
});

const deleteSchema = Joi.object({
 id: Joi.string().uuid().required()
}).unknown(true);

const listSchema = Joi.object({
 email: Joi.string().email().required()
});

function validator(schema, source = "body") {
 return (req, res, next) => {
 const data = source === "query" ? req.query : req.body;
 const { error, value } = schema.validate(data, { abortEarly: false, stripUnknown: true });
 if (error) {
 error.status = 400;
 return next(error);
 }
 // replace with sanitized values
 if (source === "query") req.query = value; else req.body = value;
 return next();
 };
}

export const validateCreate = validator(createSchema, "body");
export const validateUpdate = validator(updateSchema, "body");
export const validateDelete = (req, res, next) => {
 // Accept id in body or query
 const payload = req.body && req.body.id ? { id: req.body.id } : { id: req.query.id };
 const { error, value } = deleteSchema.validate(payload);
 if (error) {
 error.status = 400;
 return next(error);
 }
 // store validated id in req.body for controller
 req.body = { id: value.id };
 return next();
};

export const validateList = validator(listSchema, "query");
