import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

type RoutineLevel = "Básico" | "Intermedio" | "Avanzado";

type RoutineDetailType = {
  id: number;
  bodyPart: string;
  level: RoutineLevel;
  title: string;
  objective: string;
  duration: string;
  description: string;
  calories: string;
  exercises: {
    id: number;
    name: string;
    muscle: string;
    sets: string;
    reps: string;
    image: string;
  }[];
};

const routinesDetailData: RoutineDetailType[] = [
  {
    id: 1,
    bodyPart: "Pecho",
    level: "Básico",
    title: "Rutina básica de pecho",
    objective: "Aprender técnica y activar el pecho correctamente",
    duration: "25 min",
    description:
      "Esta rutina está diseñada para personas que están comenzando a entrenar pecho. Se enfoca en movimientos seguros, controlados y fáciles de aprender.",
    calories: "180 kcal",
    exercises: [
      {
        id: 101,
        name: "Flexiones inclinadas",
        muscle: "Pecho superior",
        sets: "3 series",
        reps: "12 repeticiones",
        image:
          "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 102,
        name: "Press con mancuerna",
        muscle: "Pectorales",
        sets: "3 series",
        reps: "10 repeticiones",
        image:
          "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 103,
        name: "Aperturas ligeras",
        muscle: "Pecho",
        sets: "3 series",
        reps: "12 repeticiones",
        image:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: 2,
    bodyPart: "Pecho",
    level: "Intermedio",
    title: "Rutina intermedia de pecho",
    objective: "Mejorar fuerza y volumen muscular",
    duration: "35 min",
    description:
      "Rutina pensada para usuarios con mayor control técnico. Aquí se trabaja fuerza, estabilidad y más volumen de entrenamiento.",
    calories: "250 kcal",
    exercises: [
      {
        id: 104,
        name: "Press con barra",
        muscle: "Pecho medio",
        sets: "4 series",
        reps: "8 repeticiones",
        image:
          "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 105,
        name: "Press inclinado",
        muscle: "Pecho superior",
        sets: "4 series",
        reps: "10 repeticiones",
        image:
          "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 106,
        name: "Fondos asistidos",
        muscle: "Pecho y tríceps",
        sets: "3 series",
        reps: "10 repeticiones",
        image:
          "https://images.unsplash.com/photo-1541534401786-2077eed87a72?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 107,
        name: "Aperturas con mancuerna",
        muscle: "Pectorales",
        sets: "3 series",
        reps: "12 repeticiones",
        image:
          "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: 3,
    bodyPart: "Pecho",
    level: "Avanzado",
    title: "Rutina avanzada de pecho",
    objective: "Trabajar intensidad, fuerza y congestión",
    duration: "45 min",
    description:
      "Rutina avanzada para personas que ya dominan la técnica básica y buscan una mayor exigencia en intensidad, control y volumen.",
    calories: "320 kcal",
    exercises: [
      {
        id: 108,
        name: "Press pesado con barra",
        muscle: "Pecho",
        sets: "5 series",
        reps: "6 repeticiones",
        image:
          "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 109,
        name: "Press inclinado con barra",
        muscle: "Pecho superior",
        sets: "4 series",
        reps: "8 repeticiones",
        image:
          "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 110,
        name: "Fondos completos",
        muscle: "Pecho y tríceps",
        sets: "4 series",
        reps: "10 repeticiones",
        image:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 111,
        name: "Aperturas en polea",
        muscle: "Pectorales",
        sets: "4 series",
        reps: "12 repeticiones",
        image:
          "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 112,
        name: "Press declinado",
        muscle: "Pecho inferior",
        sets: "3 series",
        reps: "10 repeticiones",
        image:
          "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
];

const RoutineDetail = () => {
  const { id } = useParams();
  const routine = routinesDetailData.find((item) => item.id === Number(id));

  if (!routine) {
    return (
      <>
        <Navbar />
        <main className="routine-detail-page">
          <div className="routine-detail-not-found">
            <h1>Rutina no encontrada</h1>
            <p>No se pudo encontrar la rutina seleccionada.</p>
            <Link to="/routines" className="routine-detail-back-btn">
              Volver a rutinas
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="routine-detail-page">
        <section className="routine-detail-hero">
          <div className="routine-detail-hero-left">
            <p className="routine-detail-label">Detalle de rutina</p>
            <h1>{routine.title}</h1>
            <p className="routine-detail-description">{routine.description}</p>

            <div className="routine-detail-tags">
              <span>{routine.bodyPart}</span>
              <span>{routine.level}</span>
              <span>⏱ {routine.duration}</span>
              <span>🔥 {routine.calories}</span>
            </div>
          </div>

          <div className="routine-detail-hero-right">
            <div className="routine-detail-summary-card">
              <h3>Objetivo</h3>
              <p>{routine.objective}</p>

              <div className="routine-detail-summary-stats">
                <div>
                  <strong>{routine.exercises.length}</strong>
                  <span>Ejercicios</span>
                </div>
                <div>
                  <strong>{routine.level}</strong>
                  <span>Nivel</span>
                </div>
                <div>
                  <strong>{routine.duration}</strong>
                  <span>Duración</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="routine-detail-exercises-section">
          <div className="section-header">
            <div>
              <h2>Ejercicios incluidos</h2>
              <p>
                Revisa cada ejercicio de la rutina y entra a su detalle para ver
                técnica, músculos trabajados y cómo hacerlo.
              </p>
            </div>
          </div>

          <div className="routine-detail-exercises-grid">
            {routine.exercises.map((exercise) => (
              <article key={exercise.id} className="routine-detail-exercise-card">
                <div className="routine-detail-exercise-image">
                  <img src={exercise.image} alt={exercise.name} />
                </div>

                <div className="routine-detail-exercise-body">
                  <h3>{exercise.name}</h3>
                  <p>{exercise.muscle}</p>

                  <div className="routine-detail-exercise-meta">
                    <span>{exercise.sets}</span>
                    <span>{exercise.reps}</span>
                  </div>

                  <Link
                    to={`/exercise/${exercise.id}`}
                    className="routine-detail-exercise-btn"
                  >
                    Ver ejercicio
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default RoutineDetail;