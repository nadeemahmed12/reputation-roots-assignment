import express from "express";
import { createProduct, favorite, getAllProducts ,updateProduct,deleteProduct,getSingleProduct } from "../controllers/productController.js";
import auth from "../middleware/authMiddleware.js";
const router=express.Router();

router.post("/",auth,createProduct);
router.get("/:id", getSingleProduct);
router.get("/",getAllProducts);
router.put("/:id", auth, updateProduct);
router.delete("/:id", auth, deleteProduct);
router.post("/:id/favorite",auth,favorite);

export default router;