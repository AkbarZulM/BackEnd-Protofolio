import { body } from "express-validator";
import { handleValidation } from "../../middlewares/auth.middleware.mjs";

export const registerValidation = [
  body("email").isEmail().withMessage("Invalid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/\d/)
    .withMessage("Password must contain at least one number")
    .matches(/[^A-Za-z0-9]/)
    .withMessage(
      "Password harus mengandung karakter unik/spesial (misal: !@#$%)"
    ),
  body("name").notEmpty().withMessage("Name is required"),
  handleValidation,
];

export const loginValidation = [
  body("email").isEmail().withMessage("Invalid email address"),
  body("password").notEmpty().withMessage("Password is required"),
  handleValidation,
];
