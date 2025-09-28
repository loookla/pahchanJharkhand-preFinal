import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X, Upload, RotateCcw } from "lucide-react";
import { Rnd } from "react-rnd";

interface SketchfabRoomPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  productTitle: string;
  /** Full Sketchfab embed URL for the model */
  embedUrl: string;
}

const SketchfabRoomPreview = ({ isOpen, onClose, productTitle, embedUrl }: SketchfabRoomPreviewProps) => {
  const [roomImage, setRoomImage] = useState<string | null>(null);
  const [viewerScale, setViewerScale] = useState(1);
  const [modelPosition, setModelPosition] = useState({ x: 40, y: 40 });
  const [modelSize, setModelSize] = useState({ width: 420, height: 300 });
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
    setViewerScale(1);
    setModelPosition({ x: 40, y: 40 });
  };

  // Ensure transparent background so the uploaded room photo shows behind the 3D model
  const iframeSrc = embedUrl.includes("?")
    ? `${embedUrl}&transparent=1&ui_controls=1&ui_infos=0&ui_hints=1`
    : `${embedUrl}?transparent=1&ui_controls=1&ui_infos=0&ui_hints=1`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Room Preview (3D) - {productTitle}</span>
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
                Upload an image of your room to preview the 3D model over it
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

          {/* Room + 3D Overlay */}
          {roomImage && (
            <div className="space-y-3">
              {/* Controls */}
              <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset View
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="h-4 w-4 mr-2" />
                    Change Room
                  </Button>
                </div>
              </div>

              {/* Responsive preview area */}
              <div className="relative border rounded-lg overflow-hidden bg-gray-100 w-full h-[60vh]">
                {/* Room photo as background */}
                <img src={roomImage} alt="Room" className="absolute inset-0 w-full h-full object-cover" />

                {/* Draggable Sketchfab iframe overlay (transparent) */}
                <Rnd
                  bounds="parent"
                  position={modelPosition}
                  size={modelSize}
                  enableResizing={false}
                  onDragStop={(_e, d) => setModelPosition({ x: d.x, y: d.y })}
                  className="z-10"
                  dragHandleClassName="sketchfab-drag-handle"
                >
                  <div
                    className="relative w-full h-full"
                    style={{
                      transform: `scale(${viewerScale})`,
                      transformOrigin: "center center",
                    }}
                  >
                    {/* Drag handle pill (use this to move; iframe stays interactive) */}
                    <div
                      className="sketchfab-drag-handle absolute top-2 left-2 px-3 py-1 rounded-full bg-black/60 text-white text-xs md:text-sm cursor-grab select-none"
                      title="Drag to move the 3D model"
                    >
                      Drag model
                    </div>
                    <iframe
                      title="Handcrafted Horse"
                      frameBorder="0"
                      allow="autoplay; fullscreen; xr-spatial-tracking"
                      className="w-full h-full"
                      src={iframeSrc}
                    />
                  </div>
                </Rnd>

                {/* Instructions */}
                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm">
                  <p>Drag the pill to move. Pinch/scroll to zoom, swipe to rotate.</p>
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

export default SketchfabRoomPreview;