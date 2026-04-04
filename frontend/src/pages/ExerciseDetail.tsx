import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

type ExerciseDetailType = {
  id: number;
  name: string;
  muscle: string;
  bodyPart: string;
  level: "Básico" | "Intermedio" | "Avanzado";
  duration: string;
  sets: string;
  reps: string;
  calories: string;
  image: string;
  youtubeUrl: string;
  description: string;
  steps: string[];
  tips: string[];
};

const exercisesDetailData: ExerciseDetailType[] = [
  {
    id: 101,
    name: "Flexiones inclinadas",
    muscle: "Pecho superior",
    bodyPart: "Pecho",
    level: "Básico",
    duration: "8 min",
    sets: "3 series",
    reps: "12 repeticiones",
    calories: "70 kcal",
    image:
      "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=flexiones+inclinadas+tecnica+correcta",
    description:
      "Las flexiones inclinadas son una excelente opción para principiantes porque reducen la carga del movimiento y ayudan a desarrollar fuerza en el pecho, hombros y tríceps con una técnica más controlada.",
    steps: [
      "Apoya las manos sobre una superficie elevada, como un banco o soporte firme.",
      "Coloca el cuerpo recto desde la cabeza hasta los pies.",
      "Flexiona los codos lentamente bajando el pecho hacia la superficie.",
      "Empuja con control hasta volver a la posición inicial.",
    ],
    tips: [
      "No dejes caer la cadera.",
      "Mantén el abdomen contraído durante todo el movimiento.",
      "Baja de forma lenta y controlada.",
    ],
  },
  {
    id: 102,
    name: "Press con mancuerna",
    muscle: "Pectorales",
    bodyPart: "Pecho",
    level: "Básico",
    duration: "10 min",
    sets: "3 series",
    reps: "10 repeticiones",
    calories: "90 kcal",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=press+con+mancuerna+tecnica+correcta",
    description:
      "El press con mancuerna trabaja principalmente el pecho y permite un rango de movimiento más libre. Es ideal para construir fuerza básica y mejorar estabilidad en los hombros.",
    steps: [
      "Acuéstate en un banco con una mancuerna en cada mano.",
      "Coloca las mancuernas a la altura del pecho con los codos semiflexionados.",
      "Empuja las mancuernas hacia arriba hasta extender casi por completo los brazos.",
      "Baja lentamente hasta la posición inicial.",
    ],
    tips: [
      "No bloquees completamente los codos.",
      "Evita bajar las mancuernas demasiado rápido.",
      "Mantén los pies bien apoyados en el suelo.",
    ],
  },
  {
    id: 103,
    name: "Aperturas ligeras",
    muscle: "Pecho",
    bodyPart: "Pecho",
    level: "Básico",
    duration: "8 min",
    sets: "3 series",
    reps: "12 repeticiones",
    calories: "65 kcal",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=aperturas+con+mancuerna+tecnica",
    description:
      "Las aperturas ligeras ayudan a aislar el pecho y a mejorar la conexión mente-músculo. Son muy útiles al inicio porque enseñan a controlar el movimiento.",
    steps: [
      "Acuéstate en un banco con una mancuerna en cada mano.",
      "Sube los brazos al centro con una ligera flexión de codos.",
      "Abre lentamente los brazos hacia los lados.",
      "Regresa al centro contrayendo el pecho.",
    ],
    tips: [
      "Usa poco peso para evitar tensión innecesaria en los hombros.",
      "No abras demasiado los brazos.",
      "Concéntrate en sentir el pecho trabajar.",
    ],
  },
  {
    id: 104,
    name: "Press con barra",
    muscle: "Pecho medio",
    bodyPart: "Pecho",
    level: "Intermedio",
    duration: "12 min",
    sets: "4 series",
    reps: "8 repeticiones",
    calories: "110 kcal",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=press+de+banca+con+barra+tecnica",
    description:
      "El press con barra es uno de los ejercicios principales para desarrollar fuerza y masa muscular en el pecho. Requiere buena técnica y control del recorrido.",
    steps: [
      "Acuéstate en un banco plano con los pies firmes en el suelo.",
      "Sujeta la barra un poco más ancho que los hombros.",
      "Baja la barra de forma controlada hasta el pecho.",
      "Empuja la barra hacia arriba hasta casi extender los brazos.",
    ],
    tips: [
      "No rebotes la barra contra el pecho.",
      "Mantén las escápulas retraídas.",
      "Controla tanto la subida como la bajada.",
    ],
  },
  {
    id: 105,
    name: "Press inclinado",
    muscle: "Pecho superior",
    bodyPart: "Pecho",
    level: "Intermedio",
    duration: "11 min",
    sets: "4 series",
    reps: "10 repeticiones",
    calories: "105 kcal",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=press+inclinado+tecnica+correcta",
    description:
      "El press inclinado enfatiza la parte superior del pecho y ayuda a construir una forma más completa del torso.",
    steps: [
      "Ajusta el banco en una inclinación moderada.",
      "Sujeta las mancuernas o barra a la altura del pecho superior.",
      "Empuja hacia arriba sin perder el control.",
      "Baja lentamente manteniendo el pecho estable.",
    ],
    tips: [
      "No uses una inclinación demasiado alta.",
      "Mantén el cuello relajado.",
      "Evita abrir demasiado los codos.",
    ],
  },
  {
    id: 106,
    name: "Fondos asistidos",
    muscle: "Pecho y tríceps",
    bodyPart: "Pecho",
    level: "Intermedio",
    duration: "9 min",
    sets: "3 series",
    reps: "10 repeticiones",
    calories: "95 kcal",
    image:
      "https://images.unsplash.com/photo-1541534401786-2077eed87a72?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=fondos+asistidos+tecnica+correcta",
    description:
      "Los fondos asistidos ayudan a desarrollar fuerza en el pecho y tríceps, mientras preparan al usuario para realizar fondos completos.",
    steps: [
      "Colócate en la máquina asistida o usa una banda de apoyo.",
      "Sujeta las barras con firmeza.",
      "Desciende flexionando los codos con control.",
      "Empuja hacia arriba hasta la posición inicial.",
    ],
    tips: [
      "Inclina ligeramente el torso si quieres enfatizar el pecho.",
      "No bajes demasiado si pierdes control.",
      "Mantén el movimiento estable.",
    ],
  },
  {
    id: 107,
    name: "Aperturas con mancuerna",
    muscle: "Pectorales",
    bodyPart: "Pecho",
    level: "Intermedio",
    duration: "8 min",
    sets: "3 series",
    reps: "12 repeticiones",
    calories: "80 kcal",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=aperturas+con+mancuernas+tecnica",
    description:
      "Este ejercicio aísla muy bien el pecho y complementa rutinas de hipertrofia o activación muscular.",
    steps: [
      "Acuéstate en un banco con una mancuerna en cada mano.",
      "Eleva las mancuernas sobre el pecho.",
      "Abre los brazos en arco controlado.",
      "Cierra el movimiento contrayendo el pecho.",
    ],
    tips: [
      "No uses peso excesivo.",
      "Mantén una ligera flexión en los codos.",
      "Evita que los hombros tomen el control.",
    ],
  },
  {
    id: 108,
    name: "Press pesado con barra",
    muscle: "Pecho",
    bodyPart: "Pecho",
    level: "Avanzado",
    duration: "14 min",
    sets: "5 series",
    reps: "6 repeticiones",
    calories: "130 kcal",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=press+pesado+con+barra+tecnica",
    description:
      "Ejercicio orientado al desarrollo de fuerza. Requiere experiencia previa, buena técnica y control del peso.",
    steps: [
      "Prepara la barra con el peso adecuado.",
      "Ubica las manos con agarre firme y estable.",
      "Desciende la barra de forma controlada hasta el pecho.",
      "Empuja con potencia manteniendo la técnica.",
    ],
    tips: [
      "Idealmente usa un compañero para asistencia.",
      "No sacrifiques técnica por más peso.",
      "Respira correctamente en cada repetición.",
    ],
  },
  {
    id: 109,
    name: "Press inclinado con barra",
    muscle: "Pecho superior",
    bodyPart: "Pecho",
    level: "Avanzado",
    duration: "12 min",
    sets: "4 series",
    reps: "8 repeticiones",
    calories: "115 kcal",
    image:
      "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=press+inclinado+con+barra+tecnica",
    description:
      "Movimiento clave para trabajar el pecho superior con mayor carga y control avanzado.",
    steps: [
      "Ajusta el banco inclinado.",
      "Agarra la barra ligeramente más ancho que los hombros.",
      "Baja la barra con control al pecho superior.",
      "Empuja hacia arriba de forma estable.",
    ],
    tips: [
      "No dejes que los hombros suban hacia las orejas.",
      "Mantén la espalda estable.",
      "Controla bien la fase negativa.",
    ],
  },
  {
    id: 110,
    name: "Fondos completos",
    muscle: "Pecho y tríceps",
    bodyPart: "Pecho",
    level: "Avanzado",
    duration: "10 min",
    sets: "4 series",
    reps: "10 repeticiones",
    calories: "100 kcal",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=fondos+completos+tecnica",
    description:
      "Los fondos completos son exigentes y excelentes para desarrollar fuerza funcional y masa en pecho y tríceps.",
    steps: [
      "Sujeta las barras paralelas con firmeza.",
      "Inclina ligeramente el torso hacia adelante.",
      "Desciende lentamente flexionando los codos.",
      "Sube hasta volver a la posición inicial.",
    ],
    tips: [
      "No rebotes en la parte baja.",
      "Mantén control total del cuerpo.",
      "Evita balancearte.",
    ],
  },
  {
    id: 111,
    name: "Aperturas en polea",
    muscle: "Pectorales",
    bodyPart: "Pecho",
    level: "Avanzado",
    duration: "9 min",
    sets: "4 series",
    reps: "12 repeticiones",
    calories: "85 kcal",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=aperturas+en+polea+tecnica",
    description:
      "Este ejercicio ofrece tensión constante durante todo el recorrido, ideal para congestión y aislamiento del pecho.",
    steps: [
      "Ajusta las poleas a la altura adecuada.",
      "Da un paso al frente y estabiliza el cuerpo.",
      "Lleva las manos al centro en arco controlado.",
      "Regresa lentamente al punto inicial.",
    ],
    tips: [
      "No uses impulso del torso.",
      "Mantén el pecho elevado.",
      "Aprieta el pecho al final del recorrido.",
    ],
  },
  {
    id: 112,
    name: "Press declinado",
    muscle: "Pecho inferior",
    bodyPart: "Pecho",
    level: "Avanzado",
    duration: "10 min",
    sets: "3 series",
    reps: "10 repeticiones",
    calories: "95 kcal",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1400&q=80",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=press+declinado+tecnica",
    description:
      "Enfocado en la zona inferior del pecho, este ejercicio complementa rutinas avanzadas de hipertrofia y fuerza.",
    steps: [
      "Ajusta el banco declinado con seguridad.",
      "Sujeta la barra o mancuernas con firmeza.",
      "Baja de forma controlada hacia el pecho inferior.",
      "Empuja hacia arriba manteniendo estabilidad.",
    ],
    tips: [
      "Asegura bien la posición del cuerpo.",
      "Controla el recorrido en todo momento.",
      "No trabajes con peso excesivo si aún no dominas la técnica.",
    ],
  },
];

const ExerciseDetail = () => {
  const { id } = useParams();
  const exercise = exercisesDetailData.find((item) => item.id === Number(id));

  if (!exercise) {
    return (
      <>
        <Navbar />
        <main className="exercise-detail-page">
          <div className="exercise-detail-not-found">
            <h1>Ejercicio no encontrado</h1>
            <p>No se pudo encontrar el ejercicio seleccionado.</p>
            <Link to="/routines" className="exercise-back-btn">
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

      <main className="exercise-detail-page">
        <section className="exercise-detail-hero">
          <div className="exercise-detail-image-wrap">
            <img src={exercise.image} alt={exercise.name} />
          </div>

          <div className="exercise-detail-info">
            <p className="exercise-detail-label">Detalle del ejercicio</p>
            <h1>{exercise.name}</h1>
            <p className="exercise-detail-description">{exercise.description}</p>

            <div className="exercise-detail-tags">
              <span>{exercise.bodyPart}</span>
              <span>{exercise.muscle}</span>
              <span>{exercise.level}</span>
              <span>⏱ {exercise.duration}</span>
              <span>🔥 {exercise.calories}</span>
            </div>

            <div className="exercise-detail-stats">
              <div>
                <strong>{exercise.sets}</strong>
                <span>Series</span>
              </div>
              <div>
                <strong>{exercise.reps}</strong>
                <span>Repeticiones</span>
              </div>
              <div>
                <strong>{exercise.level}</strong>
                <span>Nivel</span>
              </div>
            </div>

            <div className="exercise-detail-actions">
              <a
                href={exercise.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="exercise-youtube-btn"
              >
                Ver cómo se hace en YouTube
              </a>

              <Link to="/routines" className="exercise-back-btn secondary-back">
                Volver a rutinas
              </Link>
            </div>
          </div>
        </section>

        <section className="exercise-detail-content-grid">
          <article className="exercise-detail-card">
            <h2>Paso a paso</h2>
            <ol className="exercise-steps-list">
              {exercise.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </article>

          <article className="exercise-detail-card">
            <h2>Consejos importantes</h2>
            <ul className="exercise-tips-list">
              {exercise.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </article>
        </section>
      </main>
    </>
  );
};

export default ExerciseDetail;