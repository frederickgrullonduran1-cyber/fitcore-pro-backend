import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => {
  const navigate = useNavigate();

  const recommendedRoutines = [
    {
      id: 1,
      title: "Full Body Training",
      subtitle: "Rutina completa",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 2,
      title: "Quema de Calorías",
      subtitle: "Cardio intenso",
      image:
        "https://images.unsplash.com/photo-1541534401786-2077eed87a72?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const popularExercises = [
    {
      id: 101,
      name: "Flexiones inclinadas",
      level: "Intermedio",
      duration: "10 min",
      image:
        "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 102,
      name: "Press con mancuerna",
      level: "Avanzado",
      duration: "15 min",
      image:
        "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 103,
      name: "Aperturas ligeras",
      level: "Intermedio",
      duration: "15 min",
      image:
        "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="home-page">
        <section className="home-hero">
          <div className="home-hero-left">
            <p className="home-section-label">Dashboard fitness</p>
            <h1>¡Bienvenido, Jean Carlos!</h1>
            <p className="home-hero-subtitle">
              Prepárate para entrenar. Revisa tus rutinas recomendadas, tu
              progreso semanal y los ejercicios más populares en FitCore Pro.
            </p>

            <div className="hero-quick-stats">
              <div className="hero-quick-stat">
                <span className="hero-stat-icon">🔥</span>
                <div>
                  <strong>1200</strong>
                  <p>Calorías quemadas</p>
                </div>
              </div>

              <div className="hero-quick-stat">
                <span className="hero-stat-icon">📅</span>
                <div>
                  <strong>4 días</strong>
                  <p>Entrenados esta semana</p>
                </div>
              </div>
            </div>
          </div>

          <div className="home-hero-right">
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
              alt="Mujer entrenando con mancuerna"
            />
          </div>
        </section>

        <section className="home-card-section">
          <div className="section-header">
            <div>
              <h2>Rutinas recomendadas</h2>
              <p>Opciones ideales según tu actividad reciente</p>
            </div>
            <button className="section-action-btn" onClick={() => navigate("/routines")}>
              Ver más
            </button>
          </div>

          <div className="recommended-routines-grid">
            {recommendedRoutines.map((routine) => (
              <article
                key={routine.id}
                className="recommended-routine-card"
                style={{
                  backgroundImage: `linear-gradient(90deg, rgba(15,23,42,0.82), rgba(15,23,42,0.25)), url(${routine.image})`,
                }}
              >
                <div className="recommended-routine-content">
                  <span className="routine-badge">{routine.subtitle}</span>
                  <h3>{routine.title}</h3>
                  <button
                    className="routine-card-btn"
                    onClick={() => navigate("/routines")}
                  >
                    Explorar rutina
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="home-card-section">
          <div className="section-header">
            <div>
              <h2>Progreso semanal</h2>
              <p>Un resumen rápido de tu actividad actual</p>
            </div>
          </div>

          <div className="progress-summary-grid">
            <div className="progress-summary-card soft-blue">
              <div className="progress-summary-icon">🏋️</div>
              <div>
                <h3>4 días entrenados</h3>
                <p>Buen ritmo semanal. Mantén la constancia.</p>
              </div>
            </div>

            <div className="progress-summary-card soft-orange">
              <div className="progress-summary-icon">🔥</div>
              <div>
                <h3>1200 calorías quemadas</h3>
                <p>Tu esfuerzo de esta semana va por buen camino.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="home-card-section">
          <div className="section-header">
            <div>
              <h2>Ejercicios populares</h2>
              <p>Los más consultados y recomendados para tus rutinas</p>
            </div>
            <button className="section-action-btn" onClick={() => navigate("/routines")}>
              Ir a rutinas
            </button>
          </div>

          <div className="popular-exercises-grid">
            {popularExercises.map((exercise) => (
              <article
                key={exercise.id}
                className="popular-exercise-card"
                onClick={() => navigate(`/exercise/${exercise.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="popular-exercise-image">
                  <img src={exercise.image} alt={exercise.name} />
                </div>

                <div className="popular-exercise-body">
                  <h3>{exercise.name}</h3>

                  <div className="exercise-meta-row">
                    <span className="exercise-level-badge">{exercise.level}</span>
                    <span className="exercise-duration">⏱ {exercise.duration}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;