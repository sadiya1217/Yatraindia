
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login(email, password);
            navigate("/");
        } catch (err) {
            setError(err.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <div className="auth-shell">

                <section className="auth-brand-panel">
                    <div className="auth-brand">
                        Yatra<span>India</span>.
                    </div>

                    <div className="auth-brand-content">
                        <span className="auth-eyebrow">
                            YOUR JOURNEY BEGINS HERE
                        </span>

                        <h2>
                            Discover India.
                            <br />
                            Travel <span>Beautifully.</span>
                        </h2>

                        <p>
                            Explore unforgettable destinations, discover
                            remarkable stays and make every journey count.
                        </p>
                    </div>

                    <div className="auth-brand-footer">
                        <img
                            src="/images/india-map.png"
                            alt="India map"
                            className="auth-india-map"
                        />
                        <span>EK DESH, ANEK PRADESH</span>
                    </div>
                </section>

                <section className="auth-form-panel">
                    <div className="auth-form-heading">
                        <span className="auth-eyebrow">WELCOME BACK</span>
                        <h1>Sign in</h1>
                        <p>
                            Enter your details to access your YatraIndia account.
                        </p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="auth-field">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <p className="auth-message auth-error" role="alert">
                                {error}
                            </p>
                        )}

                        <button
                            className="auth-submit"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "SIGN IN"}
                        </button>
                    </form>

                    <p className="auth-switch">
                        Don't have an account?{" "}
                        <Link to="/register">Create an account</Link>
                    </p>
                </section>

            </div>
        </main>
    );
}

export default LoginPage;