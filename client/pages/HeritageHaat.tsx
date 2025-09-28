import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ShoppingCart, Heart, Star, MapPin, User } from "lucide-react";
import ProductDetail from "@/components/ProductDetail";

// Sample data for handicraft products
const sampleProducts = [
  {
    id: 1,
    title: "Painted Wooden Horse Figurine",
    artisan: "Rajesh Kumar",
    location: "Ranchi, Jharkhand",
    description: "This is a handcrafted wooden horse figurine, brightly painted in traditional folk-art style. The body is painted in deep blue with contrasting red, green, and yellow detailing. The horse is adorned with a decorative saddle cloth featuring floral and geometric motifs, symbolizing festivity and vibrancy.",
    price: 350,
    originalPrice: 500,
    rating: 4.8,
    reviewCount: 24,
    images: [
      "/handicrafts1.avif",
      "/handicrafts2.avif",
      "/handicrafts3.avif",
    ],
    has3D: true,
    model3D: "/models/basket.glb",
    modelUrl: "/models/horse-figurine.glb",
    sketchfabUrl: "https://sketchfab.com/3d-models/handcrafted-horse-d0cb367b245e424cbc7e08b89e097401",
    sketchfabEmbedUrl: "https://sketchfab.com/models/d0cb367b245e424cbc7e08b89e097401/embed",
    category: "HandiCrafts",
    materials: ["wooden", "Natural Dyes"],
    dimensions: "12\" x 8\" x 6\"",
    inStock: true
  },
  {
    id: 2,
    title: "Handwoven Jharkhandi Carpet",
    artisan: "Priya Devi",
    location: "Hazaribagh, Jharkhand",
    description: "This is a traditional handwoven rug from Jharkhand, India, measuring 74 inches by 60 inches. Crafted by skilled local artisans, the carpet showcases intricate geometric and floral motifs in deep red, navy, and golden hues. Such rugs are part of Jharkhand's rich handicraft tradition, where weaving reflects both cultural heritage and everyday utility. Known for their durability and aesthetic appeal, these carpets are often used in homes for warmth and decoration, while also representing the artistry of Jharkhand's rural communities.",
    price: 1200,
    originalPrice: 1500,
    rating: 4.6,
    reviewCount: 18,
    images: [
      "textile1.avif",
      "textile2.avif",
      "textile3.avif",
    ],
    has3D: true,
    sketchfabUrl: "https://sketchfab.com/3d-models/carpet-e261ea97a64b48719c4d40009efd9ee1",
    category: "Textiles",
    materials: ["COTTON", "Natural Stains"],
    dimensions: "74\" x 60\"",
    inStock: true
  },
  {
    id: 3,
    title: "Jharkhand Handloom Saree",
    artisan: "Sunita Mahato",
    location: "Jamshedpur, Jharkhand",
    description: "This 3D model portrays a woman wearing a simple pink saree, reminiscent of the handloom and textile traditions of Jharkhand. Sarees in this region are often crafted on traditional looms by rural weavers, using cotton or tussar silk—Jharkhand being one of India’s leading producers of Tussar silk. The understated design reflects everyday village wear, symbolizing both comfort and cultural identity. Such sarees not only showcase the weaving skills of Jharkhand’s artisans but also sustain local livelihoods and preserve indigenous craftsmanship.",
    price: 2500,
    originalPrice: 3200,
    rating: 4.9,
    reviewCount: 31,
    images: [
      "saree1.avif",
      "saree2.avif",
      "saree3.avif",
      
    ],
    has3D: true,
    modelUrl: "/models/saree.glb",
    sketchfabUrl: "https://sketchfab.com/3d-models/sareewoman-c686c80a3fc84465b1dad642d3b21fa3",
    category: "Textiles",
    materials: ["Cotton", "Silk Thread", "Natural Dyes"],
    dimensions: "5.5 meters",
    inStock: true
  },
  {
    id: 4,
    title: "Terracotta Pottery",
    artisan: "Manoj Sahu",
    location: "Dhanbad, Jharkhand",
    description: "Traditional terracotta pottery set including bowls, plates, and decorative items.",
    price: 1800,
    originalPrice: 2200,
    rating: 4.7,
    reviewCount: 15,
    images: [
    "pottery1.avif",
    "pottery2.avif",
    "pottery3.avif",
    ],
    has3D: true,
    model3D: "/models/pottery.glb",
    modelUrl: "/models/pottery.glb",
    sketchfabUrl: "https://sketchfab.com/3d-models/an-indian-pot-with-traditional-design-748af52dc8f94fea8f6cd9da1df59ba3",
    category: "Pottery",
    materials: ["Clay", "Natural Glaze"],
    dimensions: "Various sizes",
    inStock: false
  }
];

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

const HeritageHaat = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-rowdies">
              Heritage Haat
            </h1>
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              Discover Authentic Handicrafts from Jharkhand's Local Artisans
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white">
                <MapPin className="w-4 h-4 mr-1" />
                Supporting Local Artisans
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white">
                <Star className="w-4 h-4 mr-1" />
                Authentic Handicrafts
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white">
                <Heart className="w-4 h-4 mr-1" />
                Traditional Techniques
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Handicrafts</h2>
          <p className="text-gray-600">Handpicked authentic products from local artisans</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sampleProducts.map((product) => (
            <Card 
              key={product.id} 
              className="group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white"
              onClick={() => handleProductClick(product)}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2">
                  <Badge variant="secondary" className="bg-green-500 text-white">
                    {product.category}
                  </Badge>
                </div>
                <div className="absolute top-2 right-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-8 w-8 p-0 rounded-full bg-white/80 hover:bg-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle wishlist
                    }}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge variant="destructive" className="text-lg px-4 py-2">
                      Out of Stock
                    </Badge>
                  </div>
                )}
              </div>
              
              <CardContent className="p-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-amber-600 transition-colors">
                    {product.title}
                  </h3>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <User className="w-4 h-4 mr-1" />
                    <span>{product.artisan}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{product.location}</span>
                  </div>
                  
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium ml-1">{product.rating}</span>
                      <span className="text-sm text-gray-500 ml-1">({product.reviewCount})</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-green-600">
                        ₹{product.price}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                    {product.has3D && (
                      <Badge variant="outline" className="text-xs">
                        3D View
                      </Badge>
                    )}
                  </div>
                  
                  <Button 
                    className="w-full mt-3 bg-amber-600 hover:bg-amber-700"
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <ProductDetail 
              product={selectedProduct} 
              onClose={handleCloseDetail}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HeritageHaat;