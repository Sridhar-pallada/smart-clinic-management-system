import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  Activity,
  CalendarDays,
  Clock,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Users,
  ArrowRight,
  LogOut,
  LayoutDashboard,
  CheckCircle,
  Lock,
  Mail,
  Phone,
  FileText,
  Search,
  Settings,
  RefreshCw,
  XCircle,
} from "lucide-react";

import "./App.css";

const API = "http://localhost:8080/api/auth";
const BASE_API = "http://localhost:8080/api";

function getToken() {
  return localStorage.getItem("smartcare_token");
}

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...options.headers,
    },
  });

  const text = await response.text();
  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    throw new Error(
      data.message || data.error || `Request failed (${response.status})`
    );
  }

  return data;
}

/* =========================
   MAIN APPLICATION
========================= */

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login/:role" element={<AuthPage mode="login" />} />

        <Route
          path="/register/:role"
          element={<AuthPage mode="register" />}
        />

        <Route
          path="/forgot-password/:role"
          element={<ForgotPassword />}
        />

        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute role="PATIENT">
              <Dashboard role="PATIENT" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/dashboard"
          element={
            <ProtectedRoute role="DOCTOR">
              <Dashboard role="DOCTOR" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="ADMIN">
              <Dashboard role="ADMIN" />
            </ProtectedRoute>
          }
        />

        <Route path="/:role/:section" element={<WorkspaceRoute />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

/* =========================
   HOME PAGE
========================= */

function Home() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <Link to="/" className="brand">
          <div className="brand-icon">
            <HeartPulse size={25} />
          </div>
          <span>SmartCare</span>
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <Link to="/login/patient" className="login-link">
            Login
          </Link>

          <Link to="/register/patient" className="primary-btn">
            Get Started
          </Link>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            <Activity size={16} /> Your Health, Our Priority
          </span>

          <h1>
            Healthcare Made
            <span> Smarter & Simpler</span>
          </h1>

          <p>
            Experience modern healthcare management with SmartCare.
            Connect with doctors, manage appointments and access your
            healthcare information in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/register/patient" className="primary-btn">
              Book an Appointment <ArrowRight size={18} />
            </Link>

            <Link to="/login/doctor" className="secondary-btn">
              Doctor Login
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>24/7</h3>
              <p>Access</p>
            </div>

            <div>
              <h3>Secure</h3>
              <p>Healthcare</p>
            </div>

            <div>
              <h3>Easy</h3>
              <p>Appointments</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-medical-icon">
              <HeartPulse size={85} />
            </div>

            <h2>Smart Healthcare</h2>
            <p>Better care. Better experience.</p>

            <div className="hero-card-bottom">
              <CheckCircle size={20} />
              <span>Healthcare management simplified</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Everything You Need for Better Healthcare</h2>
          <p>
            Manage your healthcare journey through one convenient platform.
          </p>
        </div>

        <div className="feature-grid">
          <FeatureCard
            icon={<CalendarDays />}
            title="Appointment Booking"
            description="Book and manage appointments with healthcare professionals."
          />

          <FeatureCard
            icon={<Stethoscope />}
            title="Find Doctors"
            description="Discover doctors based on their specialty and availability."
          />

          <FeatureCard
            icon={<FileText />}
            title="Digital Records"
            description="Access your healthcare information and prescriptions."
          />

          <FeatureCard
            icon={<ShieldCheck />}
            title="Secure Platform"
            description="Secure authentication and protected user accounts."
          />
        </div>
      </section>

      <section className="about-section" id="about">
        <div>
          <span className="section-label">ABOUT SMARTCARE</span>
          <h2>Technology That Makes Healthcare Better</h2>
          <p>
            SmartCare is designed to simplify clinic operations and
            improve communication between patients, doctors and
            administrators.
          </p>
        </div>

        <div className="about-points">
          <p><CheckCircle /> Easy appointment management</p>
          <p><CheckCircle /> Dedicated patient and doctor portals</p>
          <p><CheckCircle /> Centralized clinic administration</p>
          <p><CheckCircle /> Secure access to healthcare services</p>
        </div>
      </section>

      <section className="role-section">
        <div className="section-heading">
          <span>PORTAL ACCESS</span>
          <h2>Choose Your Portal</h2>
          <p>Access the platform based on your role.</p>
        </div>

        <div className="role-grid">
          <RoleCard
            icon={<UserRound />}
            title="Patient"
            description="Book appointments and manage your health records."
            login="/login/patient"
            register="/register/patient"
          />

          <RoleCard
            icon={<Stethoscope />}
            title="Doctor"
            description="Manage appointments and access patient information."
            login="/login/doctor"
            register="/register/doctor"
          />

          <RoleCard
            icon={<Users />}
            title="Administrator"
            description="Manage clinic operations and user accounts."
            login="/login/admin"
          />
        </div>
      </section>

      <footer className="footer">
        <div className="brand">
          <HeartPulse size={24} />
          <span>SmartCare</span>
        </div>

        <p>© 2026 SmartCare. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function RoleCard({ icon, title, description, login, register }) {
  return (
    <div className="role-card">
      <div className="role-icon">{icon}</div>

      <h3>{title}</h3>
      <p>{description}</p>

      <Link to={login} className="role-login-btn">
        Login <ArrowRight size={17} />
      </Link>

      {register && (
        <Link to={register} className="role-register-link">
          Create Account
        </Link>
      )}
    </div>
  );
}

/* =========================
   AUTHENTICATION PAGE
========================= */

function AuthPage({ mode }) {
  const { role } = useParams();
  const navigate = useNavigate();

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

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const normalizedRole = role?.toUpperCase();
  const validRoles = ["PATIENT", "DOCTOR", "ADMIN"];

  if (!validRoles.includes(normalizedRole)) {
    return <Navigate to="/" replace />;
  }

  if (mode === "register" && normalizedRole === "ADMIN") {
    return <Navigate to="/login/admin" replace />;
  }

  const isRegister = mode === "register";

  const roleName =
    normalizedRole.charAt(0) + normalizedRole.slice(1).toLowerCase();

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      let endpoint;
      let payload;

      if (isRegister) {
        endpoint =
          normalizedRole === "PATIENT"
            ? `${API}/register/patient`
            : `${API}/register/doctor`;

        payload =
          normalizedRole === "PATIENT"
            ? {
                fullName: form.fullName,
                email: form.email,
                phone: form.phone,
                age: Number(form.age),
                gender: form.gender,
                password: form.password,
              }
            : {
                fullName: form.fullName,
                email: form.email,
                phone: form.phone,
                specialty: form.specialty,
                qualification: form.qualification,
                password: form.password,
              };
      } else {
        endpoint = `${API}/login`;

        payload = {
          email: form.email,
          password: form.password,
          role: normalizedRole,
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
          data.message || data.error || "Something went wrong."
        );
      }

      if (isRegister) {
        setSuccess(
          normalizedRole === "DOCTOR"
            ? "Registration successful. Your account is waiting for administrator approval."
            : "Registration successful. Please log in."
        );

        setTimeout(() => {
          navigate(`/login/${role}`);
        }, 1800);
      } else {
        if (!data.token) {
          throw new Error(
            "Login response did not contain an authentication token."
          );
        }

        if (data.userId === undefined || data.userId === null) {
          throw new Error(
            "Login response did not contain a user ID. Please check the backend AuthService."
          );
        }

        localStorage.setItem("smartcare_token", data.token);
        localStorage.setItem("smartcare_role", normalizedRole);
        localStorage.setItem("smartcare_email", data.email || form.email);
        localStorage.setItem("smartcare_user_id", String(data.userId));

        navigate(`/${role}/dashboard`);
      }
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-left">
        <Link to="/" className="brand auth-brand">
          <HeartPulse size={28} />
          <span>SmartCare</span>
        </Link>

        <div className="auth-left-content">
          <div className="auth-large-icon">
            {normalizedRole === "PATIENT" && <UserRound size={55} />}
            {normalizedRole === "DOCTOR" && <Stethoscope size={55} />}
            {normalizedRole === "ADMIN" && <ShieldCheck size={55} />}
          </div>

          <h1>
            Welcome to
            <br />
            SmartCare
          </h1>

          <p>
            Your healthcare journey starts here. Access a smarter
            healthcare experience.
          </p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <Link to="/" className="back-home">
            ← Back to Home
          </Link>

          <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

          <p className="auth-subtitle">
            {isRegister
              ? `Register as a ${roleName}`
              : `Login to your ${roleName} account`}
          </p>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <div className="form-group">
                  <label>Full Name</label>
                  <div className="input-wrapper">
                    <UserRound size={18} />
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <div className="input-wrapper">
                    <Phone size={18} />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {normalizedRole === "PATIENT" && (
                  <>
                    <div className="form-group">
                      <label>Age</label>
                      <div className="input-wrapper">
                        <UserRound size={18} />
                        <input
                          type="number"
                          name="age"
                          placeholder="Enter your age"
                          min="1"
                          max="120"
                          value={form.age}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Gender</label>
                      <select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </>
                )}

                {normalizedRole === "DOCTOR" && (
                  <>
                    <div className="form-group">
                      <label>Specialty</label>
                      <div className="input-wrapper">
                        <Stethoscope size={18} />
                        <input
                          type="text"
                          name="specialty"
                          placeholder="e.g. Cardiologist"
                          value={form.specialty}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Qualification</label>
                      <div className="input-wrapper">
                        <FileText size={18} />
                        <input
                          type="text"
                          name="qualification"
                          placeholder="e.g. MBBS, MD"
                          value={form.qualification}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock size={18} />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                />
              </div>
            </div>

            {!isRegister && (
              <div className="forgot-link">
                <Link to={`/forgot-password/${role}`}>
                  Forgot Password?
                </Link>
              </div>
            )}

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create Account"
                  : "Login"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          {normalizedRole !== "ADMIN" && (
            <p className="auth-switch">
              {isRegister
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <Link
                to={
                  isRegister
                    ? `/login/${role}`
                    : `/register/${role}`
                }
              >
                {isRegister ? "Login" : "Register"}
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================
   FORGOT PASSWORD PAGE
========================= */

function ForgotPassword() {
  const { role } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage(
      "Password recovery is not available yet. Please contact the clinic administrator."
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-left">
        <Link to="/" className="brand auth-brand">
          <HeartPulse size={28} />
          <span>SmartCare</span>
        </Link>

        <div className="auth-left-content">
          <div className="auth-large-icon">
            <Lock size={55} />
          </div>

          <h1>Account Recovery</h1>

          <p>
            We are here to help you regain access to your SmartCare account.
          </p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <button
            className="back-home"
            onClick={() => navigate(`/login/${role}`)}
          >
            ← Back to Login
          </button>

          <h2>Forgot Password?</h2>

          <p className="auth-subtitle">
            Enter your registered email address.
          </p>

          {message && <div className="success-message">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} />
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="auth-submit-btn">
              Continue <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PROTECTED ROUTE
========================= */

function ProtectedRoute({ role, children }) {
  const token = getToken();
  const savedRole = localStorage.getItem("smartcare_role");

  if (!token || savedRole !== role) {
    return <Navigate to={`/login/${role.toLowerCase()}`} replace />;
  }

  return children;
}

/* =========================
   DASHBOARD CONFIGURATION
========================= */

const dashboardInfo = {
  PATIENT: {
    title: "Patient Dashboard",
    subtitle: "Manage your healthcare journey.",
    icon: <UserRound />,
    cards: [
      {
        icon: <CalendarDays />,
        title: "Appointments",
        description: "View and manage your appointments.",
        path: "appointments",
      },
      {
        icon: <Search />,
        title: "Find a Doctor",
        description: "Search for doctors and specialists.",
        path: "doctors",
      },
      {
        icon: <FileText />,
        title: "Prescriptions",
        description: "View your medical prescriptions.",
        path: "records",
      },
      {
        icon: <Clock />,
        title: "Appointment History",
        description: "Review your previous appointments.",
        path: "history",
      },
    ],
  },

  DOCTOR: {
    title: "Doctor Dashboard",
    subtitle: "Manage your patients and appointments.",
    icon: <Stethoscope />,
    cards: [
      {
        icon: <CalendarDays />,
        title: "My Appointments",
        description: "View your scheduled patient appointments.",
        path: "appointments",
      },
      {
        icon: <Users />,
        title: "My Patients",
        description: "Access your patient information.",
        path: "patients",
      },
      {
        icon: <FileText />,
        title: "Prescriptions",
        description: "Manage patient prescriptions.",
        path: "records",
      },
      {
        icon: <Clock />,
        title: "Availability",
        description: "Manage your available time slots.",
        path: "availability",
      },
    ],
  },

  ADMIN: {
    title: "Admin Dashboard",
    subtitle: "Manage your clinic operations.",
    icon: <ShieldCheck />,
    cards: [
      {
        icon: <Users />,
        title: "Manage Patients",
        description: "View and manage patient accounts.",
        path: "patients",
      },
      {
        icon: <Stethoscope />,
        title: "Manage Doctors",
        description: "Manage doctor accounts and approvals.",
        path: "doctors",
      },
      {
        icon: <CalendarDays />,
        title: "Appointments",
        description: "Monitor clinic appointments.",
        path: "appointments",
      },
      {
        icon: <Settings />,
        title: "Settings",
        description: "Manage clinic configuration.",
        path: "settings",
      },
    ],
  },
};

/* =========================
   SIDEBAR
========================= */

function DashboardSidebar({ role, activeSection, logout }) {
  const thirdMenu =
    role === "PATIENT"
      ? { label: "My Doctors", path: "doctors", icon: <Users size={19} /> }
      : role === "DOCTOR"
        ? { label: "My Patients", path: "patients", icon: <Users size={19} /> }
        : { label: "Manage Users", path: "patients", icon: <Users size={19} /> };

  const menuItems = [
    {
      label: "Dashboard",
      path: "dashboard",
      icon: <LayoutDashboard size={19} />,
    },
    {
      label: "Appointments",
      path: "appointments",
      icon: <CalendarDays size={19} />,
    },
    thirdMenu,
    {
      label: "Medical Records",
      path: "records",
      icon: <FileText size={19} />,
    },
  ];

  return (
    <aside className="dashboard-sidebar">
      <Link to="/" className="brand dashboard-brand">
        <HeartPulse size={27} />
        <span>SmartCare</span>
      </Link>

      <div className="sidebar-menu">
        <p className="sidebar-label">MAIN MENU</p>

        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={`/${role.toLowerCase()}/${item.path}`}
            className={`sidebar-item ${
              activeSection === item.path ? "active" : ""
            }`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </div>

      <button className="logout-btn" onClick={logout}>
        <LogOut size={19} />
        Logout
      </button>
    </aside>
  );
}

/* =========================
   LOGOUT
========================= */

function clearSession() {
  localStorage.removeItem("smartcare_token");
  localStorage.removeItem("smartcare_role");
  localStorage.removeItem("smartcare_email");
  localStorage.removeItem("smartcare_user_id");
}

/* =========================
   DASHBOARD
========================= */

function Dashboard({ role }) {
  const navigate = useNavigate();
  const email = localStorage.getItem("smartcare_email") || "User";
  const info = dashboardInfo[role];

  function logout() {
    clearSession();
    navigate("/");
  }

  return (
    <div className="dashboard-layout">
      <DashboardSidebar
        role={role}
        activeSection="dashboard"
        logout={logout}
      />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>{info.title}</h2>
            <p>{info.subtitle}</p>
          </div>

          <div className="dashboard-user">
            <div className="user-avatar">{info.icon}</div>
            <div>
              <strong>{role}</strong>
              <small>{email}</small>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div>
            <h1>Welcome to SmartCare!</h1>
            <p>Your healthcare management workspace is ready.</p>
          </div>

          <div className="welcome-icon">
            <HeartPulse size={55} />
          </div>
        </section>

        <section className="dashboard-cards">
          {info.cards.map((card) => (
            <div className="dashboard-card" key={card.title}>
              <div className="dashboard-card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>

              <Link
                to={`/${role.toLowerCase()}/${card.path}`}
                className="dashboard-card-link"
              >
                Explore <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </section>

        <section className="dashboard-bottom">
          <div className="dashboard-info-card">
            <h3>Account Information</h3>
            <p><Mail size={17} /> {email}</p>
            <p><ShieldCheck size={17} /> {role} Account</p>
            <p><CheckCircle size={17} /> Logged In</p>
          </div>

          <div className="dashboard-info-card">
            <h3>Quick Reminder</h3>
            <p>
              Keep your healthcare information updated and check
              your dashboard regularly for important updates.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

/* =========================
   WORKSPACE CONFIGURATION
========================= */

const workspaceInfo = {
  PATIENT: {
    appointments: {
      title: "My Appointments",
      subtitle: "View and manage your healthcare appointments.",
      icon: <CalendarDays size={30} />,
    },
    doctors: {
      title: "Find a Doctor",
      subtitle: "Discover doctors and healthcare specialists.",
      icon: <Stethoscope size={30} />,
    },
    records: {
      title: "Medical Records",
      subtitle: "Access your medical records and prescriptions.",
      icon: <FileText size={30} />,
    },
    history: {
      title: "Appointment History",
      subtitle: "Review your previous appointments.",
      icon: <Clock size={30} />,
    },
  },

  DOCTOR: {
    appointments: {
      title: "My Appointments",
      subtitle: "Manage your scheduled patient appointments.",
      icon: <CalendarDays size={30} />,
    },
    patients: {
      title: "My Patients",
      subtitle: "Access information about your patients.",
      icon: <Users size={30} />,
    },
    records: {
      title: "Medical Records",
      subtitle: "Manage patient medical records and prescriptions.",
      icon: <FileText size={30} />,
    },
    availability: {
      title: "Availability",
      subtitle: "Manage your available consultation slots.",
      icon: <Clock size={30} />,
    },
  },

  ADMIN: {
    appointments: {
      title: "Appointments",
      subtitle: "Monitor clinic appointments.",
      icon: <CalendarDays size={30} />,
    },
    patients: {
      title: "Manage Patients",
      subtitle: "View and manage patient accounts.",
      icon: <Users size={30} />,
    },
    doctors: {
      title: "Manage Doctors",
      subtitle: "Manage doctor accounts and approvals.",
      icon: <Stethoscope size={30} />,
    },
    records: {
      title: "Medical Records",
      subtitle: "Access clinic medical record information.",
      icon: <FileText size={30} />,
    },
    settings: {
      title: "Settings",
      subtitle: "Manage clinic configuration.",
      icon: <Settings size={30} />,
    },
  },
};

/* =========================
   WORKSPACE ROUTE
========================= */

function WorkspaceRoute() {
  const { role } = useParams();
  const normalizedRole = role?.toUpperCase();

  if (!dashboardInfo[normalizedRole]) {
    return <Navigate to="/" replace />;
  }

  return (
    <ProtectedRoute role={normalizedRole}>
      <WorkspacePage role={normalizedRole} />
    </ProtectedRoute>
  );
}

/* =========================
   WORKSPACE PAGE
========================= */

function WorkspacePage({ role }) {
  const { section } = useParams();
  const navigate = useNavigate();

  const email = localStorage.getItem("smartcare_email") || "User";
  const page = workspaceInfo[role]?.[section];

  function logout() {
    clearSession();
    navigate("/");
  }

  if (!page) {
    return <Navigate to={`/${role.toLowerCase()}/dashboard`} replace />;
  }

  let content = null;

  if (role === "PATIENT" && section === "appointments") {
    content = <PatientAppointments />;
  } else if (role === "PATIENT" && section === "history") {
    content = <PatientAppointments historyOnly />;
  } else if (role === "PATIENT" && section === "doctors") {
    content = <FindDoctors />;
  } else if (role === "DOCTOR" && section === "appointments") {
    content = <DoctorAppointments />;
  } else if (role === "ADMIN" && section === "appointments") {
    content = <AdminAppointments />;
  } else if (role === "ADMIN" && section === "doctors") {
  content = <AdminDoctors />;
  }
   else {
    content = (
      <section className="dashboard-bottom">
        <div className="dashboard-info-card">
          <div className="dashboard-card-icon">{page.icon}</div>
          <h3>{page.title}</h3>
          <p>
            This section is ready for its data and operations
            to be connected to the SmartCare backend.
          </p>
          <p><CheckCircle size={17} /> You are logged in as {role}.</p>
          <p><Mail size={17} /> {email}</p>
        </div>

        <div className="dashboard-info-card">
          <h3>Next Step</h3>
          <p>{page.subtitle}</p>
          <button
            className="dashboard-card-link"
            onClick={() => navigate(`/${role.toLowerCase()}/dashboard`)}
          >
            Back to Dashboard <ArrowRight size={16} />
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="dashboard-layout">
      <DashboardSidebar
        role={role}
        activeSection={section}
        logout={logout}
      />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>{page.title}</h2>
            <p>{page.subtitle}</p>
          </div>

          <div className="dashboard-user">
            <div className="user-avatar">{dashboardInfo[role].icon}</div>
            <div>
              <strong>{role}</strong>
              <small>{email}</small>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div>
            <h1>{page.title}</h1>
            <p>{page.subtitle}</p>
          </div>

          <div className="welcome-icon">{page.icon}</div>
        </section>

        {content}
      </main>
    </div>
  );
}

/* =========================
   COMMON WORKSPACE HELPERS
========================= */

function StatusBadge({ status }) {
  const value = status || "UNKNOWN";

  return (
    <span className={`appointment-status status-${value.toLowerCase()}`}>
      {value}
    </span>
  );
}

function LoadingMessage() {
  return (
    <div className="dashboard-info-card">
      <RefreshCw size={20} /> Loading information...
    </div>
  );
}

function ErrorMessage({ message }) {
  if (!message) return null;

  return <div className="error-message">{message}</div>;
}

function formatDateTime(value) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString();
}

/* =========================
   FIND DOCTORS
========================= */

function FindDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  async function loadDoctors() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest(`${BASE_API}/doctors`);
      setDoctors(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doctor) => {
    const value = `${doctor.fullName || ""} ${doctor.specialty || ""}`;
    return value.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <section className="dashboard-bottom">
      <div className="dashboard-info-card">
        <h3>Search Doctors</h3>

        <div className="form-group">
          <div className="input-wrapper">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by doctor name or specialty"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <button className="dashboard-card-link" onClick={loadDoctors}>
          <RefreshCw size={16} /> Refresh Doctors
        </button>

        <ErrorMessage message={error} />

        {loading ? (
          <LoadingMessage />
        ) : filteredDoctors.length === 0 ? (
          <p>No doctors found.</p>
        ) : (
          <div className="appointment-list">
            {filteredDoctors.map((doctor) => (
              <div className="appointment-card" key={doctor.id}>
                <h3>{doctor.fullName}</h3>
                <p><Stethoscope size={16} /> {doctor.specialty}</p>
                <p><FileText size={16} /> {doctor.qualification || "Qualification not provided"}</p>

                <button
                  className="dashboard-card-link"
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  Book Appointment <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedDoctor && (
        <BookingForm
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
          onBooked={() => setSelectedDoctor(null)}
        />
      )}
    </section>
  );
}

/* =========================
   BOOKING FORM
========================= */

function BookingForm({ doctor, onClose, onBooked }) {
  const today = new Date().toLocaleDateString("en-CA");

  const [date, setDate] = useState(today);
  const [times, setTimes] = useState([]);
  const [selectedTime, setSelectedTime] = useState("");
  const [reason, setReason] = useState("");
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadSlots(selectedDate) {
    setLoadingSlots(true);
    setError("");
    setSelectedTime("");
    setTimes([]);

    try {
      const data = await apiRequest(
        `${BASE_API}/doctors/${doctor.id}/availability?date=${selectedDate}`
      );

      setTimes(Array.isArray(data.availableTimes) ? data.availableTimes : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingSlots(false);
    }
  }

  useEffect(() => {
    loadSlots(date);
  }, [date, doctor.id]);

  async function handleBooking(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!selectedTime) {
      setError("Please select an available time.");
      return;
    }

    setBooking(true);

    try {
      const appointmentTime = `${date}T${selectedTime.length === 5 ? `${selectedTime}:00` : selectedTime}`;

      await apiRequest(`${BASE_API}/appointments`, {
        method: "POST",
        body: JSON.stringify({
          doctorId: doctor.id,
          appointmentTime,
          reason,
        }),
      });

      setSuccess("Appointment booked successfully!");

      setTimeout(() => {
        onBooked();
      }, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setBooking(false);
    }
  }

  return (
    <div className="dashboard-info-card">
      <h3>Book Appointment</h3>
      <p><Stethoscope size={16} /> Dr. {doctor.fullName}</p>
      <p>{doctor.specialty}</p>

      <form onSubmit={handleBooking}>
        <div className="form-group">
          <label>Appointment Date</label>
          <input
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Available Time Slots</label>

          {loadingSlots ? (
            <p>Loading available slots...</p>
          ) : times.length === 0 ? (
            <p>No available slots for this date.</p>
          ) : (
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              required
            >
              <option value="">Select a time</option>
              {times.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="form-group">
          <label>Reason for Appointment</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe your reason for consultation"
            maxLength={1000}
            rows={3}
          />
        </div>

        <ErrorMessage message={error} />

        {success && <div className="success-message">{success}</div>}

        <button
          className="auth-submit-btn"
          type="submit"
          disabled={booking || loadingSlots || times.length === 0}
        >
          {booking ? "Booking..." : "Confirm Appointment"}
        </button>

        <button
          type="button"
          className="dashboard-card-link"
          onClick={onClose}
        >
          <XCircle size={16} /> Close
        </button>
      </form>
    </div>
  );
}

/* =========================
   PATIENT APPOINTMENTS
========================= */

function PatientAppointments({ historyOnly = false }) {
  const patientId = localStorage.getItem("smartcare_user_id");

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAppointments() {
    setLoading(true);
    setError("");

    try {
      if (!patientId) {
        throw new Error("Patient ID is missing. Please log in again.");
      }

      const data = await apiRequest(
        `${BASE_API}/appointments/patient/${patientId}`
      );

      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, [patientId]);

  async function cancelAppointment(id) {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    try {
      await apiRequest(`${BASE_API}/appointments/${id}`, {
        method: "DELETE",
      });

      await loadAppointments();
    } catch (err) {
      setError(err.message);
    }
  }

  const visibleAppointments = historyOnly
    ? appointments.filter((a) =>
        ["CANCELLED", "COMPLETED"].includes(a.status)
      )
    : appointments;

  return (
    <section className="dashboard-bottom">
      <div className="dashboard-info-card">
        <div className="appointment-heading">
          <h3>{historyOnly ? "Appointment History" : "My Appointments"}</h3>

          <button
            className="dashboard-card-link"
            onClick={loadAppointments}
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        <ErrorMessage message={error} />

        {loading ? (
          <LoadingMessage />
        ) : visibleAppointments.length === 0 ? (
          <p>
            {historyOnly
              ? "No previous appointments found."
              : "You have no appointments yet. Find a doctor to book one."}
          </p>
        ) : (
          <div className="appointment-list">
            {visibleAppointments.map((appointment) => (
              <div className="appointment-card" key={appointment.id}>
                <h3>
                  Dr. {appointment.doctor?.fullName || "Doctor"}
                </h3>

                <p>
                  <CalendarDays size={16} />
                  {formatDateTime(appointment.appointmentTime)}
                </p>

                <p>
                  <Stethoscope size={16} />
                  {appointment.doctor?.specialty || "Specialty not available"}
                </p>

                <p>
                  <FileText size={16} />
                  {appointment.reason || "No reason provided"}
                </p>

                <StatusBadge status={appointment.status} />

                {!historyOnly &&
                  ["BOOKED", "CONFIRMED"].includes(appointment.status) && (
                    <button
                      className="dashboard-card-link"
                      onClick={() => cancelAppointment(appointment.id)}
                    >
                      <XCircle size={16} /> Cancel Appointment
                    </button>
                  )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================
   DOCTOR APPOINTMENTS
========================= */

function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAppointments() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest(
        `${BASE_API}/appointments/doctor/my`
      );

      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  async function updateStatus(id, status) {
    setError("");

    try {
      await apiRequest(`${BASE_API}/appointments/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });

      await loadAppointments();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="dashboard-bottom">
      <div className="dashboard-info-card">
        <div className="appointment-heading">
          <h3>Scheduled Appointments</h3>

          <button
            className="dashboard-card-link"
            onClick={loadAppointments}
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        <ErrorMessage message={error} />

        {loading ? (
          <LoadingMessage />
        ) : appointments.length === 0 ? (
          <p>No appointments assigned to you yet.</p>
        ) : (
          <div className="appointment-list">
            {appointments.map((appointment) => (
              <div className="appointment-card" key={appointment.id}>
                <h3>
                  {appointment.patient?.fullName || "Patient"}
                </h3>

                <p>
                  <Mail size={16} />
                  {appointment.patient?.email || "Email unavailable"}
                </p>

                <p>
                  <CalendarDays size={16} />
                  {formatDateTime(appointment.appointmentTime)}
                </p>

                <p>
                  <FileText size={16} />
                  {appointment.reason || "No reason provided"}
                </p>

                <StatusBadge status={appointment.status} />

                {["BOOKED", "CONFIRMED"].includes(appointment.status) && (
                  <div className="appointment-actions">
                    {appointment.status === "BOOKED" && (
                      <button
                        className="dashboard-card-link"
                        onClick={() =>
                          updateStatus(appointment.id, "CONFIRMED")
                        }
                      >
                        <CheckCircle size={16} /> Confirm
                      </button>
                    )}

                    <button
                      className="dashboard-card-link"
                      onClick={() =>
                        updateStatus(appointment.id, "COMPLETED")
                      }
                    >
                      <CheckCircle size={16} /> Complete
                    </button>

                    <button
                      className="dashboard-card-link"
                      onClick={() =>
                        updateStatus(appointment.id, "CANCELLED")
                      }
                    >
                      <XCircle size={16} /> Cancel
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================
   ADMIN APPOINTMENTS
========================= */

function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");

  async function loadAppointments() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest(`${BASE_API}/admin/appointments`);
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  async function cancelAppointment(id) {
    if (!window.confirm("Cancel this appointment?")) {
      return;
    }

    try {
      await apiRequest(`${BASE_API}/admin/appointments/${id}`, {
        method: "DELETE",
      });

      await loadAppointments();
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredAppointments =
    filter === "ALL"
      ? appointments
      : appointments.filter((a) => a.status === filter);

  return (
    <section className="dashboard-bottom">
      <div className="dashboard-info-card">
        <div className="appointment-heading">
          <h3>Clinic Appointments</h3>

          <button
            className="dashboard-card-link"
            onClick={loadAppointments}
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        <div className="form-group">
          <label>Filter by Status</label>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All Appointments</option>
            <option value="BOOKED">Booked</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <ErrorMessage message={error} />

        {loading ? (
          <LoadingMessage />
        ) : filteredAppointments.length === 0 ? (
          <p>No appointments found for this status.</p>
        ) : (
          <div className="appointment-list">
            {filteredAppointments.map((appointment) => (
              <div className="appointment-card" key={appointment.id}>
                <h3>Appointment #{appointment.id}</h3>

                <p>
                  <UserRound size={16} />
                  Patient: {appointment.patient?.fullName || "Unavailable"}
                </p>

                <p>
                  <Stethoscope size={16} />
                  Doctor: {appointment.doctor?.fullName || "Unavailable"}
                </p>

                <p>
                  <CalendarDays size={16} />
                  {formatDateTime(appointment.appointmentTime)}
                </p>

                <p>
                  <FileText size={16} />
                  {appointment.reason || "No reason provided"}
                </p>

                <StatusBadge status={appointment.status} />

                {["BOOKED", "CONFIRMED"].includes(appointment.status) && (
                  <button
                    className="dashboard-card-link"
                    onClick={() => cancelAppointment(appointment.id)}
                  >
                    <XCircle size={16} /> Cancel Appointment
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================
   ADMIN DOCTOR MANAGEMENT
========================= */

function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [filter, setFilter] = useState("PENDING");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [processingId, setProcessingId] = useState(null);

  async function loadDoctors() {
    setLoading(true);
    setError("");

    try {
      const [allData, pendingData] = await Promise.all([
        apiRequest(`${BASE_API}/admin/doctors`),
        apiRequest(`${BASE_API}/admin/doctors/pending`),
      ]);

      setDoctors(Array.isArray(allData) ? allData : []);
      setPendingDoctors(Array.isArray(pendingData) ? pendingData : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDoctors();
  }, []);

  async function approveDoctor(id) {
    if (!window.confirm("Approve this doctor's registration?")) return;

    setProcessingId(id);
    setError("");
    setMessage("");

    try {
      const result = await apiRequest(
        `${BASE_API}/admin/doctors/${id}/approve`,
        { method: "PUT" }
      );

      setMessage(result.message || "Doctor approved successfully.");
      await loadDoctors();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId(null);
    }
  }

  async function rejectDoctor(id) {
    if (!window.confirm("Reject this doctor's registration?")) return;

    setProcessingId(id);
    setError("");
    setMessage("");

    try {
      const result = await apiRequest(
        `${BASE_API}/admin/doctors/${id}/reject`,
        { method: "PUT" }
      );

      setMessage(result.message || "Doctor application rejected.");
      await loadDoctors();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId(null);
    }
  }

  async function toggleDoctorStatus(doctor) {
    const nextStatus = !doctor.active;

    if (!window.confirm(
      `${nextStatus ? "Activate" : "Deactivate"} ${doctor.fullName}?`
    )) return;

    setProcessingId(doctor.id);
    setError("");
    setMessage("");

    try {
      const result = await apiRequest(
        `${BASE_API}/admin/doctors/${doctor.id}/status?active=${nextStatus}`,
        { method: "PUT" }
      );

      setMessage(result.message || "Doctor status updated.");
      await loadDoctors();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId(null);
    }
  }

  const displayedDoctors =
    filter === "PENDING" ? pendingDoctors : doctors;

  function getDoctorStatus(doctor) {
    if (doctor.rejected) return "REJECTED";
    if (!doctor.approved) return "PENDING";
    return doctor.active ? "ACTIVE" : "INACTIVE";
  }

  return (
    <section className="dashboard-bottom">
      <div className="dashboard-info-card admin-doctors-panel">

        <div className="appointment-heading">
          <div>
            <h3>Doctor Management</h3>
            <p>Review doctor registrations and manage accounts.</p>
          </div>

          <button
            className="dashboard-card-link"
            onClick={loadDoctors}
            disabled={loading}
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        <div className="admin-doctor-summary">
          <div>
            <strong>{pendingDoctors.length}</strong>
            <span>Pending</span>
          </div>

          <div>
            <strong>
              {doctors.filter(d => d.approved && d.active).length}
            </strong>
            <span>Active</span>
          </div>

          <div>
            <strong>{doctors.filter(d => d.rejected).length}</strong>
            <span>Rejected</span>
          </div>

          <div>
            <strong>{doctors.length}</strong>
            <span>Total Doctors</span>
          </div>
        </div>

        <div className="admin-doctor-tabs">
          <button
            className={filter === "PENDING" ? "active" : ""}
            onClick={() => setFilter("PENDING")}
          >
            Pending Approvals ({pendingDoctors.length})
          </button>

          <button
            className={filter === "ALL" ? "active" : ""}
            onClick={() => setFilter("ALL")}
          >
            All Doctors ({doctors.length})
          </button>
        </div>

        <ErrorMessage message={error} />

        {message && (
          <div className="admin-doctor-success">
            <CheckCircle size={17} />
            {message}
          </div>
        )}

        {loading ? (
          <LoadingMessage />
        ) : displayedDoctors.length === 0 ? (
          <div className="admin-doctor-empty">
            <Stethoscope size={35} />
            <h3>
              {filter === "PENDING"
                ? "No Pending Doctor Applications"
                : "No Doctors Found"}
            </h3>
            <p>
              {filter === "PENDING"
                ? "New doctor registrations will appear here."
                : "Doctor accounts will appear here after registration."}
            </p>
          </div>
        ) : (
          <div className="appointment-list admin-doctor-list">
            {displayedDoctors.map(doctor => {
              const status = getDoctorStatus(doctor);

              return (
                <div className="appointment-card" key={doctor.id}>
                  <div className="admin-doctor-card-heading">
                    <div>
                      <h3>{doctor.fullName}</h3>
                      <small>Doctor ID: #{doctor.id}</small>
                    </div>

                    <StatusBadge status={status} />
                  </div>

                  <p>
                    <Mail size={16} /> {doctor.email}
                  </p>

                  <p>
                    <Phone size={16} /> {doctor.phone}
                  </p>

                  <p>
                    <Stethoscope size={16} />
                    Specialty: {doctor.specialty}
                  </p>

                  <p>
                    <FileText size={16} />
                    Qualification: {doctor.qualification || "Not provided"}
                  </p>

                  {doctor.availableTimes && (
                    <p>
                      <Clock size={16} />
                      Available times: {doctor.availableTimes}
                    </p>
                  )}

                  {filter === "PENDING" && (
                    <div className="admin-doctor-actions">
                      <button
                        className="admin-doctor-approve"
                        disabled={processingId === doctor.id}
                        onClick={() => approveDoctor(doctor.id)}
                      >
                        <CheckCircle size={16} />
                        {processingId === doctor.id
                          ? "Processing..."
                          : "Approve"}
                      </button>

                      <button
                        className="admin-doctor-reject"
                        disabled={processingId === doctor.id}
                        onClick={() => rejectDoctor(doctor.id)}
                      >
                        <XCircle size={16} /> Reject
                      </button>
                    </div>
                  )}

                  {filter === "ALL" && doctor.approved && (
                    <button
                      className="dashboard-card-link"
                      disabled={processingId === doctor.id}
                      onClick={() => toggleDoctorStatus(doctor)}
                    >
                      {doctor.active
                        ? "Deactivate Doctor"
                        : "Activate Doctor"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
