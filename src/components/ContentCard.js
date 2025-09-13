import React from "react";

export default function ContentCard({ item }) {
  const user = item.creator || "Unknown";
  const title = item.title || "Untitled";

  // determine pricing label from API (0=Paid, 1=Free, 2=View Only)
  let pricingLabel = "Free";
  if (item.pricingOption === 0) pricingLabel = "Paid";
  if (item.pricingOption === 1) pricingLabel = "Free";
  if (item.pricingOption === 2) pricingLabel = "View Only";

  return (
    <article className="card">
      <div className="card-media">
        <img
          src={
            item.imagePath ||
            "https://via.placeholder.com/400x300?text=No+Image"
          }
          alt={title}
        />
      </div>
      <div className="card-body">
        <div className="card-detail">
        <div className="card-user">{user}</div>
        <div className="card-title">{title}</div>
        </div>
        <div className="card-price">
        <div className="card-pricing">
          {pricingLabel}
          {pricingLabel === "Paid" && item.price ? ` — $${item.price}` : ""}
          </div>
        </div>
      </div>
    </article>
  );
}
