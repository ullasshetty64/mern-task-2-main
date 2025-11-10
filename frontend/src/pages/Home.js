import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Define a simple style object for the main container
const styles = {
  container: {
    padding: "40px",
    maxWidth: "600px",
    margin: "100px auto",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },
  header: {
    color: "#333",
    marginBottom: "30px",
  },
  welcomeText: {
    fontSize: "1.2em",
    color: "#555",
    marginBottom: "20px",
  },
  userInfo: {
    margin: "10px 0",
    padding: "5px",
  },
  button: {
    marginTop: "25px",
    padding: "10px 25px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    borderRadius: "5px",
    transition: "background-color 0.3s ease",
  },
  loading: {
    textAlign: "center",
    marginTop: "150px",
    fontSize: "1.5em",
    color: "#007bff",
  },
};

// Simple Loading Spinner Component for a better visual
const LoadingSpinner = () => (
    <div style={{ ...styles.loading, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="spinner" style={{
            border: '4px solid rgba(0, 0, 0, 0.1)',
            borderTop: '4px solid #007bff',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            animation: 'spin 1s linear infinite',
            marginBottom: '10px'
        }}></div>
        <p>Loading user data...</p>
        {/* You'd need a CSS file or a style tag for the actual spin animation:
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        */}
    </div>
);


export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    // Optionally show a quick success message before redirecting
    console.log("Logging out...");
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const fetchHomeData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        // No token, redirect immediately (alert is handled below in component)
        navigate("/");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/home", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (res.ok) {
          setUser(data.user);
        } else {
          // Log out on session expiry/error
          alert(data.err || "Session expired, please login again.");
          handleLogout();
        }
      } catch (err) {
        console.error("Error fetching home data:", err);
        alert("A network error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, [navigate]);

  if (loading) {
    return <LoadingSpinner />;
  }

  // Handle case where user is null after loading (e.g., failed to fetch, but not redirected yet)
  if (!user) {
      return (
          <div style={styles.container}>
              <h1 style={styles.header}>Access Denied</h1>
              <p style={styles.welcomeText}>Could not load user data. Please try logging in again.</p>
              <button
                  onClick={() => navigate("/")}
                  style={{ ...styles.button, backgroundColor: "#007bff" }}
              >
                  Go to Login
              </button>
          </div>
      );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>👋 Dashboard Home</h1>
      
      <p style={styles.welcomeText}>
          Welcome back, **{user.name || user.email || 'User'}**!
      </p>

      {/* Enhanced User Info Display */}
      <div style={{ textAlign: 'left', border: '1px solid #eee', padding: '20px', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ marginTop: 0, borderBottom: '1px solid #eee', paddingBottom: '10px', color: '#007bff' }}>Your Details</h3>
          {user.name && <p style={styles.userInfo}>**Name:** {user.name}</p>}
          <p style={styles.userInfo}>**Email:** {user.email}</p>
          {user.id && <p style={styles.userInfo}>**User ID:** {user.id}</p>}
          {/* Add more user fields here if available (e.g., role, creation date) */}
      </div>

      <button
        onClick={handleLogout}
        style={styles.button}
        // Add a simple hover effect for better feedback
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#d63031'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#ff4d4f'}
      >
        🚪 Logout
      </button>
    </div>
  );
}