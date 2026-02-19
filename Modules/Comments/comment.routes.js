const express = require("express");
const router = express.Router();
const commentController = require("./comment.controller");
const validate = require("../../Middleware/validation.middleware");
const { createCommentSchema } = require("../../Validations/comment.validation");

router.post("/", validate(createCommentSchema), commentController.createComment);

module.exports = router;
