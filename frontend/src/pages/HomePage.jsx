
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "./HomePage.css";

const destinations = [
    {
        name: "Taj Mahal",
        location: "Agra, Uttar Pradesh",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
    },
    {
        name: "Kerala",
        location: "God's Own Country",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
    },
    {
        name: "Jaipur",
        location: "Rajasthan",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800",
    },
    {
        name: "Kashmir",
        location: "Paradise on Earth",
        image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800",
    },
];

const experiences = [
    { title: "Mountains", icon: "🏔️", description: "Find peace in the hills" },
    { title: "Beaches", icon: "🏖️", description: "Relax beside the sea" },
    { title: "Heritage", icon: "🏛️", description: "Discover India's history" },
    { title: "Adventure", icon: "🧗", description: "Make memories outdoors" },
    { title: "Spiritual", icon: "🪷", description: "Explore sacred places" },
];

function HomePage() {
    const [search, setSearch] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [loadingSuggestions, setLoadingSuggestions] = useState(false);
    const [searchError, setSearchError] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);

    const navigate = useNavigate();
    const searchInputRef = useRef(null);

    const selectDestination = (destination) => {
        setSearch(destination.name);
        setShowSuggestions(false);
        searchInputRef.current?.blur();
        navigate(`/destinations/${destination.id}`);
    };

    useEffect(() => {
        const query = search.trim();

        if (query.length < 2) {
            setSuggestions([]);
            setLoadingSuggestions(false);
            setSearchError("");
            return;
        }

        const controller = new AbortController();

        const timeoutId = setTimeout(async () => {
            setLoadingSuggestions(true);
            setSearchError("");

            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/destinations/search?name=${encodeURIComponent(query)}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Unable to search destinations.");
                }

                const data = await response.json();
                setSuggestions(Array.isArray(data) ? data : []);
            } catch (error) {
                if (error.name !== "AbortError") {
                    setSuggestions([]);
                    setSearchError("Unable to load suggestions. Please try again.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoadingSuggestions(false);
                }
            }
        }, 300);

        return () => {
            clearTimeout(timeoutId);
            controller.abort();
        };
    }, [search]);

    const handleSearch = async (event) => {
        event.preventDefault();

        const query = search.trim();

        if (query.length < 2) {
            setSearchError("Please enter at least 2 characters.");
            searchInputRef.current?.focus();
            return;
        }

        try {
            setLoadingSuggestions(true);
            setSearchError("");

            const response = await fetch(
                `${API_BASE_URL}/api/destinations/search?name=${encodeURIComponent(query)}`
            );

            if (!response.ok) {
                throw new Error("Search request failed.");
            }

            const data = await response.json();

            if (data.length > 0) {
                selectDestination(data[0]);
            } else {
                setSuggestions([]);
                setShowSuggestions(true);
                setSearchError("No matching destinations found.");
            }
        } catch {
            setSearchError("Unable to search destinations. Please try again.");
        } finally {
            setLoadingSuggestions(false);
        }
    };

    return (
        <main className="home-page">
            <section className="home-hero">
                <div className="home-hero-overlay">
                    <div className="home-hero-content">
                        <span className="home-eyebrow">
                            ✦ DISCOVER THE INCREDIBLE INDIA
                        </span>

                        <h1>
                            One Country.
                            <br />
                            <span>A Million Journeys.</span>
                        </h1>

                        <p>
                            From majestic mountains to peaceful beaches,
                            discover the beauty, culture and unforgettable
                            experiences of India with YatraIndia.
                        </p>

                        <form
                            className="home-search"
                            onSubmit={handleSearch}
                        >
                            <span className="search-icon">⌕</span>

                            <input
                                ref={searchInputRef}
                                type="search"
                                placeholder="Where do you want to go?"
                                value={search}
                                onChange={(event) => {
                                    setSearch(event.target.value);
                                    setShowSuggestions(true);
                                }}
                                onFocus={() => setShowSuggestions(true)}
                                aria-label="Search destinations"
                                aria-autocomplete="list"
                                aria-expanded={showSuggestions && search.trim().length >= 2}
                                autoComplete="off"
                                enterKeyHint="search"
                            />

                            <button type="submit">
                                Explore India
                            </button>

                            {showSuggestions && search.trim().length >= 2 && (
                                <div className="destination-suggestions">
                                    {loadingSuggestions && (
                                        <p className="suggestion-message">
                                            Finding destinations...
                                        </p>
                                    )}

                                    {!loadingSuggestions &&
                                        suggestions.map((destination) => (
                                            <button
                                                type="button"
                                                className="destination-suggestion"
                                                key={destination.id}
                                                onMouseDown={(event) => event.preventDefault()}
                                                onClick={() => selectDestination(destination)}
                                            >
                                                <span className="suggestion-location-icon">
                                                    📍
                                                </span>
                                                <span className="suggestion-details">
                                                    <strong>{destination.name}</strong>
                                                    <small>
                                                        {destination.state}
                                                        {destination.country
                                                            ? `, ${destination.country}`
                                                            : ""}
                                                    </small>
                                                </span>
                                            </button>
                                        ))}

                                    {!loadingSuggestions &&
                                        !searchError &&
                                        suggestions.length === 0 && (
                                            <p className="suggestion-message">
                                                No matching destinations found.
                                            </p>
                                        )}

                                    {searchError && (
                                        <p className="suggestion-message suggestion-error">
                                            {searchError}
                                        </p>
                                    )}
                                </div>
                            )}
                        </form>

                        <div className="home-popular">
                            <span>Trending:</span>
                            {["Goa", "Jaipur", "Kerala", "Kashmir"].map((place) => (
                                <button
                                    key={place}
                                    type="button"
                                    onClick={() => {
                                        setSearch(place);
                                        setShowSuggestions(true);
                                        searchInputRef.current?.focus();
                                    }}
                                >
                                    {place}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="home-destinations">
                <div className="home-section-heading">
                    <div>
                        <span className="home-section-label">EXPLORE INDIA</span>
                        <h2>Places that stay with you</h2>
                        <p>Discover some of India's most beautiful destinations.</p>
                    </div>
                    <Link to="/destinations" className="home-view-all">
                        View all destinations →
                    </Link>
                </div>

                <div className="home-destination-grid">
                    {destinations.map((destination) => (
                        <Link
                            to="/destinations"
                            className="home-destination-card"
                            key={destination.name}
                        >
                            <img
                                src={destination.image}
                                alt={destination.name}
                                loading="lazy"
                            />
                            <div className="home-destination-info">
                                <span>{destination.location}</span>
                                <h3>{destination.name}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="home-experiences">
                <div className="home-section-heading">
                    <div>
                        <span className="home-section-label">YOUR KIND OF INDIA</span>
                        <h2>Travel the way you love</h2>
                        <p>Every traveller has a different story. Find yours.</p>
                    </div>
                </div>

                <div className="home-experience-grid">
                    {experiences.map((experience) => (
                        <Link
                            to="/destinations"
                            className="home-experience-card"
                            key={experience.title}
                        >
                            <span className="experience-icon">{experience.icon}</span>
                            <h3>{experience.title}</h3>
                            <p>{experience.description}</p>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="home-final-banner">
                <span>EK DESH, ANEK PRADESH</span>
                <h2>Your India story starts here.</h2>
                <p>Discover more. Experience more. Travel India with YatraIndia.</p>
                <Link to="/destinations">Start exploring →</Link>
            </section>
        </main>
    );
}

export default HomePage;
