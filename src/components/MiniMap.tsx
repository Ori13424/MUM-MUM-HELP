"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { facility, mother, patientById } from "@/lib/data";

const pin = (kind: string, size = 20) =>
  L.divIcon({ className: "", html: `<span class="pin pin--${kind}" style="display:block"></span>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });

/** A small map for the family app: where she is and the nearest place of care. */
export default function MiniMap({ sos }: { sos: boolean }) {
  const home = patientById(mother.id);
  if (!home) return null;
  return (
    <MapContainer center={[(home.lat + facility.lat) / 2, (home.lng + facility.lng) / 2]} zoom={14} scrollWheelZoom={false} style={{ height: "100%" }}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[home.lat, home.lng]} icon={sos ? pin("sos", 30) : pin("watch")}>
        <Popup>{mother.first} is here</Popup>
      </Marker>
      <Marker position={[facility.lat, facility.lng]} icon={pin("home")}>
        <Popup>{facility.name}</Popup>
      </Marker>
    </MapContainer>
  );
}
