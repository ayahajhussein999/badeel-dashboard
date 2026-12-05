import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import logo from "../../assets/logo.png";
function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const user = await login({ email, password });

      if (user.role === "ADMIN") {
        navigate("/products", { replace: true });
      } else if (user.role === "DESIGNER") {
        navigate("/designer/orders", { replace: true });
      } else if (user.role === "OPERATOR") {
        navigate("/operator/orders", { replace: true });
      } else {
        setError("ليس لديك صلاحية الدخول إلى لوحة التحكم");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "البريد الإلكتروني أو كلمة المرور غير صحيحة"
      );
    }
  };

  return (
    <div className="login-page">
      <div className="login-decoration login-decoration-one" />
      <div className="login-decoration login-decoration-two" />

      <form className="login-card" onSubmit={handleSubmit}>
       
        
  <img src="/src/assets/logo.png" alt="BADEEL Logo" />


          

        <div className="login-heading">
          <span className="login-welcome">مرحباً بعودتك</span>
          <h2>تسجيل الدخول</h2>
          <p>
            سجّل دخولك للوصول إلى لوحة إدارة نظام بديل
          </p>
        </div>

        <div className="login-fields">
          <div className="login-field">
            <label htmlFor="email">البريد الإلكتروني</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              autoComplete="username"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">كلمة المرور</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="أدخل كلمة المرور"
              autoComplete="current-password"
              required
            />
          </div>
        </div>

        {error && (
          <p className="login-error">{error}</p>
        )}

        <button
          type="submit"
          className="login-submit"
          disabled={isLoading}
        >
          {isLoading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
        </button>

        <div className="login-footer">
          <span />
          <p>BADEEL</p>
          <span />
        </div>
      </form>
    </div>
  );
}

export default LoginPage;