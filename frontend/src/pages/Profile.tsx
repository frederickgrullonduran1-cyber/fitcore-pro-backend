import Navbar from "../components/Navbar";

const Profile = () => {
  const recentRoutines = [
    {
      id: 1,
      title: "Rutina intermedia de pecho",
      date: "Último entrenamiento: ayer",
      duration: "35 min",
      status: "Completada",
    },
    {
      id: 2,
      title: "Rutina básica de core",
      date: "Último entrenamiento: hace 3 días",
      duration: "18 min",
      status: "Completada",
    },
    {
      id: 3,
      title: "Rutina intermedia de piernas",
      date: "Último entrenamiento: hace 5 días",
      duration: "40 min",
      status: "En progreso",
    },
  ];

  const achievements = [
    "7 días de constancia",
    "Primera rutina completada",
    "Meta semanal alcanzada",
    "1200 calorías quemadas",
  ];

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <section className="profile-hero">
          <div className="profile-hero-left">
            <div className="profile-avatar-wrap">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
                alt="Foto de perfil"
              />
            </div>

            <div className="profile-user-info">
              <p className="profile-label">Perfil de usuario</p>
              <h1>Jean Carlos</h1>
              <p className="profile-user-role">
                Miembro activo de FitCore Pro · Nivel intermedio
              </p>

              <div className="profile-user-tags">
                <span>📍 Jarabacoa</span>
                <span>💪 Objetivo: ganar disciplina</span>
                <span>🔥 Constancia semanal</span>
              </div>
            </div>
          </div>

          <div className="profile-hero-right">
            <div className="profile-summary-card">
              <h3>Resumen personal</h3>
              <p>
                Tu progreso va por buen camino. Has mantenido actividad constante
                esta semana y ya tienes varias rutinas completadas.
              </p>

              <div className="profile-summary-grid">
                <div>
                  <strong>12</strong>
                  <span>Rutinas completadas</span>
                </div>
                <div>
                  <strong>5h</strong>
                  <span>Tiempo entrenado</span>
                </div>
                <div>
                  <strong>1200</strong>
                  <span>Calorías</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="profile-stats-grid">
          <article className="profile-stat-card blue-card">
            <div className="profile-stat-icon">🏋️</div>
            <div>
              <h3>4 días activos</h3>
              <p>Has entrenado 4 días esta semana.</p>
            </div>
          </article>

          <article className="profile-stat-card orange-card">
            <div className="profile-stat-icon">🔥</div>
            <div>
              <h3>1200 calorías</h3>
              <p>Energía quemada en tus rutinas recientes.</p>
            </div>
          </article>

          <article className="profile-stat-card green-card">
            <div className="profile-stat-icon">⏱</div>
            <div>
              <h3>5 horas</h3>
              <p>Tiempo total acumulado de entrenamiento.</p>
            </div>
          </article>
        </section>

        <section className="profile-content-grid">
          <article className="profile-panel">
            <div className="section-header">
              <div>
                <h2>Metas personales</h2>
                <p>Objetivos actuales para seguir progresando</p>
              </div>
            </div>

            <div className="profile-goals-list">
              <div className="profile-goal-item">
                <div className="goal-progress-top">
                  <strong>Entrenar 5 días por semana</strong>
                  <span>80%</span>
                </div>
                <div className="goal-progress-bar">
                  <div className="goal-progress-fill progress-80"></div>
                </div>
              </div>

              <div className="profile-goal-item">
                <div className="goal-progress-top">
                  <strong>Mejorar fuerza en pecho</strong>
                  <span>65%</span>
                </div>
                <div className="goal-progress-bar">
                  <div className="goal-progress-fill progress-65"></div>
                </div>
              </div>

              <div className="profile-goal-item">
                <div className="goal-progress-top">
                  <strong>Ser más constante</strong>
                  <span>90%</span>
                </div>
                <div className="goal-progress-bar">
                  <div className="goal-progress-fill progress-90"></div>
                </div>
              </div>
            </div>
          </article>

          <article className="profile-panel">
            <div className="section-header">
              <div>
                <h2>Logros</h2>
                <p>Insignias y avances destacados</p>
              </div>
            </div>

            <div className="profile-achievements-grid">
              {achievements.map((achievement, index) => (
                <div key={index} className="achievement-badge">
                  <span>🏅</span>
                  <p>{achievement}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="profile-panel">
          <div className="section-header">
            <div>
              <h2>Rutinas recientes</h2>
              <p>Seguimiento de tus últimos entrenamientos</p>
            </div>
          </div>

          <div className="profile-routines-list">
            {recentRoutines.map((routine) => (
              <article key={routine.id} className="profile-routine-item">
                <div className="profile-routine-main">
                  <h3>{routine.title}</h3>
                  <p>{routine.date}</p>
                </div>

                <div className="profile-routine-meta">
                  <span className="profile-routine-duration">
                    ⏱ {routine.duration}
                  </span>
                  <span
                    className={`profile-routine-status ${
                      routine.status === "Completada"
                        ? "status-completed"
                        : "status-progress"
                    }`}
                  >
                    {routine.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Profile;