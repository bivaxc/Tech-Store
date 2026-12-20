"use client";
import { useEffect, useState } from "react";
import { FiMessageCircle, FiStar, FiUser } from "react-icons/fi";
import apiClient from "@/lib/api";
import toast from "react-hot-toast";

type Review = { id: string; reviewerName: string; rating: number; comment: string; createdAt: string };
const ReviewSection = ({ productId }: { productId: string }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const loadReviews = async () => {
    try { const response = await apiClient.get(`/api/reviews/${productId}`, { cache: "no-store" }); if (!response.ok) throw new Error(); setReviews(await response.json()); }
    catch { toast.error("Reviews could not be loaded"); } finally { setLoading(false); }
  };
  useEffect(() => { loadReviews(); }, [productId]);

  const submitReview = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (reviewerName.trim().length < 2 || comment.trim().length < 5) { toast.error("Enter your name and a comment of at least 5 characters"); return; }
    setSubmitting(true);
    try {
      const response = await apiClient.post(`/api/reviews/${productId}`, { reviewerName: reviewerName.trim(), rating, comment: comment.trim() });
      const data = await response.json(); if (!response.ok) throw new Error(data?.error || "Review could not be submitted");
      setReviews((current) => [data, ...current]); setReviewerName(""); setComment(""); setRating(5); setIsOpen(false); toast.success("Thank you for your review");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Review could not be submitted"); } finally { setSubmitting(false); }
  };

  const average = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
  const distribution = [5,4,3,2,1].map((star) => ({ star, count: reviews.filter((review) => review.rating === star).length }));

  return (
    <section id="reviews" className="mt-14 scroll-mt-28 border-t border-slate-200 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Customer feedback</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Ratings & reviews</h2><p className="mt-1 text-sm text-slate-500">Feedback from people who have used this product.</p></div><button type="button" onClick={() => setIsOpen((open) => !open)} className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800"><FiMessageCircle /> {isOpen ? "Close form" : "Write a review"}</button></div>
      <div className="mt-7 grid gap-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:grid-cols-[180px_1fr] sm:items-center sm:p-6">
        <div className="text-center sm:border-r sm:border-slate-200 sm:pr-6"><p className="text-5xl font-black tracking-tight text-slate-950">{reviews.length ? average.toFixed(1) : "–"}</p><div className="mt-2 flex justify-center gap-1 text-amber-500">{[1,2,3,4,5].map((star) => <FiStar key={star} className="h-4 w-4" fill={star <= Math.round(average) ? "currentColor" : "none"} />)}</div><p className="mt-2 text-xs text-slate-500">{reviews.length} {reviews.length === 1 ? "review" : "reviews"}</p></div>
        <div className="space-y-2">{distribution.map(({star,count}) => <div key={star} className="flex items-center gap-3 text-xs"><span className="w-10 shrink-0 text-slate-500">{star} star</span><div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-amber-400" style={{width: reviews.length ? `${count / reviews.length * 100}%` : "0%"}} /></div><span className="w-5 text-right text-slate-400">{count}</span></div>)}</div>
      </div>
      {isOpen && <form onSubmit={submitReview} className="mt-6 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6"><h3 className="text-lg font-bold text-slate-900">Share your experience</h3><p className="mt-1 text-xs text-slate-500">Your feedback helps other customers make informed decisions.</p><label className="mt-5 block text-xs font-semibold text-slate-700" htmlFor="reviewer-name">Your name</label><input id="reviewer-name" value={reviewerName} onChange={(event) => setReviewerName(event.target.value)} maxLength={80} required className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:bg-white" placeholder="Enter your name" /><span className="mt-5 block text-xs font-semibold text-slate-700">Your rating</span><div className="mt-2 flex gap-2" role="radiogroup" aria-label="Star rating">{[1,2,3,4,5].map((value) => <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} stars`} onClick={() => setRating(value)} className={`rounded-lg p-1 ${value <= rating ? "text-amber-500" : "text-slate-300"}`}><FiStar className="h-8 w-8" fill={value <= rating ? "currentColor" : "none"} /></button>)}<span className="self-center pl-2 text-xs font-semibold text-slate-500">{rating} out of 5</span></div><label className="mt-5 block text-xs font-semibold text-slate-700" htmlFor="review-comment">Your comment</label><textarea id="review-comment" value={comment} onChange={(event) => setComment(event.target.value)} minLength={5} maxLength={1500} rows={4} required className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:bg-white" placeholder="Tell us about your experience..." /><div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="text-[11px] text-slate-400">Maximum 1,500 characters.</p><button type="submit" disabled={submitting} className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50">{submitting ? "Submitting..." : "Publish review"}</button></div></form>}
      <div className="mt-7"><div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-bold text-slate-900">Customer comments</h3><span className="text-xs text-slate-400">Most recent first</span></div>{loading ? <div className="rounded-xl border border-slate-100 p-6 text-sm text-slate-400">Loading customer feedback...</div> : reviews.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center"><FiMessageCircle className="mx-auto h-7 w-7 text-slate-300" /><p className="mt-3 text-sm font-semibold text-slate-700">No reviews yet</p><p className="mt-1 text-xs text-slate-500">Be the first to share your experience.</p></div> : <div className="grid gap-3 sm:grid-cols-2">{reviews.map((review) => <article key={review.id} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex items-start justify-between gap-3"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><FiUser /></span><div><h4 className="text-sm font-bold text-slate-900">{review.reviewerName}</h4><time className="text-[11px] text-slate-400" dateTime={review.createdAt}>{new Date(review.createdAt).toLocaleDateString()}</time></div></div><span className="rounded-lg bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">{review.rating}/5</span></div><div className="mt-3 flex gap-0.5 text-amber-500">{[1,2,3,4,5].map((value) => <FiStar key={value} className="h-3.5 w-3.5" fill={value <= review.rating ? "currentColor" : "none"} />)}</div><p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{review.comment}</p></article>)}</div>}</div>
    </section>
  );
};
export default ReviewSection;
