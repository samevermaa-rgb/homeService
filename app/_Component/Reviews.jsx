"use client";

export default function Reviews() {
  const reviews = [
    {
      name: "Rahul Sharma",
      service: "Plumbing",
      rating: 5,
      comment: "Quick and professional service. Highly recommended!",
    },
    {
      name: "Priya Verma",
      service: "Home Cleaning",
      rating: 4,
      comment: "Very neat work and friendly staff.",
    },
    {
      name: "Amit Kumar",
      service: "Electrician",
      rating: 5,
      comment: "Solved my issue in minutes. Great experience!",
    },
  ];

  return (
    <section className="reviews">
      <h2>What Our Customers Say</h2>

      <div className="review-container">
        {reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <h3>{review.name}</h3>
            <p className="service">{review.service}</p>

            <div className="stars">
              {"⭐".repeat(review.rating)}
            </div>

            <p className="comment">"{review.comment}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}