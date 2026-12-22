import { Link } from "react-router-dom";
import styles from "./Home.module.css";

const steps = [
  {
    title: "Post or create",
    text: "Clients describe their project. Freelancers build a profile with their skills.",
  },
  {
    title: "Send proposals",
    text: "Freelancers propose on projects they fit. Clients compare and pick.",
  },
  {
    title: "Start the contract",
    text: "Agree on terms, begin the work, and track it in one place.",
  },
];

const skills = [
  "Web development",
  "UI/UX design",
  "Mobile apps",
  "Data and AI",
  "Writing",
  "Video editing",
];

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <span className={styles.pill}>Freelance marketplace</span>
          <h1>Bridge the gap between skill and opportunity.</h1>
          <p>
            Post a project and get proposals from freelancers, or showcase your
            skills and land work that fits.
          </p>
          <div className={styles.ctas}>
            <Link to="/find-talent" className="btn btnPrimary">
              Hire a freelancer
            </Link>
            <Link to="/find-work" className="btn btnOutline">
              Find work
            </Link>
          </div>
        </div>

        <div className={styles.profile}>
          <div className={styles.profileTop}>
            <div className={styles.avatar}>PS</div>
            <div>
              <div className={styles.profileName}>Priya Sharma</div>
              <div className={styles.profileRole}>Full Stack Developer</div>
            </div>
          </div>
          <div className={styles.tags}>
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
          </div>
          <div className={styles.profileBottom}>
            <span className={styles.open}>Open to new projects</span>
            <button
              type="button"
              className="btn"
              style={{ color: "#fff", background: "#0f172a" }}
            >
              Message
            </button>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>How it works</h2>
        <div className={styles.stepGrid}>
          {steps.map((s, i) => (
            <div key={s.title} className={styles.card}>
              <span className={styles.step}>0{i + 1}</span>
              <b>{s.title}</b>
              <span className={styles.cardText}>{s.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Browse by skill</h2>
        <div className={styles.skillGrid}>
          {skills.map((s) => (
            <Link key={s} to="/" className={`${styles.card} ${styles.skill}`}>
              {s}
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.band}>
          <div>Ready to build something together?</div>
          <Link
            to="/register"
            className="btn"
            style={{ color: "#0f766e", background: "#fff", textDecoration:"none" }}
          >
            Create free account
          </Link>
        </div>
      </section>
    </main>
  );
}
