
const Joi = require("joi");

const bookSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  author: Joi.string().min(3).max(50).required(),
  year: Joi.number().integer().min(1500).max(new Date().getFullYear()),
  available: Joi.boolean().default(true)
});

module.exports = bookSchema;
