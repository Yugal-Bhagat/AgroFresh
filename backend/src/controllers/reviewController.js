import Review from "../models/Review.js";
import Product from "../models/Product.js";

// POST /api/reviews
export const addReview = async (req, res) => {
  try {
    const { rating, comment, productId } = req.body;

    // 1. Basic validation
    if (!rating || !comment || !productId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Check product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 4. Create review
    const review = await Review.create({
      rating,
      comment,
      user: req.user._id,
      product: productId,
    });

    // 5. Recalculate product rating
    const reviews = await Review.find({ product: productId });

    const numReviews = reviews.length;

    const avgRating =
      numReviews > 0
        ? reviews.reduce((acc, item) => acc + item.rating, 0) / numReviews
        : 0;

    product.numReviews = numReviews;
    product.rating = Number(avgRating.toFixed(1));

    await product.save();

    res.status(201).json({
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export const getProductReviews = async (req, res) => {
  try {
<<<<<<< HEAD
    const reviews = await Review.find({ product: req.params.productId })
      .populate("user", "fullName profileImage")
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Error fetching reviews", error: err.message });
=======
    const { productId } = req.params;

    const reviews = await Review.find({ product: productId })
      .populate("user", "name") // only send name
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch reviews",
      error: error.message,
    });
  }
};

export const updateReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // 🔐 Ownership check
    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Not authorized to update this review",
      });
    }

    // Update fields
    review.rating = rating || review.rating;
    review.comment = comment || review.comment;

    await review.save();

    // 🔁 Recalculate product rating
    const reviews = await Review.find({ product: review.product });

    const numReviews = reviews.length;

    const avgRating =
      numReviews > 0
        ? reviews.reduce((acc, item) => acc + item.rating, 0) / numReviews
        : 0;

    const product = await Product.findById(review.product);

    product.numReviews = numReviews;
    product.rating = Number(avgRating.toFixed(1));

    await product.save();

    res.status(200).json({
      message: "Review updated",
      review,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update review",
      error: error.message,
    });
>>>>>>> 6edabe5c8f0845f29f6c8e66a9e2024308805ed4
  }
};

export const deleteReview = async (req, res) => {
  try {
<<<<<<< HEAD
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });

    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.userType !== "admin"
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const productId = review.product;
    const product = await Product.findById(productId);

    await review.deleteOne();
    await recomputeProductRating(productId);
    if (product) await recomputeFarmerRating(product.farmer);

    res.json({ message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting review", error: err.message });
  }
};
=======
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // 🔐 Ownership check
    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Not authorized to delete this review",
      });
    }

    const productId = review.product;

    await review.deleteOne();

    // 🔁 Recalculate product rating
    const reviews = await Review.find({ product: productId });

    const numReviews = reviews.length;

    const avgRating =
      numReviews > 0
        ? reviews.reduce((acc, item) => acc + item.rating, 0) / numReviews
        : 0;

    const product = await Product.findById(productId);

    product.numReviews = numReviews;
    product.rating = Number(avgRating.toFixed(1));

    await product.save();

    res.status(200).json({
      message: "Review deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete review",
      error: error.message,
    });
  }
};
>>>>>>> 6edabe5c8f0845f29f6c8e66a9e2024308805ed4
