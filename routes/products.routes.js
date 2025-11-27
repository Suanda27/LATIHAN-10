const express = require("express");
const router = express.Router();
const productController = require("../controllers/products.controllers");
const authBearer = require("../middlewares/auth.middleware");


router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

router.post("/", authBearer, productController.createProduct);
router.put("/:id", authBearer, productController.updateProduct);
router.delete("/:id", authBearer, productController.deleteProduct);

module.exports = router;

// GET semua produk
//router.get("/", productController.getAllProducts);

// GET produk by id
//router.get("/:id", productController.getProductById);

// POST tambah produk
//router.post("/", productController.createProduct);

// PUT update produk
//router.put("/:id", productController.updateProduct);

// DELETE hapus produk
//router.delete("/:id", productController.deleteProduct);
