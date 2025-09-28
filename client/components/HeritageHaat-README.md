# Heritage Haat Component

A React.js component for the Jharkhand Tourism site that showcases local handicraft products from artisans.

## Features

### Product Grid Layout
- Amazon-style product cards with images, titles, descriptions, and pricing
- Responsive grid layout (1-4 columns based on screen size)
- Hover effects and smooth transitions
- Product categories and artisan information
- Rating and review display
- Stock status indicators

### Product Detail Modal
- **Image Gallery**: Thumbnail navigation with main image display
- **3D/AR Support**: Integrated `<model-viewer>` for 3D product visualization
- **Product Information**: Detailed descriptions, materials, dimensions
- **Artisan Details**: Creator information and location
- **Interactive Features**: Wishlist, share, and add to cart functionality

### 3D/AR Integration
- Uses Google's `<model-viewer>` Web Component
- Supports `.glb` and `.gltf` 3D model formats
- Auto-rotate and camera controls
- AR support for mobile devices
- Fallback to photo gallery when 3D models unavailable

## Components

### HeritageHaat.tsx
Main page component containing:
- Product grid layout
- Sample data with 4 handicraft products
- Modal state management
- Responsive design

### ProductDetail.tsx
Modal component featuring:
- Image gallery with thumbnail navigation
- 3D model viewer integration
- Product details and specifications
- Interactive buttons (wishlist, share, cart)
- Artisan information display

## Sample Data

Includes 4 sample products:
1. **Traditional Bamboo Basket** - With 3D model support
2. **Wooden Tribal Mask** - Traditional wood carving
3. **Handwoven Saree** - Textile with multiple images
4. **Terracotta Pottery Set** - With 3D model support

## Styling

- Uses TailwindCSS for responsive design
- Custom color scheme with amber/orange theme
- Hover effects and smooth transitions
- Mobile-first responsive design
- Custom line-clamp utilities for text truncation

## Usage

The component is integrated into the main app routing at `/heritage-haat` and can be accessed through the navigation menu.

## Dependencies

- React 18 with hooks (useState, useEffect)
- TailwindCSS for styling
- Radix UI components for modals and buttons
- Lucide React for icons
- Google Model Viewer for 3D support

## Browser Support

- Modern browsers with WebGL support for 3D models
- Mobile browsers with AR support for augmented reality features
- Graceful fallback to photo gallery when 3D is not supported
