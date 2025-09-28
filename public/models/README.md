# 3D Models Directory

This directory contains 3D model files for the Heritage Haat AR features.

## Supported Formats
- `.glb` (recommended) - Binary glTF format
- `.gltf` - JSON-based glTF format

## Sample Models for AR Features
- `horse-figurine.glb` - Painted wooden horse figurine for AR placement
- `saree.glb` - Handwoven saree 3D model
- `pottery.glb` - Terracotta pottery set for AR viewing
- `carpet.glb` - Handwoven carpet model

## AR Features
These models are used for:
- **AR Placement**: Users can place 3D models in their real-world environment
- **Interactive 3D**: Rotate, zoom, and explore models in detail
- **Real Scale**: See actual size and proportions

## Model Requirements
- Optimized for web (under 5MB recommended)
- Properly textured and lit
- Compatible with model-viewer Web Component
- Include proper materials and lighting
- AR-ready with appropriate scale

## Adding New Models
1. Place `.glb` or `.gltf` files in this directory
2. Update the product data in `HeritageHaat.tsx` to reference the new model
3. Set `modelUrl` property with the model path
4. Ensure the model is AR-compatible

## AR Capabilities
- **WebXR**: Full AR experience on supported devices
- **Scene Viewer**: Android AR integration
- **Quick Look**: iOS AR integration
- **Desktop**: Interactive 3D viewing with mouse controls