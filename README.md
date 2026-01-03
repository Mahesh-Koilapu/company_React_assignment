# Lumina Store - E-Commerce Product Listing

A responsive e-commerce product listing page built with React.js, featuring real-time filtering, sorting, and API integration.

## 🚀 Live Demo

[View Live Site](https://lumina-store.netlify.app)

## 📋 Features

- **Responsive Design**: Fully responsive layout for desktop, tablet, and mobile devices
- **Product Filtering**: Filter products by category and price range
- **Product Sorting**: Sort by featured, price (low/high), rating, or name
- **Load More Pagination**: Progressive loading of products
- **API Integration**: Fetches real product data from FakeStore API
- **SEO Optimized**: Proper meta tags, schema markup, and semantic HTML
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## 🛠️ Technologies Used

- **React.js 18** - Frontend framework
- **Pure CSS** - Styling (no CSS frameworks)
- **FakeStore API** - Product data
- **Create React App** - Build tooling

## 📁 Project Structure

```
lumina-store/
├── public/
│   ├── index.html          # HTML template with SEO meta tags
│   ├── manifest.json       # PWA manifest
│   └── robots.txt          # Search engine directives
├── src/
│   ├── components/
│   │   ├── Header/         # Navigation header
│   │   ├── Filters/        # Category, price, sort filters
│   │   ├── ProductCard/    # Individual product card
│   │   ├── ProductGrid/    # Product grid with load more
│   │   └── Footer/         # Site footer
│   ├── App.js              # Main application component
│   ├── App.css             # App-level styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles and CSS variables
├── package.json
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/lumina-store.git
   cd lumina-store
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

The build will be created in the `build/` folder.

## 🌐 Deployment

### Netlify Deployment

1. Push your code to GitHub
2. Connect your GitHub repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy!

## 📱 Responsive Breakpoints

- **Desktop**: > 900px
- **Tablet**: 600px - 900px
- **Mobile**: < 600px

## 🔍 SEO Features

- Descriptive page title and meta description
- Open Graph and Twitter Card meta tags
- Schema.org structured data (Organization, WebSite, Product)
- Semantic HTML with proper heading hierarchy (H1, H2)
- Image alt text for accessibility
- robots.txt for search engine guidance

## 📝 API Reference

This project uses the [FakeStore API](https://fakestoreapi.com):

- **Endpoint**: `https://fakestoreapi.com/products`
- **Method**: GET
- **Response**: Array of product objects with title, price, description, image, rating, and category

## 👤 Author

Your Name

## 📄 License

This project is licensed under the MIT License.
# company_React_assignment
