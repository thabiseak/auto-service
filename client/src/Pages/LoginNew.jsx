import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, User, Lock } from "lucide-react";
import logo from "../assets/photos/logo.png";
import { useAuth } from "../context/AuthContext";
import { Button, Input, Card, Badge, Alert } from "../components/ui";
import "./LoginNew.css";
import Swal from "sweetalert2";

export default function LoginNew() {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const identifier = usernameOrEmail;
    const pwd = password;

    if (!identifier || !pwd) {
      setError("Please fill in both email/username and password.");
      return;
    }

    setLoading(true);

    const loginData = { identifier, password: pwd };
    // Try user login first
    let loginResult = null;
    let role = null;
    let userData = null;
    let token = null;
    try {
      // Try user
      let response = await fetch("http://localhost:3000/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      if (response.ok) {
        loginResult = await response.json();
        role = "user";
      } else {
        // Try mechanic
        response = await fetch("http://localhost:3000/api/mechanic/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loginData),
        });
        if (response.ok) {
          loginResult = await response.json();
          role = "mechanic";
        } else {
          // Try admin
          response = await fetch("http://localhost:3000/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(loginData),
          });
          if (response.ok) {
            loginResult = await response.json();
            role = "admin";
          } else {
            const errorData = await response.json();
            throw new Error(errorData.message || "Invalid credentials");
          }
        }
      }

      // Use returned user data directly
      userData = loginResult.data;
      token = loginResult.token;
      setUser(userData);
      localStorage.setItem("token", token);
      localStorage.setItem("userRole", role);
      localStorage.setItem("userId", userData._id);
      localStorage.setItem("userEmail", userData.email);

      Swal.fire({
        title: "Success!",
        text: "Login successful.",
        icon: "success",
        confirmButtonText: "OK",
        timer: 1500,
      });

      if (role === "mechanic") {
        navigate("/mdashboard");
      } else if (role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      setError(error.message);
      Swal.fire({
        title: "Error!",
        text: error.message,
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const forgotPassword = () => {
    navigate("/forgotpassword");
  };

  return (
    <div className="login-page-premium">
      <div className="login-gradient-bg" />
      
      <div className="login-container-premium">
        {/* Logo Section */}
        <div className="login-logo-section">
          <img src={logo} alt="GearUp Logo" className="login-logo-premium" />
          <h2 className="login-brand-text">Welcome Back</h2>
          <p className="login-brand-subtitle">
            Sign in to access your account
          </p>
        </div>

        {/* Login Form Card */}
        <Card variant="glass" className="login-card-premium">
          <Card.Body>
            <div className="login-header-premium">
              <h1 className="login-title-premium">Sign In</h1>
              <p className="login-subtitle-premium">
                Choose your account type to continue
              </p>
            </div>

            {error && (
              <Alert variant="error" closable onClose={() => setError("")}>
                {error}
              </Alert>
            )}


            <form onSubmit={handleLogin} className="login-form-premium">

              {/* Username/Email Input */}
              <Input
                type="text"
                label="Username or Email"
                placeholder="Enter your username or email"
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                leftIcon={<User size={18} />}
                required
              />

              {/* Password Input */}
              <Input
                type={showPassword ? "text" : "password"}
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="password-toggle-btn"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
                required
              />

              {/* Forgot Password Link */}
              <div className="forgot-password-container">
                <button
                  type="button"
                  onClick={forgotPassword}
                  className="forgot-password-link"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
              >
                Sign In
              </Button>

              {/* Signup Link */}
              <div className="signup-link-container">
                <p className="signup-text">
                  Don't have an account?{" "}
                  <Link to="/signupoption" className="signup-link">
                    Sign Up
                  </Link>
                </p>
              </div>
            </form>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
