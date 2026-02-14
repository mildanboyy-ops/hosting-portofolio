import { useState } from "react";
import { Container, Row, Col, Card, Modal, Button } from "react-bootstrap";

const projects = [
  {
    title: "Dashboard Admin",
    desc: "React + Node REST API",
    img: "https://picsum.photos/600/400?1",
  },
  {
    title: "Cuti Management",
    desc: "Fullstack HR System",
    img: "https://picsum.photos/600/400?2",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects">
      <Container>
        <h2 className="text-center mb-5" data-aos="fade-up">Projects</h2>

        <Row>
          {projects.map((p, i) => (
            <Col md={6} key={i} data-aos="zoom-in">
              <Card
                className="shadow-sm project-card"
                onClick={() => setSelected(p)}
              >
                <Card.Img variant="top" src={p.img} />
                <Card.Body>
                  <Card.Title>{p.title}</Card.Title>
                  <Card.Text>{p.desc}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* MODAL */}
      <Modal show={!!selected} onHide={() => setSelected(null)} centered>
        {selected && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{selected.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img src={selected.img} className="w-100 mb-3" />
              <p>{selected.desc}</p>
            </Modal.Body>
          </>
        )}
      </Modal>
    </section>
  );
}
