const express = require("express");
const router = express.Router();
const postController = require("./post.controller");
const validate = require("../../Middleware/validation.middleware");
const { createPostSchema } = require("../../Validations/post.validation");

router.post("/", validate(createPostSchema), postController.createPost);

module.exports = router;
