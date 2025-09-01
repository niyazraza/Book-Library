const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Uploads folder ko static banana
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Storage Engine (Multer)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Upload route
app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  res.json({
    name: req.file.filename,
    url: `http://localhost:${PORT}/uploads/${req.file.filename}`,
  });
});

// All files list route
app.get("/files", (req, res) => {
  fs.readdir(path.join(__dirname, "uploads"), (err, files) => {
    if (err) return res.status(500).json({ error: "Error reading files" });

    const fileList = files.map((file) => ({
      name: file,
      url: `http://localhost:${PORT}/uploads/${file}`,
    }));

    res.json(fileList);
  });
});

// Download route
app.get("/download/:filename", (req, res) => {
  const filename = req.params.filename;
  const filepath = path.join(__dirname, "uploads", filename);

  res.download(filepath, filename, (err) => {
    if (err) {
      res.status(404).json({ error: "File not found" });
    }
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
