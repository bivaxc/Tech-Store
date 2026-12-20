const express = require("express");
const prisma = require("../utills/db");

const getProductReviews = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const product = await prisma.product.findUnique({ where: { id: productId }, select: { id: true } });
    if (!product) return res.status(404).json({ error: "Product not found" });

    const reviews = await prisma.productReview.findMany({
      where: { productId },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return res.json(reviews);
  } catch (error) {
    return next(error);
  }
};

const createProductReview = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const reviewerName = typeof req.body.reviewerName === "string" ? req.body.reviewerName.trim() : "";
    const comment = typeof req.body.comment === "string" ? req.body.comment.trim() : "";
    const rating = Number(req.body.rating);

    if (reviewerName.length < 2 || reviewerName.length > 80) {
      return res.status(400).json({ error: "Enter a name between 2 and 80 characters." });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Rating must be between 1 and 5 stars." });
    }
    if (comment.length < 5 || comment.length > 1500) {
      return res.status(400).json({ error: "Comment must be between 5 and 1,500 characters." });
    }

    const product = await prisma.product.findUnique({ where: { id: productId }, select: { id: true } });
    if (!product) return res.status(404).json({ error: "Product not found" });

    const review = await prisma.productReview.create({
      data: { productId, reviewerName, rating, comment },
    });
    return res.status(201).json(review);
  } catch (error) {
    return next(error);
  }
};

module.exports = { getProductReviews, createProductReview };
