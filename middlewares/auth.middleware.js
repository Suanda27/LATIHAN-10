const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

module.exports = (req, res, next) => {
  const header = req.headers.authorization;

  // Cek Authorization header
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // Ambil token setelah "Bearer "
  const token = header.split(" ")[1];

  // ===== LOG YANG BENAR =====
  console.log("TOKEN diterima =", token);
  console.log("SECRET saat VERIFY =", process.env.JWT_SECRET);
  // ==========================

  try {
    // Verifikasi token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Optional: cek apakah user masih ada di database
    User.getById(decoded.id, (err, results) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      if (results.length === 0) {
        return res.status(401).json({ message: "Invalid token user" });
      }

      req.user = results[0]; // simpan user ke req
      next(); // lanjut ke router berikutnya
    });
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
