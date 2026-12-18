import { Star, LogIn } from "lucide-react";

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
          <h1>
            Reviews
            {avgRating && (
              <span className="reviews-inline-avg">
                <Star size={16} color="#f59e0b" fill="#f59e0b" />
                <span>{avgRating}</span>
                <small>({appReviews.length})</small>
              </span>
            )}
          </h1>
          <p>Feedback from SRM-AP students.</p>
        </div>

        {user ? (
          <button
            type="button"
            className="button button-primary"
            onClick={onOpenReview}
          >
            <Star size={15} fill={myAppReview ? "currentColor" : "none"} />
            <span>
              {myAppReview ? `Edit Review (${myAppReview.rating}★)` : "Rate CampusRide"}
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

      {appReviews.length === 0 ? (
        <div className="empty-state">
          <h3>No reviews yet</h3>
          <p>Be the first to leave a rating.</p>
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
                  <p className="app-review-comment">{rev.comment}</p>
                ) : (
                  <p className="app-review-comment muted">Rated {rev.rating}/5</p>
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
