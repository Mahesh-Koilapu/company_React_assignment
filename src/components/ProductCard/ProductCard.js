import React, { useContext } from "react";
import "./ProductCard.css";
import { CartContext } from "../../App";

const ProductCard = ({ product, index }) => {
  const { title, price, description, image, rating, category } = product;

  // Determine badge type based on product index or rating
  const getBadge = () => {
    if (index === 0) return { type: "new", text: "New" };
    if (price < 20 || index === 3) return { type: "sale", text: "Sale" };
    return null;
  };

  const badge = getBadge();

  // Generate star rating
  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalfStar = rate % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <svg
            key={i}
            className="star star--filled"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <svg
            key={i}
            className="star star--half"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`half-${index}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#e0e0e0" />
              </linearGradient>
            </defs>
            <polygon
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              fill={`url(#half-${index})`}
            />
          </svg>
        );
      } else {
        stars.push(
          <svg
            key={i}
            className="star star--empty"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="#e0e0e0"
            aria-hidden="true"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      }
    }
    return stars;
  };

  // Calculate old price for sale items
  const oldPrice = badge?.type === "sale" ? (price * 1.4).toFixed(2) : null;

  // Truncate description
  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  // Generate SEO-friendly image alt text
  const imageAlt = `${title} - ${category} product image`;

  const { addToCart } = useContext(CartContext);

  return (
    <article
      className="product-card"
      itemScope
      itemType="https://schema.org/Product"
    >
      <div className="product-card__image-wrapper">
        {badge && (
          <span
            className={`product-card__badge product-card__badge--${badge.type}`}
          >
            {badge.text}
          </span>
        )}
        <img
          src={image}
          alt={imageAlt}
          className="product-card__image"
          loading="lazy"
          itemProp="image"
        />
        <div className="product-card__actions">
          <button className="product-card__action-btn" aria-label="Quick view">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
          <button className="product-card__action-btn" aria-label="Add to cart" onClick={() => addToCart(product)}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </button>
        </div>
      </div>

      <div className="product-card__content">
        <div className="product-card__header">
          <h3 className="product-card__title" itemProp="name">
            {truncateText(title, 24)}
          </h3>
          <div
            className="product-card__rating"
            itemProp="aggregateRating"
            itemScope
            itemType="https://schema.org/AggregateRating"
          >
            <span
              className="product-card__rating-stars"
              aria-label={`Rating: ${rating.rate} out of 5`}
            >
              {renderStars(rating.rate)}
            </span>
            <span className="product-card__rating-value" itemProp="ratingValue">
              {rating.rate}
            </span>
            <meta itemProp="reviewCount" content={rating.count} />
          </div>
        </div>

        <p className="product-card__description" itemProp="description">
          {truncateText(description, 45)}
        </p>

        <div className="product-card__footer">
          <div
            className="product-card__price"
            itemProp="offers"
            itemScope
            itemType="https://schema.org/Offer"
          >
            <span className="product-card__price-current" itemProp="price">
              ${price.toFixed(2)}
            </span>
            {oldPrice && (
              <span className="product-card__price-old">${oldPrice}</span>
            )}
            <meta itemProp="priceCurrency" content="USD" />
            <link itemProp="availability" href="https://schema.org/InStock" />
          </div>
          {index === 0 && (
            <span className="product-card__more-colors">MORE COLORS</span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
