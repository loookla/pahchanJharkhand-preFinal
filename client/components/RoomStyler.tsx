import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X, Upload, RotateCcw, Download } from "lucide-react";
import { Rnd } from "react-rnd";

interface RoomStylerProps {
  isOpen: boolean;
  onClose: () => void;
  productImage: string;
  productTitle: string;
}

const RoomStyler = ({ isOpen, onClose, productImage, productTitle }: RoomStylerProps) => {
  const [roomImage, setRoomImage] = useState<string | null>(null);
  const [productPosition, setProductPosition] = useState({ x: 100, y: 100 });
  const [productSize, setProductSize] = useState({ width: 200, height: 200 });
  const [productRotation, setProductRotation] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setRoomImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    setProductPosition({ x: 100, y: 100 });
    setProductSize({ width: 200, height: 200 });
    setProductRotation(0);
  };

  const handleDownload = () => {
    // Create a canvas to combine the images
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx || !roomImage) return;

    // Set canvas size to match room image
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      // Draw room image
      ctx.drawImage(img, 0, 0);
      
      // Draw product image
      const productImg = new Image();
      productImg.onload = () => {
        ctx.save();
        ctx.translate(productPosition.x + productSize.width / 2, productPosition.y + productSize.height / 2);
        ctx.rotate((productRotation * Math.PI) / 180);
        ctx.drawImage(
          productImg, 
          -productSize.width / 2, 
          -productSize.height / 2, 
          productSize.width, 
          productSize.height
        );
        ctx.restore();
        
        // Download the combined image
        const link = document.createElement('a');
        link.download = `${productTitle}-room-preview.jpg`;
        link.href = canvas.toDataURL();
        link.click();
      };
      productImg.src = productImage;
    };
    img.src = roomImage;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Style in Your Room - {productTitle}</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Upload Section */}
          {!roomImage && (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Upload Your Room Photo</h3>
              <p className="text-gray-600 mb-4">
                Upload an image of your room to see how this product would look in your space
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-4 w-4 mr-2" />
                Choose Image
              </Button>
            </div>
          )}

          {/* Room Styling Interface */}
          {roomImage && (
            <div className="space-y-4">
              {/* Controls */}
              <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset Position
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setProductRotation(prev => prev + 15)}
                  >
                    Rotate
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Change Room
                  </Button>
                  <Button
                    onClick={handleDownload}
                    className="bg-amber-600 hover:bg-amber-700"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Preview
                  </Button>
                </div>
              </div>

              {/* Room Preview */}
              <div className="relative border rounded-lg overflow-hidden bg-gray-100" style={{ height: '500px' }}>
                <img
                  src={roomImage}
                  alt="Room"
                  className="w-full h-full object-cover"
                />
                
                {/* Draggable Product */}
                <Rnd
                  position={productPosition}
                  size={productSize}
                  onDragStop={(e, d) => setProductPosition({ x: d.x, y: d.y })}
                  onResizeStop={(e, direction, ref, delta, position) => {
                    setProductSize({
                      width: parseInt(ref.style.width),
                      height: parseInt(ref.style.height),
                    });
                    setProductPosition(position);
                  }}
                  bounds="parent"
                  minWidth={50}
                  minHeight={50}
                  maxWidth={400}
                  maxHeight={400}
                  className="z-10"
                >
                  <div
                    className="w-full h-full bg-white rounded-lg shadow-lg border-2 border-amber-500 overflow-hidden"
                    style={{
                      transform: `rotate(${productRotation}deg)`,
                      backgroundImage: `url(${productImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat'
                    }}
                  />
                </Rnd>

                {/* Instructions */}
                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm">
                  <p>• Drag to move • Resize corners • Use rotate button</p>
                </div>
              </div>
            </div>
          )}

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RoomStyler;
