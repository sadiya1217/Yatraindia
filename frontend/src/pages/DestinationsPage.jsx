
import { useEffect, useMemo, useState } from "react";
import API_BASE_URL from "../services/api";
import { useAuth } from "../context/AuthContext";
import indiaRegions from "../data/indiaRegions";
import "./DestinationsPage.css";

function DestinationsPage() {
    const { token, isAuthenticated } = useAuth();

    const [userName, setUserName] = useState("Traveller");
    const [completedTrips, setCompletedTrips] = useState(0);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    // Only Indian states and Union Territories belong on this page.
    const regions = useMemo(
        () =>
            indiaRegions.filter(
                (region) =>
                    region.type === "State" ||
                    region.type === "Union Territory"
            ),
        []
    );

    useEffect(() => {
        const loadWelcomeDetails = async () => {
            if (!isAuthenticated || !token) {
                setUserName("Traveller");
                setCompletedTrips(0);
                return;
            }

            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            };

            try {
                const [profileResponse, bookingsResponse] =
                    await Promise.all([
                        fetch(`${API_BASE_URL}/api/users/me`, { headers }),
                        fetch(`${API_BASE_URL}/api/bookings/me`, { headers }),
                    ]);

                if (profileResponse.ok) {
                    const profile = await profileResponse.json();
                    setUserName(profile.fullName?.trim() || "Traveller");
                }

                if (bookingsResponse.ok) {
                    const bookings = await bookingsResponse.json();

                    setCompletedTrips(
                        bookings.filter(
                            (booking) =>
                                booking.status?.toUpperCase() === "COMPLETED"
                        ).length
                    );
                }
            } catch (error) {
                console.error("Unable to load welcome details:", error);
            }
        };

        loadWelcomeDetails();
    }, [token, isAuthenticated]);

    const filteredRegions = useMemo(() => {
        const query = search.trim().toLowerCase();

        return regions.filter((region) => {
            const matchesSearch =
                query.length < 2 ||
                region.name.toLowerCase().includes(query) ||
                region.highlight.toLowerCase().includes(query);

            const matchesType =
                filter === "All" || region.type === filter;

            return matchesSearch && matchesType;
        });
    }, [regions, search, filter]);

    const welcomeMessage =
        completedTrips > 0
            ? "Your Next Story Starts Here"
            : "India Is Calling!";

    return (
        <main className="destinations-page">
            <section className="destination-header">
                <p className="section-label">
                    DISCOVER INCREDIBLE INDIA
                </p>

                <h1>Namaste, {userName} 🙏</h1>

                <h2 className="destination-welcome-message">
                    {welcomeMessage}
                </h2>

                <p>
                    Explore India's beautiful states and union territories.
                    Your next unforgettable journey begins here.
                </p>
            </section>

            <section className="destination-section">
                <div className="destination-intro">
                    <span className="destination-kicker">
                        YOUR INDIA, YOUR WAY
                    </span>

                    <h2>Where Would You Like to Go?</h2>

                    <p>
                        Discover 28 states and 8 union territories,
                        each with a story waiting to be explored.
                    </p>
                </div>

                <div className="destination-search-area">
                    <div className="destination-search">
                        <span className="search-icon" aria-hidden="true">
                            🔍
                        </span>

                        <input
                            type="search"
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                            placeholder="Search an Indian state or union territory..."
                            aria-label="Search Indian states and union territories"
                            autoComplete="off"
                        />

                        {search && (
                            <button
                                type="button"
                                className="clear-search"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    <div className="destination-filters">
                        {["All", "State", "Union Territory"].map((item) => (
                            <button
                                type="button"
                                key={item}
                                className={
                                    filter === item ? "active" : ""
                                }
                                onClick={() => setFilter(item)}
                            >
                                {item === "All"
                                    ? "All Regions"
                                    : item === "State"
                                        ? "States"
                                        : "Union Territories"}
                            </button>
                        ))}
                    </div>
                </div>

                {search.trim().length === 1 && (
                    <p className="search-hint">
                        Type one more letter to see results.
                    </p>
                )}

                <div className="destination-results-heading">
                    <div>
                        <h3>
                            {filter === "All"
                                ? "Explore India"
                                : filter === "State"
                                    ? "Indian States"
                                    : "Union Territories"}
                        </h3>

                        <p>
                            Find the region that inspires your next journey.
                        </p>
                    </div>

                    <span className="destination-count">
                        {filteredRegions.length} regions
                    </span>
                </div>

                {filteredRegions.length > 0 ? (
                    <div className="destination-grid">
                        {filteredRegions.map((region) => (
                            <article
                                className="destination-card"
                                key={region.name}
                            >
                                <div className="destination-image-wrapper">
                                    <img
                                        src={region.imageUrl}
                                        alt={`${region.highlight}, ${region.name}, India`}
                                        loading="lazy"
                                        onError={(event) => {
                                            event.currentTarget.alt =
                                                `Image unavailable for ${region.name}`;
                                        }}
                                    />

                                    <span className="destination-type">
                                        {region.type === "State"
                                            ? "STATE"
                                            : "UNION TERRITORY"}
                                    </span>
                                </div>

                                <div className="destination-card-content">
                                    <h2>{region.name}</h2>

                                    <p className="destination-highlight">
                                        Discover {region.highlight}
                                    </p>

                                    <p className="destination-description">
                                        {region.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="destination-empty">
                        <h3>No regions found</h3>

                        <p>
                            Try another Indian state or union territory name.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setFilter("All");
                            }}
                        >
                            Show all regions
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}

export default DestinationsPage;
