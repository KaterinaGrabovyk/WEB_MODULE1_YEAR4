import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function MapTab({ boats, selectedBoat, onSelectBoat }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;
    mapInstance.current = L.map(mapRef.current).setView([0, 0], 2);
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      {
        attribution: "© OpenStreetMap & CartoDB contributors",
      }
    ).addTo(mapInstance.current);
    return () => mapInstance.current && mapInstance.current.remove();
  }, []);

  useEffect(() => {
    if (!mapInstance.current || !selectedBoat) return;
    if (markerRef.current) mapInstance.current.removeLayer(markerRef.current);
    if (circleRef.current) mapInstance.current.removeLayer(circleRef.current);
    markerRef.current = L.marker([selectedBoat.lat, selectedBoat.long]).addTo(
      mapInstance.current
    );
    circleRef.current = L.circle([selectedBoat.lat, selectedBoat.long], {
      radius: 5000,
      color: "blue",
      fillOpacity: 0.1,
    }).addTo(mapInstance.current);
    const group = L.featureGroup([markerRef.current, circleRef.current]);
    mapInstance.current.fitBounds(group.getBounds());
  }, [selectedBoat]);

  return (
    <>
      <header>
        <img
          src="/assets/Gemini_Generated_Image_b0r3fmb0r3fmb0r3-Photoroom.png"
          alt=""
          width={36}
          height={36}
        />
        <h1>Відстеження руху суден у реальному</h1>
      </header>
      <div
        id="map"
        ref={mapRef}
        style={{ height: 400, borderRadius: 10, marginBottom: 15 }}
      />
      <ul id="boatsList">
        {boats.map((boat) => (
          <li
            key={boat.id}
            style={{
              cursor: "pointer",
              fontWeight: selectedBoat.id === boat.id ? "bold" : undefined,
            }}
            onClick={() => onSelectBoat(boat)}
          >
            {boat.title}
          </li>
        ))}
      </ul>
    </>
  );
}
