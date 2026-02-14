import { ProgressBar } from "react-bootstrap";

export default function Skills() {
  const skills = [
    { name: "React", value: 90 },
    { name: "NodeJS", value: 85 },
    { name: "MySQL", value: 80 },
  ];

  return (
    <div data-aos="fade-up">
      <h3 className="mb-4">Skills</h3>

      {skills.map((s, i) => (
        <div key={i} className="mb-3">
          <div className="d-flex justify-content-between">
            <span>{s.name}</span>
            <span>{s.value}%</span>
          </div>
          <ProgressBar now={s.value} />
        </div>
      ))}
    </div>
  );
}
