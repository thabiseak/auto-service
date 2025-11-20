import { useState } from "react";
import "./SignupModern.css";
import { useNavigate } from "react-router-dom";
import logo from "../assets/photos/logo.png";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { Users, Mail, Phone, Lock, User, Shield, ArrowRight, Eye, EyeOff, CheckCircle, ChevronDown } from "lucide-react";
import { Button, Input } from "../components/ui";

export default function Signup() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setConformPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [answer, setAnswer] = useState("");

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

    if (password !== conformPassword) {
      Swal.fire({
        icon: "error",
        title: "Password Mismatch",
        text: "Passwords do not match!",
        confirmButtonText: "OK",
      });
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
          title: "Welcome to GearUp!",
          text: "Account created successfully!",
          confirmButtonText: "Let's Go",
          timer: 2000
        });
        navigate("/login");
      } else {
        Swal.fire({
          icon: "error",
          title: "Signup Failed",
          text: data.error || "Something went wrong",
          confirmButtonText: "Try Again",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Network Error",
        text: "Unable to connect to server. Please try again.",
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
        {/* Info Section (Left) */}
        <div className="signup-info-section">
          <img src={logo} alt="GearUp Logo" className="signup-logo-premium" />
          <h2 className="signup-brand-text">Join GearUp</h2>
          <p className="signup-brand-subtitle">
            Experience the future of automotive service management.
          </p>

          <div className="signup-features">
            <div className="signup-feature-item">
              <div className="feature-icon"><CheckCircle size={16} /></div>
              <span>Smart Service Tracking</span>
            </div>
            <div className="signup-feature-item">
              <div className="feature-icon"><CheckCircle size={16} /></div>
              <span>Instant Booking</span>
            </div>
            <div className="signup-feature-item">
              <div className="feature-icon"><CheckCircle size={16} /></div>
              <span>Digital Invoicing</span>
            </div>
          </div>
        </div>

        {/* Form Section (Right) */}
        <div className="signup-card-premium">
          <div className="signup-header-premium">
            <h1 className="signup-title-premium">Create Account</h1>
            <p className="signup-subtitle-premium">Enter your details to get started</p>
          </div>

          <form className="signup-form-premium" onSubmit={handleSignup}>
            <div className="form-row">
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                leftIcon={<User size={18} />}
                required
              />
              <Input
                label="Username"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                leftIcon={<User size={18} />}
                required
              />
            </div>

            <div className="form-row">
              <Input
                type="email"
                label="Email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail size={18} />}
                required
              />
              <Input
                type="tel"
                label="Phone"
                placeholder="+1 234 567 8900"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                leftIcon={<Phone size={18} />}
                required
              />
            </div>

            <div className="form-row">
              <Input
                type={showPassword ? "text" : "password"}
                label="Password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
                required
              />
              <Input
                type={showConfirmPassword ? "text" : "password"}
                label="Confirm Password"
                placeholder="••••••••"
                value={conformPassword}
                onChange={(e) => setConformPassword(e.target.value)}
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="text-gray-400 hover:text-gray-600">
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
                required
              />
            </div>

            <div className="form-row">
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">Security Question</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <Shield size={18} />
                  </div>
                  <select
                    className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none cursor-pointer text-gray-700"
                    value={securityQuestion}
                    onChange={(e) => setSecurityQuestion(e.target.value)}
                    required
                  >
                    <option value="" disabled>Select a Security Question</option>
                    {questions.slice(1).map((q) => (
                      <option key={q.value} value={q.value}>{q.label}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <ChevronDown size={18} />
                  </div>
                </div>
              </div>
              <Input
                label="Answer"
                placeholder="Your answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                leftIcon={<Shield size={18} />}
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              className="mt-4"
            >
              Create Account
            </Button>

            <div className="login-link-container">
              <p className="login-text">
                Already have an account? <Link to="/login" className="login-link">Sign In</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
