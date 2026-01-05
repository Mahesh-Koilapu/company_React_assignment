import React, { useState, useCallback, useMemo, useEffect } from "react";
import Filters from "../components/Filters/Filters";
import ProductGrid from "../components/ProductGrid/ProductGrid";

const PRODUCTS_PER_PAGE = 6;
const API_URL = "https://fakestoreapi.com/products";

// Sort options to match Filters.js
const SORT_OPTIONS = {
  featured: (a, b) => 0,
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating.rate - a.rating.rate,
  name: (a, b) => a.title.localeCompare(b.title),
};

const Home = () => {
  const [displayCount, setDisplayCount] = useState(PRODUCTS_PER_PAGE);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000, current: 1000 });
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleLoadMore = useCallback(() => {
    setDisplayCount((prev) => prev + PRODUCTS_PER_PAGE);
  }, []);

  const toggleMobileFilters = useCallback(() => {
    setIsMobileFiltersOpen((prev) => !prev);
  }, []);

  const closeMobileFilters = useCallback(() => {
    setIsMobileFiltersOpen(false);
  }, []);

  const categories = useMemo(() => {
    return ['all', ...Array.from(new Set(allProducts.map((p) => p.category)))];
  }, [allProducts]);

  const displayedProducts = useMemo(() => {
    let filtered = allProducts;
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }
    filtered = filtered.filter((p) => p.price <= priceRange.current);
    if (sortBy && SORT_OPTIONS[sortBy]) {
      filtered = [...filtered].sort(SORT_OPTIONS[sortBy]);
    }
    return filtered.slice(0, displayCount);
  }, [allProducts, selectedCategory, priceRange, sortBy, displayCount]);

  const hasMore = displayCount < allProducts.length;

  const handleCategoryChange = (cat) => setSelectedCategory(cat);
  const handlePriceChange = (range) => setPriceRange((prev) => ({ ...prev, current: range }));
  const handleSortChange = (sort) => setSortBy(sort);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setAllProducts(data || []);
        setError(null);
        // Optionally, set priceRange.max to max product price
        if (data && data.length > 0) {
          const maxPrice = Math.max(...data.map(p => p.price));
          setPriceRange(pr => ({ ...pr, max: Math.ceil(maxPrice), current: Math.ceil(maxPrice) }));
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
        setAllProducts([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (error) {
    return (
      <main className="main" id="main-content">
        <div className="main__container container" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2 style={{ color: '#e74c3c', marginBottom: '20px' }}>Error</h2>
          <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="main" id="main-content">
      <div className="main__container container">
        <div className="page-header">
          <h1 className="page-header__title">Discover Our Products</h1>
          <p className="page-header__description">
            Browse our latest collection of premium goods designed for the
            modern lifestyle.
          </p>
        </div>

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
  );
};

export default Home;
