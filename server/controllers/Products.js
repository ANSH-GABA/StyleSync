import mongoose from "mongoose";
import Products from "../models/Products.js";
import { createError } from "../error.js";

const toArray = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const addProducts = async (req, res, next) => {
  try {
    const productsData = req.body;

    if (!Array.isArray(productsData)) {
      return next(
        createError(400, "Invalid request. Expected an array of products")
      );
    }

    const createdproducts = [];

    for (const productInfo of productsData) {
      const { title, name, desc, img, price, sizes, category } = productInfo;

      const product = new Products({
        title,
        name,
        desc,
        img,
        price,
        sizes,
        category,
      });
      const createdproduct = await product.save();

      createdproducts.push(createdproduct);
    }

    return res
      .status(201)
      .json({ message: "Products added successfully", createdproducts });
  } catch (err) {
    next(err);
  }
};

export const getAllProducts = async (req, res, next) => {
  try {
    const { categories, minPrice, maxPrice, sizes, search } = req.query;
    const parsedSizes = toArray(sizes);
    const parsedCategories = toArray(categories);

    const filter = {};

    if (parsedCategories.length) {
      filter.category = { $in: parsedCategories };
    }

    if (minPrice || maxPrice) {
      filter["price.org"] = {};
      if (minPrice) {
        filter["price.org"]["$gte"] = parseFloat(minPrice);
      }
      if (maxPrice) {
        filter["price.org"]["$lte"] = parseFloat(maxPrice);
      }
    }

    if (parsedSizes.length) {
      filter.sizes = { $in: parsedSizes };
    }

    if (search) {
      const safeSearch = escapeRegex(String(search));
      filter.$or = [
        { title: { $regex: new RegExp(safeSearch, "i") } },
        { desc: { $regex: new RegExp(safeSearch, "i") } },
      ];
    }

    const products = await Products.find(filter);
    return res.status(200).json(products);
  } catch (err) {
    console.error("[GET /api/products] Failed:", err);
    const message =
      process.env.NODE_ENV === "production"
        ? "Failed to fetch products"
        : `Failed to fetch products: ${err.message}`;
    return next(createError(500, message));
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return next(createError(400, "Invalid product ID"));
    }
    const product = await Products.findById(id);
    if (!product) {
      return next(createError(404, "Product not found"));
    }
    return res.status(200).json(product);
  } catch (err) {
    console.error(`[GET /api/products/${req.params.id}] Failed:`, err);
    const message =
      process.env.NODE_ENV === "production"
        ? "Failed to fetch product"
        : `Failed to fetch product: ${err.message}`;
    return next(createError(500, message));
  }
};

export const getproducts = getAllProducts;
export const getProductById = getProduct;
