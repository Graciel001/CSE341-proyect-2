const Joi = require("joi");

const authorSchema = Joi.object({
  name: Joi.string().min(2).required(),
  country: Joi.string().min(2).required()
});

module.exports = authorSchema;
