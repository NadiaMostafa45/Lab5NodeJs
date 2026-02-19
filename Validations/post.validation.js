const Joi = require("joi");

exports.createPostSchema = Joi.object({
  title: Joi.string().min(3).required(),
  content: Joi.string().min(5).required()
});
