import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

const columns = [
  { title: "For clients", links: ["Post a project", "Find freelancers"] },
  { title: "For freelancers", links: ["Find work", "Create profile"] },
  { title: "Company", links: ["About", "Contact"] },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.name}>SkillBridge</span>
          <span>
            Connecting freelancers with the people who need their skills.
          </span>
        </div>

        {columns.map((col) => (
          <div key={col.title} className={styles.column}>
            <span className={styles.title}>{col.title}</span>
            {col.links.map((label) => (
              <Link key={label} to="/">
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className={styles.copy}>
        © {new Date().getFullYear()} SkillBridge. All rights reserved.
      </div>
    </footer>
  );
}
