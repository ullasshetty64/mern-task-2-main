import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Define a simple style object for a modern, clean look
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
    color: "#28a745", // Green for Signup/Success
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
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  loginLink: {
    marginTop: "20px",
    fontSize: "14px",
  },
  link: {
    color: "#28a745",
    textDecoration: "none",
    fontWeight: "bold",
  }
};

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // New state for loading/submitting
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsSubmitting(true); // Start loading state

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message || "Registration successful!");
        // If registration is successful, automatically redirect to login
        navigate("/"); 
      } else {
        alert(data.err || "Registration failed. Please check the details.");
      }
    } catch (error) {
      console.error("Error during signup:", error);
      alert("A network error occurred. Please check your connection.");
    } finally {
      setIsSubmitting(false); // Stop loading state
    }
  };

  const isFormValid = name && email && password && password.length >= 6;

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.header}>✨ Create Your Account</h2>
        <form onSubmit={handleSignup}>
          {/* Name Input */}
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />
          
          {/* Email Input */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          
          {/* Password Input */}
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
            minLength={6} // Added basic validation
          />
          
          {/* Signup Button */}
          <button
            type="submit"
            style={{
                ...styles.button,
                // Simple feedback for hover and disabled state
                backgroundColor: isSubmitting || !isFormValid ? "#90cd9e" : styles.button.backgroundColor,
                cursor: isSubmitting || !isFormValid ? "not-allowed" : "pointer"
            }}
            disabled={isSubmitting || !isFormValid} // Disable button while submitting or if fields are invalid
            onMouseOver={(e) => { 
                if (!isSubmitting && isFormValid) e.currentTarget.style.backgroundColor = '#1e7e34'; 
            }}
            onMouseOut={(e) => { 
                if (!isSubmitting && isFormValid) e.currentTarget.style.backgroundColor = '#28a745'; 
            }}
          >
            {isSubmitting ? "Registering..." : "Sign Up"} 
          </button>
        </form>
        
        {/* Login Link */}
        <p style={styles.loginLink}>
          Already have an account? <a href="/" style={styles.link}>Log in here</a>
        </p>
      </div>
    </div>
  );
}