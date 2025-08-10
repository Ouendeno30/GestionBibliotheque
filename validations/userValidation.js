const joi = require("joi"); 

const userSchema = joi.object({
  username: joi.string().min(3).max(30).required(),
    email: joi.string().email().required(),
    password: joi.string().min(6).max(100).required(),
    role: joi.string().valid('admin', 'member').default('member'),
    isActive: joi.boolean().default(true)
});
module.exports = userSchema;
// src/validations/userValidation.js