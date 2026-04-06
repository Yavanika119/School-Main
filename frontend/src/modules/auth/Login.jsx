import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "@/api/Api";

/* Demo credentials shown on the login page */
const DEMO_CREDS = [
  { role:"Teacher",     username:"teacher",     name:"Dr. Smith",          avatar:"DS", color:"#0B79E1", password:"teacher123"     },
  { role:"Student",     username:"student",     name:"Alice Johnson",      avatar:"AJ", color:"#16A34A", password:"student123"     },
  { role:"Parent",      username:"parent",      name:"Mr. Robert Johnson", avatar:"RJ", color:"#C98100", password:"parent123"      },
  { role:"Coordinator", username:"coordinator", name:"Ms. Patricia Lane",  avatar:"PL", color:"#0E9F6E", password:"coordinator123" },
];

const ROLE_HOME = {
  teacher:     "/teacher",
  student:     "/student",
  parent:      "/parent",
  coordinator: "/coordinator",
  admin:       "/admin",
};

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"/>
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
  </svg>
);
const EyeIcon = ({ off }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {off
      ? <><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22"/></>
      : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
    }
  </svg>
);

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const fillCreds = (c) => { setUsername(c.username); setPassword(c.password); setError(""); };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim()) { setError("Please enter a username."); return; }
    if (!password.trim()) { setError("Please enter a password.");  return; }
    setError(""); setLoading(true);
    try {
      const res = await API.auth.login({ username: username.trim().toLowerCase(), password });
      localStorage.setItem("token", res.token);
      localStorage.setItem("role",  res.user.role);
      localStorage.setItem("user",  JSON.stringify(res.user));
      navigate(ROLE_HOME[res.user.role] ?? "/");
    } catch (err) {
      setError(err.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Left brand panel */}
      <div className="login-brand">
        <div className="login-brand-logo">
          <div className="login-brand-logo-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>
          <span className="login-brand-name">EduManage</span>
        </div>
        <div className="login-brand-tagline">Smart School<br/>Management System</div>
        <div className="login-brand-sub">
          Everything your school needs — attendance, homework, marks,
          reports, and parent communication — in one place.
        </div>
        <div className="login-brand-features">
          {[
            { icon:"🎓", label:"Student Portal — Grades & Homework"   },
            { icon:"👩‍🏫", label:"Teacher Portal — Manage Classes"       },
            { icon:"👨‍👧", label:"Parent Portal — Track Your Child"      },
            { icon:"📋", label:"Coordinator Portal — School Analytics" },
          ].map((f) => (
            <div key={f.label} className="login-brand-feature">
              <div className="login-brand-feature-dot">{f.icon}</div>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="login-form-panel">
        <div className="login-form-box">
          <div className="login-form-title">Welcome back 👋</div>
          <div className="login-form-sub">Sign in to your EduManage account to continue.</div>

          <form onSubmit={handleLogin} noValidate>
            <div className="login-input-group">
              <label className="login-input-label">Username</label>
              <div className="login-input-wrap">
                <span className="login-input-icon"><UserIcon /></span>
                <input className="login-input has-icon" type="text" placeholder="e.g. teacher"
                  value={username} onChange={(e) => { setUsername(e.target.value); setError(""); }}
                  autoComplete="username" autoFocus />
              </div>
            </div>

            <div className="login-input-group">
              <label className="login-input-label">Password</label>
              <div className="login-input-wrap">
                <span className="login-input-icon"><LockIcon /></span>
                <input className="login-input has-icon" type={showPw ? "text" : "password"}
                  placeholder="Enter your password" value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  autoComplete="current-password" style={{ paddingRight:44 }} />
                <button type="button" className="login-pw-toggle" onClick={() => setShowPw((v) => !v)}>
                  <EyeIcon off={showPw} />
                </button>
              </div>
            </div>

            {error && <div className="login-error-msg"><span>⚠️</span> {error}</div>}

            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign In →"}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="login-creds-card">
            <div className="login-creds-header">🔑 Demo Credentials — click any row to auto-fill</div>
            {DEMO_CREDS.map((c) => (
              <div key={c.username} className="login-cred-row" onClick={() => fillCreds(c)}>
                <div className="login-cred-avatar" style={{ background:c.color }}>{c.avatar}</div>
                <div className="login-cred-info">
                  <div className="login-cred-role">{c.role}</div>
                  <div className="login-cred-user">{c.name}</div>
                </div>
                <span className="login-cred-badge">{c.username} / {c.password}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;