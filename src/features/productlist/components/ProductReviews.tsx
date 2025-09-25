import React, { useState } from "react";
interface Review {
  id?: number;
  user?: string;
  reviewer_name?: string;
  comment?: string;
  rating?: number;
  created_at?: string;
  lastSeenWorking?: boolean;
}

interface Props {
  reviews: Review[];
  newReview: { user: string; comment: string; rating: number; lastSeenWorking: boolean };
  setNewReview: (n: any) => void;
  onSubmitReview: () => void;
  loading: boolean;
}

const ProductReviews: React.FC<Props> = ({
  reviews,
  newReview,
  setNewReview,
  onSubmitReview,
  loading,
}) => {
  const [visibleCount, setVisibleCount] = useState(6);
  const [errors, setErrors] = useState<{ comment?: string; rating?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const wordCount = newReview.comment.trim().split(/\s+/).filter(Boolean).length;
  const isOverLimit = wordCount > 200;
  const isSubmitDisabled = !newReview.comment.trim() || isOverLimit || newReview.rating <= 0;

  const handleReviewSubmit = async () => {
    let newErrors: typeof errors = {};

    if (!newReview.comment.trim()) {
      newErrors.comment = "Comment is required.";
    } else if (isOverLimit) {
      newErrors.comment = "Comment cannot exceed 200 words.";
    }

    if (newReview.rating <= 0) {
      newErrors.rating = "Please select a rating.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        setIsSubmitting(true);
        await onSubmitReview();
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold">Ratings & Reviews</h3>
      <p className="text-green-600 text-sm mt-1">
        ★★★★☆ 4.5 from {reviews.length} reviews
      </p>

      {/* Review Form */}
      <div className="border p-4 rounded-md mt-4 bg-gray-50 space-y-2">
        <h4 className="font-semibold text-sm">Write a Review</h4>
        <textarea
          placeholder="Share your experience..."
          value={newReview.comment}
          onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
          className="w-full border px-3 py-2 rounded text-sm resize-none"
          rows={3}
        />

        {/* Live Word Counter */}
        <p className={`text-xs ${isOverLimit ? "text-red-500" : "text-gray-500"}`}>
          {wordCount}/200 words
        </p>

        {errors.comment && <p className="text-red-500 text-xs">{errors.comment}</p>}

        {/* Rating Stars */}
        <div className="flex items-center gap-1 text-yellow-500 text-lg">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setNewReview({ ...newReview, rating: star })}
              className={newReview.rating >= star ? "text-yellow-500" : "text-gray-300"}
            >
              ★
            </button>
          ))}
        </div>
        {errors.rating && <p className="text-red-500 text-xs">{errors.rating}</p>}

        {/* Last Seen Working Checkbox */}
        <label className="text-sm flex items-center gap-2">
          <input
            type="checkbox"
            checked={newReview.lastSeenWorking}
            onChange={(e) =>
              setNewReview({ ...newReview, lastSeenWorking: e.target.checked })
            }
          />
          Mark as "Last Seen Working"
        </label>

        {/* Submit Button */}
        <button
          onClick={handleReviewSubmit}
          disabled={isSubmitDisabled || isSubmitting}
          className={`px-4 py-2 rounded-md text-sm ${isSubmitDisabled || isSubmitting
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 text-white"
            }`}
        >
          {isSubmitting ? "Submitting..." : "Submit Review"}
        </button>

      </div>

      {/* Review List */}
      <div className="mt-6 space-y-4">
        {loading ? (
          <div className="animate-pulse space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-gray-200 rounded"></div>
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-gray-500">No reviews yet.</p>
        ) : (
          reviews.slice(0, visibleCount).map((r) => (
            <div key={r.id} className="border-t pt-4">
              <div className="flex justify-between items-center">
                <p className="font-semibold text-sm">
                  {r.reviewer_name || r.user || "Anonymous"}
                </p>
                <p className="text-yellow-500 text-sm">★ {r.rating}</p>
              </div>
              <p className="text-sm text-gray-700 mt-1 break-words whitespace-pre-wrap">
                {r.comment}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {r.created_at ? new Date(r.created_at).toLocaleDateString() : ""}
              </p>
              {r.lastSeenWorking && (
                <span className="inline-block mt-1 text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                  ✅ Last Seen Working
                </span>
              )}
            </div>
          ))
        )}
      </div>

      {/* View More Button */}
      {visibleCount < reviews.length && (
        <div className="mt-4 text-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm"
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductReviews;

