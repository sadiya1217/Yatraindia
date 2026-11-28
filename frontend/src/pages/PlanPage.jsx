
import { Link } from "react-router-dom";
import "./PlanPage.css";

function PlanPage() {
    return (
        <main className="plan-page">
            <section className="plan-hero">
                <span className="plan-eyebrow">PLAN WITH EASE</span>
                <h1>Everything for your journey, in one place.</h1>
                <p>
                    Find your stay, arrange your ride and keep your trips together.
                </p>
            </section>

            <section className="plan-services">
                <Link to="/hotels" className="plan-card">
                    <span className="plan-icon">🏨</span>
                    <h2>Find your stay</h2>
                    <p>Discover hotels for every kind of journey.</p>
                    <strong>Explore hotels →</strong>
                </Link>

                <Link to="/cabs" className="plan-card">
                    <span className="plan-icon">🚕</span>
                    <h2>Book a cab</h2>
                    <p>Plan comfortable rides for your travels.</p>
                    <strong>Explore cabs →</strong>
                </Link>

                <Link to="/my-trips" className="plan-card">
                    <span className="plan-icon">🧳</span>
                    <h2>My journeys</h2>
                    <p>View and manage your travel bookings.</p>
                    <strong>View my trips →</strong>
                </Link>
            </section>
        </main>
    );
}

export default PlanPage;
