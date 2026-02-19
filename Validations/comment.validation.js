const Joi = require("joi");

exports.createCommentSchema = Joi.object({
  content: Joi.string().min(2).required(),
  postId: Joi.string().required()
});
