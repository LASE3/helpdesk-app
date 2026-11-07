import { useState } from "react";
import Question03 from "./questions/question03/Question03.jsx";
import Question04 from "./questions/question04/Question04.jsx";
import Question05 from "./questions/question05/Question05.jsx";
import Question06 from "./questions/question06/Question06.jsx";
import Question01 from "./questions/question01/Question01.jsx";
import Question02 from "./questions/question02/Question02.jsx";
import Question07 from "./questions/question07/Question07.jsx";
import Question08 from "./questions/question08/Question08.jsx";
import Question09 from "./questions/question09/Question09.jsx";
import Question10 from "./questions/question10/Question10.jsx";
const exercises = [
  {
    id: "01",
    title: "Assigned Tickets",
    description: "Track Ahmad’s ticket workload with state and controls.",
    component: Question01,
  },
  {
    id: "02",
    title: "Expandable Tickets",
    description: "Open independent ticket details using component state.",
    component: Question02,
  },
  {
    id: "03",
    title: "Statistics Dashboard",
    description: "Fix props, imports, calculations and reusable components.",
    component: Question03,
  },
  {
    id: "04",
    title: "Flexible Cards",
    description: "Build cards using composition and children.",
    component: Question04,
  },
  {
    id: "05",
    title: "Service Invoice",
    description: "Calculate totals, discounts and tax from data.",
    component: Question05,
  },
  {
    id: "06",
    title: "Support Center",
    description: "Keep tickets, statistics and workloads consistent.",
    component: Question06,
  },
  {
    id: "07",
    title: "Ticket Waiting Report",
    description: "Filter and select tickets based on waiting time.",
    component: Question07,
  },
  {
    id: "08",
    title: "Ticket Management & Notes",
    description:
      "Manage tickets, edit notes, search, filter and track statistics.",
    component: Question08,
  },
  {
    id: "09",
    title: "Ticket Work Sessions",
    description:
      "Track ticket work sessions using timers, notes and session history.",
    component: Question09,
  },
  {
    id: "10",
    title: "Team Ticket Assignment",
    description:
      "Assign tickets to employees while respecting capacity limits.",
    component: Question10,
  },
];
export default function App() {
  const [selected, setSelected] = useState(null);
  const exercise = exercises.find((item) => item.id === selected);
  const Current = exercise?.component;
  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand">Dashboard For 10 React Questions</button>
        <span>Ahmad AbuNijim</span>
      </header>
      <main className="main-container">
        {Current ? (
          <>
            <div className="page-toolbar">
              <button className="back-button" onClick={() => setSelected(null)}>
                ← All exercises
              </button>
              <span className="eyebrow">
                QUESTION {selected} / 10
              </span>
            </div>
            <Current />
          </>
        ) : (
          <>
            <section className="hero">
              <span className="eyebrow">REACT / PRACTICE</span>
              <h1>Choose an exercise</h1>
              <p>
                Ten independent React assignments in one project. Select a
                question to explore its output.
              </p>
            </section>
            <div className="home-grid">
              {exercises.map((item) => (
                <article className="home-card" key={item.id}>
                  <span className="question-pill">QUESTION {item.id}</span>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <button
                    className="primary-button"
                    onClick={() => setSelected(item.id)}
                  >
                    Open exercise →
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
      <footer className="site-footer">
        React Practice · Questions 01-02-03-04-05-06-07-08-09-10
      </footer>
    </div>
  );
}
