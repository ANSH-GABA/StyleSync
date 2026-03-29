import express from "express";
import {
  addProducts,
  getAllProducts,
  getProduct,
} from "../controllers/Products.js";

const router = express.Router();

router.post("/add", addProducts);
router.get("/", getAllProducts);
router.get("/:id", getProduct);

export default router;
