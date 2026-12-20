const express = require("express");
const router = express.Router();
const { getProductReviews, createProductReview } = require("../controllers/productReviews");

router.get("/:productId", getProductReviews);
router.post("/:productId", createProductReview);

module.exports = router;
