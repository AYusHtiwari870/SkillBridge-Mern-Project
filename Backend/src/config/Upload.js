import multer from "multer";
import fs from "fs";

const uploadsFolferPath = "uploads/";
if (!fs.existsSync(uploadsFolferPath)) {
  fs.mkdirSync(uploadsFolferPath);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const fileName = Date.now() + "-" + file.originalname;
    cb(null, fileName);
  },
});

const upload = multer({
  storage: storage,
});

export default upload;
