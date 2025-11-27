import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

// trick supaya bisa pakai __dirname di ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Konfigurasi storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // simpan ke folder /uploads
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: (req, file, cb) => {
    // kasih nama unik: timestamp-originalname
    const uniqueSuffix = "image" + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname); // .png / .jpg
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

// Filter hanya boleh image
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error("Hanya file gambar yang diperbolehkan"), false);
  }

  cb(null, true);
};

// Limit ukuran file (contoh: 2MB)
const limits = {
  fileSize: 2 * 1024 * 1024, // 2 MB
};

export const upload = multer({
  storage,
  fileFilter,
  limits,
});
