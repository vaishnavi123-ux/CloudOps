
const express = require("express");
const { body } = require("express-validator");

const {
    register,
    login,
    getMe
} = require("../controllers/authController");

const protect =
    require("../middleware/authMiddleware");

const validate =
    require("../middleware/validateMiddleware");

const router = express.Router();

// Registration
router.post(
    "/register",
    [
        body("name")
            .isString()
            .trim()
            .isLength({ min: 2, max: 100 })
            .withMessage("Name must be 2-100 characters"),

        body("email")
            .isEmail()
            .withMessage("Enter a valid email")
            .trim()
            .toLowerCase(),

        body("password")
            .isString()
            .isLength({ min: 8 })
            .withMessage("Password must have at least 8 characters")
            .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
            .withMessage("Password must not exceed 72 bytes")
    ],
    validate,
    register
);

// Login
router.post(
    "/login",
    [
        body("email")
            .isEmail()
            .withMessage("Enter a valid email")
            .trim()
            .toLowerCase(),

        body("password")
            .isString()
            .notEmpty()
            .withMessage("Password is required")
    ],
    validate,
    login
);

// Protected profile route
router.get("/me", protect, getMe);

module.exports = router;
