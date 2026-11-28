import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function DestinationMap({ latitude, longitude, name }) {
    const hasCoordinates =
        latitude !== null &&
        latitude !== undefined &&
        longitude !== null &&
        longitude !== undefined &&
        latitude !== "" &&
        longitude !== "" &&
        Number.isFinite(Number(latitude)) &&
        Number.isFinite(Number(longitude)) &&
        Number(latitude) >= -90 &&
        Number(latitude) <= 90 &&
        Number(longitude) >= -180 &&
        Number(longitude) <= 180;

    if (!hasCoordinates) {
        return (
            <section className="destination-map-unavailable">
                <h3>Location map coming soon</h3>
                <p>
                    We're preparing the map for {name}.
                    Destination details are available in the meantime.
                </p>
            </section>
        );
    }

    const position = [Number(latitude), Number(longitude)];

    return (
        <MapContainer
            center={position}
            zoom={12}
            scrollWheelZoom={false}
            style={{ height: "400px", width: "100%" }}
        >
            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={position}>
                <Popup>{name}</Popup>
            </Marker>
        </MapContainer>
    );
}

export default DestinationMap;
