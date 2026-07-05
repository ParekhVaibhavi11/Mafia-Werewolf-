const express = require("express");

const router = express.Router();

const {
  register,
  login,
  profile,
  logout,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const {
  registerSchema,
  loginSchema,
} = require("../validation/authValidation");

router.post(
  "/register",
  validateRequest(registerSchema),
  register
);

router.post(
  "/login",
  validateRequest(loginSchema),
  login
);

router.get(
  "/me",
  authMiddleware,
  profile
);

router.post(
  "/logout",
  logout
);

module.exports = router;