import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  MapPin, 
  User, 
  ChevronLeft, 
  ChevronRight,
  Share2,
  Eye,
  Box,
  ExternalLink,
  Palette
} from "lucide-react";
import RoomStyler from "./RoomStyler";
import ARViewer from "./ARViewer";
import SketchfabRoomPreview from "./SketchfabRoomPreview";

interface Product {
  id: number;
  title: string;
  artisan: string;
  location: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  images: string[];
  has3D: boolean;
  model3D?: string;
  modelUrl?: string;
  sketchfabUrl?: string;
  sketchfabEmbedUrl?: string;
  category: string;
  materials: string[];
  dimensions: string;
  inStock: boolean;
}

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

const ProductDetail = ({ product, onClose }: ProductDetailProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [show3D, setShow3D] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isRoomStylerOpen, setIsRoomStylerOpen] = useState(false);
  const [isSketchfabPreviewOpen, setIsSketchfabPreviewOpen] = useState(false);
  const [showAR, setShowAR] = useState(false);

  // Load model-viewer script for 3D support
  useEffect(() => {
    if (product.has3D && show3D) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
      script.onload = () => {
        // Model viewer is loaded
      };
      document.head.appendChild(script);

      return () => {
        // Cleanup script when component unmounts
        const existingScript = document.querySelector('script[src*="model-viewer"]');
        if (existingScript) {
          document.head.removeChild(existingScript);
        }
      };
    }
  }, [product.has3D, show3D]);

  const nextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleViewIn3D = () => {
    if (product.sketchfabUrl) {
      window.open(product.sketchfabUrl, '_blank');
    }
  };

  const handleStyleInRoom = () => {
    // Only for the Painted Wooden Horse Figurine, open the Sketchfab overlay
    if (product.title === "Painted Wooden Horse Figurine") {
      setIsSketchfabPreviewOpen(true);
    } else {
      setIsRoomStylerOpen(true);
    }
  };

  const handleARView = () => {
    setShowAR(true);
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
        {/* Left Column - Image Thumbnails */}
        <div className="lg:col-span-2 space-y-2">
          <div className="space-y-2">
            {product.images.map((image, index) => (
              <div
                key={index}
                className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImageIndex === index
                    ? 'border-amber-500'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedImageIndex(index)}
              >
                <img
                  src={image}
                  alt={`${product.title} view ${index + 1}`}
                  className="w-full h-20 object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Center Column - Main Image */}
        <div className="lg:col-span-6 relative">
          <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-[4/3] min-h-[500px] max-w-full">
            {show3D && product.has3D ? (
              <div className="w-full h-full">
                <model-viewer
                  src={product.model3D}
                  alt={`3D model of ${product.title}`}
                  auto-rotate
                  camera-controls
                  ar
                  style={{ width: '100%', height: '100%' }}
                >
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="text-center">
                      <Box className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                      <p className="text-gray-500">Loading 3D model...</p>
                    </div>
                  </div>
                </model-viewer>
              </div>
            ) : (
              <div className="relative w-full h-full">
                <img
                  src={product.images[selectedImageIndex]}
                  alt={product.title}
                  className="w-full h-full object-contain"
                />
                
                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/80 hover:bg-black text-white"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/80 hover:bg-black text-white"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex flex-wrap gap-3 justify-center">
            {product.sketchfabUrl && (
              <Button
                variant="outline"
                onClick={handleViewIn3D}
                className="border-blue-500 text-blue-600 hover:bg-blue-50"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View in 3D
              </Button>
            )}

            {/* AR View button removed as requested */}

            <Button
              variant="outline"
              onClick={handleStyleInRoom}
              className="border-purple-500 text-purple-600 hover:bg-purple-50"
              title="Upload your room photo and overlay the product (2D preview)"
            >
              <Palette className="w-4 h-4 mr-2" />
              Room Preview
            </Button>
          </div>
        </div>

        {/* Right Column - Product Details */}
        <div className="lg:col-span-4 space-y-6">
          <div>
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{product.title}</h1>
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleWishlist}
                  className={isWishlisted ? "text-red-500" : "text-gray-400"}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </Button>
                <Button variant="ghost" size="sm" onClick={handleShare}>
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="ml-1 font-semibold">{product.rating}</span>
                <span className="ml-1 text-gray-500">({product.reviewCount} reviews)</span>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {product.category}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-gray-600">
                <User className="w-4 h-4 mr-2" />
                <span className="font-medium">Artisan:</span>
                <span className="ml-2">{product.artisan}</span>
              </div>
              
              <div className="flex items-center text-gray-600">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="font-medium">Location:</span>
                <span className="ml-2">{product.location}</span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-1">Materials</h4>
              <div className="flex flex-wrap gap-1">
                {product.materials.map((material, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {material}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-1">Dimensions</h4>
              <p className="text-sm text-gray-600">{product.dimensions}</p>
            </div>
          </div>

          <Separator />

          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-3xl font-bold text-green-600">
                  ₹{product.price}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-lg text-gray-500 line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
              {product.originalPrice > product.price && (
                <Badge variant="destructive" className="text-sm">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </Badge>
              )}
            </div>

            <div className="space-y-3">
              <Button 
                className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                disabled={!product.inStock}
                size="lg"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full"
                disabled={!product.inStock}
              >
                <Eye className="w-5 h-5 mr-2" />
                Quick View
              </Button>
            </div>

            {!product.inStock && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 text-center">
                  This item is currently out of stock. Contact the artisan for availability.
                </p>
              </div>
            )}
          </div>

          <Separator />

          <div className="text-sm text-gray-500 space-y-1">
            <p>• Free shipping on orders above ₹1000</p>
            <p>• 7-day return policy</p>
            <p>• Handmade by local artisans</p>
            <p>• Supporting traditional crafts</p>
          </div>
        </div>
      </div>

      {/* Room Styler Modal */}
      <RoomStyler
        isOpen={isRoomStylerOpen}
        onClose={() => setIsRoomStylerOpen(false)}
        productImage={product.images[selectedImageIndex]}
        productTitle={product.title}
      />

      {/* Sketchfab Room Preview - only for the horse figurine */}
      {isSketchfabPreviewOpen && (
        <SketchfabRoomPreview
          isOpen={isSketchfabPreviewOpen}
          onClose={() => setIsSketchfabPreviewOpen(false)}
          productTitle={product.title}
          embedUrl={
            product.sketchfabEmbedUrl ??
            "https://sketchfab.com/models/d0cb367b245e424cbc7e08b89e097401/embed"
          }
        />
      )}

      {/* AR Viewer Modal */}
      {showAR && product.modelUrl && (
        <ARViewer
          modelUrl={product.modelUrl}
          onClose={() => setShowAR(false)}
        />
      )}
    </div>
  );
};

export default ProductDetail;