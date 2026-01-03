import React, { useState, useEffect, useCallback, useMemo } from "react";
import Header from "./components/Header/Header";
import Filters from "./components/Filters/Filters";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import Footer from "./components/Footer/Footer";
import "./App.css";

const API_URL = "https://fakestoreapi.com/products";
const PRODUCTS_PER_PAGE = 6;

function App() {
  // State management
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [displayCount, setDisplayCount] = useState(PRODUCTS_PER_PAGE);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState({
    min: 0,
    max: 450,
    current: 450,
  });
  const [sortBy, setSortBy] = useState("featured");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setAllProducts(data);

        // Calculate max price for price range filter
        const maxPrice = Math.ceil(Math.max(...data.map((p) => p.price)));
        setPriceRange((prev) => ({
          ...prev,
          max: maxPrice,
          current: maxPrice,
        }));
      } catch (err) {
        setError(err.message);
        console.error("Error fetching products:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Filter by price range
    result = result.filter((product) => product.price <= priceRange.current);

    // Sort products
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      case "name":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        // Featured - keep original order
        break;
    }

    return result;
  }, [allProducts, selectedCategory, priceRange.current, sortBy]);

  // Paginated products for display
  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, displayCount);
  }, [filteredProducts, displayCount]);

  // Check if there are more products to load
  const hasMore = displayCount < filteredProducts.length;

  // Event handlers
  const handleCategoryChange = useCallback((category) => {
    setSelectedCategory(category);
    setDisplayCount(PRODUCTS_PER_PAGE);
  }, []);

  const handlePriceChange = useCallback((price) => {
    setPriceRange((prev) => ({ ...prev, current: price }));
    setDisplayCount(PRODUCTS_PER_PAGE);
  }, []);

  const handleSortChange = useCallback((sort) => {
    setSortBy(sort);
  }, []);

  const handleLoadMore = useCallback(() => {
    setDisplayCount((prev) => prev + PRODUCTS_PER_PAGE);
  }, []);

  const toggleMobileFilters = useCallback(() => {
    setIsMobileFiltersOpen((prev) => !prev);
  }, []);

  const closeMobileFilters = useCallback(() => {
    setIsMobileFiltersOpen(false);
  }, []);

  // Get unique categories from products
  const categories = useMemo(() => {
    return [...new Set(allProducts.map((p) => p.category))];
  }, [allProducts]);

  if (error) {
    return (
      <div className="app">
        <Header />
        <main className="main container">
          <div className="error-message">
            <h2>Oops! Something went wrong</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>Try Again</button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app">
      <Header />

      <main className="main" id="main-content">
        <div className="main__container container">
          {/* Page Header */}
          <div className="page-header">
            <h1 className="page-header__title">Discover Our Products</h1>
            <p className="page-header__description">
              Browse our latest collection of premium goods designed for the
              modern lifestyle.
            </p>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            className="mobile-filter-toggle"
            onClick={toggleMobileFilters}
            aria-label="Open filters"
          >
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
          </button>

          {/* Content Area */}
          <div className="content">
            <Filters
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
              priceRange={priceRange}
              onPriceChange={handlePriceChange}
              sortBy={sortBy}
              onSortChange={handleSortChange}
              isMobileFiltersOpen={isMobileFiltersOpen}
              onCloseMobileFilters={closeMobileFilters}
            />

            <ProductGrid
              products={displayedProducts}
              onLoadMore={handleLoadMore}
              hasMore={hasMore}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
