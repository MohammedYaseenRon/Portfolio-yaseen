const roles = [
  ["Leah AI", "Junior Software Engineer", "Jul 2026 – Present"],
  ["4AM Tech Private Limited", "Full Stack Developer Intern", "Nov 2025 – Jan 2026"],
  ["TechNSure Private Limited", "Frontend Developer", "Nov 2024 – Jan 2025"],
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap section history">
        <h2>Experience</h2>
        <ol>
          {roles.map(([company, role, period]) => (
            <li key={company}>
              <span>{period}</span>
              <h3>{company}</h3>
              <p>{role}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
