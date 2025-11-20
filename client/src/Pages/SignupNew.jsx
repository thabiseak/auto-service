import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Phone, Lock, HelpCircle } from "lucide-react";
import logo from "../assets/photos/logo.png";
import { Button, Input, Card, Alert } from "../components/ui";
import "./SignupNew.css";
import Swal from "sweetalert2";

export default function SignupNew() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setConformPassword] = useState("");
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const questions = [
    { value: "", label: "--Select a Question--" },
    { value: "mom_name", label: "What is your mom's name?" },
    { value: "favorite_place", label: "What is your favorite place?" },
    { value: "first_pet", label: "What was the name of your first pet?" },
    { value: "birth_city", label: "In what city were you born?" },
    { value: "high_school", label: "What was the name of your high school?" },
  ];

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== conformPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/api/usignup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname,
          email,
          phone,
          username,
          password,
          conformPassword,
          securityQuestion,
          answer,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Account created successfully!",
          confirmButtonText: "OK",
          timer: 2000,
        });
        navigate("/");
      } else {
        setError(data.error || "Signup failed. Please try again.");
        Swal.fire({
          icon: "error",
          title: "Error",
          text: `Error: ${data.error}`,
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "An error occurred. Please try again.",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page-premium">
      <div className="signup-gradient-bg" />
      
      <div className="signup-container-premium">
        {/* Logo Section */}
        <div className="signup-logo-section">
          <img src={logo} alt="GearUp Logo" className="signup-logo-premium" />
          <h2 className="signup-brand-text">Join GearUp</h2>
          <p className="signup-brand-subtitle">
            Create your account and start managing your vehicle services
          </p>
        </div>

        {/* Signup Form Card */}
        <Card variant="glass" className="signup-card-premium">
          <Card.Body>
            <div className="signup-header-premium">
              <h1 className="signup-title-premium">Customer Sign Up</h1>
              <p className="signup-subtitle-premium">
                Fill in your details to create an account
              </p>
            </div>

            {error && (
              <Alert variant="error" closable onClose={() => setError("")}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSignup} className="signup-form-premium">
              <div className="signup-form-grid">
                {/* Left Column */}
                <div className="signup-form-column">
                  <Input
                    type="text"
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    leftIcon={<User size={18} />}
                    required
                  />

                  <Input
                    type="email"
                    label="Email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    leftIcon={<Mail size={18} />}
                    required
                  />

                  <Input
                    type="tel"
                    label="Phone Number"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    leftIcon={<Phone size={18} />}
                    required
                  />

                  <Input
                    type="text"
                    label="Username"
                    placeholder="Choose a username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    leftIcon={<User size={18} />}
                    required
                  />
                </div>

                {/* Right Column */}
                <div className="signup-form-column">
                  <Input
                    type="password"
                    label="Password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    leftIcon={<Lock size={18} />}
                    required
                  />

                  <Input
                    type="password"
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    value={conformPassword}
                    onChange={(e) => setConformPassword(e.target.value)}
                    leftIcon={<Lock size={18} />}
                    error={
                      conformPassword &&
                      password !== conformPassword
                        ? "Passwords do not match"
                        : ""
                    }
                    required
                  />

                  <div className="input-group">
                    <label className="input-label">
                      <HelpCircle size={16} className="label-icon" />
                      Security Question
                    </label>
                    <select
                      className="premium-select"
                      value={securityQuestion}
                      onChange={(e) => setSecurityQuestion(e.target.value)}
                      required
                    >
                      {questions.map((question) => (
                        <option key={question.value} value={question.value}>
                          {question.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Input
                    type="text"
                    label="Your Answer"
                    placeholder="Enter your answer"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    leftIcon={<HelpCircle size={18} />}
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
              >
                Create Account
              </Button>

              {/* Login Link */}
              <div className="login-link-container">
                <p className="login-text">
                  Already have an account?{" "}
                  <Link to="/login" className="login-link">
                    Sign In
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
