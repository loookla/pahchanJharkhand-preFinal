import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L, { LatLngExpression } from "leaflet";

// Define a red marker icon using reliable CDN URLs
const redIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  iconRetinaUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Define a blue marker icon for user location using reliable CDN URLs
const blueIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  iconRetinaUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const jharkhandFallbackCenter: LatLngExpression = [23.3441, 85.3096];

const POIS: { name: string; position: LatLngExpression }[] = [
  { name: "Netarhat", position: [23.8040, 84.3756] },
  { name: "Hundru Falls", position: [23.4851, 85.5301] },
  { name: "Betla National Park", position: [23.6746, 84.2553] },
  { name: "Deoghar", position: [24.4869, 86.6903] },
];

const RecenterOnUser: React.FC<{ position: LatLngExpression | null }> = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView(position, 10, { animate: true });
    } else {
      map.setView(jharkhandFallbackCenter, 7);
    }
  }, [position, map]);
  return null;
};

const InteractiveMap: React.FC = () => {
  const [userPosition, setUserPosition] = useState<LatLngExpression | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserPosition([latitude, longitude]);
      },
      () => {
        setUserPosition(null);
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  }, []);

  return (
    <div className="w-screen h-screen">
      <MapContainer
        center={jharkhandFallbackCenter}
        zoom={7}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {POIS.map((poi) => (
          <Marker key={poi.name} position={poi.position} icon={redIcon}>
            <Popup>{poi.name}</Popup>
            <Tooltip permanent direction="top" offset={[0, -20]} opacity={1}>
              {poi.name}
            </Tooltip>
          </Marker>
        ))}

        {userPosition && (
          <Marker position={userPosition} icon={blueIcon}>
            <Popup>You are here</Popup>
            <Tooltip permanent direction="top" offset={[0, -20]} opacity={1}>
              You are here
            </Tooltip>
          </Marker>
        )}

        <RecenterOnUser position={userPosition} />
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;