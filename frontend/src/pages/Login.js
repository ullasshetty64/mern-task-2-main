import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Define a simple style object for a modern look
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f0f2f5", // Light background for the page
  },
  formBox: {
    padding: "40px",
    width: "100%",
    maxWidth: "400px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },
  header: {
    color: "#1877f2", // Facebook blue or similar primary color
    marginBottom: "30px",
    fontSize: "2em",
  },
  input: {
    width: "calc(100% - 20px)",
    padding: "12px 10px",
    margin: "10px 0",
    border: "1px solid #ddd",
    borderRadius: "6px",
    boxSizing: "border-box",
    fontSize: "16px",
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "20px",
    backgroundColor: "#1877f2",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  signupLink: {
    marginTop: "20px",
    fontSize: "14px",
  },
  link: {
    color: "#1877f2",
    textDecoration: "none",
    fontWeight: "bold",
  }
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // New state for loading/submitting
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true); // Start loading state

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.message === "Login successful") {
        // alert("Login successful!"); // Removed alert for smoother UX
        localStorage.setItem("token", data.token);
        navigate("/home");
      } else {
        alert(data.err || "Invalid email or password. Please try again.");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert("A network error occurred. Please check your connection.");
    } finally {
      setIsSubmitting(false); // Stop loading state
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.header}>🚀 Login to Your Account</h2>
        <form onSubmit={handleLogin}>
          {/* Email Input */}
          <input
            type="email" // Use type="email" for better mobile keyboard support
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required // Added required attribute
          />
          
          {/* Password Input */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required // Added required attribute
            minLength={6} // Added basic validation
          />
          
          {/* Login Button */}
          <button
            type="submit"
            style={{
                ...styles.button,
                // Simple feedback for hover and disabled state
                backgroundColor: isSubmitting ? "#a0c3e6" : styles.button.backgroundColor,
            }}
            disabled={isSubmitting || !email || !password} // Disable button while submitting or if fields are empty
            onMouseOver={(e) => { 
                if (!isSubmitting) e.currentTarget.style.backgroundColor = '#166fe5'; 
            }}
            onMouseOut={(e) => { 
                if (!isSubmitting) e.currentTarget.style.backgroundColor = '#1877f2'; 
            }}
          >
            {isSubmitting ? "Logging In..." : "Login"} 
          </button>
        </form>
        
        {/* Signup Link */}
        <p style={styles.signupLink}>
          Don't have an account? <a href="/signup" style={styles.link}>Sign up here</a>
        </p>
      </div>
    </div>
  );
}