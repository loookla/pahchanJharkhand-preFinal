import React from "react";

interface ARViewerProps {
  modelUrl: string;
  onClose: () => void;
}

const overlay: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const modal: React.CSSProperties = {
  background: "#fff",
  borderRadius: "12px",
  width: "90%",
  maxWidth: "800px",
  padding: "10px",
  position: "relative",
};

const closeBtn: React.CSSProperties = {
  position: "absolute",
  top: "10px",
  right: "10px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "50%",
  width: "30px",
  height: "30px",
  cursor: "pointer",
};

const ARViewer = ({ modelUrl, onClose }: ARViewerProps) => {
  return (
    <div style={overlay}>
      <div style={modal}>
        <button style={closeBtn} onClick={onClose}>X</button>
        <model-viewer
          src={modelUrl}
          alt="3D Model"
          ar
          ar-modes="scene-viewer quick-look webxr"
          environment-image="neutral"
          auto-rotate
          camera-controls
          style={{ width: "100%", height: "80vh" }}
        ></model-viewer>
      </div>
    </div>
  );
};

export default ARViewer;
