import { useState } from "react";
import "./Esignup.css";
import logo4 from "../assets/photos/logo.png";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Wrench, Mail, Phone, Lock, User, Shield, ArrowRight, MapPin, CreditCard, Eye, EyeOff } from "lucide-react";

export default function Esignup() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [idnumber, setIdnumber] = useState("");
  const [address, setAddress] = useState("");
  const [conformPassword, setConformPassword] = useState("");
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const questions = [
    { value: "", label: "--Select a Question--" },
    { value: "mom_name", label: "What is your mom's name?" },
    { value: "favorite_place", label: "What is your favorite place?" },
    { value: "first_pet", label: "What was the name of your first pet?" },
    { value: "birth_city", label: "In what city were you born?" },
    { value: "high_school", label: "What was the name of your high school?" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:3000/api/esignup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
        email,
        phone,
        firstname,
        lastname,
        idnumber,
        address,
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
        text: "Mechanic profile created successfully!",
        confirmButtonText: "OK",
      });
      navigate("/");
    } else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: `Error: ${data.error}`, // Display the dynamic error message
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="Esignup-container">
      {/* Background Elements */}
      <div className="signup-bg-elements">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>

      <div className="signup-content-wrapper">
        {/* Logo Section */}
        <div className="signup-logo-section">
          <img src={logo4} alt="GearUp Logo" className="signup-logo" />
        </div>

        <form className="Esignup-form" onSubmit={handleSubmit}>
          <div className="form-header">
            <div className="header-icon mechanic-icon">
              <Wrench size={32} strokeWidth={2} />
            </div>
            <h1 className="form-title">
              Mechanic <span className="title-highlight">Sign Up</span>
            </h1>
            <p className="form-subtitle">Join our network of skilled professionals</p>
          </div>

          <div className="form-grid">
            <div className="form-column">
              <div className="input-group">
                <label htmlFor="firstname">
                  <User size={18} />
                  First Name
                </label>
                <input
                  type="text"
                  id="firstname"
                  placeholder="Enter your first name"
                  value={firstname}
                  onChange={(e) => setFirstname(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="lastname">
                  <User size={18} />
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastname"
                  placeholder="Enter your last name"
                  value={lastname}
                  onChange={(e) => setLastname(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="idnumber">
                  <CreditCard size={18} />
                  ID Number
                </label>
                <input
                  type="text"
                  id="idnumber"
                  placeholder="Enter your ID number"
                  value={idnumber}
                  onChange={(e) => setIdnumber(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="phone">
                  <Phone size={18} />
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="address">
                  <MapPin size={18} />
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  placeholder="Enter your address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="email">
                  <Mail size={18} />
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-column">
              <div className="input-group">
                <label htmlFor="username">
                  <User size={18} />
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="password">
                  <Lock size={18} />
                  Password
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="conformPassword">
                  <Lock size={18} />
                  Confirm Password
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="conformPassword"
                    placeholder="Confirm your password"
                    value={conformPassword}
                    onChange={(e) => setConformPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="securityQuestion">
                  <Shield size={18} />
                  Security Question
                </label>
                <select
                  id="securityQuestion"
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

              <div className="input-group">
                <label htmlFor="answer">
                  <Shield size={18} />
                  Your Answer
                </label>
                <input
                  type="text"
                  id="answer"
                  placeholder="Enter your answer"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" className="submit-button">
            <span>Sign Up</span>
            <ArrowRight size={20} />
          </button>

          <div className="form-footer">
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
