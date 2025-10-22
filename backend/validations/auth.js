const { body } = require("express-validator");

const registerValidation = [
  body("email", "Noto'g'ri email")
    .notEmpty()
    .withMessage("Login kiritilishi lozim"),
  body("password", "Parol kamida 6 ta belgidan iborat bo'lishi kerak").isLength(
    { min: 6 }
  ),
  body("fullName").notEmpty().withMessage("Ism kiritilishi lozim"),
  body("post", "Lavozim kiritilishi lozim").notEmpty(),
];

module.exports = {
  registerValidation,
};