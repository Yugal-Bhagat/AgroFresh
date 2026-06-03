import express from "express";
import protect from "../middleware/authMiddleware.js";
const router = express.Router();

import {
  addReview,
  getProductReviews,
  updateReview,
  deleteReview,
} from "../controllers/reviewController.js";


router.post("/", protect, addReview);
router.get("/:productId", getProductReviews);
router.put("/:reviewId", protect, updateReview);
router.delete("/:reviewId", protect, deleteReview);


export default router;
