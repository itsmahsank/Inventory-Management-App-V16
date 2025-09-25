const express = require("express");
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories
} = require("../controllers/product.controller");
const { verify, admin } = require("../middlewars/auth.middleware");

const router = express.Router();

router.get("/categories", getCategories);

router.get("/", getAllProducts);
router.get("/:id", getProductById);

router.post("/", verify, admin, createProduct);
router.put("/:id", verify, admin, updateProduct);
router.delete("/:id", verify, admin, deleteProduct);

module.exports = router;
