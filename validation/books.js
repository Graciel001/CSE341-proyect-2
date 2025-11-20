const Joi = require("joi");

const bookSchema = Joi.object({
  title: Joi.string().min(2).required(),
  author: Joi.string().min(2).required(),
  year: Joi.number().min(0).required(),
  pages: Joi.number().min(1).required()
});

module.exports = bookSchema;
