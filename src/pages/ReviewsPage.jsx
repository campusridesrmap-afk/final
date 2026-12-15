import { Star, LogIn, MessageSquare } from "lucide-react";

function formatReviewDate(value) {
  if (!value) return "";
  try {
    return new Date(value).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function ReviewsPage({
  appReviews = [],
  myAppReview = null,
  user = null,
  onOpenReview,
  onNavigateAuth,
}) {
  const avgRating =
    appReviews.length > 0
      ? (
          appReviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
          appReviews.length
        ).toFixed(1)
      : null;

  return (
    <div className="reviews-page">
      <div className="trips-header-row">
        <div>
          <span className="eyebrow">COMMUNITY FEEDBACK</span>
          <h1>CampusRide Reviews</h1>
          <p>See what SRM University-AP students say about CampusRide.</p>
        </div>

        {user ? (
          <button
            type="button"
            className="button button-primary"
            onClick={onOpenReview}
          >
            <Star size={16} fill={myAppReview ? "currentColor" : "none"} />
            <span>
              {myAppReview ? `Edit Your Review (${myAppReview.rating}★)` : "Rate the App"}
            </span>
          </button>
        ) : (
          <button
            type="button"
            className="button button-outline"
            onClick={onNavigateAuth}
          >
            <LogIn size={15} />
            <span>Log in to Rate</span>
          </button>
        )}
      </div>

      {/* Overall Rating Summary Card */}
      <div className="reviews-summary-card">
        <div className="reviews-summary-score">
          <Star size={26} color="#f59e0b" fill="#f59e0b" />
          <strong>{avgRating || "—"}</strong>
          <span>/ 5</span>
        </div>
        <div className="reviews-summary-meta">
          <strong>
            {appReviews.length}{" "}
            {appReviews.length === 1 ? "Student Review" : "Student Reviews"}
          </strong>
          <small>
            {user
              ? myAppReview
                ? `You rated CampusRide ${myAppReview.rating}★`
                : "Tap 'Rate the App' above to share your feedback"
              : "Log in with your SRM-AP account to submit a rating"}
          </small>
        </div>
      </div>

      {/* Reviews List */}
      {appReviews.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <MessageSquare size={28} />
          </div>
          <h3>No reviews yet</h3>
          <p>Be the first SRM-AP student to rate CampusRide!</p>
          {user && (
            <button
              type="button"
              className="button button-primary"
              onClick={onOpenReview}
              style={{ marginTop: "12px" }}
            >
              <Star size={15} />
              <span>Rate the App</span>
            </button>
          )}
        </div>
      ) : (
        <div className="app-reviews-grid">
          {appReviews.map((rev) => {
            const isMine = user?.id && rev.user_id === user.id;
            return (
              <article
                key={rev.id || rev.user_id}
                className={`app-review-card ${isMine ? "is-mine" : ""}`}
              >
                <div className="app-review-card-top">
                  <div className="app-review-author-wrap">
                    <strong className="app-review-author">
                      {rev.user_name || "SRM Student"}
                    </strong>
                    {isMine && <span className="app-review-mine-badge">You</span>}
                  </div>
                  <span
                    className="app-review-stars-inline"
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        size={14}
                        color={n <= rev.rating ? "#f59e0b" : "var(--border)"}
                        fill={n <= rev.rating ? "#f59e0b" : "none"}
                      />
                    ))}
                  </span>
                </div>

                {rev.comment ? (
                  <p className="app-review-comment">"{rev.comment}"</p>
                ) : (
                  <p className="app-review-comment muted">
                    Rated {rev.rating} out of 5 stars
                  </p>
                )}

                {(rev.updated_at || rev.created_at) && (
                  <span className="app-review-date">
                    {formatReviewDate(rev.updated_at || rev.created_at)}
                  </span>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
