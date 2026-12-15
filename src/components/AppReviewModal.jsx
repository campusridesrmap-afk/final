import { useEffect, useState } from "react";
import { Star, X, Loader2, AlertTriangle, Trash2 } from "lucide-react";
import { supabase } from "../lib/supabase";

const RATING_LABELS = {
  1: "Needs improvement",
  2: "Fair",
  3: "Good",
  4: "Great experience",
  5: "Loved CampusRide!",
};

export default function AppReviewModal({
  isOpen,
  user,
  profile,
  existingReview = null,
  onClose,
  onSaved,
  onDeleted,
}) {
  const [rating, setRating] = useState(existingReview?.rating || 5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState(existingReview?.comment || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setRating(existingReview?.rating || 5);
      setHoveredRating(0);
      setComment(existingReview?.comment || "");
      setError("");
    }
  }, [isOpen, existingReview]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !busy) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, busy, onClose]);

  if (!isOpen || !user) return null;

  const activeStar = hoveredRating || rating;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!rating || rating < 1 || rating > 5) {
      setError("Please select a star rating from 1 to 5.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const reviewerName =
        profile?.full_name?.trim() ||
        user?.user_metadata?.full_name?.trim() ||
        "SRM Student";

      const { data, error: upsertError } = await supabase
        .from("app_reviews")
        .upsert(
          {
            user_id: user.id,
            user_name: reviewerName,
            rating,
            comment: comment.trim(),
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id" }
        )
        .select("*")
        .single();

      if (upsertError) throw upsertError;
      onSaved?.(data);
    } catch (err) {
      setError(err?.message || "Could not save your review. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    if (!existingReview) return;
    setBusy(true);
    setError("");
    try {
      const { error: deleteError } = await supabase
        .from("app_reviews")
        .delete()
        .eq("user_id", user.id);

      if (deleteError) throw deleteError;
      onDeleted?.(user.id);
    } catch (err) {
      setError(err?.message || "Could not delete your review. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="modal-overlay"
      style={{ zIndex: 1200 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-review-modal-title"
    >
      <div className="ride-action-modal-card app-review-modal-card">
        <div className="onboarding-header">
          <div
            className="onboarding-icon-box"
            style={{ background: "rgba(245, 158, 11, 0.14)" }}
          >
            <Star size={24} color="#f59e0b" fill="#f59e0b" />
          </div>
          <div>
            <h3 id="app-review-modal-title">
              {existingReview ? "Update Your App Review" : "Rate CampusRide"}
            </h3>
            <p>
              Share your experience with CampusRide.
            </p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            disabled={busy}
            aria-label="Close review dialog"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="app-review-stars-wrap">
            <div className="app-review-stars" role="radiogroup" aria-label="App rating">
              {[1, 2, 3, 4, 5].map((starValue) => {
                const isActive = starValue <= activeStar;
                return (
                  <button
                    key={starValue}
                    type="button"
                    className={`app-review-star-btn ${isActive ? "active" : ""}`}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoveredRating(starValue)}
                    onMouseLeave={() => setHoveredRating(0)}
                    disabled={busy}
                    aria-label={`${starValue} star${starValue > 1 ? "s" : ""}`}
                    aria-checked={rating === starValue}
                    role="radio"
                  >
                    <Star
                      size={30}
                      color={isActive ? "#f59e0b" : "var(--muted)"}
                      fill={isActive ? "#f59e0b" : "none"}
                    />
                  </button>
                );
              })}
            </div>
            <span className="app-review-rating-label">
              {RATING_LABELS[activeStar] || "Select rating"}
            </span>
          </div>

          <div className="app-review-field">
            <label htmlFor="app-review-comment">
              Your feedback <span className="optional-hint">(optional)</span>
            </label>
            <textarea
              id="app-review-comment"
              rows={3}
              maxLength={300}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What do you like or what can we improve?"
              disabled={busy}
            />
            <div className="app-review-char-count">{comment.length}/300</div>
          </div>

          {error && (
            <div className="notice notice-error" role="alert" style={{ marginBottom: "14px" }}>
              <AlertTriangle size={15} />
              <span>{error}</span>
            </div>
          )}

          <div className="ride-action-modal-actions app-review-actions">
            {existingReview && (
              <button
                type="button"
                className="button button-outline danger-outline"
                onClick={handleDelete}
                disabled={busy}
                style={{ marginRight: "auto" }}
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            )}
            <button
              type="button"
              className="button button-outline"
              onClick={onClose}
              disabled={busy}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="button button-primary"
              disabled={busy}
            >
              {busy && <Loader2 size={15} className="animate-spin" />}
              <span>
                {busy
                  ? "Saving..."
                  : existingReview
                  ? "Update Review"
                  : "Submit Review"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
