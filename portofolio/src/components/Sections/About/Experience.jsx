export default function Experience() {
  const items = [
    { year: "2024", text: "Frontend Developer Intern" },
    { year: "2025", text: "Fullstack Developer Freelance" },
    { year: "2026", text: "Backend Engineer" },
  ];

  return (
    <div className="timeline mt-5" data-aos="fade-up">
      <h3>Experience</h3>

      {items.map((i, idx) => (
        <div key={idx} className="timeline-item">
          <strong>{i.year}</strong>
          <p>{i.text}</p>
        </div>
      ))}
    </div>
  );
}
