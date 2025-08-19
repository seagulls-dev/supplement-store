# Supplement Store - AI Trial Task

A dual-interface web application for a supplement store, consisting of a customer-facing storefront and an administrative provider portal. Built with Next.js, TypeScript, TailwindCSS, and shadcn/ui components.

## Features

### Customer Storefront
- **Homepage**: Hero section with call-to-action buttons, best-selling products carousel, and expandable FAQ section
- **Products Page**: Grid layout with advanced filtering, searching, and sorting capabilities
  - Filter by category, price range, and best sellers
  - Search by product name and description
  - Sort by price (high/low), alphabetical order, and best sellers
- **Product Details**: Dynamic routing with comprehensive product information and add-to-cart functionality
- **Shopping Cart**: Cart management with add/remove items, clear cart, and order summary
- **Checkout**: Complete checkout process with shipping information form and order confirmation

### Provider Portal
- **Orders Management**: Paginated table with comprehensive order information
- **Advanced Filtering**: Filter by order status, date range, and search by order ID, customer name, or product name
- **Order Details**: Detailed view with customer information, shipping address, product list, and status management
- **Status Updates**: Ability to change order status (pending, processing, shipped, delivered, cancelled)

## Technical Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **UI Components**: shadcn/ui with Radix UI primitives
- **Icons**: Lucide React
- **State Management**: React hooks (useState, useMemo)
- **Routing**: Next.js dynamic routing

## Project Structure

```
supplement_store/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Homepage
│   ├── products/                # Products pages
│   │   ├── page.tsx            # All products
│   │   └── [id]/               # Dynamic product details
│   ├── cart/                   # Shopping cart
│   ├── checkout/               # Checkout process
│   └── provider/               # Provider portal
│       ├── page.tsx            # Orders management
│       └── orders/[id]/        # Order details
├── components/                  # Reusable components
│   ├── ui/                     # shadcn/ui components
│   ├── Header.tsx              # Navigation header
│   └── Footer.tsx              # Site footer
├── lib/                        # Utilities and data
│   ├── utils.ts                # Utility functions
│   └── data.ts                 # Dummy data
└── public/                     # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd supplement_store
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Data Structure

The application uses dummy data stored in `lib/data.ts`:

- **Products**: 8 supplement products with categories, prices, and best seller flags
- **Orders**: 5 sample orders with customer information and order details
- **FAQs**: 6 frequently asked questions for the homepage

## Key Features Implementation

### Responsive Design
- Mobile-first approach with TailwindCSS responsive classes
- Flexible grid layouts that adapt to different screen sizes
- Touch-friendly interface elements

### Search and Filtering
- Real-time search across product names and descriptions
- Multi-criteria filtering (category, price, best sellers)
- Advanced sorting options
- Provider portal search across orders, customers, and products

### State Management
- Local state management with React hooks
- Optimized re-renders with useMemo for filtered data
- Form state management for checkout and order updates

### User Experience
- Loading states and form validation
- Success/error feedback
- Intuitive navigation with breadcrumbs
- Consistent design language throughout

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized bundle size with Next.js
- Efficient filtering and sorting algorithms
- Lazy loading for better initial page load
- Responsive images and optimized assets

## Future Enhancements

- User authentication and accounts
- Persistent cart storage
- Real payment processing integration
- Email notifications
- Inventory management
- Analytics dashboard
- Mobile app development

## License

This project is created for AI trial task evaluation purposes. 