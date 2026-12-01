import React, { useEffect, useState } from "react";

function Stars({ rating = 5 }) {
  return (
    <div className="review-stars">
      {"★".repeat(Math.round(rating))}
      {"☆".repeat(5 - Math.round(rating))}
    </div>
  );
}

function GoogleReviews() {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchReviews = async () => {
      try {
        const response = await fetch(
          "/api/google-reviews",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch reviews");
        }

        const data = await response.json();

        setReviews(data.reviews || []);
        setRating(data.averageRating || 0);
        setTotalReviews(data.totalReviewCount || 0);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Google Reviews Error:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchReviews();

    return () => controller.abort();

  }, []);

  const nextReview = () => {
    setActiveReview((prev) =>
      (prev + 1) % reviews.length
    );
  };

  const previousReview = () => {
    setActiveReview((prev) =>
      (prev - 1 + reviews.length) % reviews.length
    );
  };

  if (loading) {
    return (
      <section className="google-reviews-section">
        <div className="review-loading">
          <span className="loading-spinner"></span>
          <p>Loading guest experiences...</p>
        </div>
      </section>
    );
  }

  if (!reviews.length) {
    return null;
  }

  const current = reviews[activeReview];

  return (
    <section className="google-reviews-section">

      <div className="reviews-container">

        <div className="reviews-heading">

          <span className="home-section-label">
            REAL GUEST EXPERIENCES
          </span>

          <h2>
            Memories Made at Brezora
          </h2>

          <p>
            Discover genuine experiences shared by
            our guests on Google.
          </p>

        </div>

        {/* GOOGLE RATING */}

        <div className="google-rating">

          <div className="google-logo">
            <span>G</span>oogle
          </div>

          <div className="rating-content">

            <div className="rating-number">
              {rating.toFixed(1)}
              <Stars rating={rating} />
            </div>

            <span>
              Based on {totalReviews} Google reviews
            </span>

          </div>

        </div>

        {/* REVIEW CARD */}

        <div className="reviews-slider">

          <button
            className="review-arrow"
            onClick={previousReview}
            aria-label="Previous review"
            disabled={reviews.length < 2}
          >
            &#10094;
          </button>

          <article
            className="review-card"
            key={current.reviewId || activeReview}
          >

            <div className="review-profile">

              <img
                className="review-avatar"
                src={
                  current.profilePhotoUrl ||
                  "/default-avatar.png"
                }
                alt={current.displayName}
              />

              <div className="review-user">

                <h3>
                  {current.displayName}
                </h3>

                <span>
                  {current.date}
                </span>

              </div>

              <span className="google-small">
                G
              </span>

            </div>

            <Stars rating={current.rating} />

            <p className="review-description">
              {current.text}
            </p>

            <div className="review-footer">

              <span>
                Google Review
              </span>

              {current.authorUrl && (
                <a
                  href={current.authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Profile ↗
                </a>
              )}

            </div>

          </article>

          <button
            className="review-arrow"
            onClick={nextReview}
            aria-label="Next review"
            disabled={reviews.length < 2}
          >
            &#10095;
          </button>

        </div>

        {/* DOTS */}

        <div className="review-dots">

          {reviews.map((review, index) => (
            <button
              key={review.reviewId || index}
              className={
                activeReview === index ? "active" : ""
              }
              onClick={() => setActiveReview(index)}
              aria-label={`Show review ${index + 1}`}
            />
          ))}

        </div>

        {/* GOOGLE BUTTON */}

        <a
          href="YOUR_GOOGLE_MAPS_REVIEWS_LINK"
          target="_blank"
          rel="noopener noreferrer"
          className="all-reviews-btn"
        >
          Explore All Google Reviews
          <span>↗</span>
        </a>

      </div>

    </section>
  );
}

export default GoogleReviews;