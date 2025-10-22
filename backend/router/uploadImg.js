const multer = require("multer");
const { Router } = require("express");

const router = new Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const { date } = req.query;
    cb(null, file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
  cb(null, true);
  if (allowedTypes.includes(file.mimetype)) {
  } else {
    cb(
      new Error(
        "Yaroqsiz fayl turi. Faqat JPG, JPEG va PNG fayllarni yuklashingiz mumkin"
      ),
      false
    );
  }
};

const upload = multer({ storage, fileFilter }).array("files");
const uploadFile = (req, res) => {
  try {
    upload(req, res, async (err) => {
      if (err instanceof multer.MulterError) {
        return res.status(422).json({ msg: err.message });
      } else if (err) {
        return res.status(422).json({ msg: err.message });
      } else {
        const files = req.files;
        if (Array.isArray(files) && files.length > 0) {
          return res.status(200).json(files);
        } else {
          return res.status(422).json({ msg: "Fayllarni yuklang!" });
        }
      }
    });
  } catch (error) {
    res.status(422).send({ error: error.message });
  }
};

router.post("/", uploadFile);

module.exports = router;