const multer = require("multer");
const { Router } = require("express");

const router = new Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const filename = Buffer.from(file.originalname, "latin1").toString("utf8");
    const splitArr = filename.split(".");
    const ext = splitArr.pop();
    const name = `${splitArr.join(".")}-${Date.now()}.${ext}`;
    cb(null, name);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/msword",
  ];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Yaroqsiz fayl turi. Faqat PDF, DOCX va DOC fayllarni yuklashingiz mumkin"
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