
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../services/api";
import "./ProfilePage.css";

function ProfilePage() {
  const { token, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredLanguage: "English",
    role: "",
    createdAt: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !token) {
      navigate("/login", { replace: true });
      return;
    }

    const controller = new AbortController();

    const loadProfile = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/users/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load profile."
          );
        }

        setProfile({
          fullName: data.fullName || "",
          email: data.email || "",
          phone: data.phone || "",
          preferredLanguage:
            data.preferredLanguage || "English",
          role: data.role || "",
          createdAt: data.createdAt || "",
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => controller.abort();
  }, [isAuthenticated, token, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/users/me`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            fullName: profile.fullName,
            phone: profile.phone,
            preferredLanguage: profile.preferredLanguage,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update profile."
        );
      }

      setProfile((previous) => ({
        ...previous,
        fullName: data.fullName || previous.fullName,
        phone: data.phone || "",
        preferredLanguage:
          data.preferredLanguage ||
          previous.preferredLanguage,
      }));

      setMessage("Your profile has been updated successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="profile-page">
        <div className="profile-loading">
          Loading your profile...
        </div>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <section className="profile-header">
        <p className="profile-eyebrow">YOUR YATRAINDIA ACCOUNT</p>
        <h1>My Profile</h1>
        <p>
          Manage your personal details and travel preferences
          in one place.
        </p>
      </section>

      <section className="profile-card">
        <div className="profile-card-header">
          <div className="profile-avatar">
            {profile.fullName
              ? profile.fullName.charAt(0).toUpperCase()
              : "Y"}
          </div>

          <div>
            <h2>{profile.fullName || "Traveller"}</h2>
            <p>{profile.email}</p>
          </div>
        </div>

        {error && (
          <div className="profile-message profile-error">
            {error}
          </div>
        )}

        {message && (
          <div className="profile-message profile-success">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="profile-form-grid">
            <div className="profile-field">
              <label htmlFor="fullName">Full name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={profile.fullName}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                value={profile.email}
                disabled
              />
              <small>Email cannot currently be changed.</small>
            </div>

            <div className="profile-field">
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={profile.phone}
                onChange={handleChange}
                maxLength={20}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="profile-field">
              <label htmlFor="preferredLanguage">
                Preferred language
              </label>
              <select
                id="preferredLanguage"
                name="preferredLanguage"
                value={profile.preferredLanguage}
                onChange={handleChange}
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Telugu">Telugu</option>
                <option value="Tamil">Tamil</option>
                <option value="Kannada">Kannada</option>
                <option value="Malayalam">Malayalam</option>
                <option value="Bengali">Bengali</option>
                <option value="Marathi">Marathi</option>
                <option value="Gujarati">Gujarati</option>
                <option value="Punjabi">Punjabi</option>
                <option value="Odia">Odia</option>
                <option value="Assamese">Assamese</option>
                <option value="Urdu">Urdu</option>
              </select>
            </div>
          </div>

          <div className="profile-account-info">
            <span>Account type</span>
            <strong>{profile.role || "CUSTOMER"}</strong>
          </div>

          <button
            className="profile-save-button"
            type="submit"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default ProfilePage;
