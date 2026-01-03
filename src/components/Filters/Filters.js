import React from "react";
import "./Filters.css";

const Filters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  sortBy,
  onSortChange,
  isMobileFiltersOpen,
  onCloseMobileFilters,
}) => {
  const categoryOptions = [
    { id: "all", label: "All Products" },
    { id: "men's clothing", label: "Bags" },
    { id: "jewelery", label: "Accessories" },
    { id: "women's clothing", label: "Footwear" },
  ];

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "name", label: "Name A-Z" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileFiltersOpen && (
        <div
          className="filters__overlay"
          onClick={onCloseMobileFilters}
          aria-hidden="true"
        ></div>
      )}

      <aside
        className={`filters ${isMobileFiltersOpen ? "filters--open" : ""}`}
        role="complementary"
        aria-label="Product filters"
      >
        <div className="filters__header">
          <h2 className="filters__title">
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
              <line x1="4" y1="21" x2="4" y2="14"></line>
              <line x1="4" y1="10" x2="4" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12" y2="3"></line>
              <line x1="20" y1="21" x2="20" y2="16"></line>
              <line x1="20" y1="12" x2="20" y2="3"></line>
              <line x1="1" y1="14" x2="7" y2="14"></line>
              <line x1="9" y1="8" x2="15" y2="8"></line>
              <line x1="17" y1="16" x2="23" y2="16"></line>
            </svg>
            Filters
          </h2>
          <button
            className="filters__close-btn"
            onClick={onCloseMobileFilters}
            aria-label="Close filters"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Category Filter */}
        <div className="filters__section">
          <fieldset className="filters__fieldset">
            <legend className="sr-only">Filter by category</legend>
            <ul className="filters__category-list">
              {categoryOptions.map((category) => (
                <li key={category.id} className="filters__category-item">
                  <label className="filters__radio-label">
                    <input
                      type="radio"
                      name="category"
                      value={category.id}
                      checked={selectedCategory === category.id}
                      onChange={(e) => onCategoryChange(e.target.value)}
                      className="filters__radio-input"
                    />
                    <span className="filters__radio-custom"></span>
                    <span className="filters__radio-text">
                      {category.label}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        </div>

        {/* Price Range Filter */}
        <div className="filters__section">
          <h3 className="filters__section-title">Price Range</h3>
          <div className="filters__price-labels">
            <span className="filters__price-label">${priceRange.min}</span>
            <span className="filters__price-label">${priceRange.max}</span>
          </div>
          <div className="filters__range-container">
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange.current}
              onChange={(e) => onPriceChange(Number(e.target.value))}
              className="filters__range-input"
              aria-label="Maximum price"
            />
            <div
              className="filters__range-track"
              style={{ width: `${(priceRange.current / 1000) * 100}%` }}
            ></div>
          </div>
          <div className="filters__price-values">
            <span>$0</span>
            <span>$1000+</span>
          </div>
        </div>

        {/* Sort By */}
        <div className="filters__section">
          <h3 className="filters__section-title">Sort By</h3>
          <div className="filters__select-wrapper">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="filters__select"
              aria-label="Sort products by"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <svg
              className="filters__select-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>

        {/* Apply Button (Mobile) */}
        <button className="filters__apply-btn" onClick={onCloseMobileFilters}>
          Apply Filters
        </button>
      </aside>
    </>
  );
};

export default Filters;
