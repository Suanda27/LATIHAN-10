const db = require("./db.config");

// Model Produk (query ke database)
const Product = {
  getAll: (callback) => {
    db.query("SELECT * FROM produk", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM produk WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    db.query(
      "INSERT INTO produk (nama, deskripsi, harga, foto) VALUES (?, ?, ?, ?)",
      [data.nama, data.deskripsi, data.harga, data.foto],
      callback
    );
  },

  update: (id, data, callback) => {
    db.query(
      "UPDATE produk SET nama = ?, deskripsi = ?, harga = ?, foto = ? WHERE id = ?",
      [data.nama, data.deskripsi, data.harga, data.foto, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM produk WHERE id = ?", [id], callback);
  },
};

module.exports = Product;
