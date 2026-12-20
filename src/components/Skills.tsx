const groups = [
  ["Frontend", "JavaScript", "TypeScript", "HTML", "CSS", "React", "Next.js", "React Native", "Tailwind CSS", "Zustand"],
  ["Backend & data", "Node.js", "Express.js", "REST APIs", "Java", "PostgreSQL", "MongoDB"],
  ["Tools & workflow", "Docker", "AWS", "Git", "VPS hosting", "Agile", "SDLC"],
];

export default function Skills() {
  return (
    <>
      <h2 id="skills">Skills</h2>
      <div>
        {groups.map(([title, ...items]) => (
          <div className="group" key={title}>
            <strong>{title}</strong>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </>
  );
}
