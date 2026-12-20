"use client";

import { useEffect, useState } from "react";
import { FiMessageCircle, FiStar } from "react-icons/fi";
import apiClient from "@/lib/api";
import toast from "react-hot-toast";

type Review = {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

const ReviewSection = ({ productId }: { productId: string }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const loadReviews = async () => {
    try {
      const response = await apiClient.get(`/api/reviews/${productId}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load reviews");
      setReviews(await response.json());
    } catch {
      toast.error("Reviews could not be loaded");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, [productId]);

  const submitReview = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (reviewerName.trim().length < 2 || comment.trim().length < 5) {
      toast.error("Please enter your name and a comment of at least 5 characters");
      return;
    }

    setSubmitting(true);
    try {
      const response = await apiClient.post(`/api/reviews/${productId}`, {
        reviewerName: reviewerName.trim(),
        rating,
        comment: comment.trim(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Review could not be submitted");
      setReviews((current) => [data, ...current]);
      setReviewerName("");
      setComment("");
      setRating(5);
      setIsOpen(false);
      toast.success("Thank you for your review");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Review could not be submitted");
    } finally {
      setSubmitting(false);
    }
  };

  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  return (
    <section id="reviews" className="mt-12 scroll-mt-28 rounded-2xl border border-emerald-100 bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Customer feedback</p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900">Product reviews</h2>
          <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
            <span className="flex items-center gap-1 text-amber-500"><FiStar className="fill-current" /> {reviews.length ? average.toFixed(1) : "No ratings yet"}</span>
            <span>({reviews.length} {reviews.length === 1 ? "review" : "reviews"})</span>
          </div>
        </div>
        <button type="button" onClick={() => setIsOpen((open) => !open)} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700">
          <FiMessageCircle /> {isOpen ? "Close review" : "Write a review"}
        </button>
      </div>

      {isOpen && (
        <form onSubmit={submitReview} className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
          <h3 className="text-sm font-bold text-slate-900">Share your experience</h3>
          <label className="mt-4 block text-xs font-semibold text-slate-700" htmlFor="reviewer-name">Your name</label>
          <input id="reviewer-name" value={reviewerName} onChange={(event) => setReviewerName(event.target.value)} maxLength={80} required className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400" placeholder="Enter your name" />
          <span className="mt-4 block text-xs font-semibold text-slate-700">Your rating</span>
          <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Star rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} stars`} onClick={() => setRating(value)} className={`rounded-md p-1 transition hover:scale-110 ${value <= rating ? "text-amber-500" : "text-slate-300"}`}>
                <FiStar className="h-7 w-7" fill={value <= rating ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
          <label className="mt-4 block text-xs font-semibold text-slate-700" htmlFor="review-comment">Your comment</label>
          <textarea id="review-comment" value={comment} onChange={(event) => setComment(event.target.value)} minLength={5} maxLength={1500} rows={4} required className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400" placeholder="What did you think about this product?" />
          <button type="submit" disabled={submitting} className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50">{submitting ? "Submitting..." : "Submit review"}</button>
          <p className="mt-2 text-[11px] text-slate-500">Reviews are public. Please do not include private information.</p>
        </form>
      )}

      <div className="mt-6 divide-y divide-slate-100">
        {loading ? (
          <p className="py-5 text-sm text-slate-500">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="py-5 text-sm text-slate-500">No reviews yet. Be the first to share your experience.</p>
        ) : reviews.map((review) => (
          <article key={review.id} className="py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">{review.reviewerName}</h3>
              <time className="text-xs text-slate-400" dateTime={review.createdAt}>{new Date(review.createdAt).toLocaleDateString()}</time>
            </div>
            <div className="mt-1 flex gap-0.5 text-amber-500">
              {[1, 2, 3, 4, 5].map((value) => <FiStar key={value} className="h-4 w-4" fill={value <= review.rating ? "currentColor" : "none"} />)}
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">{review.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ReviewSection;
