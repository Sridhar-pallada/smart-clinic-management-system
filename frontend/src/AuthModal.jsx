import { useState } from "react";
import { HeartPulse, ArrowRight, X } from "lucide-react";

const API_URL = "http://localhost:8080/api/auth";

function AuthModal({ authMode, setAuthMode, role, setRole, roles }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    specialty: "",
    qualification: "",
    password: "",
  });

  const updateField = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const switchMode = (mode) => {
    setAuthMode(mode);
    setMessage("");
    setMessageType("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      let endpoint;
      let payload;

      if (authMode === "register") {
        if (role === "ADMIN") {
          throw new Error("Admin registration is not available.");
        }

        if (role === "PATIENT") {
          endpoint = `${API_URL}/register/patient`;

          payload = {
            fullName: form.fullName,
            email: form.email,
            phone: form.phone,
            age: Number(form.age),
            gender: form.gender,
            password: form.password,
          };
        } else {
          endpoint = `${API_URL}/register/doctor`;

          payload = {
            fullName: form.fullName,
            email: form.email,
            phone: form.phone,
            specialty: form.specialty,
            qualification: form.qualification,
            password: form.password,
          };
        }
      } else {
        endpoint = `${API_URL}/login`;

        payload = {
          email: form.email,
          password: form.password,
          role: role,
        };
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Something went wrong. Please try again."
        );
      }

      if (authMode === "register") {
        setMessage(
          role === "DOCTOR"
            ? "Registration submitted! Please wait for admin approval."
            : "Registration successful! You can now sign in."
        );

        setMessageType("success");

        if (role === "PATIENT") {
          setTimeout(() => {
            setAuthMode("login");
            setMessage("");
            setForm({
              fullName: "",
              email: "",
              phone: "",
              age: "",
              gender: "",
              specialty: "",
              qualification: "",
              password: "",
            });
          }, 1800);
        }
      } else {
        localStorage.setItem("smartcare_token", data.token);
        localStorage.setItem("smartcare_role", data.role);
        localStorage.setItem("smartcare_email", data.email);

        setMessage("Login successful! Welcome to SmartCare.");
        setMessageType("success");

        console.log("Authenticated user:", data.email);
        console.log("User role:", data.role);

        setTimeout(() => {
          setAuthMode(null);
          setMessage("");
        }, 1200);
      }
    } catch (error) {
      setMessage(error.message);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={() => setAuthMode(null)}
    >
      <div
        className="auth-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="close-modal"
          onClick={() => setAuthMode(null)}
        >
          <X />
        </button>

        <div className="auth-heading">
          <div className="brand-icon">
            <HeartPulse />
          </div>

          <h2>
            {authMode === "login"
              ? "Welcome Back!"
              : "Create Account"}
          </h2>

          <p>
            {authMode === "login"
              ? "Sign in to access your SmartCare portal."
              : "Choose your account type to get started."}
          </p>
        </div>

        <div className="role-selection">
          {roles
            .filter(
              (item) =>
                authMode === "login" || item.value !== "ADMIN"
            )
            .map((item) => (
              <button
                key={item.value}
                type="button"
                className={`role-card ${
                  role === item.value ? "selected" : ""
                }`}
                onClick={() => {
                  setRole(item.value);
                  setMessage("");
                }}
              >
                {item.icon}
                <span>{item.name}</span>
              </button>
            ))}
        </div>

        <div className="auth-description">
          {roles.find((item) => item.value === role)?.description}
        </div>

        <form onSubmit={handleSubmit} className="auth-form">

          {authMode === "register" && (
            <>
              <label>
                Full Name
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={updateField}
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={updateField}
                  required
                />
              </label>

              {role === "PATIENT" && (
                <div className="auth-form-row">
                  <label>
                    Age
                    <input
                      type="number"
                      name="age"
                      placeholder="Your age"
                      min="1"
                      max="120"
                      value={form.age}
                      onChange={updateField}
                      required
                    />
                  </label>

                  <label>
                    Gender
                    <select
                      name="gender"
                      value={form.gender}
                      onChange={updateField}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                </div>
              )}

              {role === "DOCTOR" && (
                <>
                  <label>
                    Specialty
                    <input
                      type="text"
                      name="specialty"
                      placeholder="e.g. Cardiologist"
                      value={form.specialty}
                      onChange={updateField}
                      required
                    />
                  </label>

                  <label>
                    Qualification
                    <input
                      type="text"
                      name="qualification"
                      placeholder="e.g. MBBS, MD"
                      value={form.qualification}
                      onChange={updateField}
                      required
                    />
                  </label>
                </>
              )}
            </>
          )}

          <label>
            Email Address
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={updateField}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={updateField}
              minLength="8"
              maxLength="72"
              required
            />
          </label>

          {message && (
            <div className={`auth-message ${messageType}`}>
              {message}
            </div>
          )}

          <button
            type="submit"
            className="primary-btn auth-submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : authMode === "login"
              ? "Sign In"
              : "Create Account"}

            {!loading && <ArrowRight size={18} />}
          </button>

        </form>

        <p className="auth-switch">
          {authMode === "login"
            ? "New to SmartCare?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() =>
              switchMode(
                authMode === "login" ? "register" : "login"
              )
            }
          >
            {authMode === "login"
              ? "Create Account"
              : "Sign In"}
          </button>
        </p>

      </div>
    </div>
  );
}

export default AuthModal;
