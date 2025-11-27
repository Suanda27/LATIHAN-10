const Product = require("../models/products.model");

// GET Semua produk
exports.getAllProducts = (req, res) => {
  Product.getAll((err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

// GET Produk by ID
exports.getProductById = (req, res) => {
  const { id } = req.params;
  Product.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.json(results[0]);
  });
};

// POST Produk baru
exports.createProduct = (req, res) => {
  const data = req.body;
  Product.create(data, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, ...data });
  });
};

// PUT Update produk
exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const data = req.body;
  Product.update(id, data, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.json({ message: "Produk berhasil diperbarui" });
  });
};

// DELETE Produk
exports.deleteProduct = (req, res) => {
  const { id } = req.params;
  Product.delete(id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.json({ message: "Produk berhasil dihapus" });
  });
};
