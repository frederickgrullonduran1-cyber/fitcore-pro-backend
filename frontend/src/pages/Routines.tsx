import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

type RoutineLevel = "Básico" | "Intermedio" | "Avanzado";

type Routine = {
  id: number;
  bodyPart: string;
  level: RoutineLevel;
  title: string;
  objective: string;
  duration: string;
  exercisesCount: number;
  exercises: string[];
};

const routinesData: Routine[] = [
  {
    id: 1,
    bodyPart: "Pecho",
    level: "Básico",
    title: "Rutina básica de pecho",
    objective: "Aprender técnica y activar el pecho correctamente",
    duration: "25 min",
    exercisesCount: 3,
    exercises: ["Flexiones inclinadas", "Press con mancuerna", "Aperturas ligeras"],
  },
  {
    id: 2,
    bodyPart: "Pecho",
    level: "Intermedio",
    title: "Rutina intermedia de pecho",
    objective: "Mejorar fuerza y volumen muscular",
    duration: "35 min",
    exercisesCount: 4,
    exercises: ["Press con barra", "Press inclinado", "Fondos asistidos", "Aperturas con mancuerna"],
  },
  {
    id: 3,
    bodyPart: "Pecho",
    level: "Avanzado",
    title: "Rutina avanzada de pecho",
    objective: "Trabajar intensidad, fuerza y congestión",
    duration: "45 min",
    exercisesCount: 5,
    exercises: ["Press pesado con barra", "Press inclinado con barra", "Fondos completos", "Aperturas en polea", "Press declinado"],
  },
  {
    id: 4,
    bodyPart: "Piernas",
    level: "Básico",
    title: "Rutina básica de piernas",
    objective: "Fortalecer la base y dominar el movimiento",
    duration: "30 min",
    exercisesCount: 3,
    exercises: ["Sentadillas sin peso", "Zancadas", "Puente de glúteos"],
  },
  {
    id: 5,
    bodyPart: "Piernas",
    level: "Intermedio",
    title: "Rutina intermedia de piernas",
    objective: "Aumentar resistencia y estabilidad",
    duration: "40 min",
    exercisesCount: 4,
    exercises: ["Sentadilla con barra", "Prensa", "Peso muerto rumano", "Extensión de piernas"],
  },
  {
    id: 6,
    bodyPart: "Piernas",
    level: "Avanzado",
    title: "Rutina avanzada de piernas",
    objective: "Desarrollar potencia y fuerza en tren inferior",
    duration: "50 min",
    exercisesCount: 5,
    exercises: ["Sentadilla profunda", "Peso muerto", "Hip thrust", "Prensa pesada", "Bulgarian split squat"],
  },
  {
    id: 7,
    bodyPart: "Espalda",
    level: "Básico",
    title: "Rutina básica de espalda",
    objective: "Mejorar postura y activar dorsales",
    duration: "25 min",
    exercisesCount: 3,
    exercises: ["Jalón al pecho", "Remo en máquina", "Superman"],
  },
  {
    id: 8,
    bodyPart: "Espalda",
    level: "Intermedio",
    title: "Rutina intermedia de espalda",
    objective: "Ganar grosor y control en la tracción",
    duration: "35 min",
    exercisesCount: 4,
    exercises: ["Dominadas asistidas", "Remo con barra", "Pullover", "Face pull"],
  },
  {
    id: 9,
    bodyPart: "Espalda",
    level: "Avanzado",
    title: "Rutina avanzada de espalda",
    objective: "Desarrollar fuerza y amplitud dorsal",
    duration: "45 min",
    exercisesCount: 5,
    exercises: ["Dominadas", "Remo con barra pesado", "Peso muerto", "Remo unilateral", "Jalón cerrado"],
  },
  {
    id: 10,
    bodyPart: "Hombros",
    level: "Básico",
    title: "Rutina básica de hombros",
    objective: "Fortalecer deltoides con movimientos seguros",
    duration: "25 min",
    exercisesCount: 3,
    exercises: ["Press con mancuerna", "Elevaciones laterales", "Elevaciones frontales"],
  },
  {
    id: 11,
    bodyPart: "Hombros",
    level: "Intermedio",
    title: "Rutina intermedia de hombros",
    objective: "Mejorar volumen y estabilidad",
    duration: "35 min",
    exercisesCount: 4,
    exercises: ["Press militar", "Elevaciones laterales", "Pájaros", "Arnold press"],
  },
  {
    id: 12,
    bodyPart: "Hombros",
    level: "Avanzado",
    title: "Rutina avanzada de hombros",
    objective: "Aumentar intensidad y definición",
    duration: "40 min",
    exercisesCount: 5,
    exercises: ["Press militar pesado", "Arnold press", "Elevaciones laterales estrictas", "Pájaros", "Face pull"],
  },
  {
    id: 13,
    bodyPart: "Brazos",
    level: "Básico",
    title: "Rutina básica de brazos",
    objective: "Trabajar bíceps y tríceps con buena técnica",
    duration: "20 min",
    exercisesCount: 3,
    exercises: ["Curl de bíceps", "Extensión de tríceps", "Curl martillo"],
  },
  {
    id: 14,
    bodyPart: "Brazos",
    level: "Intermedio",
    title: "Rutina intermedia de brazos",
    objective: "Mejorar fuerza y volumen de brazos",
    duration: "30 min",
    exercisesCount: 4,
    exercises: ["Curl con barra", "Fondos en banco", "Curl martillo", "Press francés"],
  },
  {
    id: 15,
    bodyPart: "Brazos",
    level: "Avanzado",
    title: "Rutina avanzada de brazos",
    objective: "Aumentar congestión e intensidad",
    duration: "40 min",
    exercisesCount: 5,
    exercises: ["Curl con barra Z", "Curl inclinado", "Fondos", "Press cerrado", "Patada de tríceps"],
  },
  {
    id: 16,
    bodyPart: "Core",
    level: "Básico",
    title: "Rutina básica de core",
    objective: "Fortalecer abdomen y estabilidad central",
    duration: "18 min",
    exercisesCount: 3,
    exercises: ["Plancha", "Crunch", "Elevación de rodillas"],
  },
  {
    id: 17,
    bodyPart: "Core",
    level: "Intermedio",
    title: "Rutina intermedia de core",
    objective: "Mejorar resistencia abdominal",
    duration: "25 min",
    exercisesCount: 4,
    exercises: ["Plancha lateral", "Mountain climbers", "Russian twists", "Leg raises"],
  },
  {
    id: 18,
    bodyPart: "Core",
    level: "Avanzado",
    title: "Rutina avanzada de core",
    objective: "Trabajar fuerza y control del abdomen",
    duration: "30 min",
    exercisesCount: 5,
    exercises: ["Dragon flag", "V-ups", "Toes to bar", "Planchas dinámicas", "Hollow hold"],
  },
];

const bodyParts = ["Todos", "Pecho", "Piernas", "Espalda", "Hombros", "Brazos", "Core"];

const levelOrder: RoutineLevel[] = ["Básico", "Intermedio", "Avanzado"];

const Routines = () => {
  const [activeBodyPart, setActiveBodyPart] = useState("Todos");

  const filteredRoutines = useMemo(() => {
    if (activeBodyPart === "Todos") return routinesData;
    return routinesData.filter((routine) => routine.bodyPart === activeBodyPart);
  }, [activeBodyPart]);

  const groupedByLevel = useMemo(() => {
    return levelOrder.map((level) => ({
      level,
      routines: filteredRoutines.filter((routine) => routine.level === level),
    }));
  }, [filteredRoutines]);

  const getLevelClass = (level: RoutineLevel) => {
    if (level === "Básico") return "routine-card-beginner";
    if (level === "Intermedio") return "routine-card-intermediate";
    return "routine-card-advanced";
  };

  return (
    <>
      <Navbar />

      <main className="routines-page">
        <section className="routines-header-card">
          <div>
            <p className="routines-label">Planificador de entrenamiento</p>
            <h1>Rutinas por parte del cuerpo</h1>
            <p className="routines-subtitle">
              Selecciona una zona muscular y explora rutinas organizadas por nivel. Dentro de
              cada rutina podrás ver los ejercicios incluidos y luego entrar al detalle de cada
              ejercicio para aprender cómo se realiza correctamente.
            </p>
          </div>
        </section>

        <section className="routines-layout">
          <aside className="routines-sidebar">
            <h3>Partes del cuerpo</h3>
            <div className="routines-sidebar-list">
              {bodyParts.map((part) => (
                <button
                  key={part}
                  className={`sidebar-category-btn ${
                    activeBodyPart === part ? "sidebar-category-active" : ""
                  }`}
                  onClick={() => setActiveBodyPart(part)}
                >
                  {part}
                </button>
              ))}
            </div>
          </aside>

          <section className="routines-content">
            <div className="routines-top-filters">
              {bodyParts.map((part) => (
                <button
                  key={part}
                  className={`top-filter-btn ${activeBodyPart === part ? "top-filter-active" : ""}`}
                  onClick={() => setActiveBodyPart(part)}
                >
                  {part}
                </button>
              ))}
            </div>

            <div className="routine-level-sections">
              {groupedByLevel.map((group) => (
                <section key={group.level} className="routine-level-block">
                  <div className="routine-level-header">
                    <div>
                      <h2>{group.level}</h2>
                      <p>
                        {group.level === "Básico" &&
                          "Rutinas sencillas para dominar técnica y movimiento."}
                        {group.level === "Intermedio" &&
                          "Rutinas para mejorar fuerza, control y resistencia."}
                        {group.level === "Avanzado" &&
                          "Rutinas más exigentes para progresar con intensidad."}
                      </p>
                    </div>
                  </div>

                  {group.routines.length === 0 ? (
                    <div className="empty-routines-state">
                      No hay rutinas disponibles en este nivel para la categoría seleccionada.
                    </div>
                  ) : (
                    <div className="routine-cards-grid">
                      {group.routines.map((routine) => (
                        <article
                          key={routine.id}
                          className={`routine-plan-card ${getLevelClass(routine.level)}`}
                        >
                          <div className="routine-plan-top">
                            <span className="routine-plan-chip">{routine.bodyPart}</span>
                            <span className="routine-plan-time">⏱ {routine.duration}</span>
                          </div>

                          <div className="routine-plan-body">
                            <h3>{routine.title}</h3>
                            <p>{routine.objective}</p>
                          </div>

                          <div className="routine-plan-stats">
                            <div className="routine-plan-stat">
                              <strong>{routine.exercisesCount}</strong>
                              <span>Ejercicios</span>
                            </div>
                            <div className="routine-plan-stat">
                              <strong>{routine.level}</strong>
                              <span>Nivel</span>
                            </div>
                          </div>

                          <div className="routine-plan-exercises">
                            <h4>Ejercicios incluidos</h4>
                            <ul>
                              {routine.exercises.map((exercise, index) => (
                                <li key={index}>{exercise}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="routine-plan-actions">
                            <Link to={`/routine/${routine.id}`} className="routine-plan-btn">
                              Ver rutina
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </section>
        </section>
      </main>
    </>
  );
};

export default Routines;