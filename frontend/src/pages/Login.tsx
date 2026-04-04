import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const success = login(email, password);

    if (!success) {
      setError("Completa el correo y la contraseña.");
      return;
    }

    setError("");
    navigate("/home");
  };

  return (
    <div className="login-page">
      <div className="login-overlay">
        <div className="login-wrapper">
          <div className="login-left">
            <div className="login-brand-badge">ENTRENA • PROGRESA • SUPÉRATE</div>

            <h1>
              Sé más
              <br />
              <span className="login-highlight">fuerte.</span>
              <br />
              Sé
              <br />
              imparable.
            </h1>

            <p className="login-subtitle">
              Rutinas diseñadas para ayudarte a entrenar mejor, seguir tu
              progreso y construir disciplina con una experiencia moderna,
              potente y enfocada en resultados.
            </p>

            <div className="login-feature-list">
              <div className="login-feature-item">
                <p>Rutinas por nivel para cada parte del cuerpo</p>
              </div>

              <div className="login-feature-item">
                <p>Seguimiento de progreso, constancia y rendimiento</p>
              </div>

              <div className="login-feature-item">
                <p>Aprende cada ejercicio con guías y apoyo visual</p>
              </div>
            </div>
          </div>

          <div className="login-right">
            <form className="login-card" onSubmit={handleLogin}>
              <div className="login-card-header">
                <p className="login-mini-label">Acceso a tu cuenta</p>
                <h2>Inicia sesión</h2>
                <p>
                  Entra a FitCore Pro y continúa con tus rutinas, tu progreso y
                  tus objetivos personales.
                </p>
              </div>

              <div className="login-form-group">
                <label htmlFor="email">Correo electrónico</label>
                <input
                  id="email"
                  type="email"
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="login-form-group">
                <label htmlFor="password">Contraseña</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && <p className="login-error">{error}</p>}

              <div className="login-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Recordarme</span>
                </label>

                <button
                  type="button"
                  className="forgot-password-btn"
                  onClick={() => alert("Luego conectamos recuperación de contraseña")}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              <button type="submit" className="login-btn">
                Comenzar ahora →
              </button>

              <div className="login-divider">
                <span>o</span>
              </div>

              <button
                type="button"
                className="secondary-login-btn"
                onClick={() => alert("Luego conectamos registro")}
              >
                Conoce más
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;