import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const found: { email?: string; password?: string } = {};
    if (!email.includes("@")) {
      found.email = "Geçerli bir e-posta girin.";
    }
    if (password.length < 6) {
      found.password = "Şifre en az 6 karakter olmalı.";
    }

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    setApiError("");
    try {
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setApiError("E-posta ya da şifre hatalı.");
      } else {
        setApiError(getErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-kart">
      <h2 className="bolum-baslik">Giriş Yap</h2>

      {apiError && (
        <div
          className="hata-kutusu"
          role="alert"
          style={{ marginTop: 0, marginBottom: "1rem" }}
        >
          {apiError}
        </div>
      )}

      <form className="form" noValidate onSubmit={handleSubmit}>
        <div className="form-grup">
          <label htmlFor="email">E-posta</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="ornek@kampus.edu.tr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined}
          />
          {errors.email && <span className="hata-metni">{errors.email}</span>}
        </div>

        <div className="form-grup">
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="******"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={errors.password ? true : undefined}
          />
          {errors.password && <span className="hata-metni">{errors.password}</span>}
        </div>

        <button type="submit" className="btn btn-kaydet" disabled={submitting}>
          {submitting ? "Giriş yapılıyor..." : "Giriş yap"}
        </button>

        <div
          className="auth-linkler"
          style={{ marginTop: "1rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}
        >
          <Link to="/forgot-password" className="btn-link">
            Şifremi unuttum
          </Link>
          <Link to="/register" className="btn-link">
            Hesabın yok mu? Kayıt ol
          </Link>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
