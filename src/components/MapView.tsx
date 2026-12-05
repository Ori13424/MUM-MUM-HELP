"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { facility, patients, type Patient } from "@/lib/data";

const pin = (kind: string, size = 20) =>
  L.divIcon({ className: "", html: `<span class="pin pin--${kind}" style="display:block"></span>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });

function FlyTo({ target }: { target: Patient | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], 15, { duration: 0.6 });
  }, [map, target]);
  return null;
}

/** The emergency map: every mother by risk, the health complex, and a larger marker for an active SOS. */
export default function MapView({ focus, sosId }: { focus: Patient | null; sosId: string | null }) {
  return (
    <MapContainer center={[facility.lat, facility.lng]} zoom={12} scrollWheelZoom={false} style={{ height: "100%" }}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[facility.lat, facility.lng]} icon={pin("home")}>
        <Popup>{facility.name}</Popup>
      </Marker>
      {patients.map((p) => {
        const sos = p.id === sosId;
        return (
          <Marker key={p.id} position={[p.lat, p.lng]} icon={sos ? pin("sos", 30) : pin(p.risk)} zIndexOffset={sos ? 1000 : 0}>
            <Popup>
              <b>{p.name}</b>
              <br />
              Week {p.week}, {p.bloodGroup}
              <br />
              {sos ? "SOS active" : p.reason}
              <br />
              <a href={`/doctor/patients/${p.id}/`}>Open her record</a>
            </Popup>
          </Marker>
        );
      })}
      <FlyTo target={focus} />
    </MapContainer>
  );
}
