const express = require("express");
const router = express.Router();
const authController = require("./auth.controller");
const validate = require("../../Middleware/validation.middleware");
const { signupSchema, signinSchema } = require("../../Validations/auth.validation");

router.post("/signup", validate(signupSchema), authController.signup);
router.post("/signin", validate(signinSchema), authController.signin);

module.exports = router;
