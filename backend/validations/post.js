const { body } = require("express-validator");

const createPostValidation = [
  body("title", "Sarlavha kamida 3 ta belgidan iborat bo`lishi kerak")
    .isLength({ min: 3 })
    .isString(),
  body("text", "Maqola tekstini kiriting").isLength({ min: 10 }).isString(),
  body("tags", "Noto'g'ri teglar formati (massiv kiriting)")
    .optional()
    .isArray(),
  body("imageUrl", "Noto'g'ri rasm manzili kirilgan").optional().isString(),
  // body("source", "Noto'g'ri manzil kirilgan").optional().isURL(),
];

module.exports = {
  createPostValidation,
};