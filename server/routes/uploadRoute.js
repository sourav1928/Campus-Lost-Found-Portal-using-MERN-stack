import express from "express";
import multer from "multer";
import path from "path";

const router = express.Router();

// ⭐ Multer storage setup — save to /uploads folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ⭐ Local upload route
router.post("/", upload.single("image"), (req, res) => {
  try {
    return res.json({
      success: true,
      url: `http://localhost:4000/uploads/${req.file.filename}`,
    });
  } catch (error) {
    return res.status(500).json({ success: false, msg: error.message });
  }
});

export default router;
