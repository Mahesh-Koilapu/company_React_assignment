import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductGrid.css";

const ProductGrid = ({ products, onLoadMore, hasMore, isLoading }) => {
  if (isLoading && products.length === 0) {
    return (
      <div className="product-grid__loading">
        <div
          className="product-grid__spinner"
          aria-label="Loading products"
        ></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="product-grid__empty">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="M21 21l-4.35-4.35"></path>
        </svg>
        <p>No products found matching your criteria.</p>
        <p className="product-grid__empty-hint">
          Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <section className="product-grid" aria-label="Product listing">
      <div className="product-grid__items" role="list">
        {products.map((product, index) => (
          <div key={product.id} className="product-grid__item" role="listitem">
            <ProductCard product={product} index={index} />
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="product-grid__load-more">
          <button
            className="product-grid__load-more-btn"
            onClick={onLoadMore}
            disabled={isLoading}
            aria-label="Load more products"
          >
            {isLoading ? (
              <>
                <span
                  className="product-grid__btn-spinner"
                  aria-hidden="true"
                ></span>
                Loading...
              </>
            ) : (
              "Load More Products"
            )}
          </button>
        </div>
      )}
    </section>
  );
};

export default ProductGrid;
